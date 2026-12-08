import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RazorpayCheckoutButton } from "@/components/site/RazorpayCheckoutButton";

describe("RazorpayCheckoutButton", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    delete window.Razorpay;
  });

  it("falls back to direct Razorpay Checkout on static hosting when /api/create-order returns HTML", async () => {
    vi.stubEnv("VITE_RAZORPAY_KEY_ID", "rzp_test_U99keTo7VxpuFb");

    const openMock = vi.fn();
    let capturedOptions: Record<string, unknown> | undefined;

    class MockRazorpay {
      constructor(options: Record<string, unknown>) {
        capturedOptions = options;
      }
      open = openMock;
      on = vi.fn();
    }
    window.Razorpay = MockRazorpay as unknown as NonNullable<typeof window.Razorpay>;

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<!doctype html><html></html>", {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      ),
    );

    const onSuccess = vi.fn();
    const onError = vi.fn();

    render(
      <RazorpayCheckoutButton
        amountPaise={159900}
        itemTitle="Pleats By Saridha — Diamond Pass"
        receipt="mc_diamond_test"
        onSuccess={onSuccess}
        onError={onError}
      >
        Book Diamond Pass
      </RazorpayCheckoutButton>,
    );

    fireEvent.click(screen.getByRole("button", { name: /book diamond pass/i }));

    await waitFor(() => {
      expect(openMock).toHaveBeenCalledTimes(1);
    });

    expect(onError).not.toHaveBeenCalled();
    expect(capturedOptions).toMatchObject({
      key: "rzp_test_U99keTo7VxpuFb",
      amount: 159900,
      currency: "INR",
    });
    expect(capturedOptions?.["order_id"]).toBeUndefined();

    const handler = capturedOptions?.["handler"] as
      | ((payload: { razorpay_payment_id: string }) => Promise<void>)
      | undefined;
    expect(handler).toBeTypeOf("function");

    await act(async () => {
      await handler!({ razorpay_payment_id: "pay_static_123" });
    });

    expect(onSuccess).toHaveBeenCalledWith({
      orderId: "mc_diamond_test",
      paymentId: "pay_static_123",
    });
  });

  it("still surfaces explicit server credential errors returned as JSON", async () => {
    vi.stubEnv("VITE_RAZORPAY_KEY_ID", "rzp_test_U99keTo7VxpuFb");

    const openMock = vi.fn();
    window.Razorpay = class {
      open = openMock;
      on = vi.fn();
    } as unknown as NonNullable<typeof window.Razorpay>;

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: "Razorpay Authentication failed (401)" }), {
          status: 401,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    const onError = vi.fn();

    render(
      <RazorpayCheckoutButton amountPaise={49900} itemTitle="Silver Pass" onError={onError}>
        Book Silver Pass
      </RazorpayCheckoutButton>,
    );

    fireEvent.click(screen.getByRole("button", { name: /book silver pass/i }));

    await waitFor(() => {
      expect(onError).toHaveBeenCalledWith("Razorpay Authentication failed (401)");
    });
    expect(openMock).not.toHaveBeenCalled();
  });
});
