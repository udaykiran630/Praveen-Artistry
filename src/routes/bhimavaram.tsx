import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Crown,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Utensils,
  Video,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import alankarBlueImg from "@/assets/alankar-blue.jpg";
import alankarTerracottaImg from "@/assets/alankar-terracotta.jpg";
import bhimavaramHeroImg from "@/assets/bhimavaram-hero.jpg";
import { FixedBottomSeatBar } from "@/components/site/FixedBottomSeatBar";
import {
  RazorpayCheckoutButton,
  type VerifiedPaymentResult,
} from "@/components/site/RazorpayCheckoutButton";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { telLink, whatsappLink } from "@/lib/brand";
import { saveWorkshopPaymentLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bhimavaram")({
  head: () => ({
    meta: [
      { title: "Alankar One Day Seminar — Bhimavaram (Padmaja Sundeep Mam) | Praveen Artistry" },
      {
        name: "description",
        content:
          "Join the Alankar One Day Seminar in Bhimavaram, Andhra Pradesh with Padmaja Sundeep Mam. VIP ₹5,000, Gold ₹3,500, Silver ₹2,500 & Bronze ₹1,500 passes with lunch, video recording, certificate & photo opportunity.",
      },
      { property: "og:title", content: "Alankar One Day Seminar — Bhimavaram" },
      {
        property: "og:description",
        content:
          "21 · 2027 (Schedule TBA) in Bhimavaram, Andhra Pradesh. Learn directly from Padmaja Sundeep Mam — Pro Makeup Techniques & Hacks, Signature Look, Lunch, Certificate & Photo Opportunity.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BhimavaramSeminarPage,
});

interface BhimavaramTier {
  id: "vip" | "gold" | "silver" | "bronze";
  name: string;
  price: string;
  amountPaise: number;
  seatZone: string;
  rowCount: number;
  rowColorClass: string;
  recommended?: boolean;
  perks: string[];
}

const BHIMAVARAM_TIERS: BhimavaramTier[] = [
  {
    id: "vip",
    name: "VIP Seat",
    price: "₹5,000/-",
    amountPaise: 500000,
    seatZone: "1, 2 Lines Sitting",
    rowCount: 2,
    rowColorClass: "bg-linear-to-b from-rose-500 to-rose-700 border-rose-300/60",
    recommended: true,
    perks: [
      "Product Knowledge",
      "Allow Video Recording",
      "Lunch",
      "Certificate",
      "Photo Opportunity",
      "1, 2 Lines Sitting",
    ],
  },
  {
    id: "gold",
    name: "Gold Seat",
    price: "₹3,500/-",
    amountPaise: 350000,
    seatZone: "3, 4, 5 Lines Sitting",
    rowCount: 3,
    rowColorClass: "bg-linear-to-b from-[#FFE599] to-[#D99B26] border-[#FFE599]/60",
    perks: [
      "Product Knowledge",
      "Allow Video Recording",
      "Lunch",
      "Certificate",
      "Photo Opportunity",
      "3, 4, 5 Lines Sitting",
    ],
  },
  {
    id: "silver",
    name: "Silver Seat",
    price: "₹2,500/-",
    amountPaise: 250000,
    seatZone: "6th Line Onwards",
    rowCount: 2,
    rowColorClass: "bg-linear-to-b from-slate-300 to-slate-500 border-slate-200/50",
    perks: [
      "Product Knowledge",
      "Allow Video Recording",
      "Lunch",
      "Certificate",
      "Photo Opportunity",
      "6th Line Onwards",
    ],
  },
  {
    id: "bronze",
    name: "Bronze Seat",
    price: "₹1,500/-",
    amountPaise: 150000,
    seatZone: "Auditorium Standard Rows",
    rowCount: 2,
    rowColorClass: "bg-linear-to-b from-amber-600 to-amber-800 border-amber-400/50",
    perks: [
      "Product Knowledge",
      "Allow Video Recording",
      "Lunch",
      "Certificate",
      "Photo Opportunity",
    ],
  },
];

const SEMINAR_HIGHLIGHTS = [
  {
    step: "01",
    title: "Learn Directly from Padmaja Sundeep Mam",
    detail:
      "First-hand stage demonstrations and real-time commentary from Alankar's signature celebrity mentor.",
  },
  {
    step: "02",
    title: "Pro Makeup Techniques & Hacks",
    detail:
      "Practical skin prep, seamless foundation layering, long-wear setting, and studio shortcuts.",
  },
  {
    step: "03",
    title: "Mam Signature Look",
    detail:
      "Full step-by-step live breakdown of Padmaja Sundeep Mam's iconic bridal and reception transformation.",
  },
  {
    step: "04",
    title: "Professional Attention",
    detail:
      "Structured auditorium visibility, close-up look clarity, and guided product knowledge explanations.",
  },
  {
    step: "05",
    title: "Networking with Beauty Professionals",
    detail:
      "Connect with beauty industry professionals across Coastal Andhra while picking up studio growth tips.",
  },
  {
    step: "06",
    title: "Photo Opportunity & Certificate",
    detail:
      "Capture a commemorative portrait with Padmaja Sundeep Mam and receive your official seminar certificate.",
  },
];

const CONFIRMATION_STEPS = [
  "Payment Screenshot",
  "Full Name of the Attendee",
  "Contact Number",
  "Selected Seat Tier (VIP / Gold / Silver / Bronze)",
];

function BhimavaramSeminarPage() {
  const [selectedTier, setSelectedTier] = useState<BhimavaramTier>(BHIMAVARAM_TIERS[0]!);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<
    (VerifiedPaymentResult & { tierName: string; price: string }) | null
  >(null);
  const [copied, setCopied] = useState(false);

  const upiPhone = "8019208036";

  const copyNumber = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(upiPhone);
      setCopied(true);
      toast.success("PhonePe / Google Pay number copied: 8019208036");
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handlePaymentSuccess = (tier: BhimavaramTier, result: VerifiedPaymentResult) => {
    setPaymentError(null);
    setSelectedTier(tier);
    setVerifiedReceipt({
      ...result,
      tierName: tier.name,
      price: tier.price,
    });
    void saveWorkshopPaymentLead({
      fullName: studentName,
      mobile: studentPhone,
      courseTitle: `Alankar Bhimavaram — ${tier.name}`,
      preferredBatch: "21 · 2027",
      amountInr: Math.round(tier.amountPaise / 100),
      orderId: result.orderId,
      paymentId: result.paymentId,
    });
  };

  const whatsappBookingHref = whatsappLink(
    `+91${upiPhone}`,
    verifiedReceipt
      ? `Hello Praveen Artistry, my Razorpay payment is complete for ${verifiedReceipt.tierName} (${verifiedReceipt.price}) — Alankar One Day Seminar, Bhimavaram (21 · 2027). Order ID: ${verifiedReceipt.orderId}, Payment ID: ${verifiedReceipt.paymentId}. Name: ${studentName || "N/A"}, Phone: ${studentPhone || "N/A"}.`
      : `Hello Praveen Artistry, I want to book the ${selectedTier.name} (${selectedTier.price}) pass for Alankar One Day Seminar — Bhimavaram (21 · 2027). Name: ${studentName || ""}, Contact: ${studentPhone || ""}`,
  );

  return (
    <>
      {/* Hero Section Modeled on Vijayawada & Warangal City Event Hero Theme */}
      <section className="relative z-20 flex min-h-[76svh] items-center justify-center overflow-hidden border-b border-[#FBC44B]/20 bg-[#040D1E] px-4 py-14 text-center md:min-h-[calc(100svh-77px)] md:py-16">
        <img
          src={bhimavaramHeroImg}
          alt="Illuminated Somarama Sri Someswara Janardhana Swamy temple gopuram and tank in Bhimavaram at twilight"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-[#2A0B0E]/75 via-[#071B38]/65 to-[#040D1E]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(251,196,75,0.14)_0%,transparent_62%)]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FBC44B]/45 bg-[#5E161B]/90 px-4 py-1.5 font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFE599] shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#FBC44B]" />
            Alankar One Day Seminar · 21 · 2027
          </span>

          <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FFE599] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-[#FBC44B]" />
            <span>Bhimavaram, Andhra Pradesh</span>
          </div>

          <div className="relative mt-2.5 px-6 py-3 sm:px-14 sm:py-5">
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#FBC44B]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-[#FBC44B]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#FBC44B]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#FBC44B]"
            />

            <h1 className="font-display text-4xl font-extrabold tracking-[0.04em] text-gold-gradient drop-shadow-[0_6px_28px_rgba(251,196,75,0.35)] sm:text-6xl md:text-7xl">
              Bhimavaram
            </h1>
          </div>

          <p className="mt-4 font-display text-base font-bold text-white sm:text-xl md:text-2xl">
            Alankar One Day Seminar with Padmaja Sundeep Mam
          </p>

          <p className="mt-2 font-display text-xs font-medium tracking-[0.06em] text-[#FBC44B] sm:text-sm">
            Pro Makeup Techniques &amp; Hacks · Mam Signature Look · Hosted by Praveen Artistry
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <Button
              asChild
              variant="gold"
              size="xl"
              className="h-11 px-6 text-xs md:h-12 md:text-[13px]"
            >
              <a href="#tiers">Book Seat Pass (From ₹1,500)</a>
            </Button>
            <Button
              asChild
              variant="goldOutline"
              size="xl"
              className="h-11 px-6 text-xs md:h-12 md:text-[13px]"
            >
              <a href="#payment">Payment &amp; Seat Booking</a>
            </Button>
          </div>

          <div className="mt-6 h-0.5 w-36 rounded-full bg-linear-to-r from-transparent via-[#FBC44B] to-transparent opacity-80" />
          <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-slate-300/80">
            21 · 2027 (Month TBA) · Limited Seats Available
          </p>
        </div>
      </section>

      {/* Seat Categories & Direct Razorpay Package Booking */}
      <section
        id="tiers"
        className="relative scroll-mt-24 overflow-hidden bg-transparent py-10 md:py-16"
      >
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <SectionHeading
            align="center"
            eyebrow="Seat Categories"
            title="Choose your"
            accent="Bhimavaram Seminar pass."
            intro="Click any seat category below to pay securely via Razorpay Checkout and lock your seat for the Alankar One Day Seminar in Bhimavaram."
          />

          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {BHIMAVARAM_TIERS.map((tier, idx) => {
              const isSelected = selectedTier.id === tier.id;
              return (
                <Reveal
                  key={tier.id}
                  delay={idx * 0.06}
                  className={cn(
                    "nvj-bento-card flex flex-col justify-between p-5 sm:p-6",
                    tier.recommended &&
                      "border-[#FBC44B]/60 shadow-[0_14px_40px_rgba(251,196,75,0.16)]",
                    isSelected && "ring-2 ring-[#FBC44B]",
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-[0.12em]",
                          tier.id === "vip"
                            ? "bg-linear-to-r from-[#FFE599] to-[#FBC44B] text-[#040D1E]"
                            : tier.id === "gold"
                              ? "border border-[#FBC44B]/50 bg-[#FBC44B]/15 text-[#FBC44B]"
                              : tier.id === "silver"
                                ? "border border-white/25 bg-white/10 text-slate-100"
                                : "border border-amber-400/40 bg-amber-500/15 text-amber-200",
                        )}
                      >
                        <Crown className="h-3 w-3" />
                        {tier.name}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {tier.seatZone}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                        {tier.price}
                      </span>
                      <span className="text-xs text-slate-400">/ seminar pass</span>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-200 sm:text-sm">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <RazorpayCheckoutButton
                    amountPaise={tier.amountPaise}
                    itemTitle={`Alankar Seminar Bhimavaram — ${tier.name} (${tier.price})`}
                    description={`21 · 2027 · ${tier.seatZone}`}
                    receipt={`bv_${tier.id}_${Date.now()}`}
                    notes={{
                      pass: tier.name,
                      event: "Alankar One Day Seminar — Bhimavaram (2027)",
                      student: studentName || "Guest",
                    }}
                    prefill={{
                      name: studentName.trim(),
                      contact: studentPhone.trim(),
                    }}
                    onBeforeCheckout={() => {
                      setSelectedTier(tier);
                      setPaymentError(null);
                    }}
                    onSuccess={(result) => handlePaymentSuccess(tier, result)}
                    onError={(msg) => setPaymentError(msg)}
                    className={cn(
                      "mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.1em] transition-all",
                      isSelected || tier.recommended
                        ? "bg-linear-to-r from-[#FFD56B] to-[#FBC44B] text-[#040D1E] shadow-[0_4px_18px_rgba(251,196,75,0.35)] hover:opacity-95"
                        : "border border-[#FBC44B]/45 bg-[#FBC44B]/10 text-[#FBC44B] hover:bg-[#FBC44B] hover:text-[#040D1E]",
                    )}
                  >
                    Book {tier.name} <ArrowRight className="h-3.5 w-3.5" />
                  </RazorpayCheckoutButton>
                </Reveal>
              );
            })}
          </div>

          {paymentError && (
            <div
              role="alert"
              className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/50 p-4 text-xs text-rose-200 sm:text-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <div className="space-y-1">
                <p className="font-semibold text-white">Razorpay Checkout notice</p>
                <p>{paymentError}</p>
              </div>
            </div>
          )}

          {verifiedReceipt && (
            <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-emerald-500/45 bg-emerald-950/45 p-5 text-sm text-emerald-100">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="font-display text-base font-bold uppercase tracking-wider text-white">
                    Payment Verified — {verifiedReceipt.tierName} ({verifiedReceipt.price})
                  </p>
                  <p className="break-all text-xs text-emerald-200/90">
                    Order ID:{" "}
                    <span className="font-mono font-semibold text-white">
                      {verifiedReceipt.orderId}
                    </span>{" "}
                    · Payment ID:{" "}
                    <span className="font-mono font-semibold text-white">
                      {verifiedReceipt.paymentId}
                    </span>
                  </p>
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#040D1E] hover:bg-emerald-400"
                  >
                    Share Receipt on WhatsApp <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Seminar Highlights + Alankar Stage Look Showcase */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071B38]/65 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="What You Will Experience"
                title="6 Seminar"
                accent="Highlights."
                intro="A full-day master seminar led directly by Padmaja Sundeep Mam, curated for makeup artists and beauty professionals across Bhimavaram and Coastal Andhra."
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                {SEMINAR_HIGHLIGHTS.map((topic, idx) => (
                  <Reveal key={topic.step} delay={idx * 0.05} className="nvj-bento-card p-4 sm:p-5">
                    <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#FBC44B]">
                      {topic.step}
                    </span>
                    <h3 className="mt-1.5 font-display text-sm font-bold uppercase tracking-[0.03em] text-white sm:text-base">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{topic.detail}</p>
                  </Reveal>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Calendar className="h-3.5 w-3.5 text-[#FBC44B]" /> 21 · 2027 (Month TBA)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Video className="h-3.5 w-3.5 text-[#FBC44B]" /> Video Recording Allowed
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Utensils className="h-3.5 w-3.5 text-[#FBC44B]" /> Lunch Included
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Award className="h-3.5 w-3.5 text-[#FBC44B]" /> Participation Certificate
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Camera className="h-3.5 w-3.5 text-[#FBC44B]" /> Photo with Padmaja Sundeep Mam
                </span>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-4 lg:col-span-6">
              <Reveal className="frame-gold">
                <img
                  src={alankarBlueImg}
                  alt="Padmaja Sundeep Mam on the Alankar seminar stage"
                  loading="eager"
                  decoding="async"
                  className="aspect-3/5 w-full object-cover object-[center_12%]"
                />
              </Reveal>
              <Reveal delay={0.08} className="frame-gold mt-5 sm:mt-8">
                <img
                  src={alankarTerracottaImg}
                  alt="Padmaja Sundeep Mam presenting signature Alankar bridal styling"
                  loading="eager"
                  decoding="async"
                  className="aspect-3/5 w-full object-cover object-[center_12%]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Reference Auditorium Seating Layout */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#040D1E]/75 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-6">
          <SectionHeading
            align="center"
            eyebrow="Reference Layout"
            title="Bhimavaram Auditorium"
            accent="Seating Guide."
            intro="Tap any seating section below to highlight and select your preferred pass category before checkout."
          />

          <Reveal className="nvj-bento-card mt-8 p-4 sm:p-7">
            {/* Stage Bar */}
            <div className="grid grid-cols-12 items-center gap-2 sm:gap-3">
              <div className="col-span-3 rounded-lg border border-white/12 bg-[#071B38]/90 px-2 py-3 text-center sm:col-span-2">
                <p className="font-display text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300 sm:text-[10px]">
                  Green Room
                </p>
              </div>
              <div className="col-span-6 rounded-xl border border-[#FBC44B]/50 bg-linear-to-b from-[#2A0B0E] via-[#451117] to-[#1A070A] px-3 py-3.5 text-center shadow-[0_8px_28px_rgba(251,196,75,0.18)] sm:col-span-8 sm:py-4">
                <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFE599] sm:text-xs">
                  Alankar One Day Seminar
                </p>
                <p className="mt-0.5 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-gold-gradient sm:text-lg">
                  Bhimavaram Stage
                </p>
              </div>
              <div className="col-span-3 rounded-lg border border-white/12 bg-[#071B38]/90 px-2 py-3 text-center sm:col-span-2">
                <p className="font-display text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300 sm:text-[10px]">
                  Control Room
                </p>
              </div>
            </div>

            {/* Interactive Seat Zones */}
            <div className="mt-6 space-y-3">
              {BHIMAVARAM_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border p-3 text-left transition-all sm:p-4",
                      isSelected
                        ? "border-[#FBC44B] bg-[#071B38] shadow-[0_0_24px_rgba(251,196,75,0.18)]"
                        : "border-white/10 bg-[#040D1E]/75 hover:border-[#FBC44B]/45",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={cn("h-3.5 w-3.5 rounded-sm border", tier.rowColorClass)} />
                        <span className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white sm:text-sm">
                          {tier.name}
                        </span>
                        <span className="text-[11px] text-slate-400">· {tier.seatZone}</span>
                      </div>
                      <span className="font-display text-xs font-bold text-[#FBC44B] sm:text-sm">
                        {tier.price}
                      </span>
                    </div>

                    {/* Visual Theatre Blocks (Left, Center, Right) */}
                    <div className="mt-2.5 space-y-1.5">
                      {Array.from({ length: tier.rowCount }).map((_, rowIdx) => (
                        <div key={rowIdx} className="grid grid-cols-3 gap-2 sm:gap-4">
                          {[8, 10, 8].map((seatCount, blockIdx) => (
                            <div key={blockIdx} className="flex justify-center gap-0.5 sm:gap-1">
                              {Array.from({ length: seatCount }).map((__, seatIdx) => (
                                <span
                                  key={seatIdx}
                                  className={cn(
                                    "h-2.5 w-full max-w-3.5 rounded-t-sm border opacity-90 sm:h-3",
                                    tier.rowColorClass,
                                  )}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col items-center justify-center gap-1.5 text-center">
              <div className="rounded-md border border-[#FBC44B]/35 bg-[#040D1E] px-5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE599]">
                ▲ Auditorium Entrance
              </div>
              <p className="text-[11px] text-slate-400">
                This is a reference layout showing stage proximity by category. Currently selected:{" "}
                <span className="font-semibold text-[#FBC44B]">
                  {selectedTier.name} ({selectedTier.price})
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Registration Payment & Seat Confirmation Steps */}
      <section
        id="payment"
        className="relative scroll-mt-24 overflow-hidden bg-transparent py-10 md:py-16"
      >
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 md:px-6">
          <Reveal className="nvj-bento-card p-5 sm:p-8 md:p-10">
            <div className="text-center">
              <span className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B]" />
                Registration &amp; Payment
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-3xl">
                Confirm your{" "}
                <span className="text-gold-gradient">
                  {selectedTier.name} ({selectedTier.price})
                </span>{" "}
                seat
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Pay online via Razorpay Checkout for instant order verification, or transfer via
                PhonePe / Google Pay and share the screenshot on WhatsApp.
              </p>
            </div>

            {/* Quick Student Prefill + Instant Razorpay Button */}
            <div className="mt-6 rounded-xl border border-[#FBC44B]/30 bg-[#040D1E]/75 p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bv-name"
                    className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
                  >
                    Attendee Name (Optional for Prefill)
                  </label>
                  <input
                    id="bv-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bv-phone"
                    className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
                  >
                    Phone Number
                  </label>
                  <input
                    id="bv-phone"
                    type="tel"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {BHIMAVARAM_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTier(t)}
                      className={cn(
                        "cursor-pointer rounded-full border px-3 py-1 font-display text-[11px] font-bold uppercase transition-all",
                        selectedTier.id === t.id
                          ? "border-[#FBC44B] bg-[#FBC44B] text-[#040D1E]"
                          : "border-white/15 bg-white/5 text-slate-300 hover:border-[#FBC44B]/60",
                      )}
                    >
                      {t.name} {t.price}
                    </button>
                  ))}
                </div>

                <RazorpayCheckoutButton
                  amountPaise={selectedTier.amountPaise}
                  itemTitle={`Alankar Seminar Bhimavaram — ${selectedTier.name} (${selectedTier.price})`}
                  description={`21 · 2027 · ${selectedTier.seatZone}`}
                  receipt={`bv_${selectedTier.id}_${Date.now()}`}
                  notes={{
                    pass: selectedTier.name,
                    event: "Alankar One Day Seminar — Bhimavaram (2027)",
                    student: studentName || "Guest",
                  }}
                  prefill={{
                    name: studentName.trim(),
                    contact: studentPhone.trim(),
                  }}
                  onBeforeCheckout={() => setPaymentError(null)}
                  onSuccess={(result) => handlePaymentSuccess(selectedTier, result)}
                  onError={(msg) => setPaymentError(msg)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#FFD56B] to-[#FBC44B] px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#040D1E] shadow-[0_4px_18px_rgba(251,196,75,0.4)] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  <CreditCard className="h-4 w-4" />
                  Pay {selectedTier.price} with Razorpay
                </RazorpayCheckoutButton>
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6">
              {/* Manual PhonePe / Google Pay Option */}
              <div className="rounded-xl border border-[#FBC44B]/35 bg-[#040D1E]/75 p-4 sm:p-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B]">
                  PhonePe or Google Pay (Direct Transfer)
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold tracking-wide text-white">
                    {upiPhone}
                  </span>
                  <button
                    type="button"
                    onClick={copyNumber}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#FBC44B]/40 bg-[#FBC44B]/12 px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#FBC44B] transition-colors hover:bg-[#FBC44B] hover:text-[#040D1E]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-200">
                  Account Name: ANAPARTHI PRAVEEN KUMAR
                </p>
                <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                  Selected pass:{" "}
                  <span className="font-semibold text-[#FFE599]">
                    {selectedTier.name} ({selectedTier.price})
                  </span>
                  . Confirm your seat by making the payment &amp; sharing the screenshot on
                  WhatsApp.
                </p>
              </div>

              {/* Confirmation Details */}
              <div className="rounded-xl border border-white/12 bg-[#040D1E]/75 p-4 sm:p-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                  Confirm Seat on WhatsApp:
                </p>
                <ol className="mt-3 space-y-2 text-xs text-slate-200 sm:text-sm">
                  {CONFIRMATION_STEPS.map((item, i) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FBC44B]/20 font-display text-[10px] font-bold text-[#FBC44B]">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                variant="goldOutline"
                size="xl"
                className="h-11 text-xs md:h-12 md:text-[13px]"
              >
                <a href={whatsappBookingHref} target="_blank" rel="noopener noreferrer">
                  Share Screenshot on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="goldOutline"
                size="xl"
                className="h-11 text-xs md:h-12 md:text-[13px]"
              >
                <a href={telLink(`+91${upiPhone}`)}>
                  <Phone className="h-4 w-4" /> Call {upiPhone}
                </a>
              </Button>
              <Link
                to="/masterclass"
                className="text-center font-display text-xs font-bold uppercase tracking-[0.12em] text-slate-300 underline-offset-4 hover:text-[#FBC44B] hover:underline sm:ml-2"
              >
                Vijayawada Master Class
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FixedBottomSeatBar
        title="Bhimavaram · Alankar Seminar"
        subtitle="Limited seats · Seats from ₹1,500"
      />
    </>
  );
}
