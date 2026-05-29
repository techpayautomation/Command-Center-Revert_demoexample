import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Search, ChevronDown, ChevronRight,
  Building2, Mail, Globe, Linkedin, Plus, X, Check,
  Sparkles, UserPlus, Target, Megaphone, Download, RefreshCw,
  Star, Clock, CheckCircle2, AlertCircle, Users, DollarSign,
  Zap, TrendingUp, ChevronUp, Settings2, Save, MapPin,
  Briefcase, Layers, BookOpen, Send, BarChart3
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
  responded:      { label: "Responded",      color: "text-emerald-700",  bg: "bg-emerald-50",  border: "border-violet-200", icon: CheckCircle2  },
  meeting_booked: { label: "Meeting Booked", color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200",  icon: Clock         },
  proposal_sent:  { label: "Proposal Sent",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200",icon: Briefcase     },
};

const OEM_BADGE: Record<OEM, string> = {
  Cisco: "bg-sky-50 text-sky-700 border-sky-200",
  AWS:   "bg-amber-50 text-amber-700 border-amber-200",
  HPE:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  Multi: "bg-emerald-50 text-emerald-700 border-violet-200",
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
  { id:"p1",  company:"Nedbank",              industry:"Financial Services",  country:"South Africa", employees:"32,000", revenue:"$1B+",        website:"nedbank.co.za",     contacts:[{ id:"c1a", name:"Terence Ngubane", title:"Group CTO",          email:"t.ngubane@nedbank.co.za",     linkedin:true },{ id:"c1b", name:"Priscilla Maesela", title:"IT Director",   email:"p.maesela@nedbank.co.za",     linkedin:true  }], recommendedOem:"Cisco",  matchScore:94, stage:"contacted",      techStack:["Legacy MPLS WAN","Aging Cisco ISR 4000"],        painPoints:["Security gaps","Legacy WAN"],                  lastActivity:"2 days ago",  inList:true  },
  { id:"p2",  company:"Vodacom Group",        industry:"Telecommunications",  country:"South Africa", employees:"8,300",  revenue:"$1B+",        website:"vodacom.co.za",     contacts:[{ id:"c2a", name:"Sitho Mdlalose",  title:"CEO",                email:"s.mdlalose@vodacom.com",      linkedin:true },{ id:"c2b", name:"Jorge Graça",       title:"CTO",           email:"j.graca@vodacom.com",         linkedin:true  }], recommendedOem:"Cisco",  matchScore:91, stage:"prospecting",    techStack:["Legacy OSS/BSS","No 5G core platform"],          painPoints:["SD-WAN needed","Network fragmentation"],      lastActivity:undefined,     inList:true  },
  { id:"p3",  company:"Capitec Bank",         industry:"Financial Services",  country:"South Africa", employees:"16,000", revenue:"$500M–$1B",   website:"capitecbank.co.za", contacts:[{ id:"c3a", name:"Gerrie Fourie",   title:"CEO",                email:"g.fourie@capitecbank.co.za",  linkedin:true },{ id:"c3b", name:"Anthea Baker",      title:"CTO",           email:"a.baker@capitecbank.co.za",   linkedin:true  }], recommendedOem:"Cisco",  matchScore:93, stage:"responded",      techStack:["Cisco ISR 4000 (aging)","No SD-WAN"],            painPoints:["Legacy WAN","Security gaps"],                  lastActivity:"5 hours ago", inList:true  },
  { id:"p4",  company:"Shoprite Holdings",    industry:"Retail",              country:"South Africa", employees:"150,000",revenue:"$1B+",        website:"shoprite.co.za",    contacts:[{ id:"c4a", name:"Mark van der Berg",title:"IT Director",        email:"m.vdberg@shoprite.co.za",     linkedin:true },{ id:"c4b", name:"Pieter Kruger",     title:"Head of Infra", email:"p.kruger@shoprite.co.za",     linkedin:false }], recommendedOem:"Cisco",  matchScore:85, stage:"contacted",      techStack:["350+ stores on legacy WAN","No SD-WAN"],         painPoints:["Legacy WAN","SD-WAN needed"],                  lastActivity:"1 week ago",  inList:true  },
  { id:"p5",  company:"Old Mutual",           industry:"Insurance",           country:"South Africa", employees:"31,000", revenue:"$1B+",        website:"oldmutual.com",     contacts:[{ id:"c5a", name:"Iain Williamson",  title:"CEO",                email:"i.williamson@oldmutual.com",  linkedin:true },{ id:"c5b", name:"Khanya Dlamini",    title:"CIO",           email:"k.dlamini@oldmutual.com",     linkedin:true  }], recommendedOem:"Cisco",  matchScore:87, stage:"meeting_booked", techStack:["Cisco Umbrella (partial)","Legacy security stack"],painPoints:["Security gaps","Collaboration tools outdated"], lastActivity:"Yesterday",   inList:true  },
  { id:"p6",  company:"Anglo American",       industry:"Mining",              country:"South Africa", employees:"93,000", revenue:"$1B+",        website:"angloamerican.com", contacts:[{ id:"c6a", name:"Duncan Wanblad",   title:"CEO",                email:"d.wanblad@angloamerican.com", linkedin:true },{ id:"c6b", name:"Thabo Molekoa",     title:"CTO",           email:"t.molekoa@angloamerican.com", linkedin:true  }], recommendedOem:"Cisco",  matchScore:82, stage:"prospecting",    techStack:["Legacy industrial switches","OT/IT not converged"],painPoints:["Legacy WAN","Security gaps"],                  lastActivity:undefined,     inList:false },
  { id:"p7",  company:"Safaricom",            industry:"Telecommunications",  country:"Kenya",        employees:"6,500",  revenue:"$500M–$1B",   website:"safaricom.co.ke",   contacts:[{ id:"c7a", name:"Peter Ndegwa",     title:"CEO",                email:"p.ndegwa@safaricom.co.ke",    linkedin:true },{ id:"c7b", name:"Dilnoza Yusupova",  title:"CTO",           email:"d.yusupova@safaricom.co.ke",  linkedin:true  }], recommendedOem:"Cisco",  matchScore:90, stage:"contacted",      techStack:["Cisco Catalyst (core)","No SD-WAN at edge"],     painPoints:["SD-WAN needed","Network fragmentation"],      lastActivity:"3 days ago",  inList:true  },
  { id:"p8",  company:"Equity Bank Group",    industry:"Financial Services",  country:"Kenya",        employees:"9,000",  revenue:"$100M–$500M", website:"equitybank.co.ke",  contacts:[{ id:"c8a", name:"James Mwangi",     title:"CEO",                email:"j.mwangi@equitybank.co.ke",   linkedin:true },{ id:"c8b", name:"Grace Wachira",     title:"CISO",          email:"g.wachira@equitybank.co.ke",  linkedin:false }], recommendedOem:"Cisco",  matchScore:86, stage:"prospecting",    techStack:["Distributed branch network","No SASE"],          painPoints:["Security gaps","Legacy WAN"],                  lastActivity:undefined,     inList:true  },
  { id:"p9",  company:"MTN Nigeria",          industry:"Telecommunications",  country:"Nigeria",      employees:"4,200",  revenue:"$1B+",        website:"mtn.com.ng",        contacts:[{ id:"c9a", name:"Karl Toriola",      title:"CEO",                email:"k.toriola@mtn.com",           linkedin:true },{ id:"c9b", name:"Adeola Oluwole",    title:"CTO",           email:"a.oluwole@mtnonline.com",     linkedin:true  }], recommendedOem:"Cisco",  matchScore:83, stage:"prospecting",    techStack:["Legacy telco core","No 5G network architecture"], painPoints:["SD-WAN needed","Network fragmentation"],      lastActivity:undefined,     inList:false },
  { id:"p10", company:"Access Bank",          industry:"Financial Services",  country:"Nigeria",      employees:"28,000", revenue:"$500M–$1B",   website:"accessbankplc.com", contacts:[{ id:"c10a",name:"Roosevelt Ogbonna",title:"CEO",                email:"r.ogbonna@accessbankplc.com", linkedin:true },{ id:"c10b",name:"Seun Adewale",       title:"CIO",           email:"s.adewale@accessbankplc.com", linkedin:true  }], recommendedOem:"Cisco",  matchScore:81, stage:"contacted",      techStack:["Cisco ISR (aging)","No unified security stack"], painPoints:["Security gaps","Legacy WAN"],                  lastActivity:"4 days ago",  inList:true  },
  { id:"p11", company:"Ecobank Transnational", industry:"Financial Services", country:"Ghana",        employees:"14,000", revenue:"$500M–$1B",   website:"ecobank.com",       contacts:[{ id:"c11a",name:"Jeremy Awori",      title:"CEO",                email:"j.awori@ecobank.com",         linkedin:true },{ id:"c11b",name:"Ade Ayeyemi",        title:"CTO",           email:"a.ayeyemi@ecobank.com",       linkedin:true  }], recommendedOem:"Cisco",  matchScore:80, stage:"prospecting",    techStack:["36-country fragmented WAN","No SD-WAN"],         painPoints:["Legacy WAN","SD-WAN needed"],                  lastActivity:undefined,     inList:false },
  { id:"p12", company:"Telecom Egypt",        industry:"Telecommunications",  country:"Egypt",        employees:"45,000", revenue:"$1B+",        website:"te.eg",             contacts:[{ id:"c12a",name:"Adel Hamed",        title:"CEO",                email:"a.hamed@te.eg",              linkedin:true },{ id:"c12b",name:"Ahmed Khalil",       title:"Network Arch",  email:"a.khalil@te.eg",             linkedin:false }], recommendedOem:"Cisco",  matchScore:79, stage:"prospecting",    techStack:["Legacy telco core","Aging WAN infrastructure"],  painPoints:["Legacy WAN","SD-WAN needed"],                  lastActivity:undefined,     inList:false },
  { id:"p13", company:"Telstra",              industry:"Telecommunications",  country:"Australia",    employees:"28,000", revenue:"$1B+",        website:"telstra.com.au",    contacts:[{ id:"c13a",name:"Vicki Brady",        title:"CEO",                email:"v.brady@team.telstra.com",    linkedin:true },{ id:"c13b",name:"Priya Nair",          title:"IT Director",   email:"p.nair@team.telstra.com",     linkedin:true  }], recommendedOem:"Cisco",  matchScore:92, stage:"proposal_sent",  techStack:["Cisco Catalyst 9000","Cisco DNA Center"],        painPoints:["Network fragmentation","Collaboration tools outdated"], lastActivity:"Today",  inList:true  },
  { id:"p14", company:"Commonwealth Bank",    industry:"Financial Services",  country:"Australia",    employees:"52,000", revenue:"$1B+",        website:"commbank.com.au",   contacts:[{ id:"c14a",name:"Matt Comyn",         title:"CEO",                email:"m.comyn@cba.com.au",          linkedin:true },{ id:"c14b",name:"Michael Chen",       title:"CISO",          email:"m.chen@cba.com.au",           linkedin:true  }], recommendedOem:"Cisco",  matchScore:89, stage:"contacted",      techStack:["Cisco Secure Firewall","Legacy MPLS WAN"],       painPoints:["Security gaps","Legacy WAN"],                  lastActivity:"1 week ago",  inList:true  },
  { id:"p15", company:"BHP Group",            industry:"Mining",              country:"Australia",    employees:"80,000", revenue:"$1B+",        website:"bhp.com",           contacts:[{ id:"c15a",name:"Mike Henry",         title:"CEO",                email:"m.henry@bhp.com",             linkedin:true },{ id:"c15b",name:"David Smith",        title:"VP Technology", email:"d.smith@bhp.com",             linkedin:true  }], recommendedOem:"Cisco",  matchScore:84, stage:"prospecting",    techStack:["Legacy industrial switches","OT/IT siloed"],     painPoints:["Legacy WAN","Security gaps"],                  lastActivity:undefined,     inList:false },
  { id:"p16", company:"Sasol",                industry:"Energy",              country:"South Africa", employees:"30,000", revenue:"$1B+",        website:"sasol.com",         contacts:[{ id:"c16a",name:"Simon Baloyi",       title:"CEO",                email:"s.baloyi@sasol.com",          linkedin:true },{ id:"c16b",name:"Mark Le Roux",       title:"IT Director",   email:"m.leroux@sasol.com",          linkedin:true  }], recommendedOem:"Cisco",  matchScore:76, stage:"prospecting",    techStack:["Aging Cisco ISR","No OT security visibility"],   painPoints:["Legacy WAN","Security gaps"],                  lastActivity:undefined,     inList:false },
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
              : score >= 80 ? "text-emerald-700 bg-emerald-50 border-emerald-200"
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
            <div className={`w-2 h-2 rounded-full transition-all ${done ? "bg-[#1A7340]" : "bg-[#E2E4EA]"}`} />
            {i < STAGES.length - 1 && (
              <div className={`w-4 h-0.5 ${done && STAGE_CONFIG[STAGES[i+1]].step <= current ? "bg-[#1A7340]" : "bg-[#E2E4EA]"}`} />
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
      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-all ${active ? "bg-[#1A7340] text-white border-[#1A7340]" : "bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#1A7340]/40 hover:text-[#1A7340]"}`}>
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
            className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2 focus:outline-none focus:border-[#1A7340]/50 text-[#111827] font-semibold" />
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
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] transition-colors">
          <Zap className="w-3.5 h-3.5" /> Apply ICP
        </button>
        <button className="flex items-center justify-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
          <Save className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AcquisitionPage() {
  const [, navigate]                  = useLocation();
  const [icp, setIcp]                 = useState<ICP>(DEFAULT_ICP);
  const [showIcp, setShowIcp]         = useState(true);
  const [search, setSearch]           = useState("");
  const [stageFilter, setStageFilter] = useState<Stage | "all">("all");
  const [oemFilter, setOemFilter]     = useState<OEM | "all">("all");
  const [listOnly, setListOnly]       = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId]   = useState<string | null>(null);
  const [prospects, setProspects]     = useState<Prospect[]>(SEED_PROSPECTS);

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

  /* Navigate to Nurture with selected contacts pre-loaded */
  const handleCreateCampaign = (prospectIds?: Set<string>) => {
    const ids = prospectIds ?? selectedIds;
    const leads = filtered
      .filter(p => ids.has(p.id))
      .map((p, i) => ({
        id: `acq-${p.id}`,
        company: p.company,
        contact: p.contacts[0]?.name ?? p.company,
        oem: p.recommendedOem === "Multi" ? "Cisco" : p.recommendedOem,
        dealSize: 250000 + i * 75000,
        bantPct: p.matchScore,
      }));
    localStorage.setItem("aida-nurture-leads", JSON.stringify(leads));
    localStorage.setItem("aida-nurture-source", "acquisition");
    navigate("/nurture");
  };

  return (
    <DashboardLayout title="New Customer Acquisition">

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
                ${showIcp ? "bg-[#1A7340] text-white border-[#1A7340]" : "border-[#E2E4EA] text-[#374151] hover:border-[#1A7340]/40"}`}>
              <Settings2 className="w-3.5 h-3.5" /> ICP
            </button>

            {/* Search */}
            <div className="relative flex-1 max-w-64">
              <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies, contacts…"
                className="w-full text-xs border border-[#E2E4EA] rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-[#1A7340]/50 text-[#374151]" />
            </div>

            {/* Stage filter */}
            <select value={stageFilter} onChange={e => setStageFilter(e.target.value as Stage | "all")}
              className="text-[11px] font-bold border border-[#E2E4EA] rounded-xl px-2.5 py-2 bg-white text-[#374151] focus:outline-none focus:border-[#1A7340]/50 cursor-pointer">
              <option value="all">All Stages</option>
              {STAGES.map(s => <option key={s} value={s}>{STAGE_CONFIG[s].label}</option>)}
            </select>

            {/* OEM filter */}
            <div className="flex gap-1">
              {(["all","Cisco","AWS","HPE"] as const).map(o => (
                <button key={o} onClick={() => setOemFilter(o)}
                  className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl transition-all ${oemFilter === o ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:text-[#374151]"}`}>
                  {o === "all" ? "All OEM" : o}
                </button>
              ))}
            </div>

            {/* My list toggle */}
            <button onClick={() => setListOnly(v => !v)}
              className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${listOnly ? "bg-[#1A7340] text-white border-[#1A7340]" : "border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
              <BookOpen className="w-3 h-3" /> My List {listOnly && `(${inList.length})`}
            </button>

            <div className="flex-1" />

            {/* Actions */}
            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2 rounded-xl hover:border-[#1A7340]/40 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2 rounded-xl hover:border-[#1A7340]/40 transition-colors">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-4 gap-3 p-4 pb-0">
            {[
              { label:"Companies Matched",  value:String(filtered.length),     icon:Building2, color:"text-[#1A7340]"   },
              { label:"Contacts Found",     value:String(totalContacts),        icon:Users,     color:"text-emerald-700"  },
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
            <div className="mx-4 mt-3 bg-[#1A7340] rounded-2xl px-4 py-2.5 flex items-center gap-3">
              <span className="text-white text-xs font-bold">{selectedIds.size} selected</span>
              <div className="flex-1" />
              <button onClick={() => handleCreateCampaign()}
                className="flex items-center gap-1.5 bg-white text-[#1A7340] text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-[#F5F1FF] transition-colors">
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
                    className="w-3.5 h-3.5 accent-[#1A7340] cursor-pointer" />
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
                          className="w-3.5 h-3.5 accent-[#1A7340] cursor-pointer" />

                        {/* Company */}
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button onClick={() => setExpandedId(isExpanded ? null : p.id)}
                            className="w-7 h-7 bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-[#E8F5EE] transition-colors">
                            {isExpanded ? <ChevronUp className="w-3 h-3 text-[#1A7340]" /> : <ChevronDown className="w-3 h-3 text-[#9CA3AF]" />}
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
                              className="flex items-center gap-1 text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2 py-1 rounded-lg hover:bg-[#E0D8FF] transition-colors">
                              <Plus className="w-2.5 h-2.5" /> List
                            </button>
                          ) : (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                              <Check className="w-2.5 h-2.5" /> Listed
                            </span>
                          )}
                          <button onClick={() => advanceStage(p.id)}
                            className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#F5F6FA] border border-[#E2E4EA] hover:bg-[#E8F5EE] hover:border-[#1A7340]/30 transition-colors">
                            <ChevronRight className="w-3 h-3 text-[#9CA3AF]" />
                          </button>
                          <button onClick={() => navigate(`/accounts/${encodeURIComponent(p.company)}`)}
                            title="View Account Intelligence"
                            className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#E8F5EE] border border-[#1A7340]/20 hover:bg-[#1A7340] hover:border-[#1A7340] transition-colors group/intel">
                            <BarChart3 className="w-3 h-3 text-[#1A7340] group-hover/intel:text-white" />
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
                                    <div className="w-7 h-7 bg-[#1A7340] rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-black text-white">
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
                                <button onClick={() => handleCreateCampaign(new Set([p.id]))}
                                  className="w-full flex items-center gap-2 bg-[#1A7340] text-white text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-[#155E35] transition-colors">
                                  <Megaphone className="w-3.5 h-3.5" /> Create Campaign
                                </button>
                                <button className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
                                  <TrendingUp className="w-3.5 h-3.5 text-[#1A7340]" /> Add to Deal Reg
                                </button>
                                <button className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
                                  <Sparkles className="w-3.5 h-3.5 text-[#1A7340]" /> AI Research Brief
                                </button>
                                <button onClick={() => advanceStage(p.id)}
                                  className="w-full flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-3 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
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
                      className="text-xs font-bold text-[#1A7340] hover:underline">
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
