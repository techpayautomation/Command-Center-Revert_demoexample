import { useState, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Search, Filter, SlidersHorizontal, ChevronDown, ChevronRight,
  Building2, Mail, Phone, Globe, Linkedin, Plus, X, Check,
  Sparkles, UserPlus, Target, Megaphone, Download, RefreshCw,
  Star, Clock, CheckCircle2, AlertCircle, Users, DollarSign,
  Zap, TrendingUp, ChevronUp, Settings2, Save, Tag, MapPin,
  Briefcase, Layers, BookOpen, Send
} from "lucide-react";

/* ─── Types ─── */
type Stage = "prospecting" | "contacted" | "responded" | "meeting_booked" | "proposal_sent";
type OEM   = "Cisco" | "AWS" | "HPE" | "Multi";

interface Contact {
  id: string;
  name: string;
  title: string;
  email: string;
  phone?: string;
  linkedin: boolean;
}

interface Prospect {
  id: string;
  company: string;
  industry: string;
  country: string;
  employees: string;
  revenue: string;
  website: string;
  contacts: Contact[];
  recommendedOem: OEM;
  matchScore: number;
  stage: Stage;
  techStack: string[];
  painPoints: string[];
  lastActivity?: string;
  inList: boolean;
}

interface ICP {
  name: string;
  industries: string[];
  geographies: string[];
  minEmployees: number;
  maxEmployees: number;
  revenues: string[];
  titles: string[];
  oems: string[];
  techPains: string[];
}

