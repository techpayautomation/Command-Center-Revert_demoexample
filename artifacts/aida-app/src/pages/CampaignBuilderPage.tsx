import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand, Brand } from "@/context/BrandContext";
import {
  ArrowRight, ArrowLeft, Check, Mail, Linkedin, Video, Target,
  CalendarDays, Briefcase, Sparkles, Building2, Users, Clock,
  ChevronDown, ChevronUp, Pencil, CheckCircle2, Zap, Play, RefreshCw,
  X, Phone, ExternalLink, GitBranch, Send, Loader2, Eye, EyeOff,
  MessageSquare, Plus, BarChart3, TrendingUp, Megaphone, FileText,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════ */
type CampaignType  = "email"|"linkedin"|"webinar"|"abm"|"event"|"mdf";
type Objective     = "demand-gen"|"pipeline"|"partner-enablement"|"cross-sell"|"brand-awareness"|"event-promo";
type BranchAction  = "none"|"resend_subject"|"skip_to_next"|"switch_channel"|"mark_cold";
type BranchTrigger = "not_opened"|"not_clicked"|"not_replied";
type Phase         = "wizard"|"running"|"done";

interface BranchRule    { trigger:BranchTrigger; action:BranchAction; altSubject?:string; channel?:"linkedin"|"sms"; }
interface RecipientRow  { id:string; company:string; contact:string; email:string; eligible:boolean; opened:boolean; clicked:boolean; replied:boolean; }
interface EmailMetrics  { sent:number; opened:number; openRate:number; clicked:number; clickRate:number; replied:number; replyRate:number; }
interface RunningEmail  { id:number; label:string; subject:string; channel:string; day:number; scheduledDate:string; status:"pending"|"sending"|"sent"|"scheduled"|"skipped"; sentAt?:string; metrics:EmailMetrics; recipients:RecipientRow[]; rule:BranchRule; }

interface ContentPiece  { id:string; label:string; subject?:string; body:string; channel:string; }
interface TargetAccount { id:string; name:string; industry:string; contacts:number; location:string; tier:"A"|"B"|"C"; selected:boolean; }

interface CampaignData {
  brandId:string; name:string; type:CampaignType|""; objective:Objective|"";
  contentPieces:ContentPiece[]; accounts:TargetAccount[];
  startDate:string; endDate:string; sendFrequency:string;
}

/* ═══════════════════════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════════════════════ */
const STEPS = [
  {num:1,label:"Brand"},{num:2,label:"Campaign"},{num:3,label:"Content"},
  {num:4,label:"Audience"},{num:5,label:"Launch"},
];

const CAMPAIGN_TYPES: {id:CampaignType;label:string;icon:React.FC<{className?:string}>;desc:string;pieces:string}[] = [
  {id:"email",    label:"Email Sequence",    icon:Mail,         desc:"Multi-touch nurture sequence",        pieces:"5 emails"  },
  {id:"linkedin", label:"LinkedIn Campaign", icon:Linkedin,     desc:"Brand & thought-leadership posts",    pieces:"4 posts"   },
  {id:"webinar",  label:"Webinar",           icon:Video,        desc:"Invite, reminder & follow-up",        pieces:"3 emails"  },
  {id:"abm",      label:"ABM Campaign",      icon:Target,       desc:"Account-based personalised outreach", pieces:"4 emails"  },
  {id:"event",    label:"Event Playbook",    icon:CalendarDays, desc:"Pre, during & post-event content",    pieces:"4 pieces"  },
  {id:"mdf",      label:"Partner MDF",       icon:Briefcase,    desc:"MDF-funded partner activation kit",   pieces:"4 pieces"  },
];

const OBJECTIVES: {id:Objective;label:string}[] = [
  {id:"demand-gen",         label:"Demand Generation"    },
  {id:"pipeline",           label:"Pipeline Acceleration"},
  {id:"partner-enablement", label:"Partner Enablement"   },
  {id:"cross-sell",         label:"Cross-sell / Up-sell" },
  {id:"brand-awareness",    label:"Brand Awareness"      },
  {id:"event-promo",        label:"Event Promotion"      },
];

const FREQUENCIES = ["Daily","Every 2 days","Every 3 days","Weekly","Bi-weekly"];

const FREQ_DAYS: Record<string,number> = {
  "Daily":1,"Every 2 days":2,"Every 3 days":3,"Weekly":7,"Bi-weekly":14,
};

const EMAIL_RATES = [
  {open:68,click:34,reply:12},{open:54,click:28,reply:8},
  {open:61,click:41,reply:10},{open:49,click:22,reply:7},{open:43,click:19,reply:5},
];

const ACTION_META: Record<BranchAction,{label:string;color:string;bg:string;border:string}> = {
  none:           {label:"Continue sequence",        color:"text-slate-600",  bg:"bg-slate-50",  border:"border-slate-200" },
  resend_subject: {label:"Re-send: new subject",     color:"text-emerald-700",bg:"bg-emerald-50",border:"border-emerald-200"},
  skip_to_next:   {label:"Skip to next",             color:"text-amber-700",  bg:"bg-amber-50",  border:"border-amber-200" },
  switch_channel: {label:"Switch channel",           color:"text-sky-700",    bg:"bg-sky-50",    border:"border-sky-200"   },
  mark_cold:      {label:"Mark as cold",             color:"text-slate-500",  bg:"bg-slate-50",  border:"border-slate-200" },
};

const TRIGGER_LABELS: Record<BranchTrigger,string> = {
  not_opened:"not opened",not_clicked:"not clicked",not_replied:"not replied",
};

const TIER_COLORS: Record<string,string> = {
  A:"text-emerald-700 bg-emerald-50 border-emerald-200",
  B:"text-sky-700 bg-sky-50 border-sky-200",
  C:"text-amber-700 bg-amber-50 border-amber-200",
};

const SEED_ACCOUNTS: Omit<TargetAccount,"selected">[] = [
  {id:"a1",  name:"Tata Consultancy Services",  industry:"Technology",        contacts:2300,location:"Mumbai",    tier:"A"},
  {id:"a2",  name:"Infosys Limited",            industry:"Technology",        contacts:1840,location:"Bangalore", tier:"A"},
  {id:"a3",  name:"Wipro Technologies",         industry:"Technology",        contacts:1520,location:"Bangalore", tier:"A"},
  {id:"a4",  name:"HCL Technologies",           industry:"Technology",        contacts:1280,location:"Noida",     tier:"A"},
  {id:"a5",  name:"Tech Mahindra",              industry:"Technology",        contacts: 960,location:"Pune",      tier:"B"},
  {id:"a6",  name:"HDFC Bank",                  industry:"Financial Services",contacts:1100,location:"Mumbai",    tier:"A"},
  {id:"a7",  name:"ICICI Bank",                 industry:"Financial Services",contacts: 870,location:"Mumbai",    tier:"A"},
  {id:"a8",  name:"Reliance Jio",               industry:"Telecom",           contacts: 740,location:"Mumbai",    tier:"B"},
  {id:"a9",  name:"Airtel Business",            industry:"Telecom",           contacts: 620,location:"Delhi",     tier:"B"},
  {id:"a10", name:"Mahindra & Mahindra",        industry:"Automotive",        contacts: 580,location:"Pune",      tier:"B"},
  {id:"a11", name:"Bajaj Finserv",              industry:"Financial Services",contacts: 490,location:"Pune",      tier:"B"},
  {id:"a12", name:"Apollo Hospitals",           industry:"Healthcare",        contacts: 430,location:"Hyderabad", tier:"C"},
];

const MOCK_CONTACTS: Record<string,string[]> = {
  "Tata Consultancy Services":["Anand Krishnamurthy","Deepa Venkatesan"],
  "Infosys Limited":["Priya Nair","Rohit Mehta"],
  "Wipro Technologies":["Suresh Babu","Kavita Sharma"],
  "HCL Technologies":["Ajay Gupta","Meena Iyer"],
  "Tech Mahindra":["Vikram Bhatia","Sunita Rao"],
  "HDFC Bank":["Arjun Patel","Neha Joshi"],
  "ICICI Bank":["Sanjay Kumar","Pooja Agarwal"],
  "Reliance Jio":["Ravi Desai","Anita Singh"],
  "Airtel Business":["Kiran Reddy","Manish Tiwari"],
  "Mahindra & Mahindra":["Sunil Patil","Geeta Kulkarni"],
  "Bajaj Finserv":["Rahul Shah","Divya Menon"],
  "Apollo Hospitals":["Dr. Anil Khanna","Meghna Shetty"],
};

const DEFAULT_RULE: BranchRule = {trigger:"not_opened",action:"resend_subject",altSubject:""};

/* ═══════════════════════════════════════════════════════════════
   CONTENT GENERATION (brand-guided)
═══════════════════════════════════════════════════════════════ */
function generateContent(brand:Brand,type:CampaignType,objective:string):ContentPiece[] {
  const bn=brand.name;
  const obj=OBJECTIVES.find(o=>o.id===objective)?.label??"Growth";
  if (type==="email") return [
    {id:"e1",label:"Email 1 — Introduction",  channel:"Email",subject:`Why leading enterprises are rethinking ${obj}`,body:`Hi [First Name],\n\nAt ${bn}, we work with technology leaders across India navigating ${obj}.\n\nOver the past 12 months, we've partnered with 40+ enterprise accounts to deploy proven frameworks that reduce time-to-pipeline by 37%.\n\nI'd love to share what's working — can I grab 15 minutes?\n\nBest,\n[Your Name]\n${bn}`},
    {id:"e2",label:"Email 2 — Value Proof",   channel:"Email",subject:`How [Company] can achieve ${obj} in 90 days`,body:`Hi [First Name],\n\nA customer similar to [Company] reduced their sales cycle by 28% and increased qualified pipeline by 3x using the ${bn} MaaS framework.\n\nThe approach:\n• AI-generated campaign content aligned to their brand\n• Automated multi-touch email sequences\n• Real-time partner activation tracking\n\nWould this be relevant for your team?\n\nBest,\n[Your Name]`},
    {id:"e3",label:"Email 3 — Social Proof",  channel:"Email",subject:`What your peers are saying about ${bn}`,body:`Hi [First Name],\n\n"We saw a 40% lift in partner-led pipeline within 6 weeks." — VP Marketing, Tier-1 Technology Distributor\n\nOur customers span 12 verticals across India, Southeast Asia, and the Middle East.\n\nAre you attending any upcoming industry events? I'd love to connect in person.\n\n[Your Name]`},
    {id:"e4",label:"Email 4 — Urgency",       channel:"Email",subject:`Limited Q3 onboarding slots — ${bn}`,body:`Hi [First Name],\n\nWe're onboarding a select group of enterprise accounts in Q3 with dedicated onboarding, a custom brand kit, and priority access to our AI content engine.\n\nOnly 5 spots remaining.\n\nShall I hold one for [Company]?\n\n[Your Name]\n${bn}`},
    {id:"e5",label:"Email 5 — Final CTA",     channel:"Email",subject:`Last chance — book your ${bn} strategy call`,body:`Hi [First Name],\n\nThis will be my last note for now.\n\nIf ${obj} is on your roadmap for FY26, I believe ${bn} can help you get there faster.\n\nBook a 20-minute call: [Calendar Link]\n\n[Your Name]`},
  ];
  if (type==="linkedin") return [
    {id:"l1",label:"Post 1 — Thought Leadership",channel:"LinkedIn",body:`📊 The #1 mistake enterprise teams make with ${obj}?\n\nThey treat it as a campaign. We treat it as a system.\n\nAt ${bn}, brands that deploy always-on AI-powered content engines outperform campaign-first teams by 3.4x.\n\n→ Brand-guided content at scale\n→ Multi-channel execution without overhead\n→ Real-time reporting tied to revenue\n\n#MaaS #${bn} #B2BMarketing`},
    {id:"l2",label:"Post 2 — Solution Showcase",  channel:"LinkedIn",body:`🚀 Introducing the ${bn} MaaS Growth Engine.\n\n✅ Brand-consistent content across 12+ formats\n✅ AI-powered campaign execution in hours, not weeks\n✅ End-to-end pipeline visibility\n\n📈 37% faster campaign launch\n📈 3x increase in partner-activated pipeline\n📈 68% reduction in content costs\n\n#${bn} #AIMarketing`},
    {id:"l3",label:"Post 3 — Customer Story",     channel:"LinkedIn",body:`💬 "We went from a 6-week cycle to under 48 hours."\n\n— Head of Channel Marketing, Tier-1 Distributor\n\nThis team manages 8 OEM brands simultaneously. Before ${bn}, every campaign required separate agency briefs.\n\nNow?\n→ Brief enters the platform\n→ AI generates brand-aligned content\n→ Campaign is live in 2 days\n\n#CaseStudy #${bn}`},
    {id:"l4",label:"Post 4 — CTA / Event",        channel:"LinkedIn",body:`📅 Joining us at [Industry Event]?\n\nThe ${bn} team will be at Booth [X] — 20-minute personalised demos showing how your brand can:\n→ Launch campaigns in 48 hours\n→ Activate channel partners at scale\n→ Track pipeline from brief to close\n\nDM me to reserve your slot.\n\n#${bn} #ChannelMarketing`},
  ];
  if (type==="webinar") return [
    {id:"w1",label:"Email 1 — Save the Date",  channel:"Email",subject:`You're invited: ${obj} Masterclass with ${bn}`,body:`Hi [First Name],\n\nWe're hosting an exclusive virtual masterclass — **${obj}: The AI-Powered Playbook.**\n\n📅 Date: [Event Date] | ⏰ 11:00 AM IST\n🎤 Speaker: [Expert Name], ${bn}\n\nWhat you'll learn:\n• How leading distributors are using AI to 10x their campaign output\n• The exact ${bn} MaaS Growth Engine framework\n• Live Q&A\n\n👉 Register (limited to 200 seats): [Registration Link]\n\n[Your Name]`},
    {id:"w2",label:"Email 2 — 3-Day Reminder", channel:"Email",subject:`3 days to go — your seat for the ${bn} Masterclass`,body:`Hi [First Name],\n\nJust a reminder — the **${obj} Masterclass** is in 3 days!\n\n📅 [Event Date] | 11:00 AM IST\n\nYou're registered ✅ — we'll send the join link 30 minutes before we go live.\n\nSee you there!\n\n[Your Name]`},
    {id:"w3",label:"Email 3 — Post-Webinar",   channel:"Email",subject:`Recording inside — ${obj} Masterclass replay`,body:`Hi [First Name],\n\nThank you for joining! Here's your access:\n\n📹 Full recording: [Recording Link]\n📄 Slides: [Slides Link]\n📋 Resource pack: [Download Link]\n\nI'm offering 5 free strategy calls this month.\n\n👉 Book yours: [Calendar Link]\n\n[Your Name]`},
  ];
  if (type==="abm") return [
    {id:"ab1",label:"Email 1 — Personalised Intro",channel:"Email",subject:`${bn} + [Company] — a conversation worth having`,body:`Hi [First Name],\n\nI've been following [Company]'s work in [Industry]. At ${bn}, we've been helping organisations at exactly this stage accelerate their ${obj} motion.\n\nI'd love to show you what this looks like for a business like [Company].\n\n15 minutes? I'll come prepared with a customised overview.\n\n[Your Name]\n${bn}`},
    {id:"ab2",label:"Email 2 — Business Case",     channel:"Email",subject:`The [Company] opportunity — by the numbers`,body:`Hi [First Name],\n\nBased on what I know about [Company], I've put together a quick business case:\n\n• 40–60% reduction in campaign production time\n• 2.5–3x increase in partner-activated opportunities\n• 15–20% improvement in MQL-to-SQL conversion\n\nShall I send over the full document?\n\n[Your Name]`},
    {id:"ab3",label:"Email 3 — Executive Reach",   channel:"Email",subject:`A note from [Your Name] at ${bn}`,body:`Hi [Executive Name],\n\n${bn} has built a Marketing-as-a-Service platform helping enterprise teams like [Company] achieve ${obj} without scaling headcount.\n\nI believe there's a meaningful opportunity here. I'd welcome 20 minutes.\n\n[Calendar Link]\n\n[Your Name], ${bn}`},
    {id:"ab4",label:"Email 4 — Final Outreach",    channel:"Email",subject:`Closing the loop — [Company] + ${bn}`,body:`Hi [First Name],\n\nI'll keep this brief.\n\nIf this isn't a priority right now, I completely understand — I'll follow up next quarter.\n\nThank you for your time.\n\n[Your Name]`},
  ];
  return [
    {id:"p1",label:"Piece 1 — Pre-Event Announcement",  channel:"Email",  subject:`${bn} at [Event] — book your session`,body:`Hi [First Name],\n\n${bn} will be at [Event Name]. Join us for a dedicated session on ${obj}.\n\n📅 [Date] | 📍 [Location]\n\n👉 Reserve your spot: [Link]\n\n[Your Name]`},
    {id:"p2",label:"Piece 2 — Partner Activation Kit", channel:"Content",body:`# ${bn} Partner Activation Kit\n\n## Campaign Overview\nObjective: ${obj}\nDuration: 6 weeks\n\n## Content Pack\n- Email sequence (5 templates)\n- LinkedIn posts (4 templates)\n- Landing page copy\n- Sales talk track`},
    {id:"p3",label:"Piece 3 — Social Media Pack",      channel:"LinkedIn",body:`🤝 Proud to partner with ${bn} to bring world-class ${obj} capabilities to our customers.\n\n✅ AI-powered campaign execution\n✅ Brand-consistent content at scale\n✅ Real-time pipeline reporting\n\n[Partner Company] × ${bn}`},
    {id:"p4",label:"Piece 4 — Post-Campaign Report",   channel:"Content",body:`# Campaign Performance Summary\n\nCampaign: ${obj} — ${bn} Partnership\n\n| Metric | Target | Actual |\n|--------|--------|--------|\n| Emails Sent | 1,000 | — |\n| Open Rate | 28% | — |\n| MQLs | 45 | — |`},
  ];
}

/* ═══════════════════════════════════════════════════════════════
   HELPER COMPONENTS
═══════════════════════════════════════════════════════════════ */
function Card({children,className="",style}:{children:React.ReactNode;className?:string;style?:React.CSSProperties}) {
  return <div className={`bg-white border border-[#E2E4EA] rounded-2xl shadow-sm ${className}`} style={style}>{children}</div>;
}
function FieldLabel({children,required}:{children:React.ReactNode;required?:boolean}) {
  return <label className="block text-xs font-bold text-[#374151] mb-1.5">{children}{required&&<span className="text-red-400 ml-0.5">*</span>}</label>;
}
function SectionTitle({children,sub}:{children:React.ReactNode;sub?:string}) {
  return <div className="mb-5"><h3 className="text-sm font-bold text-[#111827]">{children}</h3>{sub&&<p className="text-xs text-[#6B7280] mt-0.5">{sub}</p>}</div>;
}
function StepBubble({step,current}:{step:typeof STEPS[0];current:number}) {
  const done=current>step.num, active=current===step.num;
  return (
    <div className="flex flex-col items-center gap-1 min-w-0">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${done?"bg-[#1A7340] text-white":active?"bg-[#1A7340] text-white ring-4 ring-[#1A7340]/20":"bg-[#F5F6FA] text-[#9CA3AF] border border-[#E2E4EA]"}`}>
        {done?<Check className="w-3.5 h-3.5"/>:step.num}
      </div>
      <span className={`text-[10px] font-semibold hidden sm:block ${active?"text-[#1A7340]":done?"text-[#374151]":"text-[#9CA3AF]"}`}>{step.label}</span>
    </div>
  );
}

/* ── BookingModal ── */
const SLOTS=[
  {label:"Today",    time:"3:00 PM IST", date:"Mon 26 May"},
  {label:"Tomorrow", time:"10:00 AM IST",date:"Tue 27 May"},
  {label:"Tomorrow", time:"2:00 PM IST", date:"Tue 27 May"},
  {label:"Wednesday",time:"11:00 AM IST",date:"Wed 28 May"},
];
function BookingModal({lead,onClose,onBooked}:{lead:{company:string;contact:string}|null;onClose:()=>void;onBooked:()=>void}) {
  const [selected,setSelected]=useState<number|null>(null);
  const [confirmed,setConfirmed]=useState(false);
  if (!lead) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.5)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full" onClick={e=>e.stopPropagation()}>
        {!confirmed?(<>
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
        </>):(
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

/* ── BranchRuleEditor ── */
function BranchRuleEditor({rule,onChange,readOnly=false}:{rule:BranchRule;onChange:(r:BranchRule)=>void;readOnly?:boolean}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">If recipient</span>
        {readOnly?(
          <span className="text-[11px] font-bold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-1 rounded-lg">{TRIGGER_LABELS[rule.trigger]}</span>
        ):(
          <select value={rule.trigger} onChange={e=>onChange({...rule,trigger:e.target.value as BranchTrigger})}
            className="text-[11px] font-bold border border-[#E2E4EA] rounded-lg px-2 py-1 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer">
            <option value="not_opened">is not opened</option>
            <option value="not_clicked">is not clicked</option>
            <option value="not_replied">has no reply</option>
          </select>
        )}
        <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">then</span>
        {readOnly?(
          <span className={`text-[11px] font-bold px-2 py-1 rounded-lg border ${ACTION_META[rule.action].color} ${ACTION_META[rule.action].bg} ${ACTION_META[rule.action].border}`}>{ACTION_META[rule.action].label}</span>
        ):(
          <select value={rule.action} onChange={e=>onChange({...rule,action:e.target.value as BranchAction})}
            className="text-[11px] font-bold border border-[#E2E4EA] rounded-lg px-2 py-1 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer">
            {(Object.keys(ACTION_META) as BranchAction[]).map(a=><option key={a} value={a}>{ACTION_META[a].label}</option>)}
          </select>
        )}
      </div>
      {!readOnly&&rule.action==="resend_subject"&&(
        <input value={rule.altSubject??""} onChange={e=>onChange({...rule,altSubject:e.target.value})}
          placeholder="Alternative subject line…"
          className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] bg-white"/>
      )}
      {!readOnly&&rule.action==="switch_channel"&&(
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

/* ── EmailTimelineCard ── */
function EmailTimelineCard({email,isLast,onSendNow,onRuleChange,onBookCall,prevMetrics}:{
  email:RunningEmail;isLast:boolean;onSendNow:()=>void;onRuleChange:(r:BranchRule)=>void;
  onBookCall:(c:{company:string;contact:string})=>void;prevMetrics?:EmailMetrics;
}) {
  const [showRecipients,setShowRecipients]=useState(false);
  const [showRule,setShowRule]=useState(email.status==="scheduled");

  const sm={
    pending:  {color:"text-slate-400",  bg:"bg-slate-50",   border:"border-slate-200",  dot:"bg-slate-300",  label:"Pending"  },
    sending:  {color:"text-amber-600",  bg:"bg-amber-50",   border:"border-amber-200",  dot:"bg-amber-400",  label:"Sending…" },
    sent:     {color:"text-emerald-700",bg:"bg-emerald-50", border:"border-emerald-200",dot:"bg-emerald-500",label:"Sent"     },
    scheduled:{color:"text-sky-700",    bg:"bg-sky-50",     border:"border-sky-200",    dot:"bg-sky-400",    label:"Scheduled"},
    skipped:  {color:"text-slate-500",  bg:"bg-slate-50",   border:"border-slate-200",  dot:"bg-slate-300",  label:"Skipped"  },
  }[email.status];

  const eligibleCount =email.recipients.filter(r=>r.eligible).length;
  const notOpenedCount=email.recipients.filter(r=>r.eligible&&!r.opened).length;

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center flex-shrink-0 pt-4">
        <div className={`w-3 h-3 rounded-full border-2 ${email.status==="sending"?"border-amber-400 animate-pulse":email.status==="sent"?"border-emerald-500 bg-emerald-500":email.status==="skipped"?"border-slate-300 bg-slate-300":"border-sky-400 bg-white"}`}/>
        {!isLast&&<div className="w-px flex-1 bg-[#E2E4EA] mt-1"/>}
      </div>
      <div className={`flex-1 mb-3 rounded-2xl border overflow-hidden ${email.status==="sent"?"border-emerald-200":email.status==="sending"?"border-amber-200":email.status==="skipped"?"border-slate-200 opacity-60":"border-[#E2E4EA]"}`}>
        {/* Header */}
        <div className={`px-4 py-3.5 flex items-center gap-3 ${email.status==="sent"?"bg-emerald-50/60":email.status==="sending"?"bg-amber-50/60":email.status==="skipped"?"bg-slate-50":"bg-white"}`}>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold text-[#9CA3AF] uppercase flex items-center gap-1"><Clock className="w-2.5 h-2.5"/>Day {email.day}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${sm.bg} ${sm.color} ${sm.border}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sm.dot} ${email.status==="sending"?"animate-pulse":""}`}/>{sm.label}
                {email.status==="sent"&&email.sentAt&&<span className="font-normal ml-1 opacity-70">{email.sentAt}</span>}
              </span>
              <span className="text-[10px] font-bold text-[#9CA3AF] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-lg">{email.channel}</span>
              {email.status==="scheduled"&&prevMetrics&&prevMetrics.sent>0&&(
                <span className="text-[10px] text-[#9CA3AF]">~{eligibleCount} of {prevMetrics.sent} eligible</span>
              )}
            </div>
            <p className="text-sm font-bold text-[#111827] mt-0.5 truncate">{email.label}</p>
            {email.subject&&<p className="text-[11px] text-[#6B7280] truncate">{email.subject}</p>}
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

        {/* Sent metrics */}
        {email.status==="sent"&&(
          <div className="px-4 py-3 border-t border-emerald-100 bg-white">
            <div className="grid grid-cols-4 gap-4 mb-3">
              {[
                {label:"Sent",    value:email.metrics.sent,           color:"text-[#1A7340]"  },
                {label:"Opened",  value:`${email.metrics.openRate}%`, color:"text-sky-600"    },
                {label:"Clicked", value:`${email.metrics.clickRate}%`,color:"text-emerald-700"},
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
                      {["Company","Contact","Opened","Clicked","Replied","Action"].map(h=>(
                        <th key={h} className="text-left px-3 py-2 text-[9px] font-bold text-[#9CA3AF] uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {email.recipients.filter(r=>r.eligible).map(r=>{
                      const triggered=email.rule.trigger==="not_opened"?!r.opened:email.rule.trigger==="not_clicked"?!r.clicked:!r.replied;
                      const appliedAction=triggered?email.rule.action:"none";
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
                              <button onClick={()=>onBookCall({company:r.company,contact:r.contact})}
                                className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-1">
                                <Phone className="w-2.5 h-2.5"/>Book Call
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

        {/* Branch rule */}
        {email.status!=="skipped"&&(
          <div className="px-4 py-3 border-t border-[#F0F1F5] bg-[#FAFAFA]">
            {email.status==="scheduled"?(
              <>
                <p className="text-[10px] font-bold text-[#1A7340] uppercase mb-2.5 flex items-center gap-1.5">
                  <GitBranch className="w-3 h-3"/>Dynamic Rule — what happens if recipients don't engage?
                </p>
                <BranchRuleEditor rule={email.rule} onChange={onRuleChange} readOnly={false}/>
              </>
            ):(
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

/* ── AddEmailModal ── */
function AddEmailModal({onAdd,onClose}:{onAdd:(e:{label:string;subject:string;day:number})=>void;onClose:()=>void}) {
  const [label,setLabel]=useState(""); const [subject,setSubject]=useState(""); const [day,setDay]=useState(25);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(17,24,39,0.4)",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="bg-white rounded-2xl border border-[#E2E4EA] shadow-2xl w-full max-w-md" onClick={e=>e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
          <p className="text-sm font-black text-[#111827]">Add Step to Sequence</p>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF]"/></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Step Name</label>
            <input value={label} onChange={e=>setLabel(e.target.value)} placeholder="e.g. Re-engagement Nudge"
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Subject Line</label>
            <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. One last thought on [Company]"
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
          <button onClick={()=>{if(label&&subject){onAdd({label,subject,day});onClose();}}} disabled={!label||!subject}
            className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed">
            Add Step
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════════ */
function buildRecipients(accounts:TargetAccount[],eligible:boolean[],rates:{open:number;click:number;reply:number}):RecipientRow[] {
  const rows:RecipientRow[]=[];
  accounts.forEach((acc,ai)=>{
    const names=MOCK_CONTACTS[acc.name]??[`Contact A`,`Contact B`];
    names.forEach((name,ni)=>{
      const idx=ai*2+ni;
      const isEligible=eligible[idx]??true;
      const opened =isEligible&&Math.random()<rates.open/100;
      const clicked=opened&&Math.random()<rates.click/100;
      const replied=clicked&&Math.random()<rates.reply/100;
      rows.push({id:`${acc.id}-${ni}`,company:acc.name,contact:name,
        email:`${name.split(" ")[0].toLowerCase()}@${acc.name.toLowerCase().replace(/[^a-z]/g,"")}.com`,
        eligible:isEligible,opened,clicked,replied});
    });
  });
  return rows;
}

function applyRule(recipients:RecipientRow[],rule:BranchRule):boolean[] {
  return recipients.map(r=>{
    if(!r.eligible) return false;
    const triggered=rule.trigger==="not_opened"?!r.opened:rule.trigger==="not_clicked"?!r.clicked:!r.replied;
    if(triggered&&(rule.action==="mark_cold"||rule.action==="skip_to_next")) return false;
    return true;
  });
}

function buildMetrics(recs:RecipientRow[]):EmailMetrics {
  const el=recs.filter(r=>r.eligible);
  const sent=el.length,opened=el.filter(r=>r.opened).length,clicked=el.filter(r=>r.clicked).length,replied=el.filter(r=>r.replied).length;
  return {sent,opened,openRate:sent?Math.round(opened/sent*100):0,clicked,clickRate:sent?Math.round(clicked/sent*100):0,replied,replyRate:sent?Math.round(replied/sent*100):0};
}

function scheduledDate(day:number,base:Date):string {
  const d=new Date(base); d.setDate(d.getDate()+day-1);
  return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function CampaignBuilderPage() {
  const {brands,activeBrand,addCampaign,updateCampaign,completeCampaign,saveCampaignReport} = useBrand();
  const [,navigate]=useLocation();

  /* Wizard state */
  const [step,setStep]=useState(1);
  const [generating,setGenerating]=useState(false);
  const [editingId,setEditingId]=useState<string|null>(null);

  const today=new Date().toISOString().split("T")[0];
  const twoWeeks=new Date(Date.now()+14*86400000).toISOString().split("T")[0];

  const [data,setData]=useState<CampaignData>({
    brandId:activeBrand?.id??"", name:"", type:"", objective:"",
    contentPieces:[],
    accounts:SEED_ACCOUNTS.map(a=>({...a,selected:false})),
    startDate:today, endDate:twoWeeks, sendFrequency:"Every 2 days",
  });
  const set=<K extends keyof CampaignData>(key:K,val:CampaignData[K])=>setData(p=>({...p,[key]:val}));

  const selectedBrand   =brands.find(b=>b.id===data.brandId)??null;
  const selectedType    =CAMPAIGN_TYPES.find(t=>t.id===data.type)??null;
  const selectedAccounts=data.accounts.filter(a=>a.selected);
  const totalContacts   =selectedAccounts.reduce((s,a)=>s+a.contacts,0);

  useEffect(()=>{
    if(selectedBrand&&selectedType)
      set("name",`${selectedBrand.name} — ${selectedType.label} ${new Date().toLocaleDateString("en-GB",{month:"short",year:"numeric"})}`);
  },[data.brandId,data.type]);

  /* Execution state */
  const [phase,setPhase]=useState<Phase>("wizard");
  const [emails,setEmails]=useState<RunningEmail[]>([]);
  const [bookingLead,setBookingLead]=useState<{company:string;contact:string}|null>(null);
  const [showAddEmail,setShowAddEmail]=useState(false);
  const runTimers=useRef<ReturnType<typeof setTimeout>[]>([]);
  const campaignStart=useRef<Date>(new Date());

  /* Step nav */
  const canNext=():boolean=>{
    if(step===1) return !!data.brandId;
    if(step===2) return !!data.name.trim()&&!!data.type&&!!data.objective;
    if(step===3) return data.contentPieces.length>0;
    if(step===4) return selectedAccounts.length>0&&!!data.startDate&&!!data.endDate;
    return true;
  };
  const next=()=>{if(canNext())setStep(s=>Math.min(5,s+1));};
  const prev=()=>setStep(s=>Math.max(1,s-1));

  /* Content generation */
  const generateNow=()=>{
    if(!selectedBrand||!data.type||!data.objective) return;
    setGenerating(true);
    setTimeout(()=>{set("contentPieces",generateContent(selectedBrand,data.type as CampaignType,data.objective));setGenerating(false);},2000);
  };
  useEffect(()=>{
    if(step===3&&data.contentPieces.length===0&&selectedBrand&&data.type&&data.objective) generateNow();
  },[step]);

  /* Build running emails from content pieces */
  const initRunningEmails=():RunningEmail[]=>{
    const freqDays=FREQ_DAYS[data.sendFrequency]??2;
    const base=campaignStart.current;
    return data.contentPieces.map((piece,i)=>({
      id:i+1, label:piece.label, subject:piece.subject??"", channel:piece.channel,
      day:1+i*freqDays, scheduledDate:scheduledDate(1+i*freqDays,base),
      status:(i===0?"sending":"scheduled") as RunningEmail["status"],
      metrics:{sent:0,opened:0,openRate:0,clicked:0,clickRate:0,replied:0,replyRate:0},
      recipients:selectedAccounts.flatMap(acc=>{
        const names=MOCK_CONTACTS[acc.name]??["Contact A","Contact B"];
        return names.map((nm,ni)=>({id:`${acc.id}-${ni}`,company:acc.name,contact:nm,
          email:`${nm.split(" ")[0].toLowerCase()}@${acc.name.toLowerCase().replace(/[^a-z]/g,"")}.com`,
          eligible:true,opened:false,clicked:false,replied:false}));
      }),
      rule:{...DEFAULT_RULE},
    }));
  };

  const simulateSend=(emailIdx:number,eligible:boolean[],current:RunningEmail[]):RunningEmail[]=>{
    const rates=EMAIL_RATES[Math.min(emailIdx,EMAIL_RATES.length-1)];
    const recs=buildRecipients(selectedAccounts,eligible,rates);
    const metrics=buildMetrics(recs);
    return current.map((e,i)=>i===emailIdx
      ?{...e,status:"sent" as const,sentAt:`Today ${new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}`,recipients:recs,metrics}
      :e);
  };

  /* Launch */
  const [launching,setLaunching]=useState(false);
  const launch=()=>{
    if(!selectedBrand||!selectedType) return;
    setLaunching(true);
    const campId=addCampaign({
      name:data.name, brandId:selectedBrand.id, brandName:selectedBrand.name,
      projectId:"campaign-builder", projectName:data.name,
      status:"generating", progress:0,
      startedAt:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),
    });
    let p=0;
    const iv=setInterval(()=>{
      p+=Math.random()*18+6;
      if(p>=100){
        p=100; clearInterval(iv); completeCampaign(campId);
        campaignStart.current=new Date(data.startDate+"T00:00");
        const init=initRunningEmails();
        setEmails(init);
        setPhase("running");
        setLaunching(false);
        /* Simulate first email send */
        const t=setTimeout(()=>{
          setEmails(prev=>simulateSend(0,prev[0].recipients.map(()=>true),prev));
        },900);
        runTimers.current.push(t);
      } else updateCampaign(campId,{progress:Math.round(p),status:"processing"});
    },350);
  };

  const sendNow=(emailIdx:number)=>{
    setEmails(prev=>prev.map((e,i)=>i===emailIdx?{...e,status:"sending" as const}:e));
    const t=setTimeout(()=>{
      setEmails(prev=>{
        let eligible=prev[0].recipients.map(()=>true);
        for(let i=0;i<emailIdx;i++){const pe=prev[i];if(pe.status==="sent")eligible=applyRule(pe.recipients,pe.rule);}
        const updated=simulateSend(emailIdx,eligible,prev);
        const allDone=updated.every(e=>e.status==="sent"||e.status==="skipped");
        if(allDone){finishCampaign(updated);setPhase("done");}
        return updated;
      });
    },900);
    runTimers.current.push(t);
  };

  const updateRule=(emailIdx:number,rule:BranchRule)=>
    setEmails(prev=>prev.map((e,i)=>i===emailIdx?{...e,rule}:e));

  const addEmailStep=(e:{label:string;subject:string;day:number})=>{
    setEmails(prev=>{
      const id=prev.length+1;
      const base=campaignStart.current;
      return [...prev,{id,label:e.label,subject:e.subject,channel:"Email",day:e.day,
        scheduledDate:scheduledDate(e.day,base),status:"scheduled" as const,
        metrics:{sent:0,opened:0,openRate:0,clicked:0,clickRate:0,replied:0,replyRate:0},
        recipients:prev[0]?.recipients.map(r=>({...r,eligible:true,opened:false,clicked:false,replied:false}))??[],
        rule:{...DEFAULT_RULE}}];
    });
  };

  const finishCampaign=(runEmails:RunningEmail[])=>{
    if(!selectedBrand||!selectedType) return;
    const sentE=runEmails.filter(e=>e.status==="sent");
    const rand=(min:number,max:number)=>Math.round(min+Math.random()*(max-min));
    const contentMetrics=runEmails.map(e=>({
      id:String(e.id),label:e.label,channel:e.channel,subject:e.subject||undefined,
      sent:e.metrics.sent,openRate:e.metrics.openRate,clickRate:e.metrics.clickRate,replyRate:e.metrics.replyRate,
    }));
    const avgOpenRate =sentE.length?Math.round(sentE.reduce((s,e)=>s+e.metrics.openRate, 0)/sentE.length):rand(24,38);
    const avgClickRate=sentE.length?Math.round(sentE.reduce((s,e)=>s+e.metrics.clickRate,0)/sentE.length):rand(6,14);
    const avgReplyRate=sentE.length?Math.round(sentE.reduce((s,e)=>s+e.metrics.replyRate,0)/sentE.length):rand(2,8);
    saveCampaignReport({
      name:data.name,brandId:selectedBrand.id,brandName:selectedBrand.name,
      campaignType:selectedType.label,
      objective:OBJECTIVES.find(o=>o.id===data.objective)?.label??data.objective,
      createdAt:new Date().toISOString(),startDate:data.startDate,endDate:data.endDate,
      totalAccounts:selectedAccounts.length,totalContacts,status:"completed",
      totalSent:sentE.reduce((s,e)=>s+e.metrics.sent,0)||totalContacts,
      avgOpenRate,avgClickRate,avgReplyRate,contentMetrics,
    });
  };

  const resetWizard=()=>{
    runTimers.current.forEach(clearTimeout);
    setEmails([]); setPhase("wizard"); setStep(1);
    setData({brandId:activeBrand?.id??"",name:"",type:"",objective:"",
      contentPieces:[],accounts:SEED_ACCOUNTS.map(a=>({...a,selected:false})),
      startDate:today,endDate:twoWeeks,sendFrequency:"Every 2 days"});
  };

  const wizardProgress=((step-1)/(STEPS.length-1))*100;

  /* Aggregates for done banner */
  const sentEmails=emails.filter(e=>e.status==="sent");
  const allReplies=emails.reduce((s,e)=>s+e.metrics.replied,0);
  const avgOpen   =sentEmails.length?Math.round(sentEmails.reduce((s,e)=>s+e.metrics.openRate,0)/sentEmails.length):0;

  /* ═══════════════════════════════════════════════════════════════
     RENDER: EXECUTION VIEW
  ═══════════════════════════════════════════════════════════════ */
  if (phase==="running"||phase==="done") {
    return (
      <DashboardLayout title="Campaign Builder">
        <BookingModal lead={bookingLead} onClose={()=>setBookingLead(null)} onBooked={()=>{setBookingLead(null);navigate("/calls");}}/>
        {showAddEmail&&<AddEmailModal onAdd={addEmailStep} onClose={()=>setShowAddEmail(false)}/>}

        <div className="px-6 lg:px-8 py-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <div className="w-7 h-7 bg-[#1A7340] rounded-lg flex items-center justify-center"><Zap className="w-4 h-4 text-white"/></div>
                <h1 className="text-xl font-bold text-[#111827] truncate">{data.name}</h1>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ml-1 ${phase==="done"?"text-emerald-700 bg-emerald-50 border-emerald-200":"text-amber-700 bg-amber-50 border-amber-200"}`}>
                  {phase==="done"?"Completed":"Running"}
                </span>
              </div>
              <p className="text-xs text-[#6B7280] ml-9">
                {selectedBrand?.name} · {selectedType?.label} · {selectedAccounts.length} accounts · {emails.length} steps
              </p>
            </div>
            <div className="flex items-center gap-2">
              {phase==="running"&&(
                <button onClick={()=>setShowAddEmail(true)}
                  className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-2 rounded-xl hover:border-[#1A7340]/40 transition-all">
                  <Plus className="w-3.5 h-3.5"/>Add Step
                </button>
              )}
              <button onClick={()=>navigate("/campaigns")}
                className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-2 rounded-xl hover:border-[#1A7340]/40 transition-all">
                <BarChart3 className="w-3.5 h-3.5"/>Reports
              </button>
              <button onClick={resetWizard}
                className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#155E35] transition-all">
                <Plus className="w-3.5 h-3.5"/>New Campaign
              </button>
            </div>
          </div>

          {/* Done banner */}
          {phase==="done"&&(
            <div className="bg-[#1A7340] rounded-2xl p-5 mb-5 flex items-center gap-5 flex-wrap shadow-lg shadow-emerald-200/50">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-white"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white">Campaign complete!</p>
                <p className="text-xs text-white/70">{sentEmails.length} steps sent · {allReplies} replies · {avgOpen}% avg open rate</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>navigate("/campaigns")}
                  className="flex items-center gap-1.5 bg-white text-[#1A7340] text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#F0FDF4] transition-all">
                  <BarChart3 className="w-3.5 h-3.5"/>View Full Report
                </button>
                <button onClick={resetWizard}
                  className="flex items-center gap-1.5 border border-white/40 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                  <RefreshCw className="w-3.5 h-3.5"/>New Campaign
                </button>
              </div>
            </div>
          )}

          {/* KPI strip */}
          {sentEmails.length>0&&(
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {[
                {label:"Sent",       value:String(sentEmails.reduce((s,e)=>s+e.metrics.sent,0)), color:"text-[#1A7340]"},
                {label:"Avg Open",   value:`${avgOpen}%`,                                         color:"text-sky-600"},
                {label:"Replies",    value:String(allReplies),                                    color:"text-emerald-600"},
                {label:"Steps Done", value:`${sentEmails.length} / ${emails.length}`,             color:"text-violet-600"},
              ].map(k=>(
                <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl px-4 py-3 text-center shadow-sm">
                  <p className={`text-xl font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide">{k.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Email timeline */}
          <div className="pb-4">
            {emails.map((email,i)=>(
              <EmailTimelineCard
                key={email.id}
                email={email}
                isLast={i===emails.length-1}
                onSendNow={()=>sendNow(i)}
                onRuleChange={r=>updateRule(i,r)}
                onBookCall={setBookingLead}
                prevMetrics={i>0?emails[i-1].metrics:undefined}
              />
            ))}
          </div>

          {/* Add step CTA */}
          {phase==="running"&&(
            <button onClick={()=>setShowAddEmail(true)}
              className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#E2E4EA] text-xs font-bold text-[#9CA3AF] py-4 rounded-2xl hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all">
              <Plus className="w-4 h-4"/>Add another step to the sequence
            </button>
          )}
        </div>
      </DashboardLayout>
    );
  }

  /* ═══════════════════════════════════════════════════════════════
     RENDER: 5-STEP WIZARD
  ═══════════════════════════════════════════════════════════════ */
  return (
    <DashboardLayout title="Campaign Builder">
      <div className="px-6 lg:px-8 py-6 max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-[#1A7340] rounded-lg flex items-center justify-center"><Zap className="w-4 h-4 text-white"/></div>
            <h1 className="text-xl font-bold text-[#111827]">Campaign Builder</h1>
            <span className="text-xs font-semibold bg-[#E8F5EE] text-[#1A7340] px-2 py-0.5 rounded-lg ml-1">AI-Powered</span>
          </div>
          <p className="text-sm text-[#6B7280] ml-9">Build a brand-guided campaign — content, audience, schedule, and live execution with dynamic rules.</p>
        </div>

        {/* Step rail */}
        <Card className="p-5 mb-6">
          <div className="flex items-start justify-between mb-4">
            {STEPS.map((s,i)=>(
              <div key={s.num} className="flex items-center flex-1 min-w-0">
                <StepBubble step={s} current={step}/>
                {i<STEPS.length-1&&<div className={`h-px flex-1 mx-2 transition-all duration-500 ${step>s.num?"bg-[#1A7340]":"bg-[#E2E4EA]"}`}/>}
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-[#F5F6FA] rounded-full overflow-hidden">
            <div className="h-full bg-[#1A7340] rounded-full transition-all duration-500" style={{width:`${wizardProgress}%`}}/>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[11px] text-[#9CA3AF]">Step {step} of {STEPS.length}: <span className="font-semibold text-[#374151]">{STEPS[step-1].label}</span></span>
            <span className="text-[11px] text-[#9CA3AF]">{Math.round(wizardProgress)}% complete</span>
          </div>
        </Card>

        {/* ── STEP 1: Brand ── */}
        {step===1&&(
          <Card className="p-6">
            <SectionTitle sub="Choose the brand this campaign will be built for. Content, tone, and guidelines will be auto-applied.">Select Brand</SectionTitle>
            {brands.length===0?(
              <div className="flex flex-col items-center py-12 text-center">
                <Building2 className="w-10 h-10 text-[#C4C9D4] mb-3"/>
                <p className="text-sm font-semibold text-[#111827] mb-1">No brands configured yet</p>
                <p className="text-xs text-[#6B7280] mb-5">Create a brand in Brand Lab first.</p>
                <button onClick={()=>navigate("/brand-lab")} className="inline-flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all">
                  <Sparkles className="w-4 h-4"/>Go to Brand Lab
                </button>
              </div>
            ):(
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {brands.map(b=>{
                  const active=data.brandId===b.id;
                  return (
                    <button key={b.id} onClick={()=>set("brandId",b.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-all duration-150 ${active?"border-[#1A7340] bg-[#E8F5EE]/60":"border-[#E2E4EA] hover:border-[#1A7340]/30 bg-white"}`}>
                      <div className="flex items-center gap-3 mb-3">
                        {b.logo?(
                          <img src={b.logo} alt={b.name} className="w-10 h-10 rounded-xl object-contain border border-[#E2E4EA] bg-white p-0.5 flex-shrink-0"/>
                        ):(
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:b.brandColor+"18"}}>
                            <Building2 className="w-4 h-4" style={{color:b.brandColor}}/>
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#111827] truncate">{b.name}</p>
                          {b.industry&&<p className="text-xs text-[#6B7280]">{b.industry}</p>}
                        </div>
                        {active&&<CheckCircle2 className="w-5 h-5 text-[#1A7340] ml-auto flex-shrink-0"/>}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {[b.brandColor,b.secondaryColor].filter(Boolean).map((c,i)=>(
                          <div key={i} className="w-3 h-3 rounded-full border border-white shadow-sm" style={{backgroundColor:c}}/>
                        ))}
                        <span className="text-[10px] font-mono text-[#C4C9D4] ml-1">{b.brandColor}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </Card>
        )}

        {/* ── STEP 2: Campaign Setup ── */}
        {step===2&&(
          <Card className="p-6 space-y-6">
            <SectionTitle sub="Name the campaign, choose the type, and set the primary objective.">Campaign Setup</SectionTitle>
            <div>
              <FieldLabel required>Campaign Name</FieldLabel>
              <input value={data.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Cisco SASE India — Email Sequence Q3"
                className="w-full border border-[#E2E4EA] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] focus:ring-2 focus:ring-[#1A7340]/15 transition-all"/>
            </div>
            <div>
              <FieldLabel required>Campaign Type</FieldLabel>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {CAMPAIGN_TYPES.map(ct=>{
                  const Icon=ct.icon; const active=data.type===ct.id;
                  return (
                    <button key={ct.id} onClick={()=>set("type",ct.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-all ${active?"border-[#1A7340] bg-[#E8F5EE]/60":"border-[#E2E4EA] hover:border-[#1A7340]/30 bg-white"}`}>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${active?"bg-[#1A7340]":"bg-[#F5F6FA]"}`}>
                        <Icon className={`w-4 h-4 ${active?"text-white":"text-[#6B7280]"}`}/>
                      </div>
                      <p className={`text-xs font-bold mb-0.5 ${active?"text-[#1A7340]":"text-[#374151]"}`}>{ct.label}</p>
                      <p className="text-[11px] text-[#9CA3AF] leading-tight">{ct.desc}</p>
                      <p className={`text-[10px] font-semibold mt-1.5 ${active?"text-[#1A7340]":"text-[#C4C9D4]"}`}>{ct.pieces}</p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <FieldLabel required>Campaign Objective</FieldLabel>
              <div className="relative">
                <select value={data.objective} onChange={e=>set("objective",e.target.value as Objective)}
                  className="w-full appearance-none border border-[#E2E4EA] rounded-xl px-4 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] focus:ring-2 focus:ring-[#1A7340]/15 transition-all bg-white cursor-pointer">
                  <option value="">Select objective…</option>
                  {OBJECTIVES.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
              </div>
            </div>
          </Card>
        )}

        {/* ── STEP 3: Content Studio ── */}
        {step===3&&(
          <div className="space-y-4">
            <Card className="p-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#111827]">Content Studio</h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">AI-generated using <span className="font-semibold text-[#111827]">{selectedBrand?.name}</span> brand guidelines · {selectedType?.label}</p>
                </div>
                <button onClick={generateNow} disabled={generating}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#1A7340] border border-[#1A7340]/30 bg-[#E8F5EE] px-3 py-1.5 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all disabled:opacity-50">
                  <RefreshCw className={`w-3.5 h-3.5 ${generating?"animate-spin":""}`}/>Regenerate
                </button>
              </div>
            </Card>
            {generating&&(
              <Card className="p-10 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-[#E8F5EE] rounded-2xl flex items-center justify-center mb-4 aida-glow-pulse">
                  <Sparkles className="w-7 h-7 text-[#1A7340]"/>
                </div>
                <p className="text-sm font-bold text-[#111827] mb-1">Generating content…</p>
                <p className="text-xs text-[#6B7280]">Applying {selectedBrand?.name} brand guidelines</p>
                <div className="mt-4 w-48 h-1.5 bg-[#F5F6FA] rounded-full overflow-hidden">
                  <div className="h-full bg-[#1A7340] rounded-full aida-shimmer" style={{width:"70%"}}/>
                </div>
              </Card>
            )}
            {!generating&&data.contentPieces.map((piece,idx)=>{
              const isEditing=editingId===piece.id;
              return (
                <Card key={piece.id} className="overflow-hidden aida-fade-slide" style={{animationDelay:`${idx*80}ms`}}>
                  <div className="flex items-center justify-between px-5 py-3 border-b border-[#F5F6FA] bg-[#FAFAFA]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-0.5 rounded-lg">{piece.channel}</span>
                      <span className="text-xs font-semibold text-[#374151]">{piece.label}</span>
                    </div>
                    <button onClick={()=>setEditingId(isEditing?null:piece.id)}
                      className="flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] hover:text-[#1A7340] transition-colors">
                      {isEditing?<><X className="w-3 h-3"/>Done</>:<><Pencil className="w-3 h-3"/>Edit</>}
                    </button>
                  </div>
                  <div className="p-5">
                    {piece.subject&&(
                      <div className="mb-3">
                        <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-1">Subject Line</p>
                        {isEditing?(
                          <input value={piece.subject} onChange={e=>set("contentPieces",data.contentPieces.map(p=>p.id===piece.id?{...p,subject:e.target.value}:p))}
                            className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] transition-all"/>
                        ):(
                          <p className="text-sm font-semibold text-[#111827]">{piece.subject}</p>
                        )}
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-1">Body</p>
                      {isEditing?(
                        <textarea rows={10} value={piece.body} onChange={e=>set("contentPieces",data.contentPieces.map(p=>p.id===piece.id?{...p,body:e.target.value}:p))}
                          className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2 text-xs text-[#374151] leading-relaxed focus:outline-none focus:border-[#1A7340] transition-all resize-none font-mono"/>
                      ):(
                        <pre className="text-xs text-[#374151] leading-relaxed whitespace-pre-wrap font-sans">{piece.body}</pre>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* ── STEP 4: Audience & Schedule ── */}
        {step===4&&(
          <div className="space-y-5">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <SectionTitle sub="Select the accounts to target.">Target Accounts</SectionTitle>
                <span className="text-xs text-[#6B7280]">{selectedAccounts.length} selected · <span className="font-semibold text-[#111827]">{totalContacts.toLocaleString()} contacts</span></span>
              </div>
              <div className="space-y-2">
                {data.accounts.map(acc=>(
                  <button key={acc.id} onClick={()=>set("accounts",data.accounts.map(a=>a.id===acc.id?{...a,selected:!a.selected}:a))}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${acc.selected?"border-[#1A7340] bg-[#E8F5EE]/50":"border-[#E2E4EA] bg-white hover:border-[#1A7340]/30"}`}>
                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${acc.selected?"bg-[#1A7340] border-[#1A7340]":"border-[#D1D5DB]"}`}>
                      {acc.selected&&<Check className="w-2.5 h-2.5 text-white"/>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#111827] truncate">{acc.name}</p>
                      <p className="text-[11px] text-[#6B7280]">{acc.industry} · {acc.location}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${TIER_COLORS[acc.tier]}`}>Tier {acc.tier}</span>
                      <div className="flex items-center gap-1 text-[11px] text-[#6B7280]">
                        <Users className="w-3 h-3"/>{acc.contacts.toLocaleString()}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <SectionTitle sub="Set the campaign schedule and sending cadence.">Campaign Schedule</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <FieldLabel>Start Date</FieldLabel>
                  <input type="date" value={data.startDate} onChange={e=>set("startDate",e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] transition-all"/>
                </div>
                <div>
                  <FieldLabel>End Date</FieldLabel>
                  <input type="date" value={data.endDate} onChange={e=>set("endDate",e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] transition-all"/>
                </div>
                <div>
                  <FieldLabel>Send Frequency</FieldLabel>
                  <div className="relative">
                    <select value={data.sendFrequency} onChange={e=>set("sendFrequency",e.target.value)}
                      className="w-full appearance-none border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1A7340] transition-all bg-white cursor-pointer">
                      {FREQUENCIES.map(f=><option key={f}>{f}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
                  </div>
                </div>
              </div>
              <div className="mt-5 bg-[#F5F6FA] rounded-xl px-4 py-3 flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#6B7280] flex-shrink-0"/>
                <p className="text-xs text-[#6B7280]">
                  Campaign runs <span className="font-semibold text-[#374151]">{data.startDate}</span> → <span className="font-semibold text-[#374151]">{data.endDate}</span> · {data.contentPieces.length} {data.contentPieces.length===1?"piece":"pieces"} sent <span className="font-semibold text-[#374151]">{data.sendFrequency.toLowerCase()}</span> to <span className="font-semibold text-[#374151]">{totalContacts.toLocaleString()} contacts</span>
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* ── STEP 5: Review & Launch ── */}
        {step===5&&selectedBrand&&selectedType&&(
          <div className="space-y-5">
            <Card className="p-6">
              <SectionTitle sub="Review the details and launch your campaign into the live execution view.">Review & Launch</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  {label:"Brand",          val:selectedBrand.name,                                                           icon:Building2   },
                  {label:"Campaign Type",  val:selectedType.label,                                                           icon:selectedType.icon},
                  {label:"Objective",      val:OBJECTIVES.find(o=>o.id===data.objective)?.label??"—",                        icon:Target      },
                  {label:"Content Pieces", val:`${data.contentPieces.length} pieces ready`,                                  icon:FileText    },
                  {label:"Target Accounts",val:`${selectedAccounts.length} accounts · ${totalContacts.toLocaleString()} contacts`, icon:Users},
                  {label:"Schedule",       val:`${data.startDate} → ${data.endDate} · ${data.sendFrequency}`,               icon:Clock       },
                ].map(row=>{
                  const Icon=row.icon;
                  return (
                    <div key={row.label} className="flex items-start gap-3 p-4 bg-[#F5F6FA] rounded-xl">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon className="w-4 h-4 text-[#1A7340]"/>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide">{row.label}</p>
                        <p className="text-sm font-semibold text-[#111827] truncate">{row.val}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold text-[#374151] mb-3">Content Sequence</p>
                <div className="space-y-2">
                  {data.contentPieces.map((p,i)=>(
                    <div key={p.id} className="flex items-center gap-3 px-3 py-2 bg-white border border-[#E2E4EA] rounded-xl">
                      <span className="w-5 h-5 rounded-full bg-[#E8F5EE] text-[#1A7340] text-[10px] font-black flex items-center justify-center flex-shrink-0">{i+1}</span>
                      <span className="text-xs text-[#9CA3AF] font-semibold">{p.channel}</span>
                      <span className="text-xs font-semibold text-[#374151] truncate flex-1">{p.subject??p.label}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#1A7340] flex-shrink-0"/>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1A7340] rounded-2xl p-5 text-center shadow-lg shadow-emerald-200/60">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Play className="w-5 h-5 text-white"/>
                </div>
                <h3 className="text-base font-bold text-white mb-1">Ready to launch?</h3>
                <p className="text-xs text-white/70 mb-4">
                  {data.contentPieces.length} steps · {totalContacts.toLocaleString()} contacts · Dynamic branch rules included
                </p>
                <button onClick={launch} disabled={launching}
                  className="inline-flex items-center gap-2 bg-white text-[#1A7340] px-8 py-3 rounded-xl font-bold text-sm hover:bg-[#F5F6FA] transition-all disabled:opacity-60 hover:shadow-lg">
                  {launching?(
                    <><span className="w-4 h-4 border-2 border-[#1A7340]/30 border-t-[#1A7340] rounded-full animate-spin"/>Launching…</>
                  ):(
                    <><Zap className="w-4 h-4"/>Launch Campaign</>
                  )}
                </button>
              </div>
            </Card>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={prev} disabled={step===1}
            className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-[#1A7340]/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
            <ArrowLeft className="w-4 h-4"/>Back
          </button>
          {step<5&&(
            <button onClick={next} disabled={!canNext()}
              className="flex items-center gap-2 bg-[#1A7340] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#155E35] transition-all hover:shadow-[0_4px_14px_rgba(26,115,64,.35)] disabled:opacity-40 disabled:cursor-not-allowed">
              Continue<ArrowRight className="w-4 h-4"/>
            </button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
