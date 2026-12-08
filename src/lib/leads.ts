import { supabase } from "@/integrations/supabase/client";
import type { EnquiryInput, RegistrationInput } from "./site.functions";

export interface WorkshopPaymentLeadInput {
  fullName: string;
  mobile: string;
  courseTitle: string;
  preferredBatch?: string;
  amountInr: number;
  orderId: string;
  paymentId: string;
}

/**
 * Fallback client-side Supabase insert when SSR / service-role server functions
 * are unavailable (e.g., static hosting or missing SUPABASE_SERVICE_ROLE_KEY).
 */
export async function saveEnquiryFallback(data: EnquiryInput): Promise<boolean> {
  try {
    const { error } = await supabase.from("enquiries").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      topic: data.topic || null,
      message: data.message,
      status: "new",
    });
    return !error;
  } catch {
    return false;
  }
}

/**
 * Fallback client-side Supabase insert for course registrations when SSR is unavailable.
 */
export async function saveRegistrationFallback(
  data: RegistrationInput,
  meta: { courseTitle: string; amountDue?: number | null },
): Promise<boolean> {
  try {
    const { error } = await supabase.from("registrations").insert({
      full_name: data.full_name,
      mobile: data.mobile,
      email: data.email,
      course_id: data.course_id,
      course_title: meta.courseTitle,
      batch_id: data.batch_id ?? null,
      preferred_batch: data.preferred_batch ?? null,
      experience: data.experience ?? null,
      message: data.message ?? null,
      amount_due: meta.amountDue ?? null,
      status: "new",
    });
    return !error;
  } catch {
    return false;
  }
}

/**
 * Records completed workshop/masterclass Razorpay bookings into Supabase `registrations`
 * so all online pass leads appear in the hidden `/studio-leads` admin dashboard.
 */
export async function saveWorkshopPaymentLead(input: WorkshopPaymentLeadInput): Promise<boolean> {
  try {
    const mobile = input.mobile.trim() || "Not provided";
    const fullName = input.fullName.trim() || "Workshop Attendee";
    const { error } = await supabase.from("registrations").insert({
      full_name: fullName,
      mobile,
      email: "workshop-checkout@praveenartistry.in",
      course_title: input.courseTitle,
      preferred_batch: input.preferredBatch ?? null,
      amount_due: input.amountInr,
      amount_paid: input.amountInr,
      payment_status: "paid",
      paid_at: new Date().toISOString(),
      razorpay_order_id: input.orderId,
      razorpay_payment_id: input.paymentId,
      status: "confirmed",
      message: `Online Razorpay booking (${input.courseTitle})`,
    });
    return !error;
  } catch {
    return false;
  }
}
