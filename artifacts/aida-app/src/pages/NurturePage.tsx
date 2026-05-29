import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import {
  Mail, Linkedin, MessageSquare, Video, FileText, ArrowRight,
  CheckCircle2, Clock, Send, RefreshCw, Edit3,
  BarChart3, Users, MessageCircle,
  Loader2, AlertCircle, Zap, X, Phone, ExternalLink,
  Megaphone, UserPlus, TrendingUp, Calendar, Trash2,
  ChevronDown, ChevronUp, GitBranch, Eye, EyeOff,
  Plus, Sparkles, CalendarDays,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import EventsTab from "./EventsTab";

/* ─────────────────────────── Types ──────────────────────────── */
interface Lead { id: string; company: string; contact: string; oem: string; dealSize: number; bantPct: number; }

type BranchAction  = "none" | "resend_subject" | "skip_to_next" | "switch_channel" | "mark_cold";
type BranchTrigger = "not_opened" | "not_clicked" | "not_replied";

interface BranchRule {
  trigger: BranchTrigger;
  action: BranchAction;
  altSubject?: string;
  channel?: "linkedin" | "sms";
}

interface IdleEmailDraft {
  subject: string;
  body: string;
  generating: boolean;
  generated: boolean;
  expanded: boolean;
  rule: BranchRule;
}

interface RecipientStatus {
  id: string; company: string; contact: string; email: string;
  eligible: boolean; opened: boolean; clicked: boolean; replied: boolean;
}

interface EmailMetrics {
  sent: number; opened: number; openRate: number;
  clicked: number; clickRate: number; replied: number; replyRate: number;
}

interface RunningEmail {
  id: number; name: string; subject: string; preview: string;
  day: number; scheduledDate: string;
  status: "pending" | "sending" | "sent" | "scheduled" | "skipped";
  sentAt?: string; metrics: EmailMetrics;
  recipients: RecipientStatus[]; rule: BranchRule;
}

interface CampaignRecord {
  id: string; name: string; createdAt: string; status: "running" | "completed";
  source: "nurture" | "acquisition"; leadsCount: number; sentEmails: number;
  avgOpenRate: number; avgClickRate: number; replies: number;
  leads: { company: string; contact: string; oem: string }[];
  emailMetrics?: { id: number; name: string; subject: string; day: number; status: "sent"|"skipped"; openRate: number; clickRate: number; replyRate: number; sent: number; }[];
}

/* ───────────────────── Email content ───────────────────────── */
const BASE_EMAILS = [
  { id:1, day:1,  name:"Introduction & Value Prop",  subject:"Modernising enterprise infrastructure with Reddington + Cisco",  preview:"We help organisations like yours reduce network complexity…" },
  { id:2, day:3,  name:"Customer Success Story",     subject:"How BHP cut WAN costs by 42% — the Reddington playbook",        preview:"Here's a case study I think will resonate with your team…" },
  { id:3, day:7,  name:"Personalised ROI Estimate",  subject:"Your custom ROI projection: [Company] + Reddington",            preview:"Our solutions team has built a preliminary ROI model…" },
  { id:4, day:12, name:"Live Demo Invitation",       subject:"Reserve your spot: Cisco SD-WAN live demo (30 minutes)",        preview:"I'd like to invite you to an exclusive live demo…" },
  { id:5, day:18, name:"Executive Escalation",       subject:"A personal note from our CEO — for [First Name]",              preview:"Sarah Reddington, CEO, wanted to reach out directly…" },
];

const GENERATED_BODIES: Record<number, string> = {
  1: `Hi [First Name],

As [Company]'s [Title], you're likely managing growing complexity across your network and security infrastructure.

Reddington has partnered with Cisco to help enterprise organisations modernise infrastructure — reducing WAN costs by an average of 38%, while improving uptime and security posture.

I'd love to show you what we've done for BHP, Nedbank, and Safaricom. Would 15 minutes this week work?

Best regards,
Michael Chen
Enterprise Solutions, Reddington`,

  2: `Hi [First Name],

I wanted to share a case study that might resonate with [Company].

BHP faced the same challenge: fragmented WAN across 40+ sites, spiralling MPLS costs, and slow provisioning cycles. Working with Reddington + Cisco SD-WAN, they:

• Cut WAN costs by 42% in 18 months
• Reduced provisioning time from weeks to hours
• Improved application performance by 3×

I've prepared a similar analysis for [Company]. Shall I send it through?

Best,
Michael Chen`,

  3: `Hi [First Name],

Based on publicly available data about [Company], our solutions team has put together a preliminary ROI model for a Cisco SD-WAN deployment.

Projected outcomes for [Company]:
• Annual savings: $[X]M in WAN costs
• Deployment timeline: 90 days
• Break-even: Month 14

I'd love to walk you through the assumptions. Are you free for a 20-minute call this week?

Best,
Michael Chen`,

  4: `Hi [First Name],

I'd like to personally invite you to an exclusive Cisco SD-WAN live demonstration, tailored for enterprise networks like [Company]'s.

What you'll see:
• Real-time traffic routing across 12 global PoPs
• Zero-touch provisioning for new sites
• AI-driven WAN optimisation in action

30 minutes. No slides. Just a live environment.

Reserve your spot: [BOOKING LINK]

Best,
Michael Chen`,

  5: `Hi [First Name],

I asked our CEO, Sarah Reddington, to reach out directly because [Company] matters to us.

We've invested significantly in building a dedicated practice for organisations like yours across Africa and APAC. The results our clients are seeing — 30–45% cost reduction, dramatically faster provisioning — are genuinely transformational.

Sarah would love to connect, even briefly. Would a 15-minute call with her team make sense?

Warm regards,
Michael Chen
On behalf of Sarah Reddington, CEO`,
};

const DEFAULT_RULES: BranchRule[] = [
  { trigger:"not_opened",  action:"resend_subject", altSubject:"Quick question about [Company]'s network costs" },
  { trigger:"not_opened",  action:"skip_to_next"   },
  { trigger:"not_clicked", action:"switch_channel", channel:"linkedin" },
  { trigger:"not_replied", action:"mark_cold"       },
  { trigger:"not_opened",  action:"none"            },
];

const EMAIL_TEMPLATES = [
  { name:"Introduction & Value Prop",  subject:"Modernising [Company]'s infrastructure with Reddington"      },
  { name:"Customer Success Story",     subject:"How [Peer] cut costs by 40% — the Reddington playbook"      },
  { name:"Personalised ROI Estimate",  subject:"Your custom ROI projection: [Company] + Reddington"         },
  { name:"Live Demo Invitation",       subject:"Reserve your spot: exclusive live demo (30 minutes)"        },
  { name:"Executive Escalation",       subject:"A personal note from our CEO — for [First Name]"            },
  { name:"Follow-up & Resources",      subject:"Resources tailored for [Company]'s digital journey"         },
  { name:"Re-engagement Nudge",        subject:"Still thinking about modernising [Company]'s stack?"        },
  { name:"Case Study Deep Dive",       subject:"How [Industry Peer] solved the same challenge"              },
  { name:"Decision Support",           subject:"Making the case for [Company]'s leadership team"            },
  { name:"Last Chance",                subject:"One last thought on [Company]'s infrastructure costs"       },
];

/* ─────────────── Brief-driven generation helpers ──────────────── */
function parseBriefContext(brief: string, campaignName: string) {
  const text = brief + " " + campaignName;
  const isSDWAN    = /sd-wan|wan|mpls|branch network/i.test(text);
  const isSecurity = /security|xdr|firewall|sase|zero.trust|threat|compliance/i.test(text);
  const isCloud    = /cloud|migration|saas|azure|aws/i.test(text);
  const isCollab   = /webex|collaboration|uc\b|ucaas|meeting/i.test(text);
  const isObs      = /appdynamics|observability|monitoring|apm/i.test(text);
  const is5G       = /5g|private 5g|edge compute/i.test(text);
  const isHCI      = /hyperflex|hci|data centre|datacenter/i.test(text);

  const product = isSDWAN ? "Cisco SD-WAN" : isSecurity ? "Cisco XDR & Secure Firewall" : isCloud ? "Cisco Cloud Networking" : isCollab ? "Cisco Webex" : isObs ? "Cisco AppDynamics" : is5G ? "Cisco Private 5G" : isHCI ? "Cisco HyperFlex HCI" : "Cisco";
  const productShort = isSDWAN ? "SD-WAN" : isSecurity ? "XDR" : isCloud ? "Cloud" : isCollab ? "Webex" : isObs ? "AppDynamics" : is5G ? "Private 5G" : isHCI ? "HyperFlex" : "Cisco";
  const pain = isSDWAN ? "rising MPLS costs and WAN complexity" : isSecurity ? "fragmented security tools and compliance gaps" : isCloud ? "cloud migration complexity and shadow IT" : isCollab ? "communication silos and collaboration costs" : isObs ? "application performance blind spots" : is5G ? "connectivity gaps across distributed sites" : isHCI ? "data centre capacity constraints" : "network and infrastructure complexity";
  const benefit = isSDWAN ? "reduce WAN costs by 35–45%" : isSecurity ? "unify threat detection and response across the estate" : isCloud ? "accelerate cloud adoption at scale" : isCollab ? "consolidate communications enterprise-wide" : isObs ? "gain full-stack application visibility" : is5G ? "enable private 5G across all sites" : isHCI ? "expand data centre capacity without capex spikes" : "modernise your infrastructure";
  const audience = /ciso|security director/i.test(text) ? "CISO" : /cio\b/i.test(text) ? "CIO" : /cto\b/i.test(text) ? "CTO" : /procurement/i.test(text) ? "Procurement Lead" : "IT leadership";
  const peer = /bank|financial|nedbank|absa|standard/i.test(text) ? "a leading African bank" : /telco|telec|mtn|vodacom|safar/i.test(text) ? "a top African telco" : /mining|energy|bhp/i.test(text) ? "a major mining enterprise" : /health/i.test(text) ? "a leading healthcare group" : "a Fortune 500 peer";
  const briefSnippet = brief.slice(0, 120).replace(/\n/g, " ").trim();
  return { product, productShort, pain, benefit, audience, peer, briefSnippet };
}

function buildSequenceFromBrief(cfg: { name: string; numEmails: number; freqDays: number; brief: string }) {
  const ctx = parseBriefContext(cfg.brief, cfg.name);
  const ALL_STEPS = [
    { name:"Introduction & Value Prop",  subject:`${ctx.productShort} for [Company] — a personal note from Reddington` },
    { name:"Customer Success Story",     subject:`How ${ctx.peer} ${ctx.benefit} — the Reddington playbook` },
    { name:"Personalised ROI Estimate",  subject:`Your custom ROI model: [Company] + ${ctx.product}` },
    { name:"Live Demo Invitation",       subject:`Reserve your spot: ${ctx.product} live demo (30 min, no slides)` },
    { name:"Executive Escalation",       subject:`A personal note from our CEO — for [Company]'s ${ctx.audience}` },
    { name:"Follow-up & Resources",      subject:`Resources tailored for [Company]'s ${ctx.productShort} journey` },
    { name:"Re-engagement Nudge",        subject:`Still thinking about [Company]'s ${ctx.productShort} opportunity?` },
    { name:"Case Study Deep Dive",       subject:`Full study: how we solved ${ctx.pain} for ${ctx.peer}` },
    { name:"Decision Support",           subject:`Making the business case for ${ctx.product} at [Company]` },
    { name:"Last Chance",                subject:`One final thought on [Company]'s ${ctx.productShort} roadmap` },
  ];
  return Array.from({ length: cfg.numEmails }, (_, i) => {
    const step = ALL_STEPS[i] ?? { name:`Follow-up ${i + 1}`, subject:`Checking in — ${ctx.product} for [Company]` };
    return { id: i + 1, name: step.name, subject: step.subject, preview: step.subject, day: 1 + i * cfg.freqDays };
  });
}

function buildBodyFromBrief(emailName: string, emailIndex: number, brief: string, campaignName: string): string {
  const ctx = parseBriefContext(brief, campaignName);
  const BODIES: Record<string, string> = {
    "Introduction & Value Prop":
`Hi [First Name],

As [Company]'s ${ctx.audience}, you're likely dealing with ${ctx.pain}.

Reddington has partnered with Cisco to help enterprise organisations ${ctx.benefit} — at scale, with dedicated local support across Africa and APAC.

I'd love to show you what we've delivered for similar organisations in your sector. Would 15 minutes this week work?

Best regards,
Michael Chen
Enterprise Solutions, Reddington`,

    "Customer Success Story":
`Hi [First Name],

I wanted to share a case study that might resonate with [Company].

${ctx.peer} faced the same challenge — ${ctx.pain}. Working with Reddington + ${ctx.product}, they:

• Achieved ${ctx.benefit} within 12 months
• Reduced operational overhead by 30%
• Improved uptime to 99.97%

I've prepared a similar analysis for [Company]. Shall I send it through?

Best,
Michael Chen`,

    "Personalised ROI Estimate":
`Hi [First Name],

Based on publicly available data about [Company], our solutions team has built a preliminary ROI model for a ${ctx.product} deployment.

Projected outcomes for [Company]:
• ${ctx.benefit.charAt(0).toUpperCase() + ctx.benefit.slice(1)}
• Deployment timeline: 90–120 days
• Break-even: Month 12–16

I'd love to walk you through the assumptions. Are you free for a 20-minute call this week?

Best,
Michael Chen`,

    "Live Demo Invitation":
`Hi [First Name],

I'd like to personally invite you to an exclusive ${ctx.product} demonstration — tailored for enterprise environments like [Company]'s.

What you'll see:
• Live environment — no slides, no demos-ware
• ${ctx.productShort} in action across a production-like network
• Q&A with our certified ${ctx.productShort} architects

30 minutes. Your team only.

Reserve your spot: [BOOKING LINK]

Best,
Michael Chen`,

    "Executive Escalation":
`Hi [First Name],

I asked our CEO, Sarah Reddington, to reach out directly — because [Company] matters to us.

We've built a dedicated ${ctx.productShort} practice for organisations dealing with ${ctx.pain}. The outcomes our clients are achieving — ${ctx.benefit}, faster deployment — are genuinely transformational.

Sarah would love to connect, even briefly. Would a 15-minute call with her team make sense?

Warm regards,
Michael Chen
On behalf of Sarah Reddington, CEO`,

    "Follow-up & Resources":
`Hi [First Name],

I wanted to follow up and share a few resources curated for [Company]'s situation:

• ${ctx.product} Buyer's Guide (2026 edition)
• ${ctx.peer} Case Study — full PDF
• ROI Calculator — pre-loaded with [Company]'s profile

Happy to walk you through any of them on a quick call.

Best,
Michael Chen`,

    "Re-engagement Nudge":
`Hi [First Name],

I know how busy things get. I just wanted to check in — has [Company]'s ${ctx.pain} situation moved up the priority list this quarter?

We've had a few new wins in your sector recently. Happy to share if the timing is better now.

No pressure — just want to make sure you have what you need.

Best,
Michael Chen`,

    "Case Study Deep Dive":
`Hi [First Name],

Here's the full case study I mentioned — how ${ctx.peer} used ${ctx.product} to address ${ctx.pain}.

Key takeaways:
• The business case they made to their board
• The phased deployment approach Reddington ran
• Measurable outcomes at 6, 12, and 18 months

Reply and I'll send it through directly.

Best,
Michael Chen`,

    "Decision Support":
`Hi [First Name],

If ${ctx.product} is on [Company]'s roadmap, I'd love to help you build the internal business case.

I can provide:
• A vendor comparison one-pager
• A board-ready ROI summary
• Reference contacts at similar organisations who've done this already

All ready to go — would any of these be useful?

Best,
Michael Chen`,

    "Last Chance":
`Hi [First Name],

I'll keep this brief — I don't want to keep cluttering your inbox.

If the timing for ${ctx.product} at [Company] isn't right today, I completely understand. I'll step back.

But if ${ctx.pain} is still on your radar, I'd love one final conversation before I close out this outreach.

Either way — thank you for your time.

Michael Chen
Reddington`,
  };

  const body = BODIES[emailName];
  if (body) return body;
  // Fallback for extra/custom email steps
  return `Hi [First Name],

Following up on our ${ctx.product} conversation for [Company].

${ctx.briefSnippet ? `Re: ${campaignName} — ${ctx.briefSnippet}...\n\n` : ""}I believe we can help [Company] ${ctx.benefit}. Would love to find 15 minutes.

Best,
Michael Chen`;
}

const FREQ_OPTIONS = [
  { value:1,  label:"Daily"        },
  { value:3,  label:"Every 3 days" },
  { value:7,  label:"Weekly"       },
  { value:14, label:"Biweekly"     },
  { value:30, label:"Monthly"      },
];

const EMAIL_RATES = [
  { open:68, click:34, reply:12 },
  { open:54, click:28, reply: 8 },
  { open:61, click:41, reply:10 },
  { open:49, click:52, reply: 7 },
  { open:43, click:29, reply: 5 },
];

const OEM_COLORS: Record<string, string> = {
  Cisco:"text-sky-600 bg-sky-50 border-sky-200", AWS:"text-amber-600 bg-amber-50 border-amber-200",
  HPE:"text-emerald-600 bg-emerald-50 border-emerald-200", Direct:"text-emerald-700 bg-emerald-50 border-emerald-200",
};

const fmt = (n: number) => n >= 1_000_000 ? `$${(n/1_000_000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

const ACTION_META: Record<BranchAction, { label: string; color: string; bg: string; border: string }> = {
  none:           { label:"Continue sequence",         color:"text-slate-600",   bg:"bg-slate-50",   border:"border-slate-200"  },
  resend_subject: { label:"Re-send: new subject line", color:"text-emerald-700",  bg:"bg-emerald-50",  border:"border-violet-200" },
  skip_to_next:   { label:"Skip to next email",        color:"text-amber-700",   bg:"bg-amber-50",   border:"border-amber-200"  },
  switch_channel: { label:"Switch channel",            color:"text-sky-700",     bg:"bg-sky-50",     border:"border-sky-200"    },
  mark_cold:      { label:"Mark as cold",              color:"text-slate-500",   bg:"bg-slate-50",   border:"border-slate-200"  },
};

const TRIGGER_LABELS: Record<BranchTrigger, string> = {
  not_opened:"not opened", not_clicked:"not clicked", not_replied:"not replied",
};

/* ─────────────── Helper: generate recipients ──────────────── */
function buildRecipients(leads: Lead[], eligible: boolean[], rates: typeof EMAIL_RATES[0]): RecipientStatus[] {
  return leads.map((l, i) => {
    const isEligible = eligible[i] ?? true;
    const opened  = isEligible && Math.random() < rates.open  / 100;
    const clicked = opened    && Math.random() < rates.click  / 100;
    const replied = clicked   && Math.random() < rates.reply  / 100;
    return { id:l.id, company:l.company, contact:l.contact,
      email:`${l.contact.split(" ")[0].toLowerCase()}@${l.company.toLowerCase().replace(/\s+/g,"")}.com`,
      eligible:isEligible, opened, clicked, replied };
  });
}

function applyRule(recipients: RecipientStatus[], rule: BranchRule): boolean[] {
  return recipients.map(r => {
    if (!r.eligible) return false;
    const triggered = rule.trigger==="not_opened" ? !r.opened : rule.trigger==="not_clicked" ? !r.clicked : !r.replied;
    if (triggered && (rule.action==="mark_cold" || rule.action==="skip_to_next")) return false;
    return true;
  });
}

function buildMetrics(recs: RecipientStatus[]): EmailMetrics {
  const eligible = recs.filter(r=>r.eligible);
  const sent=eligible.length, opened=eligible.filter(r=>r.opened).length,
        clicked=eligible.filter(r=>r.clicked).length, replied=eligible.filter(r=>r.replied).length;
  return { sent, opened, openRate:sent?Math.round(opened/sent*100):0,
           clicked, clickRate:sent?Math.round(clicked/sent*100):0,
           replied, replyRate:sent?Math.round(replied/sent*100):0 };
}

function scheduledDate(day: number, baseDate: Date): string {
  const d = new Date(baseDate); d.setDate(d.getDate()+day-1);
  return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
}

/* ──────────────────── BookingModal ─────────────────────── */
const SLOTS = [
  {label:"Today",    time:"3:00 PM AEST", date:"Mon 26 May"},
  {label:"Tomorrow", time:"10:00 AM AEST",date:"Tue 27 May"},
  {label:"Tomorrow", time:"2:00 PM AEST", date:"Tue 27 May"},
  {label:"Wednesday",time:"11:00 AM AEST",date:"Wed 28 May"},
];
function BookingModal({lead,onClose,onBooked}:{lead:{company:string;contact:string}|null;onClose:()=>void;onBooked:()=>void}) {
  const [selected,setSelected]=useState<number|null>(null);
  const [confirmed,setConfirmed]=useState(false);
  if (!lead) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.5)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full" onClick={e=>e.stopPropagation()}>
        {!confirmed ? (<>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center"><Phone className="w-5 h-5 text-[#1A7340]"/></div>
            <div><h3 className="text-sm font-bold text-[#111827]">Book Discovery Call</h3><p className="text-xs text-[#6B7280]">{lead.contact} · {lead.company}</p></div>
            <button onClick={onClose} className="ml-auto"><X className="w-4 h-4 text-[#9CA3AF]"/></button>
          </div>
          <p className="text-xs text-[#6B7280] mb-3">AIDA Sales AI will join the call and handle the full discovery conversation.</p>
          <div className="space-y-2 mb-4">
            {SLOTS.map((s,i)=>(
              <button key={i} onClick={()=>setSelected(i)} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 text-sm transition-all ${selected===i?"border-[#1A7340] bg-[#E8F5EE]":"border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                <span className="font-semibold text-[#111827]">{s.label} — {s.time}</span>
                <span className="text-[11px] text-[#9CA3AF]">{s.date}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Cancel</button>
            <button disabled={selected===null} onClick={()=>setConfirmed(true)} className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed">Confirm Booking</button>
          </div>
        </>) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3"><CheckCircle2 className="w-7 h-7 text-emerald-500"/></div>
            <h3 className="text-base font-bold text-[#111827] mb-1">Call Booked!</h3>
            <p className="text-sm text-[#6B7280] mb-1">{selected!==null&&`${SLOTS[selected].label}, ${SLOTS[selected].date} at ${SLOTS[selected].time}`}</p>
            <p className="text-xs text-[#9CA3AF] mb-5">AIDA Sales AI will call {lead.contact} and handle the discovery session.</p>
            <div className="flex gap-2">
              <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Close</button>
              <button onClick={onBooked} className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] flex items-center justify-center gap-1.5"><ExternalLink className="w-3.5 h-3.5"/>View AI Calls</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ──────────────────── BranchRuleEditor ─────────────────────── */
function BranchRuleEditor({rule,onChange,readOnly=false}:{rule:BranchRule;onChange:(r:BranchRule)=>void;readOnly?:boolean}) {
  const actions: BranchAction[] = ["none","resend_subject","skip_to_next","switch_channel","mark_cold"];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">If recipient</span>
        {readOnly ? (
          <span className="text-[11px] font-bold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-1 rounded-lg">{TRIGGER_LABELS[rule.trigger]}</span>
        ) : (
          <select value={rule.trigger} onChange={e=>onChange({...rule,trigger:e.target.value as BranchTrigger})}
            className="text-[11px] font-bold border border-[#E2E4EA] rounded-lg px-2 py-1 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer">
            <option value="not_opened">is not opened</option>
            <option value="not_clicked">is not clicked</option>
            <option value="not_replied">has no reply</option>
          </select>
        )}
        <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">then</span>
        {readOnly ? (
          <span className={`text-[11px] font-bold px-2 py-1 rounded-lg border ${ACTION_META[rule.action].color} ${ACTION_META[rule.action].bg} ${ACTION_META[rule.action].border}`}>{ACTION_META[rule.action].label}</span>
        ) : (
          <select value={rule.action} onChange={e=>onChange({...rule,action:e.target.value as BranchAction})}
            className="text-[11px] font-bold border border-[#E2E4EA] rounded-lg px-2 py-1 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer">
            {actions.map(a=><option key={a} value={a}>{ACTION_META[a].label}</option>)}
          </select>
        )}
      </div>
      {!readOnly && rule.action==="resend_subject" && (
        <input value={rule.altSubject??""} onChange={e=>onChange({...rule,altSubject:e.target.value})}
          placeholder="Alternative subject line…"
          className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] bg-white"/>
      )}
      {!readOnly && rule.action==="switch_channel" && (
        <div className="flex gap-2">
          {(["linkedin","sms"] as const).map(ch=>(
            <button key={ch} onClick={()=>onChange({...rule,channel:ch})}
              className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${rule.channel===ch?"bg-[#1A7340] text-white border-[#1A7340]":"bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
              {ch==="linkedin"?<Linkedin className="w-3 h-3"/>:<MessageSquare className="w-3 h-3"/>}
              {ch==="linkedin"?"LinkedIn":"SMS"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ──────────────────── EmailTimelineCard ────────────────────── */
function EmailTimelineCard({
  email, showRuleEditor, onSendNow, onRuleChange, onBookCall, prevMetrics,
}: {
  email: RunningEmail; showRuleEditor: boolean;
  onSendNow: ()=>void; onRuleChange: (r:BranchRule)=>void;
  onBookCall: (c:{company:string;contact:string})=>void;
  prevMetrics?: EmailMetrics;
}) {
  const [showRecipients, setShowRecipients] = useState(false);
  // Rule: always open for scheduled (needs configuring), collapsible for sent (read-only reference)
  const [showRule, setShowRule] = useState(email.status === "scheduled");

  const statusMeta = {
    pending:   {color:"text-slate-400",  bg:"bg-slate-50",   border:"border-slate-200",  dot:"bg-slate-300",  label:"Pending"  },
    sending:   {color:"text-amber-600",  bg:"bg-amber-50",   border:"border-amber-200",  dot:"bg-amber-400",  label:"Sending…" },
    sent:      {color:"text-emerald-700",bg:"bg-emerald-50", border:"border-emerald-200",dot:"bg-emerald-500",label:"Sent"     },
    scheduled: {color:"text-sky-700",    bg:"bg-sky-50",     border:"border-sky-200",    dot:"bg-sky-400",    label:"Scheduled"},
    skipped:   {color:"text-slate-500",  bg:"bg-slate-50",   border:"border-slate-200",  dot:"bg-slate-300",  label:"Skipped"  },
  }[email.status];

  const eligibleCount   = email.recipients.filter(r=>r.eligible).length;
  const notOpenedCount  = email.recipients.filter(r=>r.eligible&&!r.opened).length;

  return (
    <div className="flex gap-4">
      {/* Spine */}
      <div className="flex flex-col items-center flex-shrink-0 pt-4">
        <div className={`w-3 h-3 rounded-full border-2 ${email.status==="sending"?"border-amber-400 animate-pulse":email.status==="sent"?"border-emerald-500 bg-emerald-500":email.status==="skipped"?"border-slate-300 bg-slate-300":"border-sky-400 bg-white"}`}/>
        <div className="w-px flex-1 bg-[#E2E4EA] mt-1"/>
      </div>

      {/* Card */}
      <div className={`flex-1 mb-3 rounded-2xl border overflow-hidden ${email.status==="sent"?"border-emerald-200":email.status==="sending"?"border-amber-200":email.status==="skipped"?"border-slate-200 opacity-60":"border-[#E2E4EA]"}`}>

        {/* Header */}
        <div className={`px-4 py-3.5 flex items-center gap-3 ${email.status==="sent"?"bg-emerald-50/60":email.status==="sending"?"bg-amber-50/60":email.status==="skipped"?"bg-slate-50":"bg-white"}`}>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold text-[#9CA3AF] uppercase"><Clock className="w-2.5 h-2.5 inline mr-0.5"/>Day {email.day}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${statusMeta.bg} ${statusMeta.color} ${statusMeta.border}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot} ${email.status==="sending"?"animate-pulse":""}`}/>
                {statusMeta.label}
                {email.status==="sent"&&email.sentAt&&<span className="font-normal ml-1 opacity-70">{email.sentAt}</span>}
              </span>
              {email.status==="scheduled"&&prevMetrics&&prevMetrics.sent>0&&(
                <span className="text-[10px] text-[#9CA3AF]">~{eligibleCount} of {prevMetrics.sent} eligible</span>
              )}
            </div>
            <p className="text-sm font-bold text-[#111827] mt-0.5 truncate">{email.name}</p>
            <p className="text-[11px] text-[#6B7280] truncate">{email.subject}</p>
          </div>
          {email.status==="sending"&&<Loader2 className="w-4 h-4 text-amber-500 animate-spin flex-shrink-0"/>}
          {email.status==="sent"&&<CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0"/>}
          {email.status==="scheduled"&&(
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="text-right">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Scheduled</p>
                <p className="text-xs font-bold text-[#374151]">{email.scheduledDate}</p>
              </div>
              <button onClick={onSendNow} className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-[#155E35] shadow-sm">
                <Send className="w-3 h-3"/>Send Now
              </button>
            </div>
          )}
        </div>

        {/* Sent: metrics */}
        {email.status==="sent"&&(
          <div className="px-4 py-3 border-t border-emerald-100 bg-white">
            <div className="grid grid-cols-4 gap-4 mb-3">
              {[
                {label:"Sent",    value:email.metrics.sent,           color:"text-[#1A7340]"  },
                {label:"Opened",  value:`${email.metrics.openRate}%`, color:"text-sky-600"    },
                {label:"Clicked", value:`${email.metrics.clickRate}%`,color:"text-emerald-700" },
                {label:"Replied", value:email.metrics.replied,        color:"text-emerald-600"},
              ].map(m=>(
                <div key={m.label} className="text-center">
                  <p className={`text-xl font-black ${m.color}`}>{m.value}</p>
                  <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">{m.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 mb-3">
              {[
                {label:"Open", pct:email.metrics.openRate, color:"bg-sky-400"},
                {label:"Click",pct:email.metrics.clickRate,color:"bg-violet-400"},
                {label:"Reply",pct:email.metrics.replyRate,color:"bg-emerald-400"},
              ].map(b=>(
                <div key={b.label} className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#9CA3AF] w-8">{b.label}</span>
                  <div className="flex-1 h-1.5 bg-[#F0F1F5] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-700 ${b.color}`} style={{width:`${b.pct}%`}}/>
                  </div>
                  <span className="text-[10px] font-bold text-[#374151] w-8 text-right">{b.pct}%</span>
                </div>
              ))}
            </div>
            <button onClick={()=>setShowRecipients(v=>!v)} className="flex items-center gap-1.5 text-xs font-bold text-[#6B7280] hover:text-[#1A7340] transition-colors">
              {showRecipients?<EyeOff className="w-3.5 h-3.5"/>:<Eye className="w-3.5 h-3.5"/>}
              {showRecipients?"Hide":"View"} per-recipient engagement ({email.recipients.filter(r=>r.eligible).length})
              {notOpenedCount>0&&<span className="ml-1 text-[9px] font-black text-amber-600 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full">{notOpenedCount} didn't open</span>}
            </button>
            {showRecipients&&(
              <div className="mt-2 rounded-xl border border-[#E2E4EA] overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F5F6FA]">
                      {["Company","Contact","Opened","Clicked","Replied","Branch Action"].map(h=>(
                        <th key={h} className="text-left px-3 py-2 text-[9px] font-bold text-[#9CA3AF] uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {email.recipients.filter(r=>r.eligible).map(r=>{
                      const triggered = email.rule.trigger==="not_opened"?!r.opened:email.rule.trigger==="not_clicked"?!r.clicked:!r.replied;
                      const appliedAction = triggered?email.rule.action:"none";
                      const am=ACTION_META[appliedAction];
                      return (
                        <tr key={r.id} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF]">
                          <td className="px-3 py-2 text-[11px] font-bold text-[#111827]">{r.company}</td>
                          <td className="px-3 py-2 text-[11px] text-[#6B7280]">{r.contact}</td>
                          <td className="px-3 py-2">{r.opened?<CheckCircle2 className="w-3.5 h-3.5 text-emerald-500"/>:<span className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 inline-block"/>}</td>
                          <td className="px-3 py-2">{r.clicked?<CheckCircle2 className="w-3.5 h-3.5 text-emerald-500"/>:<span className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 inline-block"/>}</td>
                          <td className="px-3 py-2">{r.replied?<CheckCircle2 className="w-3.5 h-3.5 text-emerald-500"/>:<span className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 inline-block"/>}</td>
                          <td className="px-3 py-2">
                            {r.replied?(
                              <button onClick={()=>onBookCall({company:r.company,contact:r.contact})} className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full hover:bg-emerald-500 hover:text-white transition-all">
                                📞 Book Call
                              </button>
                            ):appliedAction!=="none"?(
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${am.color} ${am.bg} ${am.border}`}>{am.label}</span>
                            ):(
                              <span className="text-[9px] text-[#C4C9D4]">Next email</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Branch rule section */}
        {showRuleEditor&&email.status!=="skipped"&&(
          <div className="px-4 py-3 border-t border-[#F0F1F5] bg-[#FAFAFA]">
            {email.status==="scheduled" ? (
              /* Scheduled: always-visible editable rule — this needs configuring before sending */
              <>
                <p className="text-[10px] font-bold text-[#1A7340] uppercase mb-2.5 flex items-center gap-1.5">
                  <GitBranch className="w-3 h-3"/>Dynamic Rule — what happens if recipients don't engage?
                </p>
                <BranchRuleEditor rule={email.rule} onChange={onRuleChange} readOnly={false}/>
              </>
            ) : (
              /* Sent: collapsible read-only summary of what was applied */
              <>
                <button onClick={()=>setShowRule(v=>!v)} className="flex items-center gap-1.5 text-[10px] font-bold text-[#9CA3AF] hover:text-[#1A7340] transition-colors mb-1">
                  <GitBranch className="w-3 h-3"/>Rule applied{showRule?<ChevronUp className="w-3 h-3"/>:<ChevronDown className="w-3 h-3"/>}
                </button>
                {showRule&&<BranchRuleEditor rule={email.rule} onChange={()=>{}} readOnly={true}/>}
                {!showRule&&(
                  <p className="text-[10px] text-[#9CA3AF]">
                    If <strong className="text-[#374151]">{TRIGGER_LABELS[email.rule.trigger]}</strong> → <strong className={ACTION_META[email.rule.action].color}>{ACTION_META[email.rule.action].label}</strong>
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────── Add Email Modal ──────────────────────── */
function AddEmailModal({onAdd,onClose}:{onAdd:(e:{name:string;subject:string;preview:string;day:number})=>void;onClose:()=>void}) {
  const [name,setName]=useState(""); const [subject,setSubject]=useState(""); const [day,setDay]=useState(25);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.4)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl border border-[#E2E4EA] shadow-2xl w-full max-w-md" onClick={e=>e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
          <p className="text-sm font-black text-[#111827]">Add Email to Sequence</p>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF]"/></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Step Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Re-engagement Nudge"
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Subject Line</label>
            <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. One last thought on [Company]'s costs"
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Send on Day</label>
            <input type="number" value={day} onChange={e=>setDay(Number(e.target.value))} min={1} max={90}
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]"/>
          </div>
        </div>
        <div className="px-5 pb-5 flex gap-2">
          <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-bold text-[#374151] py-2.5 rounded-xl">Cancel</button>
          <button onClick={()=>{if(name&&subject){onAdd({name,subject,preview:subject,day});onClose();}}} disabled={!name||!subject}
            className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed">
            Add Email
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── New Campaign Modal ───────────────────── */
function NewCampaignModal({ onClose, onCreate }: {
  onClose: () => void;
  onCreate: (cfg: { name:string; numEmails:number; startDate:string; freqDays:number; brief:string }) => void;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [name,      setName]      = useState("Q3 Enterprise Nurture Sequence");
  const [numEmails, setNumEmails] = useState(5);
  const [startDate, setStartDate] = useState(today);
  const [freqDays,  setFreqDays]  = useState(7);
  const [brief,     setBrief]     = useState("");
  const [genBrief,  setGenBrief]  = useState(false);

  const generateBrief = () => {
    if (!name) return;
    setGenBrief(true);
    setTimeout(() => {
      const freq = FREQ_OPTIONS.find(f=>f.value===freqDays)?.label.toLowerCase() ?? "weekly";
      setBrief(`${name} is a ${numEmails}-touch ${freq} outreach programme targeting enterprise CIOs, CTOs, and IT decision-makers across Reddington's key accounts. The sequence combines value-first storytelling, personalised ROI insights, live demo invitations, and executive escalation — guiding prospects from awareness through to a qualified sales conversation. Each email is dynamically personalised by OEM (Cisco, AWS, HPE) and adapts based on recipient engagement signals.`);
      setGenBrief(false);
    }, 1600);
  };

  const canSave = name.trim() && startDate && numEmails >= 1;
  const freqLabel = FREQ_OPTIONS.find(f=>f.value===freqDays)?.label ?? "Weekly";
  const totalDays = 1 + (numEmails - 1) * freqDays;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.5)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
        <div className="px-6 py-4 border-b border-[#E2E4EA] flex items-center gap-3 sticky top-0 bg-white z-10">
          <div className="w-9 h-9 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-[#1A7340]"/>
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-[#111827]">New Campaign</p>
            <p className="text-[10px] text-[#9CA3AF]">Configure your sequence — then generate and run it in the builder</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-xl bg-[#F5F6FA] flex items-center justify-center hover:bg-rose-50 transition-colors">
            <X className="w-3.5 h-3.5 text-[#9CA3AF]"/>
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Campaign Name */}
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Campaign Name *</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Q3 Enterprise Nurture Sequence"
              className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]"/>
          </div>

          {/* Number of emails */}
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Number of Emails</label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E2E4EA] rounded-xl overflow-hidden">
                <button onClick={()=>setNumEmails(v=>Math.max(1,v-1))} className="w-9 h-9 flex items-center justify-center text-[#6B7280] hover:bg-[#F5F6FA] font-bold text-lg border-r border-[#E2E4EA] transition-colors">−</button>
                <span className="w-10 text-center text-sm font-black text-[#111827]">{numEmails}</span>
                <button onClick={()=>setNumEmails(v=>Math.min(10,v+1))} className="w-9 h-9 flex items-center justify-center text-[#6B7280] hover:bg-[#F5F6FA] font-bold text-lg border-l border-[#E2E4EA] transition-colors">+</button>
              </div>
              <div className="flex gap-1.5">
                {[3,5,7,10].map(n=>(
                  <button key={n} onClick={()=>setNumEmails(n)}
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-all ${numEmails===n?"bg-[#1A7340] text-white border-[#1A7340]":"bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Start date + Frequency */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Start Date *</label>
              <input type="date" value={startDate} min={today} onChange={e=>setStartDate(e.target.value)}
                className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151]"/>
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Send Frequency</label>
              <select value={freqDays} onChange={e=>setFreqDays(Number(e.target.value))}
                className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] cursor-pointer">
                {FREQ_OPTIONS.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
            </div>
          </div>

          {/* Preview pill */}
          <div className="flex items-center gap-2 bg-[#E8F5EE] border border-[#1A7340]/20 rounded-xl px-3 py-2.5">
            <Calendar className="w-3.5 h-3.5 text-[#1A7340] flex-shrink-0"/>
            <p className="text-xs text-[#1A7340] font-semibold">
              {numEmails} email{numEmails>1?"s":""} · {freqLabel} · spans ~{totalDays} day{totalDays>1?"s":""}
              {startDate && ` · starts ${new Date(startDate+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}`}
            </p>
          </div>

          {/* Brief */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase">Campaign Brief <span className="text-[#C4C9D4] normal-case font-normal">(optional)</span></label>
              <button onClick={generateBrief} disabled={!name.trim() || genBrief}
                className="flex items-center gap-1 text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2.5 py-1 rounded-lg hover:bg-[#1A7340] hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                {genBrief ? <Loader2 className="w-2.5 h-2.5 animate-spin"/> : <Sparkles className="w-2.5 h-2.5"/>}
                {genBrief ? "Generating…" : "Generate with AI"}
              </button>
            </div>
            <textarea value={brief} onChange={e=>setBrief(e.target.value)}
              placeholder="Describe the goal of this campaign, the target audience, and key messages…"
              rows={4}
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] resize-none leading-relaxed"/>
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-2 sticky bottom-0 bg-white border-t border-[#F0F1F5] pt-4">
          <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-bold text-[#374151] py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">Cancel</button>
          <button onClick={()=>{ if(canSave){ onCreate({name:name.trim(),numEmails,startDate,freqDays,brief}); onClose(); }}} disabled={!canSave}
            className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5"/>Open Campaign Builder
          </button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── Main Page ────────────────────────── */
const CHANNELS = [
  {id:"email",    label:"Email Campaign",    icon:Mail,          available:true },
  {id:"linkedin", label:"LinkedIn Sequence", icon:Linkedin,      available:false},
  {id:"events",   label:"Events",            icon:CalendarDays,  available:true },
  {id:"webinar",  label:"Webinar Invite",    icon:Video,         available:false},
  {id:"content",  label:"Content Download",  icon:FileText,      available:false},
];

function makeDefaultDraft(emailId: number, emailIdx: number, subject: string): IdleEmailDraft {
  return { subject, body:"", generating:false, generated:false, expanded:false,
           rule: DEFAULT_RULES[Math.min(emailIdx, DEFAULT_RULES.length-1)] };
}

export default function NurturePage() {
  const [, navigate] = useLocation();

  const [view,setView]                     = useState<"builder"|"campaigns">("builder");
  const [fromAcquisition,setFromAcquisition] = useState(false);
  const [leads,setLeads]                   = useState<Lead[]>([]);
  const [campaignName,setCampaignName]     = useState("Q2 Enterprise Nurture Sequence");
  const [channel,setChannel]               = useState("email");
  const [showNewCampaign,setShowNewCampaign] = useState(false);
  const [customSequence,setCustomSequence] = useState<{id:number;name:string;subject:string;preview:string;day:number}[]|null>(null);
  const [campaignBrief,setCampaignBrief]   = useState("");
  const [selectedProjectId,setSelectedProjectId] = useState<string|null>(null);
  const [projects,setProjects]             = useState<{id:string;name:string;brand:string;linkedItems:{id:string;type:string;name:string;linkedAt:string}[]}[]>([]);
  const [showProjectPicker,setShowProjectPicker] = useState(false);

  /* Idle drafts: per-email subject, body, rule, expanded state */
  const [idleDrafts,setIdleDrafts]         = useState<Record<number,IdleEmailDraft>>(() =>
    Object.fromEntries(BASE_EMAILS.map((e,i)=>[e.id, makeDefaultDraft(e.id,i,e.subject)]))
  );

  /* Execution */
  const [phase,setPhase]                   = useState<"idle"|"running"|"done">("idle");
  const [emails,setEmails]                 = useState<RunningEmail[]>([]);
  const [extraEmails,setExtraEmails]       = useState<{id:number;name:string;subject:string;preview:string;day:number}[]>([]);
  const [showAddEmail,setShowAddEmail]     = useState(false);

  /* Campaigns history */
  const [campaigns,setCampaigns]           = useState<CampaignRecord[]>([]);
  const [expandedCamp,setExpandedCamp]     = useState<string|null>(null);

  const [bookingLead,setBookingLead]       = useState<{company:string;contact:string}|null>(null);

  const runTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const campaignStart = useRef<Date>(new Date());

  useEffect(()=>{
    try {
      const raw=localStorage.getItem("aida-nurture-leads"); if(raw) setLeads(JSON.parse(raw));
      const src=localStorage.getItem("aida-nurture-source");
      if(src==="acquisition"){setFromAcquisition(true);localStorage.removeItem("aida-nurture-source");}
      const hist=localStorage.getItem("aida-campaigns-history"); if(hist) setCampaigns(JSON.parse(hist));
      const projs=localStorage.getItem("aida-projects"); if(projs) setProjects(JSON.parse(projs));
    } catch {/**/}
  },[]);

  const allBaseEmails = customSequence ?? [...BASE_EMAILS,...extraEmails].sort((a,b)=>a.day-b.day);

  /* ── Update a single idle draft field ── */
  const patchDraft = (id:number, patch:Partial<IdleEmailDraft>) =>
    setIdleDrafts(prev=>({...prev,[id]:{...prev[id],...patch}}));

  const toggleExpand = (id:number) =>
    setIdleDrafts(prev=>({...prev,[id]:{...prev[id],expanded:!prev[id]?.expanded}}));

  /* ── Simulate AI generation ── */
  const generateBody = (emailId:number) => {
    patchDraft(emailId,{generating:true,generated:false,expanded:true});
    setTimeout(()=>{
      const email = allBaseEmails.find(e => e.id === emailId);
      const emailIndex = allBaseEmails.findIndex(e => e.id === emailId);
      const body = buildBodyFromBrief(email?.name ?? "", emailIndex, campaignBrief, campaignName);
      patchDraft(emailId,{generating:false,generated:true,body});
    }, 1800);
  };

  /* ── Build execution emails from drafts ── */
  const initRunningEmails = (): RunningEmail[] => {
    const base=campaignStart.current;
    return allBaseEmails.map((e,i)=>{
      const draft=idleDrafts[e.id];
      return {
        ...e,
        subject: draft?.subject ?? e.subject,
        status:  i===0?"sending":"scheduled" as const,
        scheduledDate: scheduledDate(e.day,base),
        metrics: {sent:0,opened:0,openRate:0,clicked:0,clickRate:0,replied:0,replyRate:0},
        recipients: leads.map(l=>({id:l.id,company:l.company,contact:l.contact,
          email:`${l.contact.split(" ")[0].toLowerCase()}@example.com`,eligible:true,opened:false,clicked:false,replied:false})),
        rule: draft?.rule ?? DEFAULT_RULES[Math.min(i,DEFAULT_RULES.length-1)],
      };
    });
  };

  const simulateSend=(emailIndex:number,prevEligible:boolean[],currentEmails:RunningEmail[]):RunningEmail[]=>{
    const rates=EMAIL_RATES[Math.min(emailIndex,EMAIL_RATES.length-1)];
    const recs=buildRecipients(leads,prevEligible,rates);
    const metrics=buildMetrics(recs);
    return currentEmails.map((e,i)=>i===emailIndex
      ?{...e,status:"sent" as const,sentAt:`Today ${new Date().toLocaleTimeString("en-AU",{hour:"2-digit",minute:"2-digit"})}`,recipients:recs,metrics}
      :e);
  };

  const runCampaign=()=>{
    if(phase!=="idle"||leads.length===0) return;
    campaignStart.current=new Date();
    const init=initRunningEmails(); setEmails(init); setPhase("running");
    const t=setTimeout(()=>{
      setEmails(prev=>simulateSend(0,leads.map(()=>true),prev));
    },900);
    runTimers.current.push(t);
  };

  const sendNow=(emailIndex:number)=>{
    setEmails(prev=>prev.map((e,i)=>i===emailIndex?{...e,status:"sending" as const}:e));
    const t=setTimeout(()=>{
      setEmails(prev=>{
        let eligible=leads.map(()=>true);
        for(let i=0;i<emailIndex;i++){const pe=prev[i];if(pe.status==="sent")eligible=applyRule(pe.recipients,pe.rule);}
        const updated=simulateSend(emailIndex,eligible,prev);
        const allDone=updated.every(e=>e.status==="sent"||e.status==="skipped");
        if(allDone){saveCampaign(campaignName,leads,fromAcquisition?"acquisition":"nurture",updated);setPhase("done");}
        return updated;
      });
    },900);
    runTimers.current.push(t);
  };

  const updateRule=(emailIndex:number,rule:BranchRule)=>
    setEmails(prev=>prev.map((e,i)=>i===emailIndex?{...e,rule}:e));

  const saveCampaign=(name:string,currentLeads:Lead[],source:"nurture"|"acquisition",runEmails:RunningEmail[])=>{
    const campId=`camp-${Date.now()}`;
    const sentE=runEmails.filter(e=>e.status==="sent");
    const record:CampaignRecord={
      id:campId,name,createdAt:new Date().toISOString(),status:"completed",source,
      leadsCount:currentLeads.length,
      sentEmails:sentE.reduce((s,e)=>s+e.metrics.sent,0),
      avgOpenRate:sentE.length?Math.round(sentE.reduce((s,e)=>s+e.metrics.openRate,0)/sentE.length):0,
      avgClickRate:sentE.length?Math.round(sentE.reduce((s,e)=>s+e.metrics.clickRate,0)/sentE.length):0,
      replies:sentE.reduce((s,e)=>s+e.metrics.replied,0),
      leads:currentLeads.map(l=>({company:l.company,contact:l.contact,oem:l.oem})),
      emailMetrics:runEmails.map(e=>({id:e.id,name:e.name,subject:e.subject,day:e.day,
        status:e.status==="sent"?"sent":"skipped",
        openRate:e.metrics.openRate,clickRate:e.metrics.clickRate,replyRate:e.metrics.replyRate,sent:e.metrics.sent})),
    };
    setCampaigns(prev=>{const next=[record,...prev];localStorage.setItem("aida-campaigns-history",JSON.stringify(next));return next;});
    /* ── Link to project if selected ── */
    if(selectedProjectId){
      try{
        const raw=localStorage.getItem("aida-projects");
        const projs=raw?JSON.parse(raw):[];
        const updated=projs.map((p:{id:string;linkedItems:{id:string;type:string;name:string;linkedAt:string}[]})=>
          p.id===selectedProjectId
            ?{...p,linkedItems:[...p.linkedItems,{id:campId,type:"campaign",name,linkedAt:new Date().toISOString()}]}
            :p
        );
        localStorage.setItem("aida-projects",JSON.stringify(updated));
        setProjects(updated);
      }catch{/**/}
    }
  };

  const resetCampaign=()=>{runTimers.current.forEach(clearTimeout);setEmails([]);setPhase("idle");setFromAcquisition(false);};
  const deleteCampaign=(id:string)=>setCampaigns(prev=>{const next=prev.filter(c=>c.id!==id);localStorage.setItem("aida-campaigns-history",JSON.stringify(next));return next;});

  const addEmailToSequence=(e:{name:string;subject:string;preview:string;day:number})=>{
    const maxId=Math.max(...BASE_EMAILS.map(b=>b.id),...extraEmails.map(ex=>ex.id),5);
    const newId=maxId+1;
    setExtraEmails(prev=>[...prev,{...e,id:newId}]);
    setIdleDrafts(prev=>({...prev,[newId]:makeDefaultDraft(newId,allBaseEmails.length,e.subject)}));
  };

  const createNewCampaign=(cfg:{name:string;numEmails:number;startDate:string;freqDays:number;brief:string})=>{
    const seq = buildSequenceFromBrief(cfg);
    setCustomSequence(seq);
    setCampaignName(cfg.name);
    setCampaignBrief(cfg.brief);
    campaignStart.current = new Date(cfg.startDate+"T00:00");
    setIdleDrafts(Object.fromEntries(seq.map((e,i)=>[e.id, makeDefaultDraft(e.id,i,e.subject)])));
    setExtraEmails([]);
    setPhase("idle");
    setEmails([]);
    setChannel("email");
    setView("builder");
  };

  /* ────────────────────────── Render ──────────────────────────── */
  return (
    <DashboardLayout title="Nurture">
      <BookingModal lead={bookingLead} onClose={()=>setBookingLead(null)} onBooked={()=>{setBookingLead(null);navigate("/calls");}}/>
      {showAddEmail&&<AddEmailModal onAdd={addEmailToSequence} onClose={()=>setShowAddEmail(false)}/>}
      {showNewCampaign&&<NewCampaignModal onClose={()=>setShowNewCampaign(false)} onCreate={createNewCampaign}/>}

      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-[#F5F6FA] rounded-2xl p-1 w-fit border border-[#E2E4EA]">
          {([{id:"builder",label:"Campaign Builder",icon:Zap},{id:"campaigns",label:"All Campaigns",icon:Megaphone}] as const).map(t=>{
            const TIcon=t.icon;
            return (
              <button key={t.id} onClick={()=>setView(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${view===t.id?"bg-white text-[#111827] shadow-sm border border-[#E2E4EA]":"text-[#6B7280] hover:text-[#374151]"}`}>
                <TIcon className="w-3.5 h-3.5"/>{t.label}
                {t.id==="campaigns"&&campaigns.length>0&&(
                  <span className="bg-[#1A7340] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">{campaigns.length}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* ══════════════ ALL CAMPAIGNS ══════════════ */}
        {view==="campaigns"&&(
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-3">
              {[
                {label:"Total Campaigns",value:String(campaigns.length),                                                                   icon:Megaphone,     color:"text-[#1A7340]"  },
                {label:"Emails Sent",    value:String(campaigns.reduce((s,c)=>s+c.sentEmails,0)),                                          icon:BarChart3,     color:"text-sky-600"    },
                {label:"Total Replies",  value:String(campaigns.reduce((s,c)=>s+c.replies,0)),                                             icon:MessageCircle, color:"text-emerald-600"},
                {label:"Avg Open Rate",  value:campaigns.length?`${Math.round(campaigns.reduce((s,c)=>s+c.avgOpenRate,0)/campaigns.length)}%`:"—",icon:TrendingUp,color:"text-amber-600"},
              ].map(k=>{const KIcon=k.icon;return(
                <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center"><KIcon className={`w-4 h-4 ${k.color}`}/></div>
                  <div><p className={`text-lg font-black ${k.color}`}>{k.value}</p><p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p></div>
                </div>
              );})}
            </div>

            {campaigns.length===0?(
              <div className="bg-white border border-[#E2E4EA] rounded-2xl py-20 flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-[#F5F6FA] rounded-2xl flex items-center justify-center border border-[#E2E4EA]"><Megaphone className="w-6 h-6 text-[#C4C9D4]"/></div>
                <p className="text-sm font-semibold text-[#9CA3AF]">No campaigns yet</p>
                <button onClick={()=>setView("builder")} className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-4 py-2 rounded-xl"><Zap className="w-3.5 h-3.5"/>Go to Builder</button>
              </div>
            ):(
              <div className="space-y-3">
                {campaigns.map(c=>(
                  <div key={c.id} className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 flex items-center gap-4">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0"/>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-[#111827]">{c.name}</p>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border text-emerald-700 bg-emerald-50 border-emerald-200">Completed</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${c.source==="acquisition"?"text-emerald-700 bg-emerald-50 border-emerald-200":"text-sky-700 bg-sky-50 border-sky-200"}`}>
                            {c.source==="acquisition"?<><UserPlus className="w-2.5 h-2.5"/>New Acquisition</>:<><Users className="w-2.5 h-2.5"/>Nurture</>}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1"><Calendar className="w-2.5 h-2.5"/>{new Date(c.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</span>
                          <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1"><Users className="w-2.5 h-2.5"/>{c.leadsCount} recipients</span>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-5">
                        {[{l:"Sent",v:String(c.sentEmails),c:"text-[#1A7340]"},{l:"Open",v:`${c.avgOpenRate}%`,c:"text-sky-600"},{l:"Click",v:`${c.avgClickRate}%`,c:"text-emerald-700"},{l:"Replies",v:String(c.replies),c:"text-emerald-600"}].map(s=>(
                          <div key={s.l} className="text-center"><p className={`text-base font-black ${s.c}`}>{s.v}</p><p className="text-[9px] text-[#9CA3AF] font-bold uppercase">{s.l}</p></div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={()=>setExpandedCamp(expandedCamp===c.id?null:c.id)}
                          className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-1.5 rounded-xl hover:border-[#1A7340]/40 hover:text-[#1A7340]">
                          {expandedCamp===c.id?<ChevronUp className="w-3 h-3"/>:<ChevronDown className="w-3 h-3"/>}Report
                        </button>
                        <button onClick={()=>{setLeads(c.leads.map((l,i)=>({id:`hist-${i}`,company:l.company,contact:l.contact,oem:l.oem,dealSize:250000,bantPct:80})));setCampaignName(c.name);setPhase("idle");setEmails([]);setView("builder");}}
                          className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-1.5 rounded-xl hover:border-[#1A7340]/40">
                          <TrendingUp className="w-3 h-3"/>Re-run
                        </button>
                        <button onClick={()=>deleteCampaign(c.id)} className="w-7 h-7 flex items-center justify-center rounded-xl border border-[#E2E4EA] hover:border-rose-200 hover:bg-rose-50">
                          <Trash2 className="w-3 h-3 text-[#C4C9D4]"/>
                        </button>
                      </div>
                    </div>
                    {expandedCamp===c.id&&c.emailMetrics&&(
                      <div className="border-t border-[#F0F1F5] px-5 pb-5 pt-4 bg-[#FAFAFA] space-y-3">
                        <p className="text-xs font-bold text-[#9CA3AF] uppercase">Per-Email Performance</p>
                        <div className="bg-white rounded-xl border border-[#E2E4EA] overflow-hidden">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-[#F5F6FA]">
                                {["Email Step","Day","Status","Sent","Open Rate","Click Rate","Reply Rate"].map(h=>(
                                  <th key={h} className="text-left px-4 py-2.5 text-[10px] font-bold text-[#9CA3AF] uppercase">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {c.emailMetrics.map(em=>(
                                <tr key={em.id} className="border-t border-[#F5F6FA]">
                                  <td className="px-4 py-3"><p className="text-xs font-bold text-[#111827]">{em.name}</p><p className="text-[10px] text-[#9CA3AF] truncate max-w-[180px]">{em.subject}</p></td>
                                  <td className="px-4 py-3 text-xs text-[#374151]">Day {em.day}</td>
                                  <td className="px-4 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${em.status==="sent"?"text-emerald-700 bg-emerald-50 border-emerald-200":"text-slate-500 bg-slate-50 border-slate-200"}`}>{em.status==="sent"?"Sent":"Skipped"}</span></td>
                                  <td className="px-4 py-3 text-xs font-bold text-[#1A7340]">{em.sent}</td>
                                  {[{v:em.openRate,c:"bg-sky-400",tc:"text-sky-600"},{v:em.clickRate,c:"bg-violet-400",tc:"text-emerald-700"},{v:em.replyRate,c:"bg-emerald-400",tc:"text-emerald-600"}].map((b,bi)=>(
                                    <td key={bi} className="px-4 py-3">
                                      <div className="flex items-center gap-2">
                                        <div className="w-16 h-1.5 bg-[#F0F1F5] rounded-full overflow-hidden"><div className={`h-full ${b.c} rounded-full`} style={{width:`${b.v}%`}}/></div>
                                        <span className={`text-xs font-bold ${b.tc}`}>{b.v}%</span>
                                      </div>
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {c.leads.length>0&&(
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold text-[#9CA3AF] uppercase mr-1">Recipients:</span>
                            {c.leads.slice(0,6).map((l,i)=>(
                              <div key={i} className={`flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${OEM_COLORS[l.oem]??"text-slate-600 bg-slate-50 border-slate-200"}`}>
                                <div className="w-3.5 h-3.5 bg-[#1A7340] rounded-full flex items-center justify-center"><span className="text-[7px] font-black text-white">{l.company[0]}</span></div>
                                {l.company}
                              </div>
                            ))}
                            {c.leads.length>6&&<span className="text-[10px] text-[#9CA3AF] font-semibold">+{c.leads.length-6} more</span>}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══════════════ CAMPAIGN BUILDER ══════════════ */}
        {view==="builder"&&(
        <>
          {fromAcquisition&&leads.length>0&&phase==="idle"&&(
            <div className="bg-[#F5F1FF] border border-[#1A7340]/25 rounded-2xl px-4 py-3 flex items-center gap-3">
              <UserPlus className="w-4 h-4 text-[#1A7340] flex-shrink-0"/>
              <p className="text-xs font-semibold text-[#1A7340]">{leads.length} prospect{leads.length>1?"s":""} from New Acquisition loaded — edit each email's content and rules below, then hit <strong>Run Campaign</strong></p>
              <button onClick={()=>setFromAcquisition(false)} className="ml-auto"><X className="w-3.5 h-3.5 text-[#9CA3AF]"/></button>
            </div>
          )}

          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <Edit3 className="w-4 h-4 text-[#9CA3AF] flex-shrink-0"/>
                <input value={campaignName} onChange={e=>setCampaignName(e.target.value)} disabled={phase!=="idle"}
                  className="text-xl font-bold text-[#111827] bg-transparent border-b border-dashed border-[#E2E4EA] focus:border-[#1A7340] focus:outline-none pb-0.5 flex-1 max-w-lg disabled:cursor-default"/>
              </div>
              <p className="text-sm text-[#6B7280] ml-6">{leads.length>0?`${leads.length} lead${leads.length!==1?"s":""} in sequence`:"No leads — go to Deals or New Acquisition to add leads"}</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Project picker */}
              {projects.length>0&&phase==="idle"&&(
                <div className="relative">
                  <button onClick={()=>setShowProjectPicker(v=>!v)}
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-xl border transition-all ${selectedProjectId?"bg-[#E8F5EE] text-[#1A7340] border-[#1A7340]/30":"bg-white text-[#6B7280] border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                    <FileText className="w-3.5 h-3.5"/>
                    {selectedProjectId?projects.find(p=>p.id===selectedProjectId)?.name??"Project":"Link to Project"}
                    <ChevronDown className="w-3 h-3"/>
                  </button>
                  {showProjectPicker&&(
                    <div className="absolute right-0 top-full mt-1 bg-white border border-[#E2E4EA] rounded-xl shadow-lg z-30 min-w-[200px] overflow-hidden">
                      <div className="px-3 py-2 border-b border-[#F0F1F5]">
                        <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Link to Project</p>
                      </div>
                      {selectedProjectId&&(
                        <button onClick={()=>{setSelectedProjectId(null);setShowProjectPicker(false);}}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-500 font-semibold hover:bg-rose-50 transition-colors border-b border-[#F0F1F5]">
                          <X className="w-3 h-3"/>Unlink project
                        </button>
                      )}
                      {projects.map(p=>(
                        <button key={p.id} onClick={()=>{setSelectedProjectId(p.id);setShowProjectPicker(false);}}
                          className={`w-full flex items-center gap-2 px-3 py-2.5 text-xs text-left transition-colors hover:bg-[#F5F6FA] ${selectedProjectId===p.id?"text-[#1A7340] font-bold":"text-[#374151] font-semibold"}`}>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#1A7340] border border-[#1A7340]/20 flex-shrink-0">{p.brand}</span>
                          <span className="truncate">{p.name}</span>
                          {selectedProjectId===p.id&&<span className="w-1.5 h-1.5 rounded-full bg-[#1A7340] ml-auto flex-shrink-0"/>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <button onClick={()=>setShowNewCampaign(true)}
                className="flex items-center gap-1.5 border border-[#1A7340]/30 text-[#1A7340] bg-[#E8F5EE] text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all">
                <Plus className="w-3.5 h-3.5"/>New Campaign
              </button>
              {phase==="idle"&&channel==="email"&&(
                <>
                  {!customSequence&&extraEmails.length<5&&(
                    <button onClick={()=>setShowAddEmail(true)} className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#1A7340]/40">
                      <Plus className="w-3.5 h-3.5"/>Add Email
                    </button>
                  )}
                  <button onClick={runCampaign} disabled={leads.length===0}
                    className="flex items-center gap-2 bg-[#1A7340] text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-[#155E35] shadow-md hover:shadow-[0_4px_14px_rgba(26,115,64,.4)] disabled:opacity-40 disabled:cursor-not-allowed">
                    <Zap className="w-4 h-4"/>Run Campaign
                  </button>
                </>
              )}
              {phase==="running"&&<div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold px-4 py-2.5 rounded-xl"><Loader2 className="w-4 h-4 animate-spin"/>Sending…</div>}
              {phase==="done"&&(
                <>
                  <button onClick={resetCampaign} className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] bg-white px-4 py-2.5 rounded-xl hover:border-[#1A7340]/40"><RefreshCw className="w-3.5 h-3.5"/>Reset</button>
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold px-4 py-2.5 rounded-xl"><CheckCircle2 className="w-4 h-4"/>Campaign Saved</div>
                </>
              )}
            </div>
          </div>

          {/* Campaign brief banner */}
          {campaignBrief&&phase==="idle"&&(
            <div className="flex items-start gap-3 bg-[#E8F5EE] border border-[#1A7340]/20 rounded-2xl px-4 py-3">
              <FileText className="w-3.5 h-3.5 text-[#1A7340] flex-shrink-0 mt-0.5"/>
              <p className="text-xs text-[#1A7340] leading-relaxed line-clamp-2 font-medium">{campaignBrief}</p>
              <button onClick={()=>setCampaignBrief("")} className="ml-auto flex-shrink-0"><X className="w-3.5 h-3.5 text-[#9CA3AF]"/></button>
            </div>
          )}

          {/* Leads strip */}
          {leads.length>0&&(
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-[#9CA3AF] mr-1"><Users className="w-3.5 h-3.5 inline mr-1"/>Leads:</span>
              {leads.map(l=>(
                <div key={l.id} className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${OEM_COLORS[l.oem]??"text-slate-600 bg-slate-50 border-slate-200"}`}>
                  {l.company}<span className="opacity-60">·</span><span className="font-normal">{fmt(l.dealSize)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Channel tabs */}
          <div className="flex items-center gap-2 flex-wrap border-b border-[#E2E4EA] pb-4">
            {CHANNELS.map(c=>(
              <button key={c.id} onClick={()=>c.available&&setChannel(c.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${c.available?channel===c.id?"bg-[#1A7340] text-white border-[#1A7340] shadow-md":"bg-white text-[#374151] border-[#E2E4EA] hover:border-[#1A7340]/40":"bg-[#F5F6FA] text-[#C4C9D4] border-[#F0F1F5] cursor-default"}`}>
                <c.icon className="w-3.5 h-3.5"/>{c.label}
                {!c.available&&<span className="text-[9px] font-bold bg-[#E2E4EA] text-[#9CA3AF] px-1.5 py-0.5 rounded-full ml-0.5">Soon</span>}
              </button>
            ))}
          </div>

          {channel==="events"&&<EventsTab/>}

          {channel!=="email"&&channel!=="events"&&(
            <div className="bg-white border border-[#E2E4EA] rounded-2xl py-16 flex flex-col items-center gap-3">
              <AlertCircle className="w-6 h-6 text-[#C4C9D4]"/>
              <p className="text-sm font-semibold text-[#9CA3AF]">This channel is coming soon</p>
            </div>
          )}

          {/* ── IDLE: expandable email sequence editor ── */}
          {channel==="email"&&phase==="idle"&&(
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <p className="text-sm font-bold text-[#111827]">Email Sequence</p>
                  <p className="text-xs text-[#9CA3AF]">Click any step to generate content, edit the subject, and configure its dynamic rule</p>
                </div>
              </div>

              {allBaseEmails.map((e,i)=>{
                const draft=idleDrafts[e.id]??makeDefaultDraft(e.id,i,e.subject);
                const isLast=i===allBaseEmails.length-1;
                return (
                  <div key={e.id} className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm">
                    {/* Collapsed header */}
                    <button onClick={()=>toggleExpand(e.id)} className="w-full px-4 py-3.5 flex items-center gap-3 text-left hover:bg-[#FAFAFA] transition-colors">
                      <div className="w-7 h-7 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black text-[#1A7340]">{i+1}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-bold text-[#9CA3AF] uppercase"><Clock className="w-2.5 h-2.5 inline mr-0.5"/>Day {e.day}</span>
                          {!isLast&&(
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${ACTION_META[draft.rule.action].color} ${ACTION_META[draft.rule.action].bg} ${ACTION_META[draft.rule.action].border}`}>
                              <GitBranch className="w-2 h-2 inline mr-0.5"/>{ACTION_META[draft.rule.action].label}
                            </span>
                          )}
                          {draft.generated&&<span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">✓ Content generated</span>}
                          {draft.generating&&<span className="text-[9px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full flex items-center gap-1"><Loader2 className="w-2.5 h-2.5 animate-spin"/>Generating…</span>}
                        </div>
                        <p className="text-sm font-bold text-[#111827]">{e.name}</p>
                        <p className="text-[11px] text-[#9CA3AF] truncate">{draft.subject}</p>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-[#9CA3AF] flex-shrink-0 transition-transform ${draft.expanded?"rotate-180":""}`}/>
                    </button>

                    {/* Expanded panel */}
                    {draft.expanded&&(
                      <div className="border-t border-[#F0F1F5] bg-[#FAFAFA] p-4 space-y-4">

                        {/* Subject editor */}
                        <div>
                          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Subject Line</label>
                          <input value={draft.subject} onChange={ev=>patchDraft(e.id,{subject:ev.target.value})}
                            className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2 focus:outline-none focus:border-[#1A7340]/50 text-[#111827] bg-white"/>
                        </div>

                        {/* Body editor */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase">Email Body</label>
                            <button onClick={()=>generateBody(e.id)} disabled={draft.generating}
                              className="flex items-center gap-1.5 text-xs font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-3 py-1.5 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                              {draft.generating?<Loader2 className="w-3 h-3 animate-spin"/>:<Sparkles className="w-3 h-3"/>}
                              {draft.generating?"Generating…":"Generate with AI"}
                            </button>
                          </div>
                          <textarea
                            value={draft.generating?"":draft.body}
                            onChange={ev=>patchDraft(e.id,{body:ev.target.value})}
                            placeholder={draft.generating?"Generating personalised email content…":"Click 'Generate with AI' above, or write your email body here"}
                            rows={9}
                            className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] bg-white resize-none leading-relaxed font-mono"/>
                        </div>

                        {/* Branch rule editor */}
                        <div className="border-t border-[#E2E4EA] pt-3">
                          <p className="text-[10px] font-bold text-[#1A7340] uppercase mb-2.5 flex items-center gap-1.5">
                            <GitBranch className="w-3 h-3"/>Dynamic Rule — what happens if recipients don't engage?
                          </p>
                          {!isLast?(
                            <BranchRuleEditor rule={draft.rule} onChange={r=>patchDraft(e.id,{rule:r})} readOnly={false}/>
                          ):(
                            <p className="text-[11px] text-[#9CA3AF]">Last email — no branching rule needed</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add email card */}
              <button onClick={()=>setShowAddEmail(true)}
                className="w-full bg-white border-2 border-dashed border-[#E2E4EA] rounded-2xl py-4 flex items-center justify-center gap-2 text-sm font-bold text-[#C4C9D4] hover:border-[#1A7340]/40 hover:text-[#1A7340] hover:bg-[#F5F1FF] transition-all group">
                <Plus className="w-4 h-4"/><span>Add another email step</span>
              </button>
            </div>
          )}

          {/* ── RUNNING / DONE: vertical execution timeline ── */}
          {channel==="email"&&(phase==="running"||phase==="done")&&(
            <div className="space-y-4">
              {/* Overall progress */}
              <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-bold text-[#111827]">Campaign Progress</p>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${phase==="done"?"text-emerald-700 bg-emerald-50 border-emerald-200":"text-amber-700 bg-amber-50 border-amber-200"}`}>
                    {phase==="done"?<><CheckCircle2 className="w-3 h-3"/>All emails processed</>:<><Loader2 className="w-3 h-3 animate-spin"/>Running — click Send Now on scheduled emails when ready</>}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {(()=>{
                    const sentEmails=emails.filter(e=>e.status==="sent");
                    return [
                      {label:"Emails Sent",  value:sentEmails.length,                                                                                                       c:"text-[#1A7340]"  },
                      {label:"Avg Open",     value:`${sentEmails.length?Math.round(sentEmails.reduce((s,e)=>s+e.metrics.openRate,0)/sentEmails.length):0}%`,                c:"text-sky-600"    },
                      {label:"Avg Click",    value:`${sentEmails.length?Math.round(sentEmails.reduce((s,e)=>s+e.metrics.clickRate,0)/sentEmails.length):0}%`,               c:"text-emerald-700" },
                      {label:"Replies",      value:emails.reduce((s,e)=>s+e.metrics.replied,0),                                                                             c:"text-emerald-600"},
                    ];
                  })().map(k=>(
                    <div key={k.label} className="text-center p-2 bg-[#F5F6FA] rounded-xl">
                      <p className={`text-xl font-black ${k.c}`}>{k.value}</p>
                      <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
                <div className="mb-5">
                  <h3 className="text-sm font-bold text-[#111827]">Email Timeline</h3>
                  <p className="text-xs text-[#9CA3AF]">Dynamic rules apply automatically · set the rule on each scheduled email before sending · click Send Now when ready</p>
                </div>
                {emails.map((email,i)=>(
                  <EmailTimelineCard key={email.id} email={email}
                    showRuleEditor={i<emails.length-1}
                    prevMetrics={i>0?emails[i-1].metrics:undefined}
                    onSendNow={()=>sendNow(i)}
                    onRuleChange={r=>updateRule(i,r)}
                    onBookCall={setBookingLead}/>
                ))}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center flex-shrink-0"><div className={`w-3 h-3 rounded-full border-2 ${phase==="done"?"border-emerald-500 bg-emerald-500":"border-slate-200"}`}/></div>
                  <p className="text-xs font-semibold text-[#9CA3AF] pt-0.5 pb-2">{phase==="done"?"✓ Campaign complete — view full report in All Campaigns":"Remaining emails will appear here as you send them"}</p>
                </div>
              </div>
            </div>
          )}
        </>
        )}
      </div>
    </DashboardLayout>
  );
}
