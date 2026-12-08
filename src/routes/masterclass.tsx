import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Award,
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
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import vijayawadaHeroImg from "@/assets/vijayawada-hero.jpg";
import saridhaHeroCutoutImg from "@/assets/saridha-hero-cutout.png";
import saridhaSareePleatsCutoutImg from "@/assets/saridha-saree-pleats-cutout.png";
import masterclassLookGoldImg from "@/assets/masterclass-look-gold.jpg";
import masterclassLookOrangeImg from "@/assets/masterclass-look-orange.jpg";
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

export const Route = createFileRoute("/masterclass")({
  head: () => ({
    meta: [
      { title: "Pleats By Saridha — One-Day Look & Learn Vijayawada Master Class | Praveen Artistry" },
      {
        name: "description",
        content:
          "Join the One-Day Look & Learn Vijayawada Master Class (Pleats By Saridha) covering Box Pre Pleating, Puffy Pleats Saree Draping, Client Measurements, and Hanger Technique.",
      },
      { property: "og:title", content: "Pleats By Saridha — Vijayawada Master Class" },
      {
        property: "og:description",
        content:
          "Diamond ₹1,599 / Gold ₹999 / Silver ₹499 passes with certificate, photography with Saridha Mam, and hands-on saree draping techniques.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MasterClassPage,
});

interface PassTier {
  id: "diamond" | "gold" | "silver";
  name: string;
  price: string;
  amountPaise: number;
  seatZone: string;
  recommended?: boolean;
  perks: string[];
}

const PASS_TIERS: PassTier[] = [
  {
    id: "diamond",
    name: "Diamond",
    price: "₹1,599/-",
    amountPaise: 159900,
    seatZone: "Exclusive Front Rows",
    recommended: true,
    perks: [
      "Exclusive Front rows",
      "Product Knowledge",
      "Certificate",
      "Photography With SARIDHA Mam",
      "Theatre Seating For Your Diamond Students",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹999/-",
    amountPaise: 99900,
    seatZone: "Middle Rows",
    perks: [
      "Middle rows",
      "Product Knowledge",
      "Certificate",
      "Photography With SARIDHA Mam",
      "Theatre Seating For Your Gold Students",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    price: "₹499/-",
    amountPaise: 49900,
    seatZone: "Back Rows",
    perks: [
      "Back rows",
      "Product Knowledge",
      "Certificate",
      "Photography With SARIDHA Mam",
      "Theatre Seating For Your Silver Students",
    ],
  },
];

const CORE_TOPICS = [
  {
    step: "01",
    title: "Puffy Pleats Saree Draping",
    detail: "Achieve crisp, airy, structured shoulder and pallu pleats that stay picture-perfect throughout long wedding events.",
  },
  {
    step: "02",
    title: "Client Measurements",
    detail: "Exact blouse-to-floor, waist, and pallu length measuring formulas tailored accurately for every client silhouette.",
  },
  {
    step: "03",
    title: "Hanger Technique",
    detail: "Fast, tangle-free prep and hanger arrangement workflows for multi-saree bridal trousseaus and early Muhurtham mornings.",
  },
  {
    step: "04",
    title: "Box Pre Pleating",
    detail: "Clean iron-pressed box folding and compact bridal suitcase packing so brides can slip into a saree in minutes.",
  },
];

const CONFIRMATION_STEPS = [
  "Payment Screenshot",
  "Full Name of the Student",
  "Contact Number",
  "Valid ID Proof (Aadhaar or Pan Card)",
];

function MasterClassPage() {
  const [selectedTier, setSelectedTier] = useState<PassTier>(PASS_TIERS[0]!);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<
    (VerifiedPaymentResult & { tierName: string; price: string }) | null
  >(null);
  const [copied, setCopied] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const footer = document.querySelector("footer");
    if (!footer) return;

    const checkFooter = () => {
      const rect = footer.getBoundingClientRect();
      setFooterVisible(rect.top < window.innerHeight);
    };

    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    window.addEventListener("resize", checkFooter, { passive: true });

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) setFooterVisible(entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight);
            },
            { threshold: 0 },
          )
        : null;
    observer?.observe(footer);

    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
      observer?.disconnect();
    };
  }, []);

  const upiPhone = "8019208036";
  const altPhone = "9346359536";

  const copyNumber = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(upiPhone);
      setCopied(true);
      toast.success("PhonePe / Google Pay number copied: 8019208036");
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handlePaymentSuccess = (tier: PassTier, result: VerifiedPaymentResult) => {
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
      courseTitle: `Pleats By Saridha — Vijayawada (${tier.name})`,
      preferredBatch: tier.seatZone,
      amountInr: Math.round(tier.amountPaise / 100),
      orderId: result.orderId,
      paymentId: result.paymentId,
    });
  };

  const whatsappBookingHref = whatsappLink(
    `+91${upiPhone}`,
    verifiedReceipt
      ? `Hello Praveen Artistry, my Razorpay payment is complete for ${verifiedReceipt.tierName} (${verifiedReceipt.price}) — Vijayawada Master Class. Order ID: ${verifiedReceipt.orderId}, Payment ID: ${verifiedReceipt.paymentId}. Name: ${studentName || "N/A"}, Phone: ${studentPhone || "N/A"}.`
      : `Hello Praveen Artistry, I want to book the ${selectedTier.name} (${selectedTier.price}) pass for Pleats By Saridha — Vijayawada One-Day Look & Learn Master Class. Name: ${studentName || ""}, Contact: ${studentPhone || ""}`,
  );

  return (
    <>
      {/* Separate Page Hero Section Modeled on City Event Hero Inspiration */}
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

        {/* Background-removed Saridha Mam & Bride portrait anchored cleanly on the left side */}
        <img
          src={saridhaHeroCutoutImg}
          alt="Saridha Mam with bridal saree draping model"
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute bottom-0 left-3 z-10 hidden h-[74%] w-auto max-w-60 object-contain object-bottom drop-shadow-[0_18px_42px_rgba(0,0,0,0.75)] md:block lg:left-8 lg:h-[84%] lg:max-w-72 xl:left-14 xl:h-[88%] xl:max-w-80"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center md:pl-48 lg:pl-56 xl:pl-36">
          <div className="mb-4 flex justify-center md:hidden">
            <img
              src={saridhaHeroCutoutImg}
              alt="Saridha Mam with bridal saree draping model"
              loading="eager"
              decoding="async"
              className="h-56 w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FBC44B]/45 bg-[#5E161B]/90 px-4 py-1.5 font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFE599] shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#FBC44B]" />
            Pleats By Saridha · Look &amp; Learn
          </span>

          <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FFE599] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-[#FBC44B]" />
            <span>Live In</span>
          </div>

          <div className="relative mt-2.5 px-6 py-3 sm:px-14 sm:py-5">
            <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#FBC44B]" />
            <span aria-hidden className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-[#FBC44B]" />
            <span aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#FBC44B]" />
            <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#FBC44B]" />

            <h1 className="font-display text-4xl font-extrabold tracking-[0.04em] text-gold-gradient drop-shadow-[0_6px_28px_rgba(251,196,75,0.35)] sm:text-6xl md:text-7xl">
              Vijayawada
            </h1>
          </div>

          <p className="mt-4 font-display text-base font-bold text-white sm:text-xl md:text-2xl">
            One-Day Look &amp; Learn Master Class with Saridha Mam
          </p>

          <p className="mt-2 font-display text-xs font-medium tracking-[0.06em] text-[#FBC44B] sm:text-sm">
            Box Pre Pleating &amp; Puffy Pleats Saree Draping · Hosted by Praveen Artistry
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <Button asChild variant="gold" size="xl" className="h-11 px-6 text-xs md:h-12 md:text-[13px]">
              <a href="#tiers">Book Seat Pass (From ₹499)</a>
            </Button>
            <Button asChild variant="goldOutline" size="xl" className="h-11 px-6 text-xs md:h-12 md:text-[13px]">
              <a href="#payment">Payment &amp; Seat Booking</a>
            </Button>
          </div>

          <div className="mt-6 h-0.5 w-36 rounded-full bg-linear-to-r from-transparent via-[#FBC44B] to-transparent opacity-80" />
          <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-slate-300/80">
            Very Limited Seats Available
          </p>
        </div>
      </section>

      {/* Seat Categories & Direct Razorpay Package Booking */}
      <section id="tiers" className="relative scroll-mt-24 overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-360 px-4 md:px-6">
          <SectionHeading
            align="center"
            eyebrow="Seat Categories"
            title="Choose your"
            accent="Master Class pass."
            intro="Click any package below to pay securely via Razorpay Checkout and reserve your theatre seat in the Vijayawada session."
          />

          <div className="mt-8 grid items-center gap-6 md:mt-10 xl:grid-cols-12">
            <div className="grid gap-5 md:grid-cols-3 md:gap-5 xl:col-span-9">
              {PASS_TIERS.map((tier, idx) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <Reveal
                    key={tier.id}
                    delay={idx * 0.06}
                    className={cn(
                      "nvj-bento-card flex flex-col justify-between p-5 sm:p-6",
                      tier.recommended && "border-[#FBC44B]/60 shadow-[0_14px_40px_rgba(251,196,75,0.16)]",
                      isSelected && "ring-2 ring-[#FBC44B]",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-[0.12em]",
                            tier.id === "diamond"
                              ? "bg-linear-to-r from-[#FFE599] to-[#FBC44B] text-[#040D1E]"
                              : tier.id === "gold"
                                ? "border border-[#FBC44B]/50 bg-[#FBC44B]/15 text-[#FBC44B]"
                                : "border border-white/20 bg-white/8 text-slate-200",
                          )}
                        >
                          <Crown className="h-3 w-3" />
                          {tier.name}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">{tier.seatZone}</span>
                      </div>

                      <div className="mt-5 flex items-baseline gap-2">
                        <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                          {tier.price}
                        </span>
                        <span className="text-xs text-slate-400">/ student pass</span>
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
                      itemTitle={`Pleats By Saridha — ${tier.name} Pass (${tier.price})`}
                      description={`Vijayawada Master Class · ${tier.seatZone}`}
                      receipt={`mc_${tier.id}_${Date.now()}`}
                      notes={{
                        pass: tier.name,
                        event: "Vijayawada One-Day Look & Learn Master Class",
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
                      Book {tier.name} Pass <ArrowRight className="h-3.5 w-3.5" />
                    </RazorpayCheckoutButton>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.14} className="flex flex-col items-center justify-center xl:col-span-3">
              <img
                src={saridhaSareePleatsCutoutImg}
                alt="Traditional gold and maroon box pre-pleated bridal saree drape"
                loading="eager"
                decoding="async"
                className="max-h-96 w-auto object-contain drop-shadow-[0_18px_42px_rgba(251,196,75,0.22)] xl:max-h-116"
              />
            </Reveal>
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
                  <p className="text-xs text-emerald-200/90 break-all">
                    Order ID: <span className="font-mono font-semibold text-white">{verifiedReceipt.orderId}</span> · Payment ID:{" "}
                    <span className="font-mono font-semibold text-white">{verifiedReceipt.paymentId}</span>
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

      {/* Curriculum Techniques + Saree Draping Look Showcase */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071B38]/65 py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-330 px-4 md:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="What You Will Learn"
                title="4 Signature"
                accent="Techniques."
                intro="Practical one-day look & learn breakdown designed for working makeup artists, bridal stylists, and aspiring drapers."
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                {CORE_TOPICS.map((topic, idx) => (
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

              <div className="flex flex-wrap gap-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Award className="h-3.5 w-3.5 text-[#FBC44B]" /> Participation Certificate
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC44B]/30 bg-[#FBC44B]/10 px-3 py-1 text-[#FFE599]">
                  <Camera className="h-3.5 w-3.5 text-[#FBC44B]" /> Photography With Saridha Mam
                </span>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-4 lg:col-span-6">
              <Reveal className="frame-gold">
                <img
                  src={masterclassLookGoldImg}
                  alt="Gold silk saree bridal box pre-pleating showcase look"
                  loading="eager"
                  decoding="async"
                  className="aspect-3/5 w-full object-cover object-[center_12%]"
                />
              </Reveal>
              <Reveal delay={0.08} className="frame-gold mt-5 sm:mt-8">
                <img
                  src={masterclassLookOrangeImg}
                  alt="Traditional pattu saree puffy pleats and bridal styling look"
                  loading="eager"
                  decoding="async"
                  className="aspect-3/5 w-full object-cover object-[center_12%]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Payment & Seat Confirmation Steps */}
      <section id="payment" className="relative scroll-mt-24 overflow-hidden bg-transparent py-10 md:py-16">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 md:px-6">
          <Reveal className="nvj-bento-card p-5 sm:p-8 md:p-10">
            <div className="text-center">
              <span className="nvj-pill-eyebrow px-3 py-1 text-[10px] sm:px-4.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FBC44B]" />
                Registration &amp; Payment
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.03em] text-white sm:text-3xl">
                Confirm your <span className="text-gold-gradient">{selectedTier.name} ({selectedTier.price})</span> seat
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Pay online via Razorpay Checkout for instant order verification, or transfer via PhonePe / Google Pay below.
              </p>
            </div>

            {/* Quick Student Prefill + Instant Razorpay Button */}
            <div className="mt-6 rounded-xl border border-[#FBC44B]/30 bg-[#040D1E]/75 p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="mc-name" className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Student Name (Optional for Prefill)
                  </label>
                  <input
                    id="mc-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mc-phone" className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Phone Number
                  </label>
                  <input
                    id="mc-phone"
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
                  {PASS_TIERS.map((t) => (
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
                  itemTitle={`Pleats By Saridha — ${selectedTier.name} Pass (${selectedTier.price})`}
                  description={`Vijayawada Master Class · ${selectedTier.seatZone}`}
                  receipt={`mc_${selectedTier.id}_${Date.now()}`}
                  notes={{
                    pass: selectedTier.name,
                    event: "Vijayawada One-Day Look & Learn Master Class",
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
                  Selected pass: <span className="font-semibold text-[#FFE599]">{selectedTier.name} ({selectedTier.price})</span>. Full payment confirms your seat.
                </p>
              </div>

              {/* 4 Required Confirmation Items */}
              <div className="rounded-xl border border-white/12 bg-[#040D1E]/75 p-4 sm:p-5">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                  After Payment, Share These 4 Details:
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
              <Button asChild variant="goldOutline" size="xl" className="h-11 text-xs md:h-12 md:text-[13px]">
                <a href={whatsappBookingHref} target="_blank" rel="noopener noreferrer">
                  Send Confirmation on WhatsApp
                </a>
              </Button>
              <Button asChild variant="goldOutline" size="xl" className="h-11 text-xs md:h-12 md:text-[13px]">
                <a href={telLink(`+91${upiPhone}`)}>
                  <Phone className="h-4 w-4" /> Call {upiPhone} / {altPhone}
                </a>
              </Button>
              <Link
                to="/classes"
                className="text-center font-display text-xs font-bold uppercase tracking-[0.12em] text-slate-300 underline-offset-4 hover:text-[#FBC44B] hover:underline sm:ml-2"
              >
                Explore All Courses
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fixed Bottom Seat Booking Bar (hidden once footer enters viewport) */}
      <div
        aria-hidden={footerVisible}
        className={cn(
          "fixed inset-x-0 bottom-20 z-30 border-t border-[#FBC44B]/60 bg-[#040D1E]/92 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 md:px-6 lg:bottom-0",
          footerVisible && "pointer-events-none translate-y-full opacity-0",
        )}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-extrabold tracking-[0.02em] text-white sm:text-base">
              Vijayawada
            </p>
            <p className="text-[11px] text-slate-300 sm:text-xs">
              24 seats left · Early bird ₹499
            </p>
          </div>

          <div className="relative inline-block">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-1.5 -top-1.5 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-rose-600 shadow-sm"
            >
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
            </span>
            <a
              href="#tiers"
              className="nvj-book-shine inline-flex items-center justify-center rounded-lg bg-linear-to-r from-[#FFE599] via-[#FBC44B] to-[#E5A93B] px-5 py-2.5 font-display text-xs font-extrabold tracking-[0.04em] text-[#040D1E] shadow-[0_6px_20px_rgba(251,196,75,0.4)] transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-sm"
            >
              Book My Seat
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