/* ─── Config ─── */
const STAGE_CONFIG: Record<Stage, { label: string; color: string; bg: string; border: string; icon: typeof Clock }> = {
  prospecting:    { label: "Prospecting",    color: "text-slate-600",   bg: "bg-slate-50",   border: "border-slate-200",  icon: Target        },
  contacted:      { label: "Contacted",      color: "text-sky-700",     bg: "bg-sky-50",     border: "border-sky-200",    icon: Send          },
  responded:      { label: "Responded",      color: "text-violet-700",  bg: "bg-violet-50",  border: "border-violet-200", icon: CheckCircle2  },
  meeting_booked: { label: "Meeting Booked", color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200",  icon: Clock         },
  proposal_sent:  { label: "Proposal Sent",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200",icon: Briefcase     },
};

const OEM_BADGE: Record<OEM, string> = {
  Cisco: "bg-sky-50 text-sky-700 border-sky-200",
  AWS:   "bg-amber-50 text-amber-700 border-amber-200",
  HPE:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  Multi: "bg-violet-50 text-violet-700 border-violet-200",
};

const ALL_INDUSTRIES = ["Financial Services","Telecommunications","Manufacturing","Retail","Energy","Healthcare","Mining","Insurance","Government"];
const ALL_GEOS       = ["South Africa","Kenya","Nigeria","Ghana","Egypt","Australia","Ethiopia","Tanzania","Uganda"];
const ALL_TITLES     = ["CTO","CIO","CISO","IT Director","VP IT","Network Architect","Head of Infrastructure","VP Technology"];
const ALL_OEMS       = ["Cisco","AWS","HPE"];
const ALL_PAINS      = ["Legacy WAN","Aging on-prem compute","No cloud strategy","Security gaps","SD-WAN needed","Network fragmentation","Storage refresh due","Collaboration tools outdated"];
const ALL_REVENUES   = ["$10M–$100M","$100M–$500M","$500M–$1B","$1B+"];
const STAGES: Stage[] = ["prospecting","contacted","responded","meeting_booked","proposal_sent"];

/* ─── Seed Data ─── */
const SEED_PROSPECTS: Prospect[] = [
  { id:"p1",  company:"Nedbank",              industry:"Financial Services",  country:"South Africa", employees:"32,000", revenue:"$1B+",        website:"nedbank.co.za",     contacts:[{ id:"c1a", name:"Terence Ngubane", title:"Group CIO",          email:"t.ngubane@nedbank.co.za",     linkedin:true },{ id:"c1b", name:"Priscilla Maesela", title:"IT Director",   email:"p.maesela@nedbank.co.za",     linkedin:true  }], recommendedOem:"Multi",  matchScore:94, stage:"contacted",      techStack:["Legacy WAN","On-prem data centre"],              painPoints:["Security gaps","Legacy WAN"],                  lastActivity:"2 days ago",  inList:true  },
  { id:"p2",  company:"Vodacom Group",        industry:"Telecommunications",  country:"South Africa", employees:"8,300",  revenue:"$1B+",        website:"vodacom.co.za",     contacts:[{ id:"c2a", name:"Sitho Mdlalose",  title:"CEO",                email:"s.mdlalose@vodacom.com",      linkedin:true },{ id:"c2b", name:"Jorge Mendes",      title:"VP IT",         email:"j.mendes@vodacom.com",        linkedin:false }], recommendedOem:"AWS",    matchScore:91, stage:"prospecting",    techStack:["Fragmented cloud","Legacy telco infrastructure"], painPoints:["No cloud strategy","Network fragmentation"],  lastActivity:undefined,     inList:true  },
  { id:"p3",  company:"Capitec Bank",         industry:"Financial Services",  country:"South Africa", employees:"16,000", revenue:"$500M–$1B",   website:"capitecbank.co.za", contacts:[{ id:"c3a", name:"Gerrie Fourie",   title:"CEO",                email:"g.fourie@capitecbank.co.za",  linkedin:true },{ id:"c3b", name:"Charl Nel",         title:"CTO",           email:"c.nel@capitecbank.co.za",     linkedin:true  }], recommendedOem:"HPE",    matchScore:93, stage:"responded",      techStack:["HPE ProLiant (aging)","On-prem storage"],        painPoints:["Aging on-prem compute","Storage refresh due"], lastActivity:"5 hours ago", inList:true  },
  { id:"p4",  company:"Shoprite Holdings",    industry:"Retail",              country:"South Africa", employees:"150,000",revenue:"$1B+",        website:"shoprite.co.za",    contacts:[{ id:"c4a", name:"Mark van der Berg",title:"IT Director",        email:"m.vdberg@shoprite.co.za",     linkedin:true },{ id:"c4b", name:"Pieter Kruger",     title:"Head of Infra", email:"p.kruger@shoprite.co.za",     linkedin:false }], recommendedOem:"Cisco",  matchScore:85, stage:"contacted",      techStack:["350+ stores on legacy WAN","No SD-WAN"],         painPoints:["Legacy WAN","SD-WAN needed"],                  lastActivity:"1 week ago",  inList:true  },
  { id:"p5",  company:"Old Mutual",           industry:"Insurance",           country:"South Africa", employees:"31,000", revenue:"$1B+",        website:"oldmutual.com",     contacts:[{ id:"c5a", name:"Iain Williamson",  title:"CEO",                email:"i.williamson@oldmutual.com",  linkedin:true },{ id:"c5b", name:"Khanya Dlamini",    title:"CIO",           email:"k.dlamini@oldmutual.com",     linkedin:true  }], recommendedOem:"AWS",    matchScore:87, stage:"meeting_booked", techStack:["Partial AWS","On-prem legacy"],                   painPoints:["No cloud strategy","Security gaps"],          lastActivity:"Yesterday",   inList:true  },
  { id:"p6",  company:"Anglo American",       industry:"Mining",              country:"South Africa", employees:"93,000", revenue:"$1B+",        website:"angloamerican.com", contacts:[{ id:"c6a", name:"Duncan Wanblad",   title:"CEO",                email:"d.wanblad@angloamerican.com", linkedin:true },{ id:"c6b", name:"James Whitfield",   title:"IT Director",   email:"j.whitfield@angloamerican.com",linkedin:true  }], recommendedOem:"HPE",    matchScore:82, stage:"prospecting",    techStack:["Remote site compute","OT/IT not converged"],     painPoints:["Aging on-prem compute","Legacy WAN"],         lastActivity:undefined,     inList:false },
  { id:"p7",  company:"Safaricom",            industry:"Telecommunications",  country:"Kenya",        employees:"6,500",  revenue:"$500M–$1B",   website:"safaricom.co.ke",   contacts:[{ id:"c7a", name:"Peter Ndegwa",     title:"CEO",                email:"p.ndegwa@safaricom.co.ke",    linkedin:true },{ id:"c7b", name:"Joseph Ogutu",      title:"CTO",           email:"j.ogutu@safaricom.co.ke",     linkedin:true  }], recommendedOem:"Multi",  matchScore:90, stage:"contacted",      techStack:["AWS partial","Cisco ISR legacy"],                 painPoints:["No cloud strategy","Network fragmentation"],  lastActivity:"3 days ago",  inList:true  },
  { id:"p8",  company:"Equity Bank Group",    industry:"Financial Services",  country:"Kenya",        employees:"9,000",  revenue:"$100M–$500M", website:"equitybank.co.ke",  contacts:[{ id:"c8a", name:"James Mwangi",     title:"CEO",                email:"j.mwangi@equitybank.co.ke",   linkedin:true },{ id:"c8b", name:"Grace Wanjiku",     title:"CISO",          email:"g.wanjiku@equitybank.co.ke",  linkedin:false }], recommendedOem:"Cisco",  matchScore:86, stage:"prospecting",    techStack:["Distributed branch network","No SASE"],          painPoints:["Security gaps","Legacy WAN"],                  lastActivity:undefined,     inList:true  },
  { id:"p9",  company:"MTN Nigeria",          industry:"Telecommunications",  country:"Nigeria",      employees:"4,200",  revenue:"$1B+",        website:"mtn.com.ng",        contacts:[{ id:"c9a", name:"Karl Toriola",      title:"CEO",                email:"k.toriola@mtn.com",           linkedin:true },{ id:"c9b", name:"Chukwuemeka Obi",   title:"VP IT",         email:"c.obi@mtnnigeria.com",        linkedin:true  }], recommendedOem:"AWS",    matchScore:83, stage:"prospecting",    techStack:["Fragmented cloud across 21 markets","Legacy WAN"],painPoints:["No cloud strategy","Network fragmentation"],  lastActivity:undefined,     inList:false },
  { id:"p10", company:"Access Bank",          industry:"Financial Services",  country:"Nigeria",      employees:"28,000", revenue:"$500M–$1B",   website:"accessbankplc.com", contacts:[{ id:"c10a",name:"Roosevelt Ogbonna",title:"CEO",                email:"r.ogbonna@accessbankplc.com", linkedin:true },{ id:"c10b",name:"Seun Adewale",       title:"CIO",           email:"s.adewale@accessbankplc.com", linkedin:true  }], recommendedOem:"Multi",  matchScore:81, stage:"contacted",      techStack:["HPE aging","On-prem storage","No cloud"],        painPoints:["Aging on-prem compute","Security gaps"],      lastActivity:"4 days ago",  inList:true  },
  { id:"p11", company:"Ecobank Transnational", industry:"Financial Services", country:"Ghana",        employees:"14,000", revenue:"$500M–$1B",   website:"ecobank.com",       contacts:[{ id:"c11a",name:"Jeremy Awori",      title:"CEO",                email:"j.awori@ecobank.com",         linkedin:true },{ id:"c11b",name:"Ade Ayeyemi",        title:"CTO",           email:"a.ayeyemi@ecobank.com",       linkedin:true  }], recommendedOem:"AWS",    matchScore:80, stage:"prospecting",    techStack:["36 country presence","Fragmented IT"],           painPoints:["No cloud strategy","Legacy WAN"],             lastActivity:undefined,     inList:false },
  { id:"p12", company:"Telecom Egypt",        industry:"Telecommunications",  country:"Egypt",        employees:"45,000", revenue:"$1B+",        website:"te.eg",             contacts:[{ id:"c12a",name:"Adel Hamed",        title:"CEO",                email:"a.hamed@te.eg",              linkedin:true },{ id:"c12b",name:"Ahmed Khalil",       title:"Network Arch",  email:"a.khalil@te.eg",             linkedin:false }], recommendedOem:"Cisco",  matchScore:79, stage:"prospecting",    techStack:["Legacy telco core","Aging WAN infrastructure"],  painPoints:["Legacy WAN","SD-WAN needed"],                  lastActivity:undefined,     inList:false },
  { id:"p13", company:"Telstra",              industry:"Telecommunications",  country:"Australia",    employees:"28,000", revenue:"$1B+",        website:"telstra.com.au",    contacts:[{ id:"c13a",name:"Vicki Brady",        title:"CEO",                email:"v.brady@team.telstra.com",    linkedin:true },{ id:"c13b",name:"Priya Nair",          title:"IT Director",   email:"p.nair@team.telstra.com",     linkedin:true  }], recommendedOem:"Multi",  matchScore:92, stage:"proposal_sent",  techStack:["Cisco Catalyst 9000","Legacy on-prem workloads"], painPoints:["No cloud strategy","Network fragmentation"],  lastActivity:"Today",       inList:true  },
  { id:"p14", company:"Commonwealth Bank",    industry:"Financial Services",  country:"Australia",    employees:"52,000", revenue:"$1B+",        website:"commbank.com.au",   contacts:[{ id:"c14a",name:"Matt Comyn",         title:"CEO",                email:"m.comyn@cba.com.au",          linkedin:true },{ id:"c14b",name:"Michael Chen",       title:"CISO",          email:"m.chen@cba.com.au",           linkedin:true  }], recommendedOem:"Cisco",  matchScore:89, stage:"contacted",      techStack:["Hybrid cloud","Legacy security stack"],          painPoints:["Security gaps","Legacy WAN"],                  lastActivity:"1 week ago",  inList:true  },
  { id:"p15", company:"BHP Group",            industry:"Mining",              country:"Australia",    employees:"80,000", revenue:"$1B+",        website:"bhp.com",           contacts:[{ id:"c15a",name:"Mike Henry",         title:"CEO",                email:"m.henry@bhp.com",             linkedin:true },{ id:"c15b",name:"David Smith",        title:"VP Technology", email:"d.smith@bhp.com",             linkedin:true  }], recommendedOem:"HPE",    matchScore:84, stage:"prospecting",    techStack:["Remote mine site compute","OT/IT siloed"],       painPoints:["Aging on-prem compute","Legacy WAN"],         lastActivity:undefined,     inList:false },
  { id:"p16", company:"Sasol",                industry:"Energy",              country:"South Africa", employees:"30,000", revenue:"$1B+",        website:"sasol.com",         contacts:[{ id:"c16a",name:"Simon Baloyi",       title:"CEO",                email:"s.baloyi@sasol.com",          linkedin:true },{ id:"c16b",name:"Mark Le Roux",       title:"IT Director",   email:"m.leroux@sasol.com",          linkedin:true  }], recommendedOem:"Multi",  matchScore:76, stage:"prospecting",    techStack:["HPE HPC aging","No AWS/IoT integration"],        painPoints:["Aging on-prem compute","No cloud strategy"],  lastActivity:undefined,     inList:false },
];

const DEFAULT_ICP: ICP = {
  name: "Enterprise Tech Buyer — Africa & APAC",
  industries: ["Financial Services","Telecommunications","Mining"],
  geographies: ["South Africa","Kenya","Nigeria","Australia"],
  minEmployees: 500,
  maxEmployees: 999999,
  revenues: ["$100M–$500M","$500M–$1B","$1B+"],
  titles: ["CTO","CIO","CISO","IT Director","VP IT"],
  oems: ["Cisco","AWS","HPE"],
  techPains: ["Legacy WAN","Aging on-prem compute","No cloud strategy","Security gaps"],
};

/* ─── Score badge ─── */
function ScoreBadge({ score }: { score: number }) {
  const color = score >= 90 ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : score >= 80 ? "text-violet-700 bg-violet-50 border-violet-200"
              : "text-amber-700 bg-amber-50 border-amber-200";
  return (
    <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full border ${color}`}>
      <Star className="w-2.5 h-2.5" />{score}%
    </div>
  );
}

/* ─── Stage bar ─── */
function StageBar({ stage }: { stage: Stage }) {
  const current = STAGE_CONFIG[stage].step;
  const stageCfg = STAGE_CONFIG[stage];
  return (
    <div className="flex items-center gap-1">
      {STAGES.map((s, i) => {
        const done = STAGE_CONFIG[s].step <= current;
        return (
          <div key={s} className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full transition-all ${done ? "bg-[#6B4EFF]" : "bg-[#E2E4EA]"}`} />
            {i < STAGES.length - 1 && (
              <div className={`w-4 h-0.5 ${done && STAGE_CONFIG[STAGES[i+1]].step <= current ? "bg-[#6B4EFF]" : "bg-[#E2E4EA]"}`} />
            )}
          </div>
        );
      })}
      <span className={`text-[10px] font-bold ml-1 ${stageCfg.color}`}>{stageCfg.label}</span>
    </div>
  );
}

