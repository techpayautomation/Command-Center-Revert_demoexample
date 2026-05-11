import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import {
  Mail, Linkedin, MessageSquare, Video, FileText, ArrowRight,
  Sparkles, Play, CheckCircle2, Clock, Send, RefreshCw, Edit3,
  ChevronRight, BarChart3, Users, MousePointerClick, MessageCircle,
  Loader2, AlertCircle, Zap, X, Phone, Calendar, ExternalLink,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─── Types ─── */
interface Lead { id: string; company: string; contact: string; oem: string; dealSize: number; bantPct: number; }
type StepStatus = "draft" | "generating" | "generated" | "approved" | "sending" | "sent";
interface EmailStep {
  id: number; day: number; name: string; subject: string;
  preview: string; fullContent: string; status: StepStatus;
  openRate?: number; clickRate?: number; replies?: number;
}

/* ─── Email Content Library ─── */
const BASE_STEPS: Omit<EmailStep, "status">[] = [
  {
    id: 1, day: 1,
    name: "Introduction & Value Prop",
    subject: "Modernising enterprise infrastructure with Reddington + Cisco",
    preview: "We help organisations like yours reduce network complexity and cut costs...",
    fullContent: `Dear [First Name],

I hope this message finds you well. My name is Alex Chen, and I lead partnerships at Reddington — Australia's leading Cisco, AWS, and HPE alliance partner.

I wanted to reach out personally because, based on your recent interaction with our AI sales advisor, I believe Reddington can help [Company] achieve significant results in your infrastructure modernisation journey.

Here's what we're seeing with similar organisations right now:

• 35–45% reduction in WAN costs through Cisco SD-WAN migration
• 60% faster cloud workload deployment on AWS managed services  
• 40% improvement in compute utilisation with HPE GreenLake

We've recently completed a major transformation for Telstra Enterprise — I'd love to share the playbook with you.

Would you be open to a brief 20-minute conversation this week?

Best regards,
Alex Chen
Head of Strategic Partnerships — Reddington
📞 +61 2 8001 4500`,
  },
  {
    id: 2, day: 3,
    name: "Customer Success Story",
    subject: "How BHP cut WAN costs by 42% — the Reddington playbook",
    preview: "Here's a real-world case study from a company in your industry...",
    fullContent: `Dear [First Name],

Following up on my previous note — I wanted to share a case study I think will resonate with [Company].

**BHP Billiton: 42% WAN Cost Reduction in 9 Months**

Challenge: BHP operated 18 remote mining sites across Western Australia with aging MPLS circuits costing $4.2M/year. Latency issues were impacting operational technology systems.

Solution: Reddington deployed Cisco SD-WAN with direct internet breakout, integrated Umbrella for security, and migrated critical applications to AWS.

Results:
• $1.8M annual WAN savings (42% reduction)
• 68ms average latency improvement across sites  
• Zero security incidents post-deployment
• Full ROI achieved in 7 months

We designed, deployed, and managed the entire transformation — BHP's team had minimal disruption throughout.

I've attached the full case study. Happy to walk you through the architecture if that would be helpful.

Warm regards,
Alex Chen | Reddington`,
  },
  {
    id: 3, day: 7,
    name: "Personalised ROI Estimate",
    subject: "Your custom ROI projection: [Company] + Reddington",
    preview: "Based on your profile, here's what infrastructure modernisation could deliver...",
    fullContent: `Dear [First Name],

Our solutions team has put together a preliminary ROI model based on what we know about [Company]'s profile and typical organisations of your size in your sector.

**Indicative ROI Projection — [Company]**

Scenario: Cisco SD-WAN + AWS Cloud Migration (12-month program)

Investment: $[Budget Range]
Projected Savings (Year 1):
  › Network infrastructure: $XXX,000
  › Operational efficiency: $XXX,000
  › Reduced downtime: $XXX,000

Projected Revenue Impact:
  › Faster time-to-market: +8–12%
  › Improved customer experience: +15% NPS
  
Estimated Payback Period: 8–11 months
3-Year ROI: 280–340%

These are conservative estimates. We'd sharpen them significantly once we understand your current environment in more detail.

Would a 30-minute discovery session make sense this week?

Alex Chen | Reddington Strategic Partnerships`,
  },
  {
    id: 4, day: 12,
    name: "Live Demo Invitation",
    subject: "Reserve your spot: Cisco SD-WAN live demo (30 minutes)",
    preview: "See a live demonstration of the exact solution we'd recommend for your environment...",
    fullContent: `Dear [First Name],

I'd like to invite you to an exclusive live demonstration tailored specifically for [Company].

**What You'll See:**
• Cisco SD-WAN dashboard — real-time visibility across all sites
• AWS integration for cloud-first workloads
• Zero-touch provisioning for remote site deployment
• Security posture with Cisco Umbrella + SecureX

**Session Details:**
📅 Format: 30-minute live demo + Q&A
👥 Audience: You + any technical stakeholders
🖥️ Platform: Zoom (link provided on booking)
🎯 Tailored to: [Company]'s specific environment

This is not a generic vendor pitch. Our team will configure the demo environment to reflect your actual use case before the session.

[→ Book Your Preferred Slot]
https://calendly.com/reddington/ciscodemo

Sessions fill quickly — I'd recommend securing your spot in the next few days.

Looking forward to it,
Alex Chen | Reddington`,
  },
  {
    id: 5, day: 18,
    name: "Executive Escalation",
    subject: "A personal note from our CEO — for [First Name]",
    preview: "Our CEO wanted to reach out directly given the scale of opportunity we've identified...",
    fullContent: `Dear [First Name],

My name is Sarah Reddington, CEO of Reddington. Alex Chen from our partnerships team has shared the details of our conversations with [Company], and I wanted to reach out personally.

The opportunity we've identified for [Company] is significant — and I believe we're uniquely positioned to help you get there faster than any other partner in Australia.

What sets Reddington apart:
• We are a Diamond Cisco Partner, AWS Premier Partner, and HPE Platinum Partner — one of only three organisations in ANZ with all three elite certifications.
• We have delivered 340+ enterprise transformations since 2018, with a 97% customer satisfaction score.
• We offer a 90-day value guarantee — if you don't see measurable ROI in 90 days, we work for free until you do.

I'd love to host you and your leadership team for an executive briefing at our Sydney Briefing Centre — no obligation, just a candid conversation about your strategic direction and where we might help.

Would Thursday or Friday next week work?

Warm regards,
Sarah Reddington
CEO, Reddington | sarah@reddington.com.au | +61 2 8001 4501`,
  },
];

const STEP_ICONS = [Mail, Mail, BarChart3, Play, Zap];

const OEM_COLORS: Record<string, string> = {
  Cisco: "text-sky-600 bg-sky-50 border-sky-200",
  AWS:   "text-amber-600 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-600 bg-emerald-50 border-emerald-200",
  Direct:"text-violet-600 bg-violet-50 border-violet-200",
};

const fmt = (n: number) =>
  n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

const STATUS_META: Record<StepStatus, { label: string; color: string }> = {
  draft:      { label: "Draft",      color: "text-slate-500 bg-slate-50 border-slate-200"     },
  generating: { label: "Generating", color: "text-violet-500 bg-violet-50 border-violet-200"  },
  generated:  { label: "Generated",  color: "text-sky-600 bg-sky-50 border-sky-200"           },
  approved:   { label: "Approved",   color: "text-emerald-600 bg-emerald-50 border-emerald-200"},
  sending:    { label: "Sending…",   color: "text-amber-600 bg-amber-50 border-amber-200"     },
  sent:       { label: "Sent",       color: "text-emerald-700 bg-emerald-50 border-emerald-200"},
};

const CHANNELS = [
  { id: "email",   label: "Email Campaign",    icon: Mail,           available: true  },
  { id: "linkedin",label: "LinkedIn Sequence", icon: Linkedin,       available: false },
  { id: "sms",     label: "SMS Nurture",       icon: MessageSquare,  available: false },
  { id: "webinar", label: "Webinar Invite",    icon: Video,          available: false },
  { id: "content", label: "Content Download",  icon: FileText,       available: false },
];

/* ─── Booking Modal ─── */
const SLOTS = [
  { label: "Today",     time: "3:00 PM AEST",  date: "Mon 12 May"  },
  { label: "Tomorrow",  time: "10:00 AM AEST", date: "Tue 13 May"  },
  { label: "Tomorrow",  time: "2:00 PM AEST",  date: "Tue 13 May"  },
  { label: "Wednesday", time: "11:00 AM AEST", date: "Wed 14 May"  },
];

function BookingModal({ lead, onClose, onBooked }: { lead: { company: string; contact: string } | null; onClose: () => void; onBooked: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  if (!lead) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(17,24,39,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
        {!confirmed ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#6B4EFF]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Book Discovery Call</h3>
                <p className="text-xs text-[#6B7280]">{lead.contact} · {lead.company}</p>
              </div>
              <button onClick={onClose} className="ml-auto"><X className="w-4 h-4 text-[#9CA3AF]" /></button>
            </div>
            <p className="text-xs text-[#6B7280] mb-3">AIDA Sales AI will join the call and handle the full discovery conversation. Select a time slot:</p>
            <div className="space-y-2 mb-4">
              {SLOTS.map((s, i) => (
                <button key={i} onClick={() => setSelected(i)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 text-sm transition-all ${selected === i ? "border-[#6B4EFF] bg-[#EEE9FF]" : "border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
                  <span className="font-semibold text-[#111827]">{s.label} — {s.time}</span>
                  <span className="text-[11px] text-[#9CA3AF]">{s.date}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl hover:border-[#9CA3AF] transition-all">Cancel</button>
              <button disabled={selected === null} onClick={() => setConfirmed(true)}
                className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                Confirm Booking
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-500" />
            </div>
            <h3 className="text-base font-bold text-[#111827] mb-1">Call Booked!</h3>
            <p className="text-sm text-[#6B7280] mb-1">
              {selected !== null && `${SLOTS[selected].label}, ${SLOTS[selected].date} at ${SLOTS[selected].time}`}
            </p>
            <p className="text-xs text-[#9CA3AF] mb-5">AIDA Sales AI will call {lead.contact} and conduct the full discovery session. You'll receive a transcript and insights after the call.</p>
            <div className="flex gap-2">
              <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Close</button>
              <button onClick={onBooked} className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] flex items-center justify-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5" /> View AI Calls
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function NurturePage() {
  const [, navigate] = useLocation();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [campaignName, setCampaignName] = useState("Q2 Enterprise Nurture Sequence");
  const [channel, setChannel] = useState("email");
  const [steps, setSteps] = useState<EmailStep[]>(BASE_STEPS.map(s => ({ ...s, status: "draft" })));
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [runPhase, setRunPhase] = useState<"idle" | "running" | "done">("idle");
  const [results, setResults] = useState<{ leads: { company: string; opened: boolean; clicked: boolean; replied: boolean }[] }>({ leads: [] });
  const [bookingLead, setBookingLead] = useState<{ company: string; contact: string } | null>(null);
  const runTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("aida-nurture-leads");
      if (raw) setLeads(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  /* Generate content for a step */
  const generateContent = (stepId: number) => {
    setSteps(prev => prev.map(s => s.id === stepId ? { ...s, status: "generating" } : s));
    setActiveStep(stepId);
    setTimeout(() => {
      setSteps(prev => prev.map(s => s.id === stepId ? { ...s, status: "generated" } : s));
    }, 1400);
  };

  const approveStep = (stepId: number) => {
    setSteps(prev => prev.map(s => s.id === stepId ? { ...s, status: "approved" } : s));
  };

  /* Run campaign simulation */
  const runCampaign = () => {
    if (runPhase !== "idle") return;
    // Approve any un-approved steps first
    setSteps(prev => prev.map(s => s.status === "draft" || s.status === "generated" ? { ...s, status: "approved" } : s));
    setRunPhase("running");
    setActiveStep(null);

    const delays = [600, 1400, 2200, 3000, 3800];
    const rates  = [
      { openRate: 68, clickRate: 34, replies: Math.max(1, Math.round(leads.length * 0.6)) },
      { openRate: 54, clickRate: 28, replies: Math.max(1, Math.round(leads.length * 0.5)) },
      { openRate: 61, clickRate: 41, replies: Math.max(1, Math.round(leads.length * 0.4)) },
      { openRate: 49, clickRate: 52, replies: Math.max(1, Math.round(leads.length * 0.35)) },
      { openRate: 43, clickRate: 29, replies: Math.max(1, Math.round(leads.length * 0.3)) },
    ];

    BASE_STEPS.forEach((_, i) => {
      const t1 = setTimeout(() => {
        setSteps(prev => prev.map(s => s.id === i + 1 ? { ...s, status: "sending" } : s));
      }, delays[i]);
      const t2 = setTimeout(() => {
        setSteps(prev => prev.map(s => s.id === i + 1 ? { ...s, status: "sent", ...rates[i] } : s));
      }, delays[i] + 700);
      runTimers.current.push(t1, t2);
    });

    setTimeout(() => {
      setRunPhase("done");
      setResults({
        leads: leads.map((l, idx) => ({
          company: l.company,
          opened:  true,
          clicked: idx % 3 !== 2,
          replied: idx % 4 === 0,
        })),
      });
    }, delays[4] + 1000);
  };

  const resetCampaign = () => {
    runTimers.current.forEach(clearTimeout);
    setSteps(BASE_STEPS.map(s => ({ ...s, status: "draft" })));
    setRunPhase("idle");
    setResults({ leads: [] });
    setActiveStep(null);
  };

  const activeStepData = activeStep != null ? steps.find(s => s.id === activeStep) : null;
  const allApproved    = steps.every(s => s.status === "approved" || s.status === "sent" || s.status === "sending");
  const sentCount      = steps.filter(s => s.status === "sent").length;

  return (
    <DashboardLayout title="Nurture">
      <BookingModal
        lead={bookingLead}
        onClose={() => setBookingLead(null)}
        onBooked={() => { setBookingLead(null); navigate("/calls"); }}
      />
      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* ── Header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-[#111827]">Nurture Campaign Builder</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              {leads.length > 0 ? `${leads.length} lead${leads.length !== 1 ? "s" : ""} queued for nurturing` : "No leads queued — go to Deals to select leads"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {runPhase === "done" && (
              <button onClick={resetCampaign} className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] bg-white px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-all">
                <RefreshCw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
            {runPhase === "idle" && (
              <button
                onClick={runCampaign}
                disabled={leads.length === 0}
                className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all shadow-md hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Zap className="w-4 h-4" /> Run Campaign Automatically
              </button>
            )}
            {runPhase === "running" && (
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold px-5 py-2.5 rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin" /> Running… {sentCount}/{steps.length} sent
              </div>
            )}
            {runPhase === "done" && (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold px-5 py-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4" /> Campaign Complete
              </div>
            )}
          </div>
        </div>

        {/* ── Campaign name ── */}
        <div className="flex items-center gap-3">
          <Edit3 className="w-4 h-4 text-[#9CA3AF] flex-shrink-0" />
          <input
            value={campaignName}
            onChange={e => setCampaignName(e.target.value)}
            className="text-base font-bold text-[#111827] bg-transparent border-b border-dashed border-[#E2E4EA] focus:border-[#6B4EFF] focus:outline-none pb-0.5 flex-1 max-w-md"
          />
        </div>

        {/* ── Leads strip ── */}
        {leads.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-[#9CA3AF] mr-1">
              <Users className="w-3.5 h-3.5 inline mr-1" />Leads:
            </span>
            {leads.map(l => (
              <div key={l.id} className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${OEM_COLORS[l.oem] ?? "text-slate-600 bg-slate-50 border-slate-200"}`}>
                {l.company}
                <span className="opacity-60">·</span>
                <span className="font-normal">{fmt(l.dealSize)}</span>
              </div>
            ))}
          </div>
        )}

        {/* ── Channel Tabs ── */}
        <div className="flex items-center gap-2 flex-wrap border-b border-[#E2E4EA] pb-4">
          {CHANNELS.map(c => (
            <button
              key={c.id}
              onClick={() => c.available && setChannel(c.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border relative ${
                c.available
                  ? channel === c.id
                    ? "bg-[#6B4EFF] text-white border-[#6B4EFF] shadow-md"
                    : "bg-white text-[#374151] border-[#E2E4EA] hover:border-[#6B4EFF]/40"
                  : "bg-[#F5F6FA] text-[#C4C9D4] border-[#F0F1F5] cursor-default"
              }`}
            >
              <c.icon className="w-3.5 h-3.5" />
              {c.label}
              {!c.available && (
                <span className="text-[9px] font-bold bg-[#E2E4EA] text-[#9CA3AF] px-1.5 py-0.5 rounded-full ml-0.5">
                  Soon
                </span>
              )}
            </button>
          ))}
        </div>

        {channel === "email" && (
          <>
            {/* ── Email Flow ── */}
            <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-[#111827]">Email Sequence Flow</h3>
                  <p className="text-xs text-[#9CA3AF]">5-touch automated sequence · click any step to generate &amp; preview content</p>
                </div>
                {!allApproved && runPhase === "idle" && (
                  <button
                    onClick={() => BASE_STEPS.forEach(s => {
                      if (steps.find(st => st.id === s.id)?.status === "draft") generateContent(s.id);
                    })}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#6B4EFF] border border-[#6B4EFF]/30 bg-[#EEE9FF] px-3 py-1.5 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Generate All
                  </button>
                )}
              </div>

              {/* Flow steps */}
              <div className="overflow-x-auto">
                <div className="flex items-stretch gap-0 min-w-max">
                  {steps.map((step, i) => {
                    const StepIcon = STEP_ICONS[i];
                    const meta = STATUS_META[step.status];
                    const isActive = activeStep === step.id;
                    return (
                      <div key={step.id} className="flex items-center">
                        <div
                          onClick={() => step.status !== "sending" && setActiveStep(isActive ? null : step.id)}
                          className={`w-44 rounded-2xl border-2 p-3.5 cursor-pointer transition-all ${
                            isActive
                              ? "border-[#6B4EFF] bg-[#EEE9FF] shadow-md"
                              : step.status === "sent"
                              ? "border-emerald-200 bg-emerald-50"
                              : "border-[#E2E4EA] bg-white hover:border-[#6B4EFF]/40"
                          }`}
                        >
                          {/* Day badge */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide">
                              <Clock className="w-3 h-3 inline mr-0.5" />Day {step.day}
                            </span>
                            {step.status === "sent" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                            {step.status === "sending" && <Loader2 className="w-3.5 h-3.5 text-amber-500 animate-spin" />}
                            {step.status === "generating" && <Loader2 className="w-3.5 h-3.5 text-violet-500 animate-spin" />}
                          </div>
                          {/* Icon + name */}
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isActive ? "bg-[#6B4EFF]" : step.status === "sent" ? "bg-emerald-100" : "bg-[#F5F6FA]"}`}>
                            <StepIcon className={`w-4 h-4 ${isActive ? "text-white" : step.status === "sent" ? "text-emerald-600" : "text-[#6B4EFF]"}`} />
                          </div>
                          <p className="text-xs font-bold text-[#111827] mb-1 leading-tight">{step.name}</p>
                          <p className="text-[10px] text-[#9CA3AF] mb-2.5 leading-tight line-clamp-2">{step.subject}</p>
                          {/* Status + action */}
                          <div className="flex flex-col gap-1.5">
                            <span className={`self-start text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.color}`}>
                              {meta.label}
                            </span>
                            {step.status === "sent" && (
                              <div className="text-[10px] text-emerald-600 font-semibold space-y-0.5">
                                <div>{step.openRate}% opened</div>
                                <div>{step.clickRate}% clicked</div>
                              </div>
                            )}
                            {(step.status === "draft") && runPhase === "idle" && (
                              <button
                                onClick={e => { e.stopPropagation(); generateContent(step.id); }}
                                className="text-[10px] font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-1 rounded-lg flex items-center gap-1 hover:bg-[#6B4EFF] hover:text-white transition-all"
                              >
                                <Sparkles className="w-2.5 h-2.5" /> Generate
                              </button>
                            )}
                            {step.status === "generated" && runPhase === "idle" && (
                              <button
                                onClick={e => { e.stopPropagation(); approveStep(step.id); }}
                                className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg flex items-center gap-1 hover:bg-emerald-500 hover:text-white transition-all"
                              >
                                <CheckCircle2 className="w-2.5 h-2.5" /> Approve
                              </button>
                            )}
                          </div>
                        </div>
                        {i < steps.length - 1 && (
                          <div className="flex items-center px-1">
                            <ArrowRight className={`w-5 h-5 ${step.status === "sent" ? "text-emerald-400" : "text-[#C4C9D4]"}`} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── Content Panel ── */}
            {activeStepData && (
              <div className="bg-white border border-[#6B4EFF]/30 rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-[#EEE9FF] px-5 py-3 flex items-center justify-between border-b border-[#6B4EFF]/20">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#6B4EFF]" />
                    <span className="text-sm font-bold text-[#6B4EFF]">
                      {activeStepData.status === "generating" ? "AI is writing your email…" : `Email Preview — Day ${activeStepData.day}: ${activeStepData.name}`}
                    </span>
                  </div>
                  <button onClick={() => setActiveStep(null)}>
                    <X className="w-4 h-4 text-[#9CA3AF] hover:text-[#6B4EFF]" />
                  </button>
                </div>

                {activeStepData.status === "generating" ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <Loader2 className="w-8 h-8 text-[#6B4EFF] animate-spin" />
                    <p className="text-sm font-semibold text-[#9CA3AF]">Generating personalised email content…</p>
                    <div className="flex gap-1">
                      {["Analysing lead profile", "Personalising content", "Applying brand voice"].map((s, i) => (
                        <span key={i} className="text-[10px] bg-[#EEE9FF] text-[#6B4EFF] font-semibold px-2 py-1 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-5">
                    {/* Email headers */}
                    <div className="border border-[#E2E4EA] rounded-xl overflow-hidden mb-4">
                      {[
                        { label: "From",    value: "campaigns@reddington.com.au" },
                        { label: "To",      value: leads.length > 0 ? leads.map(l => l.contact).join(", ") : "[Selected Leads]" },
                        { label: "Subject", value: activeStepData.subject },
                      ].map(row => (
                        <div key={row.label} className="flex items-start gap-3 px-4 py-2.5 border-b border-[#F5F6FA] last:border-0">
                          <span className="text-[11px] font-bold text-[#9CA3AF] w-14 flex-shrink-0 pt-0.5">{row.label}</span>
                          <span className="text-xs text-[#374151]">{row.value}</span>
                        </div>
                      ))}
                    </div>
                    {/* Body */}
                    <div className="bg-[#F5F6FA] rounded-xl p-5 text-sm text-[#374151] leading-relaxed font-mono whitespace-pre-wrap max-h-72 overflow-y-auto">
                      {activeStepData.fullContent}
                    </div>
                    {/* Actions */}
                    <div className="flex items-center gap-3 mt-4">
                      {activeStepData.status !== "approved" && activeStepData.status !== "sent" && (
                        <button
                          onClick={() => approveStep(activeStepData.id)}
                          className="flex items-center gap-2 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#5a3de8] transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve &amp; Save
                        </button>
                      )}
                      {activeStepData.status === "approved" && (
                        <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                        </div>
                      )}
                      <button
                        onClick={() => generateContent(activeStepData.id)}
                        className="flex items-center gap-2 text-[#6B4EFF] bg-[#EEE9FF] text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                      </button>
                      <button className="flex items-center gap-2 text-[#6B7280] border border-[#E2E4EA] bg-white text-xs font-bold px-4 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-all">
                        <Edit3 className="w-3.5 h-3.5" /> Edit Manually
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Results ── */}
            {runPhase === "done" && (
              <div className="space-y-4">
                {/* Aggregate KPIs */}
                <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-[#111827] mb-4">Campaign Results</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: "Emails Sent",     value: `${leads.length * 5}`,  icon: Send,              color: "text-violet-500 bg-violet-50" },
                      { label: "Avg Open Rate",   value: "55%",                   icon: BarChart3,          color: "text-sky-500 bg-sky-50"       },
                      { label: "Avg Click Rate",  value: "37%",                   icon: MousePointerClick,  color: "text-emerald-500 bg-emerald-50"},
                      { label: "Replies Received",value: `${Math.max(1, Math.round(leads.length * 1.5))}`, icon: MessageCircle, color: "text-amber-500 bg-amber-50" },
                    ].map(k => (
                      <div key={k.label} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${k.color}`}>
                          <k.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xl font-black text-[#111827]">{k.value}</p>
                          <p className="text-[11px] text-[#9CA3AF] font-medium">{k.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Per-lead results */}
                {results.leads.length > 0 && (
                  <div className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-[#E2E4EA]">
                      <h3 className="text-sm font-bold text-[#111827]">Lead-Level Outcomes</h3>
                    </div>
                    <table className="w-full">
                      <thead>
                        <tr className="bg-[#F5F6FA]">
                          {["Company", "Emails Received", "Opened", "Clicked", "Replied", "Recommended Action"].map(h => (
                            <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {results.leads.map((l, i) => (
                          <tr key={i} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF]">
                            <td className="px-5 py-3 text-sm font-semibold text-[#111827]">{l.company}</td>
                            <td className="px-5 py-3 text-sm text-[#374151]">5 / 5</td>
                            <td className="px-5 py-3">
                              {l.opened ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <X className="w-4 h-4 text-[#C4C9D4]" />}
                            </td>
                            <td className="px-5 py-3">
                              {l.clicked ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <X className="w-4 h-4 text-[#C4C9D4]" />}
                            </td>
                            <td className="px-5 py-3">
                              {l.replied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <X className="w-4 h-4 text-[#C4C9D4]" />}
                            </td>
                            <td className="px-5 py-3">
                              {l.replied ? (
                                <button
                                  onClick={() => setBookingLead({ company: l.company, contact: leads.find(ld => ld.company === l.company)?.contact ?? l.company })}
                                  className="flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-500 hover:text-white transition-all"
                                >
                                  <Phone className="w-2.5 h-2.5" /> Book Discovery Call
                                </button>
                              ) : (
                                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${l.clicked ? "text-violet-600 bg-violet-50 border-violet-200" : "text-amber-600 bg-amber-50 border-amber-200"}`}>
                                  {l.clicked ? "Send Demo Invite" : "Re-engage Next Quarter"}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {channel !== "email" && (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl py-16 flex flex-col items-center gap-3">
            <AlertCircle className="w-6 h-6 text-[#C4C9D4]" />
            <p className="text-sm font-semibold text-[#9CA3AF]">This channel is coming soon</p>
            <p className="text-xs text-[#C4C9D4]">LinkedIn, SMS, Webinar, and Content Download nurture sequences are in development.</p>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
