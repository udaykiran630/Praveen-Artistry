import crypto from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { handleCreateOrder, handleVerifyPayment } from "@/lib/razorpay.server";

const TEST_ENV = {
  RAZORPAY_KEY_ID: "rzp_test_unit_key",
  RAZORPAY_KEY_SECRET: "unit_test_secret_value",
};

describe("Razorpay server endpoints", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("rejects create-order when amount is below 100 paise", async () => {
    const req = new Request("http://localhost/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 50, currency: "INR" }),
    });

    const res = await handleCreateOrder(req, TEST_ENV);
    expect(res.status).toBe(400);
    const body = (await res.json()) as { error?: string };
    expect(body.error).toContain("100 paise");
  });

  it("creates an order via Razorpay API and returns order_id, amount, currency", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "order_test_12345",
          amount: 159900,
          currency: "INR",
          receipt: "mc_diamond_1",
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const req = new Request("http://localhost/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 159900, currency: "INR", receipt: "mc_diamond_1" }),
    });

    const res = await handleCreateOrder(req, TEST_ENV);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { order_id: string; amount: number; currency: string };
    expect(body.order_id).toBe("order_test_12345");
    expect(body.amount).toBe(159900);
    expect(body.currency).toBe("INR");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.razorpay.com/v1/orders",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("returns 401 when Razorpay rejects credentials", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { description: "Authentication failed" } }), {
          status: 401,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    const req = new Request("http://localhost/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 49900, currency: "INR" }),
    });

    const res = await handleCreateOrder(req, TEST_ENV);
    expect(res.status).toBe(401);
  });

  it("verifies a valid HMAC-SHA256 signature and rejects mismatched or incomplete payloads", async () => {
    const orderId = "order_valid_1";
    const paymentId = "pay_valid_1";
    const validSig = crypto
      .createHmac("sha256", TEST_ENV.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    const okReq = new Request("http://localhost/api/verify-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: validSig,
      }),
    });
    const okRes = await handleVerifyPayment(okReq, TEST_ENV);
    expect(okRes.status).toBe(200);
    expect(await okRes.json()).toEqual({
      verified: true,
      order_id: orderId,
      payment_id: paymentId,
    });

    const badReq = new Request("http://localhost/api/verify-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: "0".repeat(64),
      }),
    });
    const badRes = await handleVerifyPayment(badReq, TEST_ENV);
    expect(badRes.status).toBe(400);
    expect((await badRes.json()) as { verified: boolean }).toMatchObject({ verified: false });

    const missingReq = new Request("http://localhost/api/verify-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ razorpay_order_id: orderId }),
    });
    const missingRes = await handleVerifyPayment(missingReq, TEST_ENV);
    expect(missingRes.status).toBe(400);
  });
});