/* ─── Stage pill ─── */
function StagePill({ stage }: { stage: Stage }) {
  const cfg  = STAGE_CONFIG[stage];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
      <Icon className="w-2.5 h-2.5" />{cfg.label}
    </span>
  );
}

/* ─── ICP Panel ─── */
function ICPPanel({ icp, onUpdate, onClose }: { icp: ICP; onUpdate: (icp: ICP) => void; onClose: () => void }) {
  const [draft, setDraft] = useState<ICP>({ ...icp, industries:[...icp.industries], geographies:[...icp.geographies], revenues:[...icp.revenues], titles:[...icp.titles], oems:[...icp.oems], techPains:[...icp.techPains] });

  const toggle = <T extends string>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const chip = (label: string, active: boolean, onClick: () => void) => (
    <button key={label} onClick={onClick}
      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-all ${active ? "bg-[#6B4EFF] text-white border-[#6B4EFF]" : "bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#6B4EFF]/40 hover:text-[#6B4EFF]"}`}>
      {label}
    </button>
  );

  return (
    <div className="w-72 flex-shrink-0 bg-white border-r border-[#E2E4EA] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-[#E2E4EA] flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-xs font-black text-[#111827]">ICP Builder</p>
          <p className="text-[10px] text-[#9CA3AF] font-medium mt-0.5">Ideal Customer Profile</p>
        </div>
        <button onClick={onClose} className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-[#F5F6FA]">
          <X className="w-3.5 h-3.5 text-[#9CA3AF]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* ICP Name */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">ICP Name</label>
          <input value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))}
            className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2 focus:outline-none focus:border-[#6B4EFF]/50 text-[#111827] font-semibold" />
        </div>

        {/* Industries */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <Briefcase className="w-3 h-3" /> Industry
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_INDUSTRIES.map(v => chip(v, draft.industries.includes(v), () => setDraft(d => ({ ...d, industries: toggle(d.industries, v) }))))}
          </div>
        </div>

        {/* Geography */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <MapPin className="w-3 h-3" /> Geography
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_GEOS.map(v => chip(v, draft.geographies.includes(v), () => setDraft(d => ({ ...d, geographies: toggle(d.geographies, v) }))))}
          </div>
        </div>

        {/* Revenue */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <DollarSign className="w-3 h-3" /> Revenue
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_REVENUES.map(v => chip(v, draft.revenues.includes(v), () => setDraft(d => ({ ...d, revenues: toggle(d.revenues, v) }))))}
          </div>
        </div>

        {/* Target Titles */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <Users className="w-3 h-3" /> Target Titles
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_TITLES.map(v => chip(v, draft.titles.includes(v), () => setDraft(d => ({ ...d, titles: toggle(d.titles, v) }))))}
          </div>
        </div>

        {/* OEM Pitch */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <Layers className="w-3 h-3" /> OEM Focus
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_OEMS.map(v => chip(v, draft.oems.includes(v), () => setDraft(d => ({ ...d, oems: toggle(d.oems, v) }))))}
          </div>
        </div>

        {/* Tech Pains */}
        <div>
          <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 flex items-center gap-1.5">
            <AlertCircle className="w-3 h-3" /> Tech Pain Points
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_PAINS.map(v => chip(v, draft.techPains.includes(v), () => setDraft(d => ({ ...d, techPains: toggle(d.techPains, v) }))))}
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-4 py-3.5 border-t border-[#E2E4EA] flex gap-2 flex-shrink-0">
        <button onClick={() => { onUpdate(draft); onClose(); }}
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors">
          <Zap className="w-3.5 h-3.5" /> Apply ICP
        </button>
        <button className="flex items-center justify-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
          <Save className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ─── Campaign Modal ─── */
function CampaignModal({ contacts, onClose }: { contacts: { name: string; company: string; email: string }[]; onClose: () => void }) {
  const [step, setStep] = useState<1|2>(1);
  const [campaignName, setCampaignName] = useState("");
  const [template, setTemplate] = useState("cold_intro");
  const [oem, setOem] = useState("Cisco");
  const [startDate, setStartDate] = useState("2026-06-01");

  const templates = [
    { id:"cold_intro",   label:"Cold Intro — Problem-led",  desc:"Opens with a pain point question, no product pitch in email 1" },
    { id:"oemvalue",     label:"OEM Value Proposition",     desc:"Leads with OEM capability proof point and customer story"       },
    { id:"event_invite", label:"Event / Webinar Invite",    desc:"Invite to Reddington executive briefing or partner event"       },
    { id:"eol_urgency",  label:"EoL / Renewal Urgency",     desc:"End-of-life or contract expiry triggers immediate action"      },
  ];

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E2E4EA] shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
          <div>
            <p className="text-sm font-black text-[#111827]">Create Outreach Campaign</p>
            <p className="text-[11px] text-[#9CA3AF] mt-0.5">{contacts.length} contact{contacts.length > 1 ? "s" : ""} selected</p>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#374151]" /></button>
        </div>

        {step === 1 && (
          <div className="p-5 space-y-4">
            {/* Contacts preview */}
            <div className="bg-[#F5F6FA] rounded-xl p-3 max-h-28 overflow-y-auto">
              {contacts.map((c, i) => (
                <div key={i} className="flex items-center gap-2 py-1">
                  <div className="w-5 h-5 bg-[#6B4EFF] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[8px] font-black text-white">{c.name[0]}</span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#374151] truncate">{c.name}</p>
                  <span className="text-[10px] text-[#9CA3AF]">·</span>
                  <p className="text-[10px] text-[#9CA3AF] truncate">{c.company}</p>
                </div>
              ))}
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Campaign Name</label>
              <input value={campaignName} onChange={e => setCampaignName(e.target.value)} placeholder="e.g. SA FinServ — Cisco SD-WAN Q2"
                className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#111827]" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">OEM Focus</label>
              <div className="flex gap-2">
                {["Cisco","AWS","HPE"].map(o => (
                  <button key={o} onClick={() => setOem(o)}
                    className={`flex-1 text-xs font-bold py-2 rounded-xl border transition-all ${oem === o ? "bg-[#6B4EFF] text-white border-[#6B4EFF]" : "bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
                    {o}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2 block">Email Sequence Template</label>
              <div className="space-y-2">
                {templates.map(t => (
                  <button key={t.id} onClick={() => setTemplate(t.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${template === t.id ? "border-[#6B4EFF] bg-[#F5F1FF]" : "border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${template === t.id ? "border-[#6B4EFF]" : "border-[#E2E4EA]"}`}>
                        {template === t.id && <div className="w-2 h-2 rounded-full bg-[#6B4EFF]" />}
                      </div>
                      <p className="text-xs font-bold text-[#111827]">{t.label}</p>
                    </div>
                    <p className="text-[10px] text-[#9CA3AF] mt-1 ml-5">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-5 space-y-4">
            <div className="bg-[#F5F1FF] border border-[#6B4EFF]/20 rounded-xl p-4 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-[#6B4EFF] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#6B4EFF]">AI will personalise each email</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5 leading-relaxed">AIDA will use each contact's company, industry, and pain points to generate a personalised 3-email sequence using the {templates.find(t => t.id === template)?.label} template.</p>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Schedule Start Date</label>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#6B4EFF]/50 text-[#111827]" />
            </div>

            <div className="bg-[#F5F6FA] rounded-xl p-4 space-y-2">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Campaign Summary</p>
              <div className="space-y-1.5">
                {[
                  ["Name",      campaignName || "Untitled Campaign"],
                  ["OEM",       oem],
                  ["Template",  templates.find(t=>t.id===template)?.label ?? ""],
                  ["Contacts",  `${contacts.length} recipient${contacts.length>1?"s":""}`],
                  ["Start",     startDate],
                  ["Sequence",  "3 emails over 10 days"],
                ].map(([k,v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-[10px] text-[#9CA3AF]">{k}</span>
                    <span className="text-[10px] font-bold text-[#374151]">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[#E2E4EA] flex gap-2">
          {step === 2 && (
            <button onClick={() => setStep(1)}
              className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
              Back
            </button>
          )}
          <button
            onClick={() => step === 1 ? setStep(2) : onClose()}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors">
            {step === 1
              ? <><ChevronRight className="w-3.5 h-3.5" /> Review & Schedule</>
              : <><Send className="w-3.5 h-3.5" /> Launch Campaign</>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AcquisitionPage() {
  const [icp, setIcp]                   = useState<ICP>(DEFAULT_ICP);
  const [showIcp, setShowIcp]           = useState(true);
  const [search, setSearch]             = useState("");
  const [stageFilter, setStageFilter]   = useState<Stage | "all">("all");
  const [oemFilter, setOemFilter]       = useState<OEM | "all">("all");
  const [listOnly, setListOnly]         = useState(false);
  const [selectedIds, setSelectedIds]   = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId]     = useState<string | null>(null);
  const [showCampaign, setShowCampaign] = useState(false);
  const [prospects, setProspects]       = useState<Prospect[]>(SEED_PROSPECTS);

  /* Filter prospects against ICP + UI filters */
  const filtered = useMemo(() => {
    return prospects.filter(p => {
      if (search && !p.company.toLowerCase().includes(search.toLowerCase()) &&
          !p.country.toLowerCase().includes(search.toLowerCase()) &&
          !p.contacts.some(c => c.name.toLowerCase().includes(search.toLowerCase()))) return false;
      if (stageFilter !== "all" && p.stage !== stageFilter) return false;
      if (oemFilter   !== "all" && p.recommendedOem !== oemFilter) return false;
      if (listOnly && !p.inList) return false;
      if (!icp.industries.some(i => p.industry.includes(i))) return false;
      if (!icp.geographies.includes(p.country)) return false;
      if (!icp.revenues.includes(p.revenue)) return false;
      return true;
    });
  }, [prospects, search, stageFilter, oemFilter, listOnly, icp]);

  const inList = filtered.filter(p => p.inList);
  const totalContacts = filtered.reduce((s, p) => s + p.contacts.length, 0);
  const avgScore = filtered.length ? Math.round(filtered.reduce((s, p) => s + p.matchScore, 0) / filtered.length) : 0;

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === filtered.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(filtered.map(p => p.id)));
  };

  const addToList = (id: string) => {
    setProspects(prev => prev.map(p => p.id === id ? { ...p, inList: true } : p));
  };

  const advanceStage = (id: string) => {
    const stages: Stage[] = ["prospecting","contacted","responded","meeting_booked","proposal_sent"];
    setProspects(prev => prev.map(p => {
      if (p.id !== id) return p;
      const i = stages.indexOf(p.stage);
      return { ...p, stage: stages[Math.min(i+1, stages.length-1)] };
    }));
  };

  /* Collect selected contacts for campaign */
  const selectedContacts = filtered
    .filter(p => selectedIds.has(p.id))
    .flatMap(p => p.contacts.slice(0, 1).map(c => ({ name: c.name, company: p.company, email: c.email })));

  return (
    <DashboardLayout title="New Customer Acquisition">
      {showCampaign && (
        <CampaignModal contacts={selectedContacts} onClose={() => { setShowCampaign(false); setSelectedIds(new Set()); }} />
      )}

      <div className="flex h-full overflow-hidden">
        {/* ── ICP Panel ── */}
        {showIcp && (
          <ICPPanel icp={icp} onUpdate={setIcp} onClose={() => setShowIcp(false)} />
        )}

        {/* ── Main Area ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#F5F6FA]">

          {/* Top toolbar */}
          <div className="bg-white border-b border-[#E2E4EA] px-5 py-3 flex items-center gap-3 flex-shrink-0 flex-wrap">
            {/* ICP toggle */}
            <button onClick={() => setShowIcp(v => !v)}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-all
                ${showIcp ? "bg-[#6B4EFF] text-white border-[#6B4EFF]" : "border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/40"}`}>
              <Settings2 className="w-3.5 h-3.5" /> ICP
            </button>

            {/* Search */}
            <div className="relative flex-1 max-w-64">
              <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies, contacts…"
                className="w-full text-xs border border-[#E2E4EA] rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-[#6B4EFF]/50 text-[#374151]" />
            </div>

            {/* Stage filter */}
            <select value={stageFilter} onChange={e => setStageFilter(e.target.value as Stage | "all")}
              className="text-[11px] font-bold border border-[#E2E4EA] rounded-xl px-2.5 py-2 bg-white text-[#374151] focus:outline-none focus:border-[#6B4EFF]/50 cursor-pointer">
              <option value="all">All Stages</option>
              {STAGES.map(s => <option key={s} value={s}>{STAGE_CONFIG[s].label}</option>)}
            </select>

            {/* OEM filter */}
            <div className="flex gap-1">
              {(["all","Cisco","AWS","HPE"] as const).map(o => (
                <button key={o} onClick={() => setOemFilter(o)}
                  className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl transition-all ${oemFilter === o ? "bg-[#6B4EFF] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:text-[#374151]"}`}>
                  {o === "all" ? "All OEM" : o}
                </button>
              ))}
            </div>

            {/* My list toggle */}
            <button onClick={() => setListOnly(v => !v)}
              className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${listOnly ? "bg-[#6B4EFF] text-white border-[#6B4EFF]" : "border-[#E2E4EA] text-[#6B7280] hover:border-[#6B4EFF]/40"}`}>
              <BookOpen className="w-3 h-3" /> My List {listOnly && `(${inList.length})`}
            </button>

            <div className="flex-1" />

            {/* Actions */}
            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-4 gap-3 p-4 pb-0">
            {[
              { label:"Companies Matched",  value:String(filtered.length),     icon:Building2, color:"text-[#6B4EFF]"   },
              { label:"Contacts Found",     value:String(totalContacts),        icon:Users,     color:"text-violet-600"  },
              { label:"In My List",         value:String(inList.length),        icon:BookOpen,  color:"text-emerald-600" },
              { label:"Avg ICP Match",      value:`${avgScore}%`,              icon:Star,      color:"text-amber-600"   },
            ].map(k => {
              const KIcon = k.icon;
              return (
                <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-3.5 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                    <KIcon className={`w-4 h-4 ${k.color}`} />
                  </div>
                  <div>
                    <p className={`text-lg font-black ${k.color}`}>{k.value}</p>
                    <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selection action bar */}
          {selectedIds.size > 0 && (
            <div className="mx-4 mt-3 bg-[#6B4EFF] rounded-2xl px-4 py-2.5 flex items-center gap-3">
              <span className="text-white text-xs font-bold">{selectedIds.size} selected</span>
              <div className="flex-1" />
              <button onClick={() => setShowCampaign(true)}
                className="flex items-center gap-1.5 bg-white text-[#6B4EFF] text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-[#F5F1FF] transition-colors">
                <Megaphone className="w-3.5 h-3.5" /> Create Campaign
              </button>
              <button className="flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-white/30 transition-colors">
                <TrendingUp className="w-3.5 h-3.5" /> Add to Deal Reg
              </button>
              <button onClick={() => setSelectedIds(new Set())}
                className="w-6 h-6 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
                <X className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          )}

          {/* Prospect Table */}
          <div className="flex-1 overflow-auto p-4 space-y-2">

            {/* Table header */}
            <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden">
              <div className="grid grid-cols-[40px_2fr_1fr_1fr_80px_100px_100px_120px] gap-2 px-4 py-2.5 border-b border-[#F0F1F5] bg-[#FAFAFA]">
                <div className="flex items-center">
                  <input type="checkbox" checked={selectedIds.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="w-3.5 h-3.5 accent-[#6B4EFF] cursor-pointer" />
                </div>
                {["Company","Country","Contact","Match","OEM","Stage",""].map((h, i) => (
                  <p key={i} className="text-[10px] font-bold text-[#9CA3AF] uppercase">{h}</p>
                ))}
              </div>

              <div className="divide-y divide-[#F5F6FA]">
                {filtered.map(p => {
                  const isSelected = selectedIds.has(p.id);
                  const isExpanded = expandedId === p.id;
                  const primaryContact = p.contacts[0];

                  return (
                    <div key={p.id}>
                      {/* Main row */}
                      <div className={`grid grid-cols-[40px_2fr_1fr_1fr_80px_100px_100px_120px] gap-2 px-4 py-3 items-center transition-colors
                        ${isSelected ? "bg-[#F5F1FF]" : "hover:bg-[#FAFAFA]"}`}>

                        {/* Checkbox */}
                        <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(p.id)}
                          className="w-3.5 h-3.5 accent-[#6B4EFF] cursor-pointer" />

                        {/* Company */}
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button onClick={() => setExpandedId(isExpanded ? null : p.id)}
                            className="w-7 h-7 bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-[#EEE9FF] transition-colors">
                            {isExpanded ? <ChevronUp className="w-3 h-3 text-[#6B4EFF]" /> : <ChevronDown className="w-3 h-3 text-[#9CA3AF]" />}
                          </button>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-bold text-[#111827] truncate">{p.company}</p>
                              {p.inList && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />}
                            </div>
                            <p className="text-[10px] text-[#9CA3AF] truncate">{p.industry}</p>
                          </div>
                        </div>

                        {/* Country */}
                        <div className="flex items-center gap-1 min-w-0">
                          <MapPin className="w-2.5 h-2.5 text-[#9CA3AF] flex-shrink-0" />
                          <span className="text-[11px] text-[#6B7280] truncate">{p.country}</span>
                        </div>

                        {/* Contact */}
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#374151] truncate">{primaryContact.name}</p>
                          <p className="text-[10px] text-[#9CA3AF] truncate">{primaryContact.title}</p>
                        </div>

                        {/* Match score */}
                        <ScoreBadge score={p.matchScore} />

                        {/* OEM */}
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border w-fit ${OEM_BADGE[p.recommendedOem]}`}>{p.recommendedOem}</span>

                        {/* Stage */}
                        <StagePill stage={p.stage} />

                        {/* Actions */}
                        <div className="flex items-center gap-1.5">
                          {!p.inList ? (
                            <button onClick={() => addToList(p.id)}
                              className="flex items-center gap-1 text-[10px] font-bold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2 py-1 rounded-lg hover:bg-[#E0D8FF] transition-colors">
                              <Plus className="w-2.5 h-2.5" /> List
                            </button>
                          ) : (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                              <Check className="w-2.5 h-2.5" /> Listed
                            </span>
                          )}
                          <button onClick={() => advanceStage(p.id)}
                            className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#F5F6FA] border border-[#E2E4EA] hover:bg-[#EEE9FF] hover:border-[#6B4EFF]/30 transition-colors">
                            <ChevronRight className="w-3 h-3 text-[#9CA3AF]" />
                          </button>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="bg-[#FAFAFA] border-t border-[#F0F1F5] px-14 py-4">
                          <div className="grid grid-cols-3 gap-4">
                            {/* All contacts */}
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-3">Contacts ({p.contacts.length})</p>
                              <div className="space-y-3">
                                {p.contacts.map(c => (
                                  <div key={c.id} className="flex items-start gap-2.5">
                                    <div className="w-7 h-7 bg-[#6B4EFF] rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-black text-white">
                                      {c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs font-bold text-[#111827] leading-tight">{c.name}</p>
                                      <p className="text-[10px] text-[#9CA3AF]">{c.title}</p>
                                      <div className="flex items-center gap-2 mt-1">
                                        <a href={`mailto:${c.email}`} className="flex items-center gap-0.5 text-[9px] text-sky-600 hover:underline">
                                          <Mail className="w-2.5 h-2.5" />{c.email}
                                        </a>
                                        {c.linkedin && <span className="flex items-center gap-0.5 text-[9px] text-[#0A66C2]"><Linkedin className="w-2.5 h-2.5" />LinkedIn</span>}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Company info */}
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-3">Company Profile</p>
                              <div className="space-y-2">
                                {[
                                  ["Employees", p.employees, Users],
                                  ["Revenue",   p.revenue,   DollarSign],
                                  ["Website",   p.website,   Globe],
                                  ["Country",   p.country,   MapPin],
                                ].map(([label, val, Icon]) => (
                                  <div key={String(label)} className="flex items-center gap-2">
                                    {/* @ts-ignore */}
                                    <Icon className="w-3 h-3 text-[#9CA3AF] flex-shrink-0" />
                                    <span className="text-[10px] text-[#9CA3AF]">{label}:</span>
                                    <span className="text-[10px] font-semibold text-[#374151]">{String(val)}</span>
                                  </div>
                                ))}
                                <div className="pt-1">
                                  <p className="text-[10px] text-[#9CA3AF] mb-1">Current Tech Stack</p>
                                  <div className="flex flex-wrap gap-1">
                                    {p.techStack.map(t => (
                                      <span key={t} className="text-[9px] font-semibold bg-[#F5F6FA] border border-[#E2E4EA] text-[#6B7280] px-1.5 py-0.5 rounded-full">{t}</span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-3">Actions</p>
                              <div className="space-y-2">
                                <button onClick={() => { setSelectedIds(new Set([p.id])); setShowCampaign(true); }}
                                  className="w-full flex items-center gap-2 bg-[#6B4EFF] text-white text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors">
                                  <Megaphone className="w-3.5 h-3.5" /> Create Campaign
                                </button>
                                <button className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                                  <TrendingUp className="w-3.5 h-3.5 text-[#6B4EFF]" /> Add to Deal Reg
                                </button>
                                <button className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                                  <Sparkles className="w-3.5 h-3.5 text-[#6B4EFF]" /> AI Research Brief
                                </button>
                                <button onClick={() => advanceStage(p.id)}
                                  className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Advance Stage
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Pain points */}
                          <div className="mt-3 flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">Pain Points:</span>
                            {p.painPoints.map(pp => (
                              <span key={pp} className="text-[10px] font-semibold bg-rose-50 border border-rose-200 text-rose-700 px-2 py-0.5 rounded-full">{pp}</span>
                            ))}
                            {p.lastActivity && (
                              <span className="ml-auto text-[10px] text-[#9CA3AF] flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" /> Last activity: {p.lastActivity}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {filtered.length === 0 && (
                  <div className="flex flex-col items-center py-16 gap-3">
                    <div className="w-12 h-12 bg-[#F5F6FA] rounded-2xl flex items-center justify-center border border-[#E2E4EA]">
                      <UserPlus className="w-6 h-6 text-[#C4C9D4]" />
                    </div>
                    <p className="text-sm font-semibold text-[#9CA3AF]">No prospects match your ICP</p>
                    <button onClick={() => setShowIcp(true)}
                      className="text-xs font-bold text-[#6B4EFF] hover:underline">
                      Adjust your ICP criteria →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
