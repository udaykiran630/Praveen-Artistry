import { createFileRoute } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/site/InstagramIcon";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { STUDIO_PHONE, telLink, whatsappLink } from "@/lib/brand";
import { cn } from "@/lib/utils";

type EnquiryRow = Database["public"]["Tables"]["enquiries"]["Row"];
type RegistrationRow = Database["public"]["Tables"]["registrations"]["Row"];

type LeadTab = "all" | "enquiries" | "registrations";
type LeadStatusFilter = "all" | "new" | "contacted" | "confirmed" | "closed";

interface UnifiedLead {
  kind: "enquiry" | "registration";
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  details: string;
  status: string;
  createdAt: string;
  paymentStatus?: string;
  amountPaid?: number | null;
  razorpayPaymentId?: string | null;
}

const LEAD_STATUS_OPTIONS = ["new", "contacted", "confirmed", "closed"] as const;

export const Route = createFileRoute("/studio-leads")({
  head: () => ({
    meta: [
      { title: "Studio Leads Portal — Praveen Artistry" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: StudioLeadsAdminPage,
});

function formatCsvCell(value: string | number | null | undefined): string {
  const s = String(value ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

function StudioLeadsAdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRow[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [tab, setTab] = useState<LeadTab>("all");
  const [statusFilter, setStatusFilter] = useState<LeadStatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Manual quick-add lead form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [manualTopic, setManualTopic] = useState("");
  const [manualMessage, setManualMessage] = useState("");
  const [addingLead, setAddingLead] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoadingLeads(true);
    setLoadError(null);
    try {
      const [enqRes, regRes] = await Promise.all([
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("registrations").select("*").order("created_at", { ascending: false }),
      ]);

      if (enqRes.error || regRes.error) {
        const msg =
          enqRes.error?.message ||
          regRes.error?.message ||
          "Unable to read leads from database. Verify this account has the admin role in Supabase.";
        setLoadError(msg);
      }

      setEnquiries(enqRes.data ?? []);
      setRegistrations(regRes.data ?? []);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to fetch studio leads.");
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setAuthChecking(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setAuthChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session) {
      void fetchLeads();
    } else {
      setEnquiries([]);
      setRegistrations([]);
    }
  }, [session, fetchLeads]);

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setAuthError("Enter your admin email and password.");
      return;
    }
    setSigningIn(true);
    setAuthError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setAuthError(error.message);
        return;
      }
      toast.success("Signed in to Studio Leads Portal.");
      setPassword("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.info("Signed out.");
  };

  const handleStatusChange = async (
    kind: "enquiry" | "registration",
    id: string,
    nextStatus: string,
  ) => {
    setUpdatingId(id);
    try {
      const table = kind === "enquiry" ? "enquiries" : "registrations";
      const { error } = await supabase.from(table).update({ status: nextStatus }).eq("id", id);
      if (error) {
        toast.error(error.message);
        return;
      }
      if (kind === "enquiry") {
        setEnquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row)),
        );
      } else {
        setRegistrations((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row)),
        );
      }
      toast.success("Lead status updated.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleManualAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!manualName.trim() || !manualPhone.trim()) {
      toast.error("Name and mobile number are required.");
      return;
    }
    setAddingLead(true);
    try {
      const { error } = await supabase.from("enquiries").insert({
        name: manualName.trim(),
        phone: manualPhone.trim(),
        email: manualEmail.trim() || null,
        topic: manualTopic.trim() || "Walk-in / Manual Lead",
        message: manualMessage.trim() || "Added from Studio Leads Portal",
        status: "new",
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Lead added to store.");
      setManualName("");
      setManualPhone("");
      setManualEmail("");
      setManualTopic("");
      setManualMessage("");
      setShowAddForm(false);
      await fetchLeads();
    } finally {
      setAddingLead(false);
    }
  };

  const unifiedLeads = useMemo<UnifiedLead[]>(() => {
    const mappedEnq: UnifiedLead[] = enquiries.map((e) => ({
      kind: "enquiry",
      id: e.id,
      name: e.name,
      phone: e.phone,
      email: e.email ?? "",
      subject: e.topic || "General Enquiry",
      details: e.message,
      status: e.status || "new",
      createdAt: e.created_at,
    }));

    const mappedReg: UnifiedLead[] = registrations.map((r) => ({
      kind: "registration",
      id: r.id,
      name: r.full_name,
      phone: r.mobile,
      email: r.email,
      subject: r.course_title || "Course / Workshop Registration",
      details: [r.preferred_batch, r.experience, r.message].filter(Boolean).join(" · ") || "—",
      status: r.status || "new",
      createdAt: r.created_at,
      paymentStatus: r.payment_status,
      amountPaid: r.amount_paid ?? r.amount_due,
      razorpayPaymentId: r.razorpay_payment_id,
    }));

    return [...mappedEnq, ...mappedReg].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [enquiries, registrations]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return unifiedLeads.filter((item) => {
      if (tab === "enquiries" && item.kind !== "enquiry") return false;
      if (tab === "registrations" && item.kind !== "registration") return false;
      if (statusFilter !== "all" && item.status.toLowerCase() !== statusFilter) return false;
      if (!q) return true;
      return [item.name, item.phone, item.email, item.subject, item.details, item.razorpayPaymentId]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [unifiedLeads, tab, statusFilter, searchQuery]);

  const exportCsv = () => {
    const header = [
      "Type",
      "Created At",
      "Name",
      "Phone",
      "Email",
      "Course / Topic",
      "Details",
      "Status",
      "Payment Status",
      "Amount (INR)",
      "Razorpay Payment ID",
    ];
    const rows = filteredLeads.map((l) => [
      formatCsvCell(l.kind),
      formatCsvCell(l.createdAt),
      formatCsvCell(l.name),
      formatCsvCell(l.phone),
      formatCsvCell(l.email),
      formatCsvCell(l.subject),
      formatCsvCell(l.details),
      formatCsvCell(l.status),
      formatCsvCell(l.paymentStatus ?? ""),
      formatCsvCell(l.amountPaid ?? ""),
      formatCsvCell(l.razorpayPaymentId ?? ""),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `praveen-artistry-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const paidCount = registrations.filter((r) => r.payment_status === "paid").length;
  const newCount = unifiedLeads.filter((l) => l.status === "new").length;

  if (authChecking) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center px-4">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Loader2 className="h-5 w-5 animate-spin text-[#FBC44B]" />
          Checking admin session...
        </div>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-14">
        <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
        <div className="nvj-bento-card relative z-10 w-full max-w-md border-[#FBC44B]/40 p-6 sm:p-8">
          <div className="text-center">
            <span className="nvj-pill-eyebrow px-3.5 py-1 text-[10px]">
              <Lock className="h-3 w-3 text-[#FBC44B]" />
              Restricted Access · Direct Link Only
            </span>
            <h1 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-white sm:text-3xl">
              Studio Leads <span className="text-gold-gradient">Login</span>
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Sign in with your Supabase admin credentials to view student enquiries, course
              registrations, and workshop Razorpay bookings.
            </p>
          </div>

          <form onSubmit={(e) => void handleSignIn(e)} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@praveenartistry.in"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071B38] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-display text-[11px] font-bold uppercase tracking-wider text-slate-300"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-md border border-white/15 bg-[#071B38] px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#FBC44B]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-md border border-rose-500/40 bg-rose-950/50 px-3 py-2 text-xs text-rose-200"
              >
                {authError}
              </p>
            )}

            <Button
              type="submit"
              variant="gold"
              size="xl"
              disabled={signingIn}
              className="w-full"
            >
              {signingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" /> Sign In to Lead Store
                </>
              )}
            </Button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[85vh] overflow-hidden py-10 md:py-14">
      <div aria-hidden className="nvj-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-330 space-y-6 px-4 md:px-6">
        {/* Top Bar */}
        <div className="nvj-bento-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <span className="nvj-pill-eyebrow px-3 py-1 text-[10px]">
              <ShieldCheck className="h-3 w-3 text-[#FBC44B]" />
              Hidden Admin Lead Store
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[0.03em] text-white sm:text-3xl">
              Praveen Artistry <span className="text-gold-gradient">Leads</span>
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Signed in as <span className="font-semibold text-white">{session.user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="goldOutline"
              size="sm"
              onClick={() => setShowAddForm((v) => !v)}
            >
              <Plus className="h-3.5 w-3.5" /> Add Lead
            </Button>
            <Button
              type="button"
              variant="goldOutline"
              size="sm"
              onClick={() => void fetchLeads()}
              disabled={loadingLeads}
            >
              <RefreshCw className={cn("h-3.5 w-3.5", loadingLeads && "animate-spin")} />
              Refresh
            </Button>
            <Button
              type="button"
              variant="gold"
              size="sm"
              onClick={exportCsv}
              disabled={filteredLeads.length === 0}
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </Button>
            <Button type="button" variant="goldOutline" size="sm" onClick={() => void handleSignOut()}>
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="nvj-bento-card p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Leads
            </p>
            <p className="mt-1.5 font-display text-3xl font-extrabold text-white">
              {unifiedLeads.length}
            </p>
          </div>
          <div className="nvj-bento-card p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Enquiries
            </p>
            <p className="mt-1.5 font-display text-3xl font-extrabold text-[#FBC44B]">
              {enquiries.length}
            </p>
          </div>
          <div className="nvj-bento-card p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Registrations
            </p>
            <p className="mt-1.5 font-display text-3xl font-extrabold text-sky-300">
              {registrations.length}
            </p>
          </div>
          <div className="nvj-bento-card p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              New / Paid Online
            </p>
            <p className="mt-1.5 font-display text-3xl font-extrabold text-emerald-400">
              {newCount} / {paidCount}
            </p>
          </div>
        </div>

        {/* Manual Quick-Add Drawer */}
        {showAddForm && (
          <form
            onSubmit={(e) => void handleManualAdd(e)}
            className="nvj-bento-card space-y-4 border-[#FBC44B]/40 p-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-[#FBC44B]">
                Log New Studio Lead
              </p>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                required
                value={manualName}
                onChange={(e) => setManualName(e.target.value)}
                placeholder="Student / Client Name *"
                className="rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
              <input
                type="tel"
                required
                value={manualPhone}
                onChange={(e) => setManualPhone(e.target.value)}
                placeholder="Phone / WhatsApp *"
                className="rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
              <input
                type="email"
                value={manualEmail}
                onChange={(e) => setManualEmail(e.target.value)}
                placeholder="Email (optional)"
                className="rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
              <input
                type="text"
                value={manualTopic}
                onChange={(e) => setManualTopic(e.target.value)}
                placeholder="Course / Workshop"
                className="rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={manualMessage}
                onChange={(e) => setManualMessage(e.target.value)}
                placeholder="Notes or message"
                className="flex-1 rounded-md border border-white/15 bg-[#071B38] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none"
              />
              <Button type="submit" variant="gold" disabled={addingLead}>
                {addingLead ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Lead"}
              </Button>
            </div>
          </form>
        )}

        {loadError && (
          <div
            role="alert"
            className="rounded-xl border border-amber-500/40 bg-amber-950/40 p-4 text-xs text-amber-200 sm:text-sm"
          >
            {loadError}
          </div>
        )}

        {/* Filters */}
        <div className="nvj-bento-card flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${unifiedLeads.length})` },
                { id: "enquiries", label: `Enquiries (${enquiries.length})` },
                { id: "registrations", label: `Registrations (${registrations.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition-all",
                  tab === t.id
                    ? "border-[#FBC44B] bg-[#FBC44B] text-[#040D1E]"
                    : "border-white/15 bg-white/5 text-slate-300 hover:border-[#FBC44B]/50",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, course..."
                className="w-56 rounded-full border border-white/15 bg-[#071B38] py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#FBC44B] focus:outline-none sm:w-64"
              />
            </div>

            <select
              aria-label="Filter lead status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LeadStatusFilter)}
              className="rounded-full border border-white/15 bg-[#071B38] px-3 py-1.5 text-xs text-white focus:border-[#FBC44B] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              {LEAD_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Leads List */}
        {loadingLeads ? (
          <div className="nvj-bento-card flex items-center justify-center p-12 text-sm text-slate-300">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#FBC44B]" /> Loading stored leads...
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="nvj-bento-card p-10 text-center text-sm text-slate-400">
            <Users className="mx-auto mb-3 h-7 w-7 text-slate-500" />
            No leads match your current filters.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLeads.map((lead) => (
              <article
                key={`${lead.kind}-${lead.id}`}
                className="nvj-bento-card flex flex-col justify-between gap-4 p-4 sm:p-5 lg:flex-row lg:items-center"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider",
                        lead.kind === "registration"
                          ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                          : "bg-[#FBC44B]/15 text-[#FBC44B] border border-[#FBC44B]/40",
                      )}
                    >
                      {lead.kind}
                    </span>
                    <h2 className="font-display text-base font-bold text-white">{lead.name}</h2>
                    {lead.paymentStatus === "paid" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Paid ₹{lead.amountPaid ?? 0}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400">
                      {new Date(lead.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#FFE599]">{lead.subject}</p>
                  <p className="text-xs leading-relaxed text-slate-300">{lead.details}</p>

                  {lead.razorpayPaymentId && (
                    <p className="font-mono text-[11px] text-emerald-300">
                      Razorpay Payment ID: {lead.razorpayPaymentId}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-300">
                    <a
                      href={telLink(lead.phone || STUDIO_PHONE)}
                      className="inline-flex items-center gap-1 hover:text-[#FBC44B]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FBC44B]" /> {lead.phone}
                    </a>
                    {lead.email && (
                      <a
                        href={`mailto:${lead.email}`}
                        className="inline-flex items-center gap-1 hover:text-[#FBC44B]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#FBC44B]" /> {lead.email}
                      </a>
                    )}
                    <a
                      href={whatsappLink(
                        lead.phone,
                        `Hello ${lead.name}, thank you for reaching out to Praveen Artistry regarding ${lead.subject}!`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp Follow-Up
                    </a>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <select
                    aria-label={`Status for ${lead.name}`}
                    disabled={updatingId === lead.id}
                    value={lead.status}
                    onChange={(e) => void handleStatusChange(lead.kind, lead.id, e.target.value)}
                    className="rounded-md border border-white/15 bg-[#071B38] px-3 py-1.5 font-display text-xs font-bold uppercase text-white focus:border-[#FBC44B] focus:outline-none"
                  >
                    {LEAD_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
