import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  UserPlus, Building2, DollarSign, Target, Mail, Phone,
  Megaphone, ChevronDown, Sparkles, TrendingUp, Filter,
  Globe, Zap, CheckCircle2, Clock, ArrowRight
} from "lucide-react";

/* ─── Types ─── */
type Stage = "research" | "outreach" | "meeting" | "proposal" | "negotiating";
type Priority = "high" | "medium" | "low";

interface Prospect {
  id: string;
  company: string;
  industry: string;
  country: string;
  employees: string;
  contact: string;
  contactTitle: string;
  recommendedOem: string;
  recommendedProduct: string;
  whyTarget: string;
  suggestedApproach: "email" | "campaign" | "meeting" | "event";
  approachDetail: string;
  potentialValue: string;
  priority: Priority;
  stage: Stage;
  nextAction: string;
  nextActionDate: string;
}

/* ─── Config ─── */
const STAGE_CONFIG: Record<Stage, { label: string; color: string; bg: string; border: string; step: number }> = {
  research:     { label: "Research",     color: "text-slate-600",   bg: "bg-slate-50",   border: "border-slate-200",  step: 1 },
  outreach:     { label: "Outreach",     color: "text-sky-700",     bg: "bg-sky-50",     border: "border-sky-200",    step: 2 },
  meeting:      { label: "Meeting",      color: "text-violet-700",  bg: "bg-violet-50",  border: "border-violet-200", step: 3 },
  proposal:     { label: "Proposal",     color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200",  step: 4 },
  negotiating:  { label: "Negotiating",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200",step: 5 },
};

const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; dot: string }> = {
  high:   { label: "High",   color: "text-rose-600",  dot: "bg-rose-500"  },
  medium: { label: "Medium", color: "text-amber-600", dot: "bg-amber-400" },
  low:    { label: "Low",    color: "text-slate-500", dot: "bg-slate-400" },
};

const OEM_BADGE: Record<string, string> = {
  Cisco: "bg-sky-50 text-sky-700 border-sky-200",
  AWS:   "bg-amber-50 text-amber-700 border-amber-200",
  HPE:   "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const APPROACH_CONFIG = {
  email:    { label: "Cold Email",        icon: Mail,      color: "text-sky-600",     bg: "bg-sky-50 border-sky-200"       },
  campaign: { label: "Digital Campaign",  icon: Megaphone, color: "text-amber-600",   bg: "bg-amber-50 border-amber-200"   },
  meeting:  { label: "Executive Meeting", icon: Target,    color: "text-violet-600",  bg: "bg-violet-50 border-violet-200" },
  event:    { label: "Event / Webinar",   icon: Globe,     color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
};

/* ─── Seed Data ─── */
const SEED_PROSPECTS: Prospect[] = [
  {
    id: "p1", company: "Nedbank", industry: "Financial Services", country: "South Africa", employees: "32,000+",
    contact: "Terence Ngubane", contactTitle: "Group CIO",
    recommendedOem: "Cisco", recommendedProduct: "Cisco SecureX + HPE GreenLake",
    whyTarget: "Nedbank's 5-year digital transformation roadmap (published Jan 2026) includes network modernisation and hybrid cloud. No current Reddington relationship — greenfield opportunity.",
    suggestedApproach: "meeting",
    approachDetail: "Leverage Cisco banking reference in SA (FNB) for warm intro. Request CIO-level briefing through Cisco's FSI team. Lead with zero-trust banking narrative.",
    potentialValue: "$750,000", priority: "high", stage: "outreach",
    nextAction: "Follow up with Cisco FSI team for intro email", nextActionDate: "28 May 2026",
  },
  {
    id: "p2", company: "Vodacom Group", industry: "Telecommunications", country: "South Africa", employees: "8,300+",
    contact: "Sitho Mdlalose", contactTitle: "CEO",
    recommendedOem: "AWS", recommendedProduct: "AWS Managed Services + Cisco Network Automation",
    whyTarget: "Vodacom's 2026 cost-optimisation programme targets R1.4bn in IT savings. AWS-managed infrastructure is a compelling story. Current vendor relationship is fragmented.",
    suggestedApproach: "campaign",
    approachDetail: "Run a targeted LinkedIn + email campaign focused on telco cost optimisation ROI. Use AWS Telco Blueprint case studies. Position Reddington as the managed services integrator.",
    potentialValue: "$1,200,000", priority: "high", stage: "research",
    nextAction: "Build prospect intelligence dossier and identify buying committee", nextActionDate: "30 May 2026",
  },
  {
    id: "p3", company: "Discovery Health", industry: "Insurance / Health Tech", country: "South Africa", employees: "13,000+",
    contact: "Hylton Kallner", contactTitle: "CEO, Discovery Bank",
    recommendedOem: "HPE", recommendedProduct: "HPE GreenLake for Healthcare + AWS Analytics",
    whyTarget: "Discovery's Vitality AI platform is data-intensive and expanding. Their current on-prem compute is underperforming vs. growth needs. No HPE / AWS distributor relationship confirmed.",
    suggestedApproach: "event",
    approachDetail: "Invite to Reddington-hosted AI in Health roundtable (planned Jul 2026). HPE and AWS to co-present on healthcare data platforms. Warm the relationship before a direct pitch.",
    potentialValue: "$430,000", priority: "medium", stage: "research",
    nextAction: "Send roundtable invite through Discovery's procurement contact", nextActionDate: "5 Jun 2026",
  },
  {
    id: "p4", company: "Shoprite Holdings", industry: "Retail / FMCG", country: "South Africa", employees: "150,000+",
    contact: "Pieter Engelbrecht", contactTitle: "CEO",
    recommendedOem: "Cisco", recommendedProduct: "Cisco SD-WAN for Retail (350+ stores)",
    whyTarget: "Shoprite operates 350+ stores across Africa with heterogeneous legacy WAN. Store connectivity is a critical bottleneck. Cisco SD-WAN ROI story is compelling for large retail.",
    suggestedApproach: "campaign",
    approachDetail: "Run a retail-focused SD-WAN ROI campaign. Target IT Director (not CEO initially). Use Cisco's retail transformation whitepaper. Follow up with a live demo offer.",
    potentialValue: "$980,000", priority: "high", stage: "outreach",
    nextAction: "Send personalised SD-WAN ROI email to IT Director", nextActionDate: "27 May 2026",
  },
  {
    id: "p5", company: "Old Mutual", industry: "Financial Services / Insurance", country: "South Africa", employees: "31,000+",
    contact: "Iain Williamson", contactTitle: "CEO",
    recommendedOem: "AWS", recommendedProduct: "AWS FinTech Landing Zone + Cisco Security",
    whyTarget: "Old Mutual's 'Reimagine' strategy includes full cloud migration by 2027. Currently early-stage with AWS direct — Reddington can add distributor value and managed services layer.",
    suggestedApproach: "meeting",
    approachDetail: "Engage AWS account team for a co-sell opportunity. Position Reddington migration factory as the delivery vehicle. Request introductory meeting with CTO office.",
    potentialValue: "$620,000", priority: "medium", stage: "meeting",
    nextAction: "Prepare executive deck — cloud migration factory pitch", nextActionDate: "2 Jun 2026",
  },
  {
    id: "p6", company: "Anglo American", industry: "Mining / Resources", country: "South Africa", employees: "93,000+",
    contact: "Duncan Wanblad", contactTitle: "CEO",
    recommendedOem: "HPE", recommendedProduct: "HPE Edgeline for Mining (OT/IT convergence)",
    whyTarget: "Anglo's FutureSmart Mining programme requires edge compute at remote mine sites. HPE Edgeline is purpose-built for harsh industrial environments. Significant multi-site footprint.",
    suggestedApproach: "event",
    approachDetail: "Partner with HPE to host a Mining Digital Transformation briefing. Invite Anglo American operations leadership. Use Anglo's own sustainability goals as the strategic hook.",
    potentialValue: "$870,000", priority: "medium", stage: "research",
    nextAction: "Coordinate with HPE SA team on mining-specific event content", nextActionDate: "15 Jun 2026",
  },
  {
    id: "p7", company: "Safaricom", industry: "Telecommunications", country: "Kenya", employees: "6,500+",
    contact: "Peter Ndegwa", contactTitle: "CEO",
    recommendedOem: "AWS", recommendedProduct: "AWS for Telecom + Cisco Core Network",
    whyTarget: "Safaricom's M-PESA expansion into 7 new African markets requires scalable cloud infrastructure. AWS Telco Cloud and Cisco core network modernisation is the right play.",
    suggestedApproach: "meeting",
    approachDetail: "Engage through Reddington's East Africa office. Request a strategic briefing with the CTO. Use M-PESA scale-out as the anchor — AWS can handle the transaction volume, Cisco handles the network.",
    potentialValue: "$1,100,000", priority: "high", stage: "outreach",
    nextAction: "Connect with Reddington Kenya team and AWS account executive", nextActionDate: "29 May 2026",
  },
  {
    id: "p8", company: "Capitec Bank", industry: "Financial Services", country: "South Africa", employees: "16,000+",
    contact: "Gerrie Fourie", contactTitle: "CEO",
    recommendedOem: "HPE", recommendedProduct: "HPE GreenLake (core banking modernisation)",
    whyTarget: "Capitec is the fastest-growing bank in SA with 22M+ clients. Their current infrastructure is under strain from exponential digital banking growth. GreenLake flex capacity matches their unpredictable workload growth.",
    suggestedApproach: "email",
    approachDetail: "Start with a targeted email to the IT Director focused on GreenLake's pay-per-use model. Capitalise on banking infrastructure pain — Capitec's app has had 3 outages in 2026 YTD.",
    potentialValue: "$480,000", priority: "high", stage: "proposal",
    nextAction: "Send formal HPE GreenLake proposal document", nextActionDate: "26 May 2026",
  },
  {
    id: "p9", company: "Equity Bank Group", industry: "Financial Services", country: "Kenya", employees: "9,000+",
    contact: "James Mwangi", contactTitle: "CEO",
    recommendedOem: "Cisco", recommendedProduct: "Cisco Secure Access Service Edge (SASE)",
    whyTarget: "Equity Bank operates across 7 African countries with distributed branches. SASE consolidates their security and network — reducing complexity and cost significantly.",
    suggestedApproach: "campaign",
    approachDetail: "Run a pan-Africa SASE campaign targeting financial institutions. Equity Bank is the flagship target. Use regulatory compliance (GDPR-equivalent in Kenya) as the primary hook.",
    potentialValue: "$320,000", priority: "medium", stage: "outreach",
    nextAction: "Launch Equity Bank targeted LinkedIn campaign", nextActionDate: "1 Jun 2026",
  },
  {
    id: "p10", company: "Sasol", industry: "Energy / Chemicals", country: "South Africa", employees: "30,000+",
    contact: "Simon Baloyi", contactTitle: "CEO",
    recommendedOem: "AWS", recommendedProduct: "AWS Industrial IoT + HPE HPC",
    whyTarget: "Sasol's decarbonisation programme requires massive data processing for energy modelling. AWS IoT + HPE HPC cluster is the technical solution — aligned to their Net Zero 2050 target.",
    suggestedApproach: "event",
    approachDetail: "Host a 'Sustainable Energy Tech' executive breakfast. Position Reddington as the enabler for energy companies going digital. AWS sustainability credentials are a strong opener.",
    potentialValue: "$560,000", priority: "low", stage: "research",
    nextAction: "Identify key Sasol IT stakeholders through LinkedIn research", nextActionDate: "20 Jun 2026",
  },
];

const STAGES: Stage[] = ["research","outreach","meeting","proposal","negotiating"];

/* ─── Stage Progress Bar ─── */
function StageBar({ stage }: { stage: Stage }) {
  const current = STAGE_CONFIG[stage].step;
  return (
    <div className="flex items-center gap-1">
      {STAGES.map((s, i) => {
        const cfg = STAGE_CONFIG[s];
        const done = STAGE_CONFIG[s].step <= current;
        return (
          <div key={s} className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full transition-all ${done ? "bg-[#6B4EFF]" : "bg-[#E2E4EA]"}`} />
            {i < STAGES.length - 1 && <div className={`w-4 h-0.5 ${done && STAGE_CONFIG[STAGES[i+1]].step <= current ? "bg-[#6B4EFF]" : "bg-[#E2E4EA]"}`} />}
          </div>
        );
      })}
      <span className={`text-[10px] font-bold ml-1 ${STAGE_CONFIG[stage].color}`}>{cfg.label}</span>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AcquisitionPage() {
  const [stageFilter, setStageFilter] = useState<Stage | "all">("all");
  const [priFilter,   setPriFilter]   = useState<Priority | "all">("all");
  const [oemFilter,   setOemFilter]   = useState("All");
  const [expanded,    setExpanded]    = useState<string | null>(null);

  const filtered = SEED_PROSPECTS.filter(p => {
    if (stageFilter !== "all" && p.stage           !== stageFilter) return false;
    if (priFilter   !== "all" && p.priority        !== priFilter)   return false;
    if (oemFilter   !== "All" && p.recommendedOem  !== oemFilter)   return false;
    return true;
  });

  const totalValue  = SEED_PROSPECTS.reduce((s, p) => s + parseFloat(p.potentialValue.replace(/[$,]/g, "")), 0);
  const highCount   = SEED_PROSPECTS.filter(p => p.priority === "high").length;
  const stageCounts = STAGES.reduce((acc, s) => { acc[s] = SEED_PROSPECTS.filter(p => p.stage === s).length; return acc; }, {} as Record<Stage, number>);

  return (
    <DashboardLayout title="New Customer Acquisition">
      <div className="flex-1 overflow-auto p-5 space-y-4 bg-[#F5F6FA]">

        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label:"Total Pipeline",   value:`$${(totalValue/1000000).toFixed(1)}M`, icon:DollarSign, color:"text-[#6B4EFF]"   },
            { label:"Target Accounts",  value:String(SEED_PROSPECTS.length),          icon:Building2,  color:"text-violet-600"   },
            { label:"High Priority",    value:String(highCount),                      icon:Zap,        color:"text-rose-600"     },
            { label:"Active Outreach",  value:String(stageCounts.outreach + stageCounts.meeting + stageCounts.proposal + stageCounts.negotiating), icon:Target, color:"text-emerald-600" },
          ].map(k => {
            const KIcon = k.icon;
            return (
              <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                  <KIcon className={`w-4 h-4 ${k.color}`} />
                </div>
                <div>
                  <p className={`text-xl font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pipeline funnel */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl px-5 py-4">
          <p className="text-xs font-bold text-[#111827] mb-3">Pipeline Funnel</p>
          <div className="flex items-center gap-2">
            {STAGES.map((s, i) => {
              const cfg = STAGE_CONFIG[s];
              const count = stageCounts[s];
              return (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <button onClick={() => setStageFilter(stageFilter === s ? "all" : s)}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-center transition-all cursor-pointer
                      ${stageFilter === s ? "ring-2 ring-[#6B4EFF] ring-offset-1" : "hover:opacity-80"}
                      ${cfg.bg} ${cfg.border}`}>
                    <p className={`text-lg font-black ${cfg.color}`}>{count}</p>
                    <p className={`text-[10px] font-bold ${cfg.color}`}>{cfg.label}</p>
                  </button>
                  {i < STAGES.length - 1 && <ArrowRight className="w-4 h-4 text-[#C4C9D4] flex-shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl px-4 py-3 flex items-center gap-3 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
          <div className="flex gap-1.5 flex-wrap">
            <button onClick={() => setStageFilter("all")}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${stageFilter === "all" ? "bg-[#6B4EFF] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#EEE9FF] hover:text-[#6B4EFF]"}`}>
              All Stages
            </button>
            {STAGES.map(s => (
              <button key={s} onClick={() => setStageFilter(stageFilter === s ? "all" : s)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${stageFilter === s ? "bg-[#6B4EFF] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#EEE9FF] hover:text-[#6B4EFF]"}`}>
                {STAGE_CONFIG[s].label}
              </button>
            ))}
          </div>
          <div className="w-px h-4 bg-[#E2E4EA]" />
          <div className="flex gap-1.5">
            {([["all","All Priority"],["high","High"],["medium","Medium"],["low","Low"]] as const).map(([v, label]) => (
              <button key={v} onClick={() => setPriFilter(v)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${priFilter === v ? "bg-[#111827] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#E2E4EA]"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="w-px h-4 bg-[#E2E4EA]" />
          <div className="flex gap-1.5">
            {["All","Cisco","AWS","HPE"].map(o => (
              <button key={o} onClick={() => setOemFilter(o)}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-full transition-all ${oemFilter === o ? "bg-[#6B4EFF] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#EEE9FF] hover:text-[#6B4EFF]"}`}>
                {o}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <span className="text-[11px] text-[#9CA3AF] font-semibold">{filtered.length} prospects</span>
        </div>

        {/* Prospect list */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden">
          <div className="divide-y divide-[#F5F6FA]">
            {filtered.map(p => {
              const pri      = PRIORITY_CONFIG[p.priority];
              const stageCfg = STAGE_CONFIG[p.stage];
              const appCfg   = APPROACH_CONFIG[p.suggestedApproach];
              const AppIcon  = appCfg.icon;
              const isOpen   = expanded === p.id;

              return (
                <div key={p.id}>
                  <button onClick={() => setExpanded(isOpen ? null : p.id)}
                    className="w-full text-left px-5 py-4 hover:bg-[#FAFAFA] transition-colors flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#E2E4EA]">
                      <Building2 className="w-4 h-4 text-[#6B4EFF]" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-[#111827]">{p.company}</p>
                        <span className="text-[10px] text-[#9CA3AF] font-medium">{p.country}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_BADGE[p.recommendedOem] ?? ""}`}>{p.recommendedOem}</span>
                        <span className="text-[11px] text-[#6B7280] font-medium truncate max-w-xs">{p.recommendedProduct}</span>
                      </div>
                      <StageBar stage={p.stage} />
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0 ml-2">
                      <div className="text-right hidden md:block">
                        <p className="text-sm font-black text-[#111827]">{p.potentialValue}</p>
                        <p className="text-[10px] text-[#9CA3AF] font-semibold">potential value</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${pri.dot}`} />
                        <span className={`text-[10px] font-bold ${pri.color}`}>{pri.label}</span>
                      </div>
                      <div className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1.5 rounded-xl border ${appCfg.bg} ${appCfg.color}`}>
                        <AppIcon className="w-3 h-3" /><span className="hidden lg:block">{appCfg.label}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-[#9CA3AF] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 bg-[#FAFAFA] border-t border-[#F0F1F5]">
                      <div className="grid grid-cols-4 gap-4 mt-4">
                        {/* Contact */}
                        <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Key Contact</p>
                          <p className="text-xs font-bold text-[#111827]">{p.contact}</p>
                          <p className="text-[11px] text-[#9CA3AF] mt-0.5">{p.contactTitle}</p>
                          <p className="text-[11px] text-[#9CA3AF]">{p.industry}</p>
                          <p className="text-[11px] text-[#9CA3AF]">{p.employees} employees</p>
                        </div>
                        {/* Why target */}
                        <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Why Target</p>
                          <p className="text-xs text-[#374151] leading-relaxed">{p.whyTarget}</p>
                        </div>
                        {/* Approach */}
                        <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Suggested Approach</p>
                          <p className="text-xs text-[#374151] leading-relaxed">{p.approachDetail}</p>
                        </div>
                        {/* Next action */}
                        <div className={`rounded-xl border p-3.5 ${stageCfg.bg} ${stageCfg.border}`}>
                          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Next Action</p>
                          <p className={`text-xs font-bold leading-tight ${stageCfg.color}`}>{p.nextAction}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <Clock className="w-3 h-3 text-[#9CA3AF]" />
                            <p className="text-[10px] text-[#9CA3AF] font-semibold">{p.nextActionDate}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <button className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors">
                          <Sparkles className="w-3.5 h-3.5" /> Generate Outreach Content
                        </button>
                        <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                          <TrendingUp className="w-3.5 h-3.5 text-[#6B4EFF]" /> Create Deal Reg
                        </button>
                        <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Mark Stage Complete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-20 gap-3">
            <div className="w-14 h-14 bg-white border border-[#E2E4EA] rounded-2xl flex items-center justify-center">
              <UserPlus className="w-7 h-7 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#9CA3AF]">No prospects match your filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
