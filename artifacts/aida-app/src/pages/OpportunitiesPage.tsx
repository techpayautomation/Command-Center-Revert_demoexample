import { useState } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import {
  TrendingUp, ArrowUpRight, Shuffle, Mail, Phone, Megaphone,
  ChevronDown, Building2, DollarSign, Zap, Target, Filter,
  Sparkles, Calendar, BarChart3
} from "lucide-react";

type OppType = "crosssell" | "upsell";
type Priority = "high" | "medium" | "low";

interface Opportunity {
  id: string;
  account: string;
  industry: string;
  currentProducts: string[];
  currentOem: string;
  oppType: OppType;
  recommendedProduct: string;
  recommendedOem: string;
  trigger: string;
  suggestedAction: "email" | "call" | "campaign" | "meeting";
  actionLabel: string;
  potentialValue: string;
  priority: Priority;
  notes: string;
}

const OEM_BADGE: Record<string, string> = {
  Cisco:      "bg-sky-50 text-sky-700 border-sky-200",
  AWS:        "bg-amber-50 text-amber-700 border-amber-200",
  HPE:        "bg-emerald-50 text-emerald-700 border-emerald-200",
  Reddington: "bg-violet-50 text-violet-700 border-violet-200",
};

const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  high:   { label: "High",   color: "text-rose-700",  bg: "bg-rose-50",  dot: "bg-rose-500"  },
  medium: { label: "Medium", color: "text-amber-700", bg: "bg-amber-50", dot: "bg-amber-400" },
  low:    { label: "Low",    color: "text-slate-600", bg: "bg-slate-50", dot: "bg-slate-400" },
};

