import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Crown,
  HandHeart,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import anuragPosterImg from "@/assets/anurag-workshop-poster.jpg";
import anuragQrImg from "@/assets/anurag-qr.jpg";
import vijayawadaHeroImg from "@/assets/vijayawada-hero.jpg";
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

export const Route = createFileRoute("/vijayawada")({
  head: () => ({
    meta: [
      {
        title:
          "2 Days International Makeup Workshop — Vijayawada (Anurag Arya Vardhan) | Praveen Artistry",
      },
      {
        name: "description",
        content:
          "Join the 2 Days International Makeup Workshop by Anurag Arya Vardhan in Vijayawada on 08 & 09 January 2027. Premium ₹25,000 & Diamond ₹20,000 seats (book with ₹8,000 advance) including airbrush mastery, hands-on practice, meals, awards & signed certificate.",
      },
      {
        property: "og:title",
        content: "2 Days International Makeup Workshop — Anurag Arya Vardhan | Vijayawada",
      },
      {
        property: "og:description",
        content:
          "08 & 09 Jan 2027 in Vijayawada. Presented by Luxe Makeup Studio & partnered with Makeover. Certificate & Award Ceremony with Hands-On Practice.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: VijayawadaAnuragWorkshopPage,
});

interface WorkshopTier {
  id: "premium" | "diamond";
  name: string;
  price: string;
  amountPaise: number;
  advancePrice: string;
  advancePaise: number;
  seatZone: string;
  rowCount: number;
  rowColorClass: string;
  recommended?: boolean;
  perks: string[];
}

const WORKSHOP_TIERS: WorkshopTier[] = [
  {
    id: "premium",
    name: "Premium Category Seat",
    price: "₹25,000/-",
    amountPaise: 2500000,
    advancePrice: "₹8,000/-",
    advancePaise: 800000,
    seatZone: "Exclusive 1st & 2nd Row Access · Limited to 20 Students",
    rowCount: 2,
    rowColorClass: "bg-linear-to-b from-[#FFE599] to-[#D99B26] border-[#FFE599]/65",
    recommended: true,
    perks: [
      "Exclusive 1st & 2nd Row Access (Limited to 20 Students)",
      "Best Makeup Artist Award by Anurag Arya Vardhan Sir",
      "Framed Certificate Personally Signed by Anurag Sir",
      "2-Day Masterclass: 3 Maestro Looks + Hands-On Practice",
      "Delicious Lunch & Evening Snacks on Both Days",
      "Classroom Seating Allotted in Order of Registration",
    ],
  },
  {
    id: "diamond",
    name: "Diamond Category Seat",
    price: "₹20,000/-",
    amountPaise: 2000000,
    advancePrice: "₹8,000/-",
    advancePaise: 800000,
    seatZone: "Elite Classroom Seating · Allotted in Order of Registration",
    rowCount: 3,
    rowColorClass: "bg-linear-to-b from-sky-400 to-sky-700 border-sky-200/55",
    perks: [
      "Elite 2-Day International Makeup Workshop Experience",
      "Framed Certificate Personally Signed by Anurag Sir",
      "2-Day Masterclass: 3 Maestro Looks + Hands-On Practice",
      "Delicious Lunch & Evening Snacks on Both Days",
      "Classroom Seating Allotted in Order of Registration",
    ],
  },
];

const CURRICULUM_MODULES = [
  {
    step: "01",
    title: "International Standards & Skin Analysis",
    points: [
      "International makeup standards, hygiene & professional kit setup",
      "Advanced skin analysis for Indian & global skin tones",
      "Skin preparation tailored to skin type & humid climate focus",
      "Corrector shades, spot coverage & seamless brightening techniques",
    ],
  },
  {
    step: "02",
    title: "Flawless Base & Weather-Proof Finishing",
    points: [
      "Liquid, cream, stick, HD & serum foundation formulations explained",
      "Sheer, medium & full coverage with matte, satin, dewy & natural finishes",
      "Foundation layering without heaviness, oxidation & flashback control",
      "Sweat-proof, humidity-proof, ink-proof & drag-proof long-wear finishing",
    ],
  },
  {
    step: "03",
    title: "Facial Geometry & Colour Balancing",
    points: [
      "Warm, cool & neutral tonal balancing for camera-ready harmony",
      "Facial Geometry & Face X-Ray Diagram (contouring & highlighting)",
      "Working with natural facial high points and low points",
      "Eliminating cakeyness, patchiness & uneven product buildup",
    ],
  },
  {
    step: "04",
    title: "Eyes, Liner, Lashes & Brow Symmetry",
    points: [
      "5 phases of eye makeup, eyeshadow textures & international blending",
      "Soft glam eye looks with pencil, gel & smudge-proof wing liner",
      "Tightlining, waterline enhancement & anti-clump mascara layering",
      "Natural/wispy strip lash placement & feathered symmetric brows",
    ],
  },
  {
    step: "05",
    title: "Corrective & Long-Lasting Lip Artistry",
    points: [
      "Lip correction for uneven or pigmented lips",
      "International colour balancing for nude & classic lip looks",
      "Precision lip shaping and long-lasting application methods",
    ],
  },
  {
    step: "06",
    title: "Airbrush Mastery & Hands-On Finale",
    points: [
      "Traditional vs airbrush makeup, machine parts, silicone & water-based formulas",
      "Shade matching, dilution, air pressure, gun grip & trigger pressure control",
      "Speed & distance control, avoiding splatter & airbrush pigmentation correction",
      "Full traditional + airbrush combo & guided hands-on bridal/party/glam practice",
    ],
  },
];

const SCHEDULE_BLOCKS = [
  {
    day: "Day 1 · 08 Jan 2027",
    title: "2 Stunning Maestro Makeup Looks",
    detail:
      "Watch 2 complete international makeup looks demonstrated live by Anurag Arya Vardhan Sir — step-by-step techniques, formulations, and pro tips from start to finish.",
  },
  {
    day: "Day 2 · 09 Jan 2027",
    title: "Signature Look + Hands-On Practice",
    detail:
      "Learn 1 complete signature look demonstrated by the maestro, followed by an intensive hands-on practice session after lunch plus awards & framed certificate presentation.",
  },
];

const CONFIRMATION_STEPS = [
  "Proof of Payment: Copy or screenshot of your transaction receipt",
  "Student Identification: Full legal name and active contact number",
  "Identification Proof: A valid copy of your Aadhaar Card",
  "Deadline Notice: Clear any remaining balance prior to December 12th",
];

const TERMS_AND_CONDITIONS = [
  "Advance registration is mandatory with full fee settlement before the event begins — no on-spot venue registrations.",
  "Registration is strictly non-transferable and non-refundable; arrive at least 30 minutes early for check-in.",
  "Photography, video, or audio recording of workshop sessions is strictly prohibited unless prior authorization is granted.",
  "Keep mobile phones on silent mode throughout all sessions and take care of personal valuables.",
  "Delicious lunch and evening snacks are arranged exclusively for registered students (guests/companions are not permitted inside the training area).",
  "Professional, respectful conduct is mandatory; all organizer decisions regarding the workshop are final and binding.",
];

function VijayawadaAnuragWorkshopPage() {
  const [selectedTier, setSelectedTier] = useState<WorkshopTier>(WORKSHOP_TIERS[0]!);
  const [paymentMode, setPaymentMode] = useState<"full" | "advance">("advance");
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<
    (VerifiedPaymentResult & { tierName: string; price: string; kind: "Full Fee" | "Advance" }) | null
  >(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const bookingPhone = "9346359536";
  const bookingPhoneDisplay = "93463 59536";
  const accountNumber = "2457101011524";

  const copyText = (text: string, label: string, onFlag: (v: boolean) => void) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      onFlag(true);
      toast.success(`${label} copied: ${text}`);
      window.setTimeout(() => onFlag(false), 2200);
    }
  };

  const handlePaymentSuccess = (
    tier: WorkshopTier,
    kind: "Full Fee" | "Advance",
    amountLabel: string,
    result: VerifiedPaymentResult,
  ) => {
    setPaymentError(null);
    setSelectedTier(tier);
    setVerifiedReceipt({
      ...result,
      tierName: tier.name,
      price: amountLabel,
      kind,
    });
    void saveWorkshopPaymentLead({
      fullName: studentName,
      mobile: studentPhone,
      courseTitle: `Anurag Arya Vardhan Vijayawada — ${tier.name} (${kind})`,
      preferredBatch: "08 & 09 Jan 2027",
      amountInr: kind === "Advance" ? Math.round(tier.advancePaise / 100) : Math.round(tier.amountPaise / 100),
      orderId: result.orderId,
      paymentId: result.paymentId,
    });
  };

  const activeAmountPaise =
    paymentMode === "advance" ? selectedTier.advancePaise : selectedTier.amountPaise;
  const activePriceLabel =
    paymentMode === "advance"
      ? `${selectedTier.advancePrice} Advance`
      : `${selectedTier.price} Full Fee`;

  const whatsappBookingHref = whatsappLink(
    `+91${bookingPhone}`,
    verifiedReceipt
      ? `Hello Praveen Artistry, my Razorpay payment is complete (${verifiedReceipt.kind}: ${verifiedReceipt.price}) for ${verifiedReceipt.tierName} — 2 Days International Makeup Workshop by Anurag Arya Vardhan Sir in Vijayawada (08 & 09 Jan 2027). Reference/Order ID: ${verifiedReceipt.orderId}, Payment ID: ${verifiedReceipt.paymentId}. Name: ${studentName || "N/A"}, Phone: ${studentPhone || "N/A"}.`
      : `Hello Praveen Artistry, I want to book ${selectedTier.name} (${activePriceLabel}) for the 2 Days International Makeup Workshop by Anurag Arya Vardhan Sir in Vijayawada (08 & 09 Jan 2027). Name: ${studentName || ""}, Contact: ${studentPhone || ""}`,
  );

  return (
    <>
      {/* Hero Section Modeled on Vijayawada City Event Hero Theme */}
      <section className="relative z-20 flex min-h-[76svh] items-center justify-center overflow-hidden border-b border-[#FBC44B]/20 bg-[#040D1E] px-4 py-14 text-center md:min-h-[calc(100svh-77px)] md:py-16">
        <img
          src={vijayawadaHeroImg}
          alt="Illuminated golden Kanaka Durga Temple hill overlooking Vijayawada at twilight"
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
            Luxe Makeup Studio Presents · 08 &amp; 09 Jan 2027
          </span>

          <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FFE599] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-[#FBC44B]" />
            <span>Vijayawada, Andhra Pradesh</span>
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
              Vijayawada
            </h1>
          </div>

          <p className="mt-4 font-display text-base font-bold text-white sm:text-xl md:text-2xl">
            2 Days International Makeup Workshop by Anurag Arya Vardhan
          </p>

          <p className="mt-2 font-display text-xs font-medium tracking-[0.06em] text-[#FBC44B] sm:text-sm">
            Certificate &amp; Award Ceremony · With Hands-On Practice · Partner: Makeover
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <Button
              asChild
              variant="gold"
              size="xl"
              className="h-11 px-6 text-xs md:h-12 md:text-[13px]"
            >
              <a href="#tiers">Book Seat (₹8,000 Advance)</a>
            </Button>
            <Button
              asChild
              variant="goldOutline"
              size="xl"
              className="h-11 px-6 text-xs md:h-12 md:text-[13px]"
            >
              <a href="#curriculum">Workshop Itinerary</a>
            </Button>
          </div>

          <div className="mt-6 h-0.5 w-36 rounded-full bg-linear-to-r from-transparent via-[#FBC44B] to-transparent opacity-80" />
          <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-slate-300/80">
            08 &amp; 09 January 2027 · Premium Limited to 20 Students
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
            eyebrow="2 Days Masterclass Fees"
            title="Choose your"
            accent="Vijayawada seat."
            intro="Reserve a Premium or Diamond seat with either the full workshop fee or lock your spot immediately with an ₹8,000 advance payment."
          />

          <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:mt-10 md:grid-cols-2 md:gap-7">
            {WORKSHOP_TIERS.map((tier, idx) => {
              const isSelected = selectedTier.id === tier.id;
              return (
                <Reveal
                  key={tier.id}
                  delay={idx * 0.06}
                  className={cn(
                    "nvj-bento-card flex flex-col justify-between p-5 sm:p-7",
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
                          tier.id === "premium"
                            ? "bg-linear-to-r from-[#FFE599] to-[#FBC44B] text-[#040D1E]"
                            : "border border-sky-400/50 bg-sky-400/15 text-sky-300",
                        )}
                      >
                        <Crown className="h-3 w-3" />
                        {tier.name}
                      </span>
                      <span className="text-[11px] font-medium text-slate-300">
                        Advance {tier.advancePrice}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                        {tier.price}
                      </span>
                      <span className="text-xs text-slate-400">/ 2 days total fee</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#FFE599]">{tier.seatZone}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-200 sm:text-sm">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FBC44B]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <RazorpayCheckoutButton
                      amountPaise={tier.amountPaise}
                      itemTitle={`Anurag Arya Vardhan Workshop — ${tier.name} (${tier.price})`}
                      description={`08 & 09 Jan 2027 Vijayawada · ${tier.seatZone}`}
                      receipt={`vj_anurag_${tier.id}_full_${Date.now()}`}
                      notes={{
                        category: tier.name,
                        paymentType: "Full Workshop Fee",
                        event: "2 Days International Makeup Workshop — Vijayawada (08 & 09 Jan 2027)",
                        student: studentName || "Guest",
                      }}
                      prefill={{
                        name: studentName.trim(),
                        contact: studentPhone.trim(),
                      }}
                      onBeforeCheckout={() => setPaymentError(null)}
                      onSuccess={(result) =>
                        handlePaymentSuccess(tier, "Full Fee", tier.price, result)
                      }
                      onError={(msg) => setPaymentError(msg)}
                      className={cn(
                        "inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.12em] transition-all",
                        tier.recommended
                          ? "bg-linear-to-r from-[#FFD56B] to-[#FBC44B] text-[#040D1E] shadow-[0_6px_22px_rgba(251,196,75,0.4)] hover:-translate-y-0.5"
                          : "border border-[#FBC44B]/45 bg-[#040D1E] text-[#FFE599] hover:border-[#FBC44B] hover:bg-[#FBC44B] hover:text-[#040D1E]",
                      )}
                    >
                      Pay {tier.price} Full Fee <ArrowRight className="h-3.5 w-3.5" />
                    </RazorpayCheckoutButton>

                    <RazorpayCheckoutButton
                      amountPaise={tier.advancePaise}
                      itemTitle={`Anurag Arya Vardhan Workshop — ${tier.name} (Advance ₹8,000/-)`}
                      description={`Seat Advance Booking · ${tier.seatZone}`}
                      receipt={`vj_anurag_${tier.id}_adv_${Date.now()}`}
                      notes={{
                        category: tier.name,
                        paymentType: "Advance Seat Booking",
                        event: "2 Days International Makeup Workshop — Vijayawada (08 & 09 Jan 2027)",
                        student: studentName || "Guest",
                      }}
                      prefill={{
                        name: studentName.trim(),
                        contact: studentPhone.trim(),
                      }}
                      onBeforeCheckout={() => setPaymentError(null)}
                      onSuccess={(result) =>
                        handlePaymentSuccess(tier, "Advance", tier.advancePrice, result)
                      }
                      onError={(msg) => setPaymentError(msg)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#FBC44B]/60 hover:text-[#FBC44B]"
                    >
                      Book Now with ₹8,000/- Advance
                    </RazorpayCheckoutButton>
                  </div>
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
                    Payment Completed — {verifiedReceipt.tierName} ({verifiedReceipt.kind}{" "}
                    {verifiedReceipt.price})
                  </p>
                  <p className="break-all text-xs text-emerald-200/90">
                    Reference / Order ID:{" "}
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

      {/* 2-Day Format & Official Workshop Poster */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071B38]/65 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="2-Days Masterclass Access"
                title="Learn, Practice"
                accent="& Get Certified."
                intro="Two intensive days in Vijayawada featuring 3 live demonstrations by Anurag Arya Vardhan Sir, post-lunch hands-on practice, awards, and signed framed certification."
              />

              <div className="space-y-4">
                {SCHEDULE_BLOCKS.map((item, idx) => (
                  <Reveal key={item.day} delay={idx * 0.06} className="nvj-bento-card p-5">
                    <span className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#FBC44B]">
                      {item.day}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold uppercase tracking-[0.03em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.detail}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Calendar className="h-3.5 w-3.5 text-[#FBC44B]" /> 08 &amp; 09 Jan 2027
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <HandHeart className="h-3.5 w-3.5 text-[#FBC44B]" /> Hands-On Practice
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Award className="h-3.5 w-3.5 text-[#FBC44B]" /> Certificate &amp; Award Ceremony
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Utensils className="h-3.5 w-3.5 text-[#FBC44B]" /> Lunch &amp; Evening Snacks
                </span>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
              <Reveal className="frame-gold">
                <img
                  src={anuragPosterImg}
                  alt="2 Days International Makeup Workshop with Anurag Arya Vardhan Sir in Vijayawada on 08 & 09 Jan 2027"
                  loading="eager"
                  decoding="async"
                  className="w-full object-cover"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Vijayawada Workshop Itinerary */}
      <section
        id="curriculum"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-[#040D1E]/75 py-10 md:py-16"
      >
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <SectionHeading
            align="center"
            eyebrow="Workshop Itinerary — Vijayawada"
            title="6 Complete"
            accent="Mastery Modules."
            intro="By the end of the hands-on session, every student will independently perform bridal, party & glam looks with international precision and finishing."
          />

          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
            {CURRICULUM_MODULES.map((mod, idx) => (
              <Reveal key={mod.step} delay={idx * 0.05} className="nvj-bento-card p-5 sm:p-6">
                <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#FBC44B]">
                  {mod.step}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold uppercase tracking-[0.03em] text-white">
                  {mod.title}
                </h3>
                <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-slate-300">
                  {mod.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBC44B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Classroom Seating Guide */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#071B38]/45 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-6">
          <SectionHeading
            align="center"
            eyebrow="Classroom Seating"
            title="Vijayawada"
            accent="Seating Guide."
            intro="Seats are allotted strictly in order of registration. Tap a category below to highlight and select it before booking."
          />

          <Reveal className="nvj-bento-card mt-8 p-4 sm:p-7">
            <div className="rounded-xl border border-[#FBC44B]/50 bg-linear-to-b from-[#2A0B0E] via-[#451117] to-[#1A070A] px-4 py-4 text-center shadow-[0_8px_28px_rgba(251,196,75,0.18)]">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFE599] sm:text-xs">
                Anurag Arya Vardhan · Live Demo Stage
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-gold-gradient sm:text-lg">
                Vijayawada Workshop Hall
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {WORKSHOP_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all sm:p-4",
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

                    <div className="mt-2.5 space-y-1.5">
                      {Array.from({ length: tier.rowCount }).map((_, rowIdx) => (
                        <div key={rowIdx} className="grid grid-cols-2 gap-3 sm:gap-6">
                          {[5, 5].map((seatCount, blockIdx) => (
                            <div key={blockIdx} className="flex justify-center gap-1">
                              {Array.from({ length: seatCount }).map((__, seatIdx) => (
                                <span
                                  key={seatIdx}
                                  className={cn(
                                    "h-2.5 w-full max-w-5 rounded-t-sm border opacity-90 sm:h-3",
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

            <p className="mt-4 text-center text-[11px] text-slate-400">
              Currently selected:{" "}
              <span className="font-semibold text-[#FBC44B]">
                {selectedTier.name} ({selectedTier.price})
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Registration Payment, Bank / QR & Terms */}
      <section
        id="payment"
        className="relative scroll-mt-24 overflow-hidden bg-transparent py-10 md:py-16"
      >
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-6">
          <Reveal className="nvj-bento-card p-5 sm:p-8 md:p-10">
            <div className="text-center">
              <span className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B]" />
                Payment &amp; Advance Details
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-3xl">
                Confirm your{" "}
                <span className="text-gold-gradient">
                  {selectedTier.name}
                </span>{" "}
                seat
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Book online via Razorpay Checkout (₹8,000 advance or full fee), or pay via Bank
                Transfer / PhonePe QR below and share your receipt on WhatsApp.
              </p>
            </div>

            {/* Student Prefill + Mode + Razorpay Checkout */}
            <div className="mt-6 rounded-xl border border-[#FBC44B]/30 bg-[#040D1E]/75 p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="vj-anurag-name"
                    className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
                  >
                    Student Legal Name (Optional for Prefill)
                  </label>
                  <input
                    id="vj-anurag-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vj-anurag-phone"
                    className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
                  >
                    Phone Number
                  </label>
                  <input
                    id="vj-anurag-phone"
                    type="tel"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="+91 93463 59536"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {WORKSHOP_TIERS.map((t) => (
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
                      {t.id === "premium" ? "Premium" : "Diamond"} {t.price}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setPaymentMode("advance")}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 font-display text-[11px] font-bold uppercase transition-all",
                      paymentMode === "advance"
                        ? "border-emerald-400 bg-emerald-400 text-[#040D1E]"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-emerald-400/60",
                    )}
                  >
                    Advance ₹8,000/-
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode("full")}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 font-display text-[11px] font-bold uppercase transition-all",
                      paymentMode === "full"
                        ? "border-emerald-400 bg-emerald-400 text-[#040D1E]"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-emerald-400/60",
                    )}
                  >
                    Full Fee
                  </button>
                </div>

                <RazorpayCheckoutButton
                  amountPaise={activeAmountPaise}
                  itemTitle={`Anurag Arya Vardhan Workshop — ${selectedTier.name} (${activePriceLabel})`}
                  description={`08 & 09 Jan 2027 Vijayawada · ${selectedTier.seatZone}`}
                  receipt={`vj_anurag_${selectedTier.id}_${paymentMode}_${Date.now()}`}
                  notes={{
                    category: selectedTier.name,
                    paymentType: paymentMode === "advance" ? "Advance ₹8,000" : "Full Fee",
                    event: "2 Days International Makeup Workshop — Vijayawada (08 & 09 Jan 2027)",
                    student: studentName || "Guest",
                  }}
                  prefill={{
                    name: studentName.trim(),
                    contact: studentPhone.trim(),
                  }}
                  onBeforeCheckout={() => setPaymentError(null)}
                  onSuccess={(result) =>
                    handlePaymentSuccess(
                      selectedTier,
                      paymentMode === "advance" ? "Advance" : "Full Fee",
                      paymentMode === "advance" ? selectedTier.advancePrice : selectedTier.price,
                      result,
                    )
                  }
                  onError={(msg) => setPaymentError(msg)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#FFD56B] to-[#FBC44B] px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#040D1E] shadow-[0_4px_18px_rgba(251,196,75,0.4)] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  <CreditCard className="h-4 w-4" />
                  Pay{" "}
                  {paymentMode === "advance" ? selectedTier.advancePrice : selectedTier.price} with
                  Razorpay
                </RazorpayCheckoutButton>
              </div>
            </div>

            {/* Bank Account + PhonePe QR + Mandatory Submission */}
            <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:gap-6">
              <div className="rounded-xl border border-[#FBC44B]/35 bg-[#040D1E]/75 p-4 sm:p-5 lg:col-span-7">
                <div className="grid items-center gap-5 sm:grid-cols-12">
                  <div className="space-y-2.5 sm:col-span-7">
                    <p className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B]">
                      <Building2 className="h-3.5 w-3.5" />
                      Bank Transfer / UPI Details
                    </p>
                    <div className="space-y-1.5 text-xs text-slate-200">
                      <p>
                        <span className="text-slate-400">Account Holder:</span>{" "}
                        <span className="font-semibold text-white">BONDAPALLI SANDHYA</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-slate-400">Account Number:</span>
                        <span className="font-mono font-bold text-[#FFE599]">{accountNumber}</span>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(accountNumber, "Account Number", setCopiedAccount)
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#FBC44B]/40 bg-[#FBC44B]/12 px-2 py-0.5 font-display text-[10px] font-bold uppercase text-[#FBC44B] hover:bg-[#FBC44B] hover:text-[#040D1E]"
                        >
                          {copiedAccount ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {copiedAccount ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <p>
                        <span className="text-slate-400">IFSC:</span>{" "}
                        <span className="font-mono font-semibold text-white">CNRB0002457</span>
                      </p>
                      <p>
                        <span className="text-slate-400">Branch:</span>{" "}
                        <span className="font-semibold text-white">PRAKASH NAGAR, RAJAHMUNDRY</span>{" "}
                        (Saving)
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        For Assistance (Call / WhatsApp)
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-extrabold tracking-wide text-white">
                          {bookingPhoneDisplay}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(bookingPhone, "Booking Number", setCopiedPhone)
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#FBC44B]/40 bg-[#FBC44B]/12 px-2.5 py-1 font-display text-[10px] font-bold uppercase text-[#FBC44B] hover:bg-[#FBC44B] hover:text-[#040D1E]"
                        >
                          {copiedPhone ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {copiedPhone ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mx-auto w-44 overflow-hidden rounded-lg border border-[#FBC44B]/40 bg-white p-1.5 sm:col-span-5 sm:w-full">
                    <img
                      src={anuragQrImg}
                      alt="Canara Bank PhonePe / UPI QR code for Anurag Arya Vardhan Workshop advance booking"
                      className="w-full rounded object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Mandatory Confirmation Requirements */}
              <div className="rounded-xl border border-white/12 bg-[#040D1E]/75 p-4 sm:p-5 lg:col-span-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBC44B]">
                  Mandatory Submission After Payment:
                </p>
                <ol className="mt-3 space-y-2.5 text-xs text-slate-200">
                  {CONFIRMATION_STEPS.map((item, i) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FBC44B]/20 font-display text-[10px] font-bold text-[#FBC44B]">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="mt-5 rounded-xl border border-white/10 bg-[#040D1E]/55 p-4 sm:p-5">
              <p className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                <ShieldAlert className="h-3.5 w-3.5 text-[#FBC44B]" />
                Masterclass Terms &amp; Conditions
              </p>
              <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-slate-300 sm:grid-cols-2 sm:gap-x-6">
                {TERMS_AND_CONDITIONS.map((term) => (
                  <li key={term} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBC44B]" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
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
                <a href={telLink(`+91${bookingPhone}`)}>
                  <Phone className="h-4 w-4" /> Call {bookingPhoneDisplay}
                </a>
              </Button>
              <Link
                to="/masterclass"
                className="text-center font-display text-xs font-bold uppercase tracking-[0.12em] text-slate-300 underline-offset-4 hover:text-[#FBC44B] hover:underline sm:ml-2"
              >
                Saridha Mam Vijayawada Class
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FixedBottomSeatBar
        title="Vijayawada · Anurag Arya Vardhan"
        subtitle="Limited to 20 Premium seats · ₹8,000 Advance"
      />
    </>
  );
}
