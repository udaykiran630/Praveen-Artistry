import fs from "node:fs";
import path from "node:path";

interface EnvMap {
  [key: string]: unknown;
}

interface CreateOrderPayload {
  amount?: unknown;
  currency?: unknown;
  receipt?: unknown;
  notes?: unknown;
}

interface VerifyPaymentPayload {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
}

function readLocalDotEnv(key: string): string | undefined {
  try {
    const envPath = path.resolve(process.cwd(), ".env");
    if (!fs.existsSync(envPath)) return undefined;
    const raw = fs.readFileSync(envPath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const k = trimmed.slice(0, eqIdx).trim();
      if (k !== key) continue;
      const v = trimmed.slice(eqIdx + 1).trim();
      return v.replace(/^["']|["']$/g, "");
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function getRazorpayCredentials(env?: unknown): {
  keyId: string | undefined;
  keySecret: string | undefined;
} {
  const envObj = (typeof env === "object" && env !== null ? env : {}) as EnvMap;
  const keyId =
    (typeof envObj["RAZORPAY_KEY_ID"] === "string" && envObj["RAZORPAY_KEY_ID"]) ||
    readLocalDotEnv("RAZORPAY_KEY_ID") ||
    (typeof process !== "undefined" ? process.env["RAZORPAY_KEY_ID"] : undefined);

  const keySecret =
    (typeof envObj["RAZORPAY_KEY_SECRET"] === "string" && envObj["RAZORPAY_KEY_SECRET"]) ||
    readLocalDotEnv("RAZORPAY_KEY_SECRET") ||
    (typeof process !== "undefined" ? process.env["RAZORPAY_KEY_SECRET"] : undefined);

  return { keyId, keySecret };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  if (typeof globalThis.crypto?.subtle !== "undefined") {
    const enc = new TextEncoder();
    const key = await globalThis.crypto.subtle.importKey(
      "raw",
      enc.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    );
    const sig = await globalThis.crypto.subtle.sign("HMAC", key, enc.encode(message));
    return Array.from(new Uint8Array(sig))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  const nodeCrypto = await import("node:crypto");
  return nodeCrypto.createHmac("sha256", secret).update(message).digest("hex");
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/** Creates a Razorpay order via the Razorpay API / SDK with server-side credentials. */
export async function handleCreateOrder(request: Request, env?: unknown): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  let payload: CreateOrderPayload;
  try {
    payload = (await request.json()) as CreateOrderPayload;
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const rawAmount = typeof payload.amount === "string" ? Number(payload.amount) : payload.amount;
  if (typeof rawAmount !== "number" || !Number.isFinite(rawAmount) || Math.round(rawAmount) < 100) {
    return jsonResponse(
      { error: "Invalid amount. Minimum order amount is 100 paise (INR 1)." },
      400,
    );
  }
  const amount = Math.round(rawAmount);
  const currency =
    typeof payload.currency === "string" && payload.currency.trim()
      ? payload.currency.trim().toUpperCase()
      : "INR";
  const receipt =
    typeof payload.receipt === "string" && payload.receipt.trim()
      ? payload.receipt.trim().slice(0, 40)
      : `pa_${Date.now()}`;
  const notes =
    typeof payload.notes === "object" && payload.notes !== null && !Array.isArray(payload.notes)
      ? (payload.notes as Record<string, string>)
      : undefined;

  const { keyId, keySecret } = getRazorpayCredentials(env);
  if (!keyId || !keySecret) {
    return jsonResponse(
      { error: "Razorpay API credentials are missing on the server." },
      401,
    );
  }

  try {
    const authHeader = "Basic " + btoa(`${keyId}:${keySecret}`);
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount,
        currency,
        receipt,
        ...(notes ? { notes } : {}),
      }),
    });

    const data = (await rzpRes.json().catch(() => ({}))) as {
      id?: string;
      amount?: number;
      currency?: string;
      receipt?: string;
      error?: { description?: string; reason?: string };
    };

    if (rzpRes.status === 401) {
      return jsonResponse(
        {
          error:
            "Razorpay Authentication failed (401): The Key ID and Key Secret in .env were rejected by Razorpay. Please copy or regenerate your active Test Key ID & Secret in Razorpay Dashboard -> Account & Settings -> API Keys and update .env.",
        },
        401,
      );
    }

    if (!rzpRes.ok || !data.id) {
      return jsonResponse(
        { error: data.error?.description || "Failed to create Razorpay order." },
        500,
      );
    }

    return jsonResponse({
      order_id: data.id,
      amount: data.amount ?? amount,
      currency: data.currency ?? currency,
      receipt: data.receipt ?? receipt,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Razorpay order creation failed.";
    return jsonResponse({ error: msg }, 500);
  }
}

/** Verifies Razorpay Checkout payment signature using HMAC-SHA256. */
export async function handleVerifyPayment(request: Request, env?: unknown): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  let payload: VerifyPaymentPayload;
  try {
    payload = (await request.json()) as VerifyPaymentPayload;
  } catch {
    return jsonResponse({ verified: false, error: "Invalid JSON request body." }, 400);
  }

  const orderId = typeof payload.razorpay_order_id === "string" ? payload.razorpay_order_id.trim() : "";
  const paymentId = typeof payload.razorpay_payment_id === "string" ? payload.razorpay_payment_id.trim() : "";
  const signature = typeof payload.razorpay_signature === "string" ? payload.razorpay_signature.trim() : "";

  if (!orderId || !paymentId || !signature) {
    return jsonResponse(
      {
        verified: false,
        error: "Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature.",
      },
      400,
    );
  }

  const { keySecret } = getRazorpayCredentials(env);
  if (!keySecret) {
    return jsonResponse(
      { verified: false, error: "Razorpay secret key is missing on the server." },
      401,
    );
  }

  const expectedSignature = await hmacSha256Hex(keySecret, `${orderId}|${paymentId}`);
  const isValid = timingSafeHexEqual(expectedSignature, signature);

  if (!isValid) {
    return jsonResponse(
      { verified: false, error: "Invalid payment signature. Payment not verified." },
      400,
    );
  }

  return jsonResponse({
    verified: true,
    order_id: orderId,
    payment_id: paymentId,
  });
}
