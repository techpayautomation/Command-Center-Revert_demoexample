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
  Reddington: "bg-emerald-50 text-emerald-700 border-violet-200",
};

const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  high:   { label: "High",   color: "text-rose-700",  bg: "bg-rose-50",  dot: "bg-rose-500"  },
  medium: { label: "Medium", color: "text-amber-700", bg: "bg-amber-50", dot: "bg-amber-400" },
  low:    { label: "Low",    color: "text-slate-600", bg: "bg-slate-50", dot: "bg-slate-400" },
};

const ACTION_CONFIG = {
  email:    { label: "Send Email",       icon: Mail,      color: "text-sky-600",     bg: "bg-sky-50 border-sky-200"       },
  call:     { label: "Book a Call",      icon: Phone,     color: "text-emerald-700",  bg: "bg-emerald-50 border-emerald-200" },
  campaign: { label: "Launch Campaign",  icon: Megaphone, color: "text-amber-600",   bg: "bg-amber-50 border-amber-200"   },
  meeting:  { label: "Schedule Meeting", icon: Target,    color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
};

const SEED_OPPS: Opportunity[] = [
  { id:"o1",  account:"NAB Banking Group", industry:"Financial Services",    currentProducts:["Cisco Catalyst 9000","Cisco DNA Center"],               currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco SD-WAN + Umbrella SASE",                   recommendedOem:"Cisco", trigger:"National MPLS WAN contract expires Sep 2026. SD-WAN RFP expected imminently.",                                     suggestedAction:"campaign", actionLabel:"Launch SD-WAN Campaign",          potentialValue:"$480,000", priority:"high",   notes:"Michael Chen (CTO) has expressed interest in zero-trust architecture. Cisco SD-WAN with Umbrella SASE is a natural extension of existing Catalyst investment. 42% WAN cost savings proven at comparable banks." },
  { id:"o2",  account:"NAB Banking Group", industry:"Financial Services",    currentProducts:["Cisco Catalyst 9000","Cisco SD-WAN"],                    currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco UCS X-Series Compute Expansion",           recommendedOem:"Cisco", trigger:"Compute workloads grew 34% YoY. Capacity at 87% — performance degradation during peak banking hours.",               suggestedAction:"meeting",  actionLabel:"Schedule Compute QBR",           potentialValue:"$310,000", priority:"high",   notes:"Cisco UCS X-Series positions Reddington as NAB's single-vendor compute and network partner. Intersight cloud management unifies visibility across the estate. Proposal ready for sign-off." },
  { id:"o3",  account:"Telstra",           industry:"Telecommunications",    currentProducts:["Cisco Catalyst 9000","Cisco DNA Center","Cisco Meraki"], currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco AppDynamics + ThousandEyes",               recommendedOem:"Cisco", trigger:"Telstra migrating 2,400 workloads to cloud. No application observability platform in place for migration assurance.", suggestedAction:"campaign", actionLabel:"Launch Observability Campaign",   potentialValue:"$620,000", priority:"high",   notes:"AppDynamics + ThousandEyes gives Telstra end-to-end app performance and cloud network visibility throughout migration. Positions Reddington as strategic programme partner and protects existing Cisco network investment." },
  { id:"o4",  account:"Telstra",           industry:"Telecommunications",    currentProducts:["Cisco Catalyst 9000","Cisco DNA Center"],                currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco Meraki SD-WAN (60+ branch refresh)",       recommendedOem:"Cisco", trigger:"60+ branch offices on legacy routers. Catalyst core is modern but branch edge is outdated.",                          suggestedAction:"email",    actionLabel:"Send Meraki Proposal Email",      potentialValue:"$195,000", priority:"medium", notes:"Meraki upgrade completes the Catalyst core investment. ROI story is centralised management, zero-touch provisioning, and full branch visibility from one dashboard." },
  { id:"o5",  account:"FNB",               industry:"Financial Services",    currentProducts:["Cisco Secure Firewall","Cisco Umbrella"],                currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco XDR + SecureX Integration",                recommendedOem:"Cisco", trigger:"FSCA compliance deadline Q4 2026. FNB needs unified threat detection across hybrid cloud and on-prem.",                  suggestedAction:"meeting",  actionLabel:"Schedule XDR Briefing",           potentialValue:"$275,000", priority:"high",   notes:"James Okonkwo (CISO) is evaluating extended detection and response post-breach at a peer bank. Cisco XDR integrates directly with existing Secure Firewall and Umbrella — minimal disruption, maximum coverage." },
  { id:"o6",  account:"FNB",               industry:"Financial Services",    currentProducts:["Cisco Secure Firewall","Cisco XDR"],                     currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco Duo MFA + Identity Services Engine (ISE)", recommendedOem:"Cisco", trigger:"FSCA zero-trust mandate requires MFA and network access control by Q4 2026. Current stack has no NAC layer.",             suggestedAction:"email",    actionLabel:"Send Zero-Trust Proposal Email",  potentialValue:"$90,000",  priority:"medium", notes:"Duo + ISE is a natural, low-friction extension of FNB's existing Cisco security stack. Completes the zero-trust architecture and satisfies the FSCA mandate with minimal integration work." },
  { id:"o7",  account:"Siemens SA",        industry:"Manufacturing",          currentProducts:["Cisco Catalyst 9000","Cisco ISR 4000"],                  currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco IE Series + Cyber Vision (OT Security)",   recommendedOem:"Cisco", trigger:"Siemens manufacturing floor upgrading OT/IT convergence. Legacy industrial switches need replacing across 8 facilities.", suggestedAction:"campaign", actionLabel:"Launch OT/IT Campaign",           potentialValue:"$340,000", priority:"medium", notes:"Sarah Müller (Infrastructure Lead) is evaluating industrial networking. Cisco IE Series extends the existing Catalyst enterprise network to the OT floor. Cyber Vision provides agentless OT threat visibility — a natural Cisco-led story." },
  { id:"o8",  account:"Optus",             industry:"Telecommunications",    currentProducts:["Cisco ISR 4000 Series","Cisco Umbrella DNS"],             currentOem:"Cisco", oppType:"upsell",   recommendedProduct:"Cisco Catalyst 8000 Edge (ISR EoL Refresh)",     recommendedOem:"Cisco", trigger:"ISR 4000 series reaches EoL Oct 2026. Hardware lead times are 16 weeks — refresh conversation needs to start now.",     suggestedAction:"email",    actionLabel:"Send EoL Refresh Email",          potentialValue:"$260,000", priority:"high",   notes:"End-of-life is a natural forcing function. David Park (Network Architect) has been briefed. Position Catalyst 8000 as performance, security, and cloud-managed upgrade to existing ISR investment." },
  { id:"o9",  account:"Optus",             industry:"Telecommunications",    currentProducts:["Cisco ISR 4000 Series","Cisco Catalyst 8000"],            currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco Private 5G + Catalyst Edge Compute",       recommendedOem:"Cisco", trigger:"Optus 5G rollout requires distributed edge compute at 150+ tower locations by Q1 2027.",                              suggestedAction:"meeting",  actionLabel:"Schedule 5G Edge Briefing",       potentialValue:"$520,000", priority:"medium", notes:"Strategic multi-year programme. Cisco Private 5G integrates natively with existing Catalyst infrastructure — unified fabric from enterprise to 5G edge. Requires executive-level engagement with CTO." },
  { id:"o10", account:"MTN Group",         industry:"Telecommunications",    currentProducts:["Cisco Catalyst 9000","Cisco ISR 4000"],                   currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco Webex + Meraki MDM",                        recommendedOem:"Cisco", trigger:"MTN's unified comms contract with legacy UCaaS vendor expires Aug 2026.",                                             suggestedAction:"campaign", actionLabel:"Launch Webex Campaign",           potentialValue:"$185,000", priority:"medium", notes:"Amara Diallo (VP IT) is reviewing the collaboration stack. Cisco Webex delivers integrated calling, meetings, and messaging in a single platform across 17 countries. Bundle with Meraki for unified device management." },
  { id:"o11", account:"Standard Bank",     industry:"Financial Services",    currentProducts:["Cisco SD-WAN","Cisco Nexus 9000","Cisco Secure Firewall"],currentOem:"Cisco", oppType:"crosssell", recommendedProduct:"Cisco AppDynamics Full Stack Observability",      recommendedOem:"Cisco", trigger:"Standard Bank migrating 3,000+ apps to cloud as part of R2.1bn programme. No hybrid observability platform in place.",   suggestedAction:"campaign", actionLabel:"Launch FSO Campaign",             potentialValue:"$890,000", priority:"high",   notes:"Lerato Khumalo (CTO) is the key sponsor. AppDynamics FSO provides business impact correlation across the hybrid migration — protecting the R2.1bn programme investment. Largest single opportunity in pipeline." },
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
            { label:"Total Pipeline",   value:`$${(totalValue/1000).toFixed(0)}K`, icon:DollarSign, color:"text-[#1A7340]"    },
            { label:"Opportunities",    value:String(SEED_OPPS.length),            icon:TrendingUp,  color:"text-emerald-700"   },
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
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${typeFilter === v ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#E8F5EE] hover:text-[#1A7340]"}`}>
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
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-full transition-all ${oemFilter === o ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#E8F5EE] hover:text-[#1A7340]"}`}>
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
                  <Building2 className="w-4 h-4 text-[#1A7340]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#111827]">{account}</p>
                  <p className="text-[11px] text-[#9CA3AF]">{opps[0].industry}</p>
                </div>
                <span className="text-[10px] font-bold text-[#9CA3AF] bg-[#F5F6FA] px-2.5 py-1 rounded-full">{opps.length} opp{opps.length > 1 ? "s" : ""}</span>
                <span className="text-xs font-black text-[#1A7340]">${(accountTotal/1000).toFixed(0)}K potential</span>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_BADGE[opps[0].currentOem] ?? ""}`}>{opps[0].currentOem}</span>
                <button
                  onClick={() => navigate(`/accounts/${encodeURIComponent(account)}`)}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2.5 py-1 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all"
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
                          ${opp.oppType === "crosssell" ? "bg-emerald-50 border-emerald-200" : "bg-emerald-50 border-emerald-200"}`}>
                          {opp.oppType === "crosssell"
                            ? <Shuffle className="w-3.5 h-3.5 text-emerald-700" />
                            : <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${opp.oppType === "crosssell" ? "bg-emerald-50 text-emerald-700 border-violet-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}>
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
                            <button className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#155E35] transition-colors">
                              <Sparkles className="w-3.5 h-3.5" /> Generate {opp.suggestedAction === "email" ? "Email" : opp.suggestedAction === "campaign" ? "Campaign Brief" : "Meeting Deck"}
                            </button>
                            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
                              <TrendingUp className="w-3.5 h-3.5 text-[#1A7340]" /> Add to Deal Reg
                            </button>
                            <button className="flex items-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
                              <Calendar className="w-3.5 h-3.5 text-[#1A7340]" /> Add to Calendar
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