const ACTION_CONFIG = {
  email:    { label: "Send Email",       icon: Mail,      color: "text-sky-600",     bg: "bg-sky-50 border-sky-200"       },
  call:     { label: "Book a Call",      icon: Phone,     color: "text-violet-600",  bg: "bg-violet-50 border-violet-200" },
  campaign: { label: "Launch Campaign",  icon: Megaphone, color: "text-amber-600",   bg: "bg-amber-50 border-amber-200"   },
  meeting:  { label: "Schedule Meeting", icon: Target,    color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
};

const SEED_OPPS: Opportunity[] = [
  { id:"o1",  account:"NAB Banking Group", industry:"Financial Services",    currentProducts:["HPE GreenLake Flex Capacity","HPE Synergy Compute"], currentOem:"HPE",   oppType:"crosssell", recommendedProduct:"Cisco SD-WAN & Security",               recommendedOem:"Cisco", trigger:"Network renewal window opening in Q3. Current WAN contract expires Sep 2026.",                                  suggestedAction:"campaign", actionLabel:"Launch SD-WAN Campaign",         potentialValue:"$480,000", priority:"high",   notes:"Michael Chen (CTO) has shown interest in zero-trust architecture. Cisco SD-WAN with Umbrella is a natural fit alongside existing HPE compute." },
  { id:"o2",  account:"NAB Banking Group", industry:"Financial Services",    currentProducts:["HPE GreenLake Flex Capacity"],                        currentOem:"HPE",   oppType:"upsell",   recommendedProduct:"HPE GreenLake Premium (600-core expansion)",    recommendedOem:"HPE",   trigger:"Proposal already submitted (Jun 2026). Compute workload grew 34% YoY.",                                            suggestedAction:"meeting",  actionLabel:"Schedule QBR",                   potentialValue:"$310,000", priority:"high",   notes:"Existing GreenLake deployment running at 87% utilisation. Upgrade to 600-core tier addresses capacity without re-architecting. Deal Reg submitted." },
  { id:"o3",  account:"Telstra",           industry:"Telecommunications",    currentProducts:["Cisco Catalyst 9000","Cisco DNA Center"],              currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"AWS Migration Accelerator",                     recommendedOem:"AWS",   trigger:"Telstra announced cloud-first initiative (Q2 2026 earnings call). Legacy on-prem workloads still unmitigated.",    suggestedAction:"campaign", actionLabel:"Launch Cloud Migration Campaign", potentialValue:"$620,000", priority:"high",   notes:"Strong Cisco relationship with Priya Nair (IT Director). AWS MAP program + Reddington migration services is compelling pitch. Use Cisco + AWS joint co-sell narrative." },
  { id:"o4",  account:"Telstra",           industry:"Telecommunications",    currentProducts:["Cisco Catalyst 9000"],                                 currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco Meraki SD-WAN (branch upgrade)",           recommendedOem:"Cisco", trigger:"60+ branch offices still on legacy routers. Catalyst core is modern but edge is outdated.",                         suggestedAction:"email",    actionLabel:"Send Meraki Proposal Email",      potentialValue:"$195,000", priority:"medium", notes:"Meraki upgrade can be positioned as completing the Catalyst core investment. ROI story around centralised management and visibility." },
  { id:"o5",  account:"FNB",               industry:"Financial Services",    currentProducts:["AWS EC2 Reserved Instances","AWS S3 Standard"],         currentOem:"AWS",   oppType:"crosssell", recommendedProduct:"Cisco Secure Firewall & XDR",                    recommendedOem:"Cisco", trigger:"FSCA compliance deadline Q4 2026. FNB needs enhanced threat detection for hybrid cloud.",                             suggestedAction:"meeting",  actionLabel:"Schedule Security Briefing",      potentialValue:"$275,000", priority:"high",   notes:"James Okonkwo (CISO) is evaluating security stack post-breach at a peer bank. Cisco XDR + Secure Firewall covers the hybrid gap between AWS and on-prem." },
  { id:"o6",  account:"FNB",               industry:"Financial Services",    currentProducts:["AWS S3 Standard","AWS EC2 Reserved Instances"],         currentOem:"AWS",   oppType:"upsell",   recommendedProduct:"AWS Enterprise Support + Well-Architected Review", recommendedOem:"AWS",   trigger:"Currently on Developer Support tier. Application criticality has increased significantly with digital banking expansion.", suggestedAction:"email",    actionLabel:"Send Enterprise Support Proposal",potentialValue:"$90,000",  priority:"medium", notes:"Support tier upgrade is a low-friction upsell. Bundle with a Well-Architected Review to demonstrate additional value from Reddington expertise." },
  { id:"o7",  account:"Siemens SA",        industry:"Manufacturing",          currentProducts:["HPE ProLiant DL Series","HPE Nimble Storage"],          currentOem:"HPE",   oppType:"crosssell", recommendedProduct:"Cisco Industrial Networking (IE Series)",         recommendedOem:"Cisco", trigger:"Siemens manufacturing floor upgrading OT/IT convergence. Legacy industrial switches need replacing.",                  suggestedAction:"campaign", actionLabel:"Launch OT/IT Convergence Campaign",potentialValue:"$340,000", priority:"medium", notes:"Sarah Müller (Infrastructure Lead) is evaluating industrial networking. Cisco IE switches + Cyber Vision for OT visibility pairs well with existing HPE compute." },
  { id:"o8",  account:"Optus",             industry:"Telecommunications",    currentProducts:["Cisco ISR 4000 Series","Cisco Umbrella DNS"],            currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco Catalyst 8000 Edge (ISR replacement)",      recommendedOem:"Cisco", trigger:"ISR 4000 series reaches EoL in Oct 2026. Proactive refresh conversation needed now.",                                  suggestedAction:"email",    actionLabel:"Send EoL Refresh Email",          potentialValue:"$260,000", priority:"high",   notes:"End-of-life notice is a natural forcing function. David Park (Network Architect) will appreciate early warning. Position Catalyst 8000 as performance + security upgrade." },
  { id:"o9",  account:"Optus",             industry:"Telecommunications",    currentProducts:["Cisco ISR 4000 Series"],                                currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"AWS Outposts (telco edge compute)",               recommendedOem:"AWS",   trigger:"Optus 5G rollout requires distributed edge compute. AWS Outposts for telco is available via Reddington.",               suggestedAction:"meeting",  actionLabel:"Schedule Edge Compute Briefing",  potentialValue:"$520,000", priority:"medium", notes:"Large strategic opportunity. Requires executive-level engagement. Use Cisco + AWS co-sell motion — network (Cisco) + edge cloud (AWS Outposts) combined pitch." },
  { id:"o10", account:"MTN Group",         industry:"Telecommunications",    currentProducts:["AWS CloudFront","AWS Elemental (media)","HPE Aruba"],    currentOem:"AWS",   oppType:"crosssell", recommendedProduct:"Cisco Webex & Collaboration Suite",               recommendedOem:"Cisco", trigger:"MTN's unified comms contract expires Aug 2026. Currently on a legacy UCaaS provider.",                                  suggestedAction:"campaign", actionLabel:"Launch Collaboration Campaign",   potentialValue:"$185,000", priority:"medium", notes:"Amara Diallo (VP IT) is reviewing collaboration stack. Cisco Webex positions well as integrated calling + meetings + messaging. Bundle with Meraki for MDM." },
  { id:"o11", account:"Standard Bank",     industry:"Financial Services",    currentProducts:["HPE Primera Storage","HPE ProLiant Gen10"],             currentOem:"HPE",   oppType:"crosssell", recommendedProduct:"AWS FinTech Cloud Stack (FSI-optimised)",         recommendedOem:"AWS",   trigger:"Standard Bank announced R2.1bn cloud transformation programme (May 2026 results).",                                     suggestedAction:"campaign", actionLabel:"Launch FSI Cloud Campaign",       potentialValue:"$890,000", priority:"high",   notes:"Lerato Khumalo (CTO) is the key sponsor. AWS FSI-optimised landing zone + Reddington migration factory is the right approach. Largest single opportunity in pipeline." },
];

export default function OpportunitiesPage() {
  const [, navigate] = useLocation();
  const [typeFilter, setTypeFilter] = useState<OppType | "all">("all");
  const [priFilter,  setPriFilter]  = useState<Priority | "all">("all");
  const [oemFilter,  setOemFilter]  = useState("All");
  const [expanded,   setExpanded]   = useState<string | null>(null);

  const filtered = SEED_OPPS.filter(o => {
    if (typeFilter !== "all" && o.oppType    !== typeFilter) return false;
    if (priFilter  !== "all" && o.priority   !== priFilter)  return false;
    if (oemFilter  !== "All" && o.recommendedOem !== oemFilter) return false;
    return true;
  });

  const totalValue = SEED_OPPS.reduce((s, o) => s + parseFloat(o.potentialValue.replace(/[$,]/g, "")), 0);
  const highCount  = SEED_OPPS.filter(o => o.priority === "high").length;

  const byAccount: Record<string, Opportunity[]> = {};
  filtered.forEach(o => {
    if (!byAccount[o.account]) byAccount[o.account] = [];
    byAccount[o.account].push(o);
  });

  return (
    <DashboardLayout title="Cross-sell / Up-sell Opportunities">
      <div className="flex-1 overflow-auto p-5 space-y-4 bg-[#F5F6FA]">

        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label:"Total Pipeline",   value:`$${(totalValue/1000).toFixed(0)}K`, icon:DollarSign, color:"text-[#6B4EFF]"    },
            { label:"Opportunities",    value:String(SEED_OPPS.length),            icon:TrendingUp,  color:"text-violet-600"   },
            { label:"High Priority",    value:String(highCount),                   icon:Zap,         color:"text-rose-600"     },
            { label:"Accounts Covered", value:"7",                                 icon:Building2,   color:"text-emerald-600"  },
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

        {/* Filters */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl px-4 py-3 flex items-center gap-3 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
          <div className="flex gap-1.5">
            {([["all","All"],["crosssell","Cross-sell"],["upsell","Up-sell"]] as const).map(([v, label]) => (
              <button key={v} onClick={() => setTypeFilter(v)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${typeFilter === v ? "bg-[#6B4EFF] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#EEE9FF] hover:text-[#6B4EFF]"}`}>
                {v === "crosssell" && <Shuffle className="w-3 h-3 inline mr-1" />}
                {v === "upsell"    && <ArrowUpRight className="w-3 h-3 inline mr-1" />}
                {label}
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
          <span className="text-[11px] text-[#9CA3AF] font-semibold">{filtered.length} opportunities</span>
        </div>

        {/* Account groups */}
        {Object.entries(byAccount).map(([account, opps]) => {
          const accountTotal = opps.reduce((s, o) => s + parseFloat(o.potentialValue.replace(/[$,]/g, "")), 0);
          return (
            <div key={account} className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#F0F1F5]">
                <div className="w-8 h-8 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4 text-[#6B4EFF]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#111827]">{account}</p>
                  <p className="text-[11px] text-[#9CA3AF]">{opps[0].industry}</p>
                </div>
                <span className="text-[10px] font-bold text-[#9CA3AF] bg-[#F5F6FA] px-2.5 py-1 rounded-full">{opps.length} opp{opps.length > 1 ? "s" : ""}</span>
                <span className="text-xs font-black text-[#6B4EFF]">${(accountTotal/1000).toFixed(0)}K potential</span>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_BADGE[opps[0].currentOem] ?? ""}`}>{opps[0].currentOem}</span>
                <button
                  onClick={() => navigate(`/accounts/${encodeURIComponent(account)}`)}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2.5 py-1 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all"
                >
                  <BarChart3 className="w-3 h-3" /> View Intel
                </button>
              </div>

              <div className="divide-y divide-[#F5F6FA]">
                {opps.map(opp => {
                  const pri    = PRIORITY_CONFIG[opp.priority];
                  const act    = ACTION_CONFIG[opp.suggestedAction];
                  const ActIcon = act.icon;
                  const isOpen = expanded === opp.id;
                  return (
                    <div key={opp.id}>
                      <button onClick={() => setExpanded(isOpen ? null : opp.id)}
                        className="w-full text-left px-5 py-4 hover:bg-[#FAFAFA] transition-colors flex items-start gap-4">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border
                          ${opp.oppType === "crosssell" ? "bg-violet-50 border-violet-200" : "bg-emerald-50 border-emerald-200"}`}>
                          {opp.oppType === "crosssell"
                            ? <Shuffle className="w-3.5 h-3.5 text-violet-600" />
                            : <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${opp.oppType === "crosssell" ? "bg-violet-50 text-violet-700 border-violet-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}>
                              {opp.oppType === "crosssell" ? "Cross-sell" : "Up-sell"}
                            </span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_BADGE[opp.recommendedOem] ?? ""}`}>{opp.recommendedOem}</span>
                            <span className={`w-1.5 h-1.5 rounded-full ${pri.dot}`} />
                            <span className={`text-[10px] font-bold ${pri.color}`}>{pri.label} Priority</span>
                          </div>
                          <p className="text-sm font-bold text-[#111827] leading-tight">{opp.recommendedProduct}</p>
                          <p className="text-[11px] text-[#6B7280] leading-relaxed line-clamp-2">{opp.trigger}</p>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0 ml-2">
                          <div className="text-right">
                            <p className="text-sm font-black text-[#111827]">{opp.potentialValue}</p>
                            <p className="text-[10px] text-[#9CA3AF] font-semibold">potential value</p>
                          </div>
                          <div className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1.5 rounded-xl border ${act.bg} ${act.color}`}>
                            <ActIcon className="w-3 h-3" /><span className="hidden lg:block">{act.label}</span>
                          </div>
                          <ChevronDown className={`w-4 h-4 text-[#9CA3AF] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 bg-[#FAFAFA] border-t border-[#F0F1F5]">
                          <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Currently Owns</p>
                              <div className="space-y-1.5">
                                {opp.currentProducts.map(p => (
                                  <div key={p} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                                    <p className="text-xs text-[#374151] font-medium leading-tight">{p}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Why Now</p>
                              <p className="text-xs text-[#374151] leading-relaxed">{opp.trigger}</p>
                            </div>
                            <div className="bg-white rounded-xl border border-[#E2E4EA] p-3.5">
                              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Playbook Notes</p>
                              <p className="text-xs text-[#374151] leading-relaxed">{opp.notes}</p>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <button className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors">
                              <Sparkles className="w-3.5 h-3.5" /> Generate {opp.suggestedAction === "email" ? "Email" : opp.suggestedAction === "campaign" ? "Campaign Brief" : "Meeting Deck"}
                            </button>
                            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                              <TrendingUp className="w-3.5 h-3.5 text-[#6B4EFF]" /> Add to Deal Reg
                            </button>
                            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors">
                              <Calendar className="w-3.5 h-3.5 text-[#6B4EFF]" /> Add to Calendar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-20 gap-3">
            <div className="w-14 h-14 bg-white border border-[#E2E4EA] rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#9CA3AF]">No opportunities match your filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
