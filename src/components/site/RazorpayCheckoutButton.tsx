import { Loader2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface RazorpaySuccessPayload {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

interface RazorpayFailedPayload {
  error?: {
    description?: string;
    reason?: string;
    code?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (payload: RazorpayFailedPayload) => void) => void;
}

interface RazorpayConstructor {
  new (options: Record<string, unknown>): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export interface VerifiedPaymentResult {
  orderId: string;
  paymentId: string;
}

interface Props {
  amountPaise: number;
  itemTitle: string;
  description?: string;
  receipt?: string;
  notes?: Record<string, string>;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  className?: string;
  children: ReactNode;
  onBeforeCheckout?: () => void;
  onSuccess?: (result: VerifiedPaymentResult) => void;
  onError?: (message: string) => void;
}

function loadRazorpayCheckoutScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Razorpay Checkout runs only in the browser."));
  }
  if (window.Razorpay) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Razorpay Checkout SDK.")), {
        once: true,
      });
      // In case the script already finished loading before listener attachment
      window.setTimeout(() => {
        if (window.Razorpay) resolve();
      }, 300);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay Checkout. Check your network connection."));
    document.head.appendChild(script);
  });
}

/**
 * Triggers Razorpay Standard Checkout: uses POST /api/create-order +
 * /api/verify-payment when a server backend is available, and falls back to
 * direct client-side Checkout on static hosting where /api routes are absent.
 */
export function RazorpayCheckoutButton({
  amountPaise,
  itemTitle,
  description,
  receipt,
  notes,
  prefill,
  className,
  children,
  onBeforeCheckout,
  onSuccess,
  onError,
}: Props) {
  const [busy, setBusy] = useState(false);

  const reportError = (msg: string) => {
    toast.error(msg);
    onError?.(msg);
  };

  const handlePay = async () => {
    if (busy) return;
    onBeforeCheckout?.();

    if (!Number.isFinite(amountPaise) || Math.round(amountPaise) < 100) {
      reportError("Minimum payable amount is ₹1 (100 paise).");
      return;
    }

    const keyId = import.meta.env["VITE_RAZORPAY_KEY_ID"] as string | undefined;
    if (!keyId) {
      reportError("Razorpay Key ID (VITE_RAZORPAY_KEY_ID) is not configured.");
      return;
    }

    setBusy(true);
    try {
      await loadRazorpayCheckoutScript();
      if (!window.Razorpay) {
        throw new Error("Razorpay SDK did not initialize.");
      }

      const receiptId = receipt || `pa_${Date.now()}`;
      let orderId: string | undefined;
      let finalAmount = Math.round(amountPaise);
      let finalCurrency = "INR";

      try {
        const orderRes = await fetch("/api/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: finalAmount,
            currency: finalCurrency,
            receipt: receiptId,
            notes: notes ?? { item: itemTitle },
          }),
        });

        const contentType = orderRes.headers.get("content-type") ?? "";
        const isStaticHostFallback =
          !contentType.includes("application/json") ||
          orderRes.status === 404 ||
          orderRes.status === 405;

        if (!isStaticHostFallback) {
          const orderData = (await orderRes.json()) as {
            order_id?: string;
            amount?: number;
            currency?: string;
            error?: string;
          };

          if (!orderRes.ok || !orderData.order_id) {
            throw new Error(orderData.error || "Unable to create Razorpay order.");
          }

          orderId = orderData.order_id;
          finalAmount = orderData.amount ?? finalAmount;
          finalCurrency = orderData.currency ?? finalCurrency;
        }
      } catch (err) {
        // Fall back to direct Razorpay Standard Checkout only when the backend
        // endpoint itself is unreachable; re-throw explicit server/auth errors.
        if (!(err instanceof TypeError)) {
          throw err;
        }
      }

      const rzp = new window.Razorpay({
        key: keyId,
        ...(orderId ? { order_id: orderId } : {}),
        amount: finalAmount,
        currency: finalCurrency,
        name: "Praveen Artistry",
        description: description || itemTitle,
        prefill: {
          name: prefill?.name || "",
          email: prefill?.email || "",
          contact: prefill?.contact || "",
        },
        notes: notes ?? { item: itemTitle },
        theme: { color: "#071B38" },
        modal: {
          ondismiss: () => {
            setBusy(false);
            toast.info("Payment cancelled. No amount was charged.");
          },
        },
        handler: async (response: RazorpaySuccessPayload) => {
          try {
            if (response.razorpay_order_id && response.razorpay_signature) {
              const verifyRes = await fetch("/api/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });

              const verifyContentType = verifyRes.headers.get("content-type") ?? "";
              if (verifyContentType.includes("application/json")) {
                const verifyData = (await verifyRes.json().catch(() => ({}))) as {
                  verified?: boolean;
                  error?: string;
                };

                if (!verifyRes.ok || !verifyData.verified) {
                  reportError(verifyData.error || "Payment signature verification failed.");
                  return;
                }
              }
            }

            toast.success(`Payment completed for ${itemTitle}!`);
            onSuccess?.({
              orderId: response.razorpay_order_id || receiptId,
              paymentId: response.razorpay_payment_id,
            });
          } catch (err) {
            reportError(
              err instanceof Error ? err.message : "Could not verify payment signature.",
            );
          } finally {
            setBusy(false);
          }
        },
      });

      rzp.on("payment.failed", (evt) => {
        setBusy(false);
        reportError(evt.error?.description || evt.error?.reason || "Payment failed. Please try again.");
      });

      rzp.open();
    } catch (err) {
      setBusy(false);
      reportError(err instanceof Error ? err.message : "Could not initiate payment.");
    }
  };

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => void handlePay()}
      className={cn(busy && "cursor-wait opacity-85", className)}
    >
      {busy ? (
        <span className="inline-flex items-center justify-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Opening Razorpay...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
