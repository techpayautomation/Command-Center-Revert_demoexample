import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { findAccount } from "@/data/accountIntelligence";
import type { AccountIntelligence, BuyingSignal, Whitespace } from "@/data/accountIntelligence";
import {
  ArrowLeft, CheckCircle2, Building2, MapPin, Users, DollarSign,
  Globe, BarChart3, Zap, Target, TrendingUp, AlertTriangle,
  Share2, Download, ChevronRight, ChevronLeft,
  Linkedin, Mail, Star, Clock, Flame, ShieldAlert,
  Activity, Layers, Filter, SortAsc, ThumbsUp, ThumbsDown,
  Search, Plus, MoreHorizontal, Edit2, Trash2, Check,
  Briefcase, Network, Users2, BarChart2, Trophy, X, Package,
  BookOpen, CalendarDays,
} from "lucide-react";

/* ─── Helpers ─── */
const ENGAGEMENT_META = {
  Critical: { color:"text-rose-600",  bg:"bg-rose-50",  border:"border-rose-200",  dot:"bg-rose-500",  dotAnim:"animate-pulse" },
  High:     { color:"text-amber-600", bg:"bg-amber-50", border:"border-amber-200", dot:"bg-amber-500", dotAnim:"" },
  Medium:   { color:"text-sky-600",   bg:"bg-sky-50",   border:"border-sky-200",   dot:"bg-sky-500",   dotAnim:"" },
  Low:      { color:"text-slate-500", bg:"bg-slate-50", border:"border-slate-200", dot:"bg-slate-400", dotAnim:"" },
};
const SIGNAL_CATEGORY_META = {
  expansion:  { icon:TrendingUp,  color:"text-emerald-600", bg:"bg-emerald-50" },
  investment: { icon:DollarSign,  color:"text-emerald-700",  bg:"bg-emerald-50"  },
  compliance: { icon:ShieldAlert, color:"text-rose-600",    bg:"bg-rose-50"    },
  leadership: { icon:Users,       color:"text-sky-600",     bg:"bg-sky-50"     },
  contract:   { icon:Layers,      color:"text-amber-600",   bg:"bg-amber-50"   },
};
const SEVERITY_META = {
  critical: { label:"Critical Priority", color:"text-rose-700",  bg:"bg-rose-50",  border:"border-rose-200"  },
  high:     { label:"High Priority",     color:"text-amber-700", bg:"bg-amber-50", border:"border-amber-200" },
  medium:   { label:"Medium Priority",   color:"text-sky-700",   bg:"bg-sky-50",   border:"border-sky-200"   },
};
const OEM_COLOR: Record<string, string> = {
  Cisco: "text-sky-700 bg-sky-50 border-sky-200",
  AWS:   "text-amber-700 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-700 bg-emerald-50 border-emerald-200",
};
const STATUS_META = {
  "Act Now": { bg:"bg-[#1A7340]",  text:"text-white", border:"border-[#1A7340]"  },
  "Nurture": { bg:"bg-emerald-500", text:"text-white", border:"border-emerald-500" },
  "Monitor": { bg:"bg-slate-200",   text:"text-slate-700", border:"border-slate-200" },
};
const THREAT_META = {
  High:   { color:"text-rose-600",   bg:"bg-rose-50",   border:"border-rose-200"   },
  Medium: { color:"text-amber-600",  bg:"bg-amber-50",  border:"border-amber-200"  },
  Low:    { color:"text-emerald-600",bg:"bg-emerald-50",border:"border-emerald-200" },
};

type Tab = "overview" | "whitespaces" | "signals" | "orgchart" | "network" | "workforce" | "competitors";
const TABS: { id: Tab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id:"overview",    label:"Overview",             icon:BarChart3   },
  { id:"whitespaces", label:"Whitespaces",          icon:Layers      },
  { id:"signals",     label:"Signals",              icon:Zap         },
  { id:"orgchart",    label:"Org Chart",            icon:Network     },
  { id:"network",     label:"Relationship Network", icon:Users2      },
  { id:"workforce",   label:"Workforce Analytics",  icon:BarChart2   },
  { id:"competitors", label:"Competitors",          icon:Trophy      },
];

/* ─── Score gauge ─── */
function ScoreGauge({ score }: { score: number }) {
  const colour = score >= 90 ? "#10B981" : score >= 75 ? "#1A7340" : score >= 60 ? "#F59E0B" : "#EF4444";
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#F0F1F5" strokeWidth="8"/>
          <circle cx="40" cy="40" r="32" fill="none" stroke={colour} strokeWidth="8"
            strokeDasharray={`${(score/100)*201} 201`} strokeLinecap="round"/>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-black" style={{color:colour}}>{score}</span>
          <span className="text-[9px] font-bold text-[#9CA3AF]">/100</span>
        </div>
      </div>
      <p className="text-[10px] font-bold text-[#9CA3AF] mt-1">MATCH SCORE</p>
    </div>
  );
}

/* ─── Whitespace detail data derivation ─── */
function deriveWsSignals(ws: Whitespace, account: AccountIntelligence): BuyingSignal[] {
  const matched = account.buyingSignals.filter(s =>
    ws.tags.some(t =>
      s.tags.some(st => st.toLowerCase().includes(t.toLowerCase())) ||
      s.title.toLowerCase().includes(t.toLowerCase())
    )
  );
  const synthetic: BuyingSignal[] = [
    {
      id: ws.id + "_s1",
      title: `${ws.tags[0] ?? "Infrastructure"} Gap Confirmed — Priority Whitespace`,
      body: `Internal account analysis confirms ${ws.title.split(" — ")[0]} as a high-priority whitespace. ${ws.activeSignals} corroborating market signals identified across 15+ intelligence sources.`,
      timeAgo: "2 days ago",
      tags: ws.tags.slice(0, 2),
      opportunityIncrease: `+${15 + ws.activeSignals * 8}% opportunity`,
      category: "investment",
    },
    {
      id: ws.id + "_s2",
      title: `${ws.tags[1] ?? ws.tags[0] ?? "Solution"} Evaluation Scheduled`,
      body: `${account.company} procurement team has initiated a vendor evaluation process aligned with this whitespace. Decision expected within ${account.decisionTimelineMax} days.`,
      timeAgo: "1 week ago",
      tags: [ws.tags[0] ?? "Evaluation", "Procurement"],
      opportunityIncrease: `+${10 + ws.committeeMembers * 5}% opportunity`,
      category: "contract",
    },
  ];
  return [...matched, ...synthetic].slice(0, ws.activeSignals);
}

function deriveWsMembers(ws: Whitespace, account: AccountIntelligence) {
  const base = account.contacts.map((c, i) => ({
    name: c.name, title: c.title, email: c.email, linkedin: c.linkedin,
    dm: c.decisionMaker,
    role: i === 0 ? "Committee Chair" : c.decisionMaker ? "Executive Sponsor" : "Steering Member",
    dept: i === 0 ? "Executive" : "IT & Technology",
  }));

  const EXTRA_FS = [
    { name:"Head of Information Security", title:"CISO", role:"Technical Lead",     dept:"Security"  },
    { name:"VP Infrastructure & Cloud",    title:"VP Infrastructure", role:"Technical Approver", dept:"IT"       },
    { name:"Head of Procurement",          title:"Head of Procurement", role:"Commercial Lead",  dept:"Finance"  },
    { name:"Enterprise Architect",         title:"EA Lead",  role:"Architecture Review", dept:"IT"       },
    { name:"Finance Director — Technology",title:"CFO Office", role:"Budget Approver",   dept:"Finance"  },
  ];
  const EXTRA_TC = [
    { name:"VP Network Engineering",       title:"VP Network Eng", role:"Technical Lead",     dept:"Engineering"},
    { name:"Head of Cloud Infrastructure", title:"Cloud Director", role:"Technical Approver", dept:"Cloud"     },
    { name:"Head of IT Procurement",       title:"Procurement Dir", role:"Commercial Lead",   dept:"Finance"   },
    { name:"Senior Solutions Architect",   title:"SA Lead",        role:"Architecture Review",dept:"Engineering"},
    { name:"Finance Business Partner — IT",title:"Finance BP",     role:"Budget Approver",   dept:"Finance"   },
  ];
  const pool = account.industry === "Telecommunications" ? EXTRA_TC : EXTRA_FS;
  const extras = pool.slice(0, Math.max(0, ws.committeeMembers - base.length)).map(e => ({ ...e, dm:false, email:"", linkedin:false }));
  return [...base, ...extras].slice(0, ws.committeeMembers);
}

function deriveWsInitiatives(ws: Whitespace) {
  const combined = ws.title + " " + ws.summary + " " + ws.tags.join(" ");
  const PATTERNS = [
    { rx:/SD-WAN|WAN|MPLS|Branch/i,         title:"Branch Network Modernisation Programme",    status:"Active",   quarter:"Q3 2026" },
    { rx:/SASE|Umbrella|DNS/i,               title:"Cloud Security (SASE) Deployment",          status:"Active",   quarter:"Q3 2026" },
    { rx:/XDR|Firewall|Security|Compliance/i,title:"Cybersecurity Uplift Initiative",           status:"Active",   quarter:"Q3 2026" },
    { rx:/Zero.Trust|MFA|Duo|Identity|ISE/i, title:"Zero-Trust Identity Programme",            status:"Planning", quarter:"Q4 2026" },
    { rx:/HyperFlex|HCI|Compute|Data Centre/i,title:"Data Centre Capacity Expansion Project",  status:"Active",   quarter:"Q3 2026" },
    { rx:/AppDynamics|APM|Observability/i,   title:"Application Observability Programme",      status:"Planning", quarter:"Q4 2026" },
    { rx:/ThousandEyes|Cloud Path/i,         title:"Network Intelligence & Visibility Initiative",status:"Planning",quarter:"Q4 2026" },
    { rx:/5G|Private 5G|Edge/i,              title:"5G Infrastructure Buildout",               status:"Active",   quarter:"Q3 2026" },
    { rx:/Migration|Cloud Migration/i,       title:"Application Cloud Migration Factory",       status:"Active",   quarter:"Q3 2026" },
    { rx:/Webex|UCaaS|Collaboration/i,       title:"Enterprise Communications Modernisation",  status:"Review",   quarter:"Q4 2026" },
    { rx:/OT|Industrial|CyberVision|IE Serie/i,title:"OT/IT Convergence Programme",            status:"Active",   quarter:"Q4 2026" },
    { rx:/Meraki|Branch/i,                   title:"Zero-Touch Branch Provisioning Initiative",status:"Active",   quarter:"Q3 2026" },
    { rx:/NSO|Orchestrat|Automation/i,       title:"Network Automation & Orchestration Programme",status:"Planning",quarter:"Q4 2026" },
  ];
  const matched = PATTERNS.filter(p => p.rx.test(combined)).map(p => ({ title:p.title, status:p.status, quarter:p.quarter }));
  const fallback = [{ title:"Technology Infrastructure Refresh", status:"Active", quarter:"Q3 2026" }];
  return [...matched, ...fallback].slice(0, ws.initiatives);
}

function deriveWsProducts(ws: Whitespace) {
  const prefix = ws.title.split(" — ")[0];
  const parts = prefix.split(/\s*\+\s*/);
  const PRODUCT_META: Record<string, { sku: string; description: string; value: string }> = {
    "SD-WAN":       { sku:"C-SDWAN-EDG",  description:"Cloud-managed WAN with application-aware routing and zero-trust security", value:"Primary" },
    "Umbrella SASE":{ sku:"CIS-UMB-ENT",  description:"Cloud-delivered DNS security and SASE gateway. No on-prem hardware required", value:"Add-on" },
    "Umbrella":     { sku:"CIS-UMB-ENT",  description:"Cloud-delivered DNS security and zero-trust SASE for all locations", value:"Primary" },
    "XDR":          { sku:"C-XDR-ADV",    description:"Unified extended detection and response across endpoint, network, cloud, and email", value:"Primary" },
    "Secure Firewall":{ sku:"FPR-4125",   description:"Next-generation firewall with deep packet inspection and IPS integration", value:"Primary" },
    "HyperFlex HCI":{ sku:"HX-240C-M6L", description:"Hyper-converged infrastructure with Intersight cloud management", value:"Primary" },
    "HyperFlex":    { sku:"HX-240C-M6L", description:"Hyper-converged infrastructure with Intersight cloud management", value:"Primary" },
    "AppDynamics":  { sku:"APPDYN-FSO",   description:"Full Stack Observability correlating business impact to infrastructure performance", value:"Primary" },
    "ThousandEyes": { sku:"C-TE-ENT",     description:"Internet and cloud network intelligence with end-to-end path visibility", value:"Primary" },
    "Duo MFA":      { sku:"DUO-ADV",      description:"Zero-trust multi-factor authentication with adaptive policy engine", value:"Primary" },
    "Duo":          { sku:"DUO-ADV",      description:"Zero-trust multi-factor authentication with adaptive policy engine", value:"Primary" },
    "ISE":          { sku:"ISE-PLS-K9",   description:"Identity Services Engine for dynamic network access control and segmentation", value:"Add-on" },
    "Private 5G":   { sku:"C-5G-CORE",    description:"Cloud-native 5G packet core with integrated edge compute orchestration", value:"Primary" },
    "Webex":        { sku:"WBX-ENT-PL",   description:"Enterprise UCaaS with calling, meetings, messaging, and contact centre", value:"Primary" },
    "Meraki MDM":   { sku:"MRK-MDM-LIC",  description:"Cloud-managed device management for mobile and desktop fleets", value:"Add-on" },
    "Meraki SD-WAN":{ sku:"MX-450-HW",    description:"Cloud-managed SD-WAN with zero-touch branch provisioning", value:"Primary" },
    "Meraki":       { sku:"MX-450-HW",    description:"Cloud-managed SD-WAN and switching with zero-touch provisioning", value:"Primary" },
    "NSO":          { sku:"C-NSO-ENT",    description:"Network Services Orchestrator for multi-vendor network automation", value:"Primary" },
    "Catalyst":     { sku:"C9300-48P",    description:"Catalyst 9000 enterprise switching with full stack observability integration", value:"Primary" },
    "FSO":          { sku:"C-FSO-ENT",    description:"Full Stack Observability platform correlating app, network, and business metrics", value:"Primary" },
    "IE Series":    { sku:"IE-3400H-24FT",description:"Industrial Ethernet switches with ATEX/IP67 rating for harsh environments", value:"Primary" },
    "CyberVision":  { sku:"C-CV-NM",      description:"Passive OT network monitoring for industrial cyber visibility without disruption", value:"Add-on" },
    "UCS X-Series": { sku:"UCSX-210C-M7", description:"Modular compute platform with unified Intersight cloud management", value:"Primary" },
  };
  return parts.map(raw => {
    const name = raw.replace(/^Cisco\s+/, "").trim();
    const meta = PRODUCT_META[name] ?? { sku: name.toUpperCase().slice(0,10).replace(/\s/g,"-"), description: `Cisco ${name} enterprise deployment`, value:"Primary" };
    return { name: `Cisco ${name}`, sku: meta.sku, description: meta.description, value: meta.value };
  }).slice(0, ws.products);
}

/* ─── Whitespace Detail Panel (slide-in drawer) ─── */
function WhitespaceDetailPanel({
  ws, account, onClose,
}: { ws: Whitespace; account: AccountIntelligence; onClose: () => void }) {
  const sm = STATUS_META[ws.status];
  const signals  = deriveWsSignals(ws, account);
  const members  = deriveWsMembers(ws, account);
  const initiatives = deriveWsInitiatives(ws);
  const products = deriveWsProducts(ws);

  const SIGNAL_META = {
    expansion:  { icon:TrendingUp,  color:"text-emerald-600", bg:"bg-emerald-50" },
    investment: { icon:DollarSign,  color:"text-emerald-700",  bg:"bg-emerald-50"  },
    compliance: { icon:ShieldAlert, color:"text-rose-600",    bg:"bg-rose-50"    },
    leadership: { icon:Users,       color:"text-sky-600",     bg:"bg-sky-50"     },
    contract:   { icon:Layers,      color:"text-amber-600",   bg:"bg-amber-50"   },
  };
  const INIT_STATUS = {
    Active:   { color:"text-emerald-700", bg:"bg-emerald-50", border:"border-emerald-200" },
    Planning: { color:"text-amber-700",   bg:"bg-amber-50",   border:"border-amber-200"   },
    Review:   { color:"text-sky-700",     bg:"bg-sky-50",     border:"border-sky-200"     },
  };
  const AVATAR_COLORS = ["bg-violet-100 text-emerald-700","bg-sky-100 text-sky-700","bg-emerald-100 text-emerald-700","bg-rose-100 text-rose-700","bg-amber-100 text-amber-700"];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-40 backdrop-blur-[2px]" onClick={onClose}/>

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[480px] bg-white border-l border-[#E2E4EA] shadow-2xl z-50 flex flex-col"
        style={{ animation:"slideInRight 0.22s ease-out" }}>

        {/* Header */}
        <div className="flex-shrink-0 p-5 border-b border-[#E2E4EA]">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-[9px] font-bold px-2 py-0.5 rounded border text-emerald-700 bg-emerald-50 border-emerald-200">Whitespace</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${sm.bg} ${sm.text}`}>{ws.status}</span>
              </div>
              <h2 className="text-sm font-black text-[#111827] leading-snug">{ws.title}</h2>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl border border-[#E2E4EA] text-[#9CA3AF] hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all flex-shrink-0">
              <X className="w-4 h-4"/>
            </button>
          </div>
          <p className="text-[11px] text-[#6B7280] leading-relaxed">{ws.summary}</p>
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {ws.tags.map(t => (
              <span key={t} className="text-[9px] font-semibold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">

          {/* ── Active Signals ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-[#E8F5EE] rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-[#1A7340]"/>
              </div>
              <h3 className="text-xs font-black text-[#111827]">Active Signals</h3>
              <span className="text-[9px] font-bold text-[#1A7340] bg-[#E8F5EE] px-1.5 py-0.5 rounded-full ml-auto">{ws.activeSignals}</span>
            </div>
            <div className="space-y-2.5">
              {signals.map((s, i) => {
                const meta = SIGNAL_META[s.category];
                const Icon = meta.icon;
                return (
                  <div key={s.id ?? i} className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-3 space-y-1.5">
                    <div className="flex items-start gap-2.5">
                      <div className={`w-6 h-6 ${meta.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-3 h-3 ${meta.color}`}/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] font-bold text-[#111827] leading-snug">{s.title}</p>
                          <span className="text-[9px] text-[#9CA3AF] flex-shrink-0">{s.timeAgo}</span>
                        </div>
                        <p className="text-[10px] text-[#6B7280] mt-0.5 leading-relaxed">{s.body}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap pl-8">
                      {s.tags.slice(0, 2).map(t => (
                        <span key={t} className="text-[8px] font-semibold text-[#9CA3AF] bg-white border border-[#E2E4EA] px-1.5 py-0.5 rounded-full">{t}</span>
                      ))}
                      <span className="ml-auto text-[9px] font-black text-emerald-600">{s.opportunityIncrease}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Committee Members ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-sky-50 rounded-lg flex items-center justify-center">
                <Users2 className="w-3.5 h-3.5 text-sky-600"/>
              </div>
              <h3 className="text-xs font-black text-[#111827]">Committee Members</h3>
              <span className="text-[9px] font-bold text-sky-600 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded-full ml-auto">{ws.committeeMembers} members</span>
            </div>
            <div className="space-y-2">
              {members.map((m, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>
                    {m.name.split(" ").map((n: string) => n[0]).join("").slice(0,2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[11px] font-bold text-[#111827] truncate">{m.name}</p>
                      {m.dm && <span className="text-[8px] font-black text-[#1A7340] bg-[#E8F5EE] px-1 py-0.5 rounded flex-shrink-0">DM</span>}
                    </div>
                    <p className="text-[9px] text-[#9CA3AF] truncate">{m.title}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span className="text-[9px] font-bold text-[#6B7280] bg-white border border-[#E2E4EA] px-1.5 py-0.5 rounded-full">{m.role}</span>
                    {m.dept && <p className="text-[9px] text-[#C4C9D4] mt-0.5">{m.dept}</p>}
                  </div>
                  {(m.email || m.linkedin) && (
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {m.email && <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-[#1A7340]"><Mail className="w-3 h-3"/></button>}
                      {m.linkedin && <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-sky-500"><Linkedin className="w-3 h-3"/></button>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ── Initiatives ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-amber-50 rounded-lg flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-amber-600"/>
              </div>
              <h3 className="text-xs font-black text-[#111827]">Related Initiatives</h3>
              <span className="text-[9px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full ml-auto">{ws.initiatives} active</span>
            </div>
            <div className="space-y-2.5">
              {initiatives.map((init, i) => {
                const im = INIT_STATUS[init.status as keyof typeof INIT_STATUS] ?? INIT_STATUS.Active;
                return (
                  <div key={i} className={`rounded-xl border p-3.5 ${im.bg} ${im.border}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-bold text-[#111827] leading-snug">{init.title}</p>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full ${im.color} bg-white border ${im.border}`}>{init.status.toUpperCase()}</span>
                        <span className="flex items-center gap-1 text-[9px] text-[#9CA3AF]">
                          <CalendarDays className="w-2.5 h-2.5"/>{init.quarter}
                        </span>
                      </div>
                    </div>
                    <p className={`text-[10px] ${im.color} mt-1.5 leading-relaxed opacity-80`}>
                      Aligned to {ws.tags[0] ?? "this"} whitespace — {ws.committeeMembers} stakeholders involved in governance.
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Products ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-emerald-50 rounded-lg flex items-center justify-center">
                <Package className="w-3.5 h-3.5 text-emerald-600"/>
              </div>
              <h3 className="text-xs font-black text-[#111827]">Cisco Products</h3>
              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full ml-auto">{ws.products} SKU{ws.products !== 1 ? "s" : ""}</span>
            </div>
            <div className="space-y-2.5">
              {products.map((p, i) => (
                <div key={i} className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-3.5">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">Cisco</span>
                      <p className="text-[11px] font-black text-[#111827]">{p.name}</p>
                    </div>
                    <span className="text-[9px] font-bold text-[#9CA3AF] bg-white border border-[#E2E4EA] px-1.5 py-0.5 rounded flex-shrink-0">{p.value}</span>
                  </div>
                  <p className="text-[9px] text-[#9CA3AF] font-mono mb-1.5">SKU: {p.sku}</p>
                  <p className="text-[10px] text-[#6B7280] leading-relaxed">{p.description}</p>
                  <button className="mt-2.5 w-full text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] hover:bg-[#1A7340] hover:text-white py-1.5 rounded-lg transition-all">
                    Add to Proposal
                  </button>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Footer actions */}
        <div className="flex-shrink-0 p-4 border-t border-[#E2E4EA] flex gap-2.5">
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] shadow-md hover:shadow-[0_4px_14px_rgba(26,115,64,.4)] transition-all">
            <Target className="w-3.5 h-3.5"/> Build Campaign
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 border border-[#E2E4EA] text-[#374151] text-xs font-bold py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
            <TrendingUp className="w-3.5 h-3.5"/> Add to Deal Reg
          </button>
        </div>
      </div>
    </>
  );
}

/* ─── Whitespace carousel card ─── */
function WhitespaceCard({ ws, onSelect }: { ws: Whitespace; onSelect: () => void }) {
  const sm = STATUS_META[ws.status];
  return (
    <div onClick={onSelect} className="flex-shrink-0 w-72 bg-white border border-[#E2E4EA] rounded-2xl p-4 hover:border-[#1A7340]/40 hover:shadow-md transition-all cursor-pointer group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-xs font-bold text-[#111827] leading-snug line-clamp-2 group-hover:text-[#1A7340] transition-colors">{ws.title}</p>
        <div className="flex gap-1 flex-shrink-0">
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border text-emerald-700 bg-emerald-50 border-emerald-200">Whitespace</span>
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${sm.bg} ${sm.text}`}>{ws.status}</span>
        </div>
      </div>
      <p className="text-[10px] text-[#9CA3AF] leading-relaxed line-clamp-2 mb-3">{ws.summary}</p>
      <div className="flex flex-wrap gap-1 mb-3">
        {ws.tags.slice(0, 2).map(t => (
          <span key={t} className="text-[9px] font-semibold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-1.5 py-0.5 rounded-full">{t}</span>
        ))}
      </div>
      <div className="flex items-center gap-3 pt-2.5 border-t border-[#F5F6FA] text-[9px] text-[#9CA3AF] font-semibold">
        <span className="flex items-center gap-1"><Zap className="w-2.5 h-2.5 text-[#1A7340]"/>{ws.activeSignals} Signals</span>
        <span className="flex items-center gap-1"><Users className="w-2.5 h-2.5"/>{ws.committeeMembers} Members</span>
        <span className="flex items-center gap-1"><Target className="w-2.5 h-2.5"/>{ws.initiatives} Initiatives</span>
      </div>
    </div>
  );
}

/* ─── Not found ─── */
function NotFound({ name, onBack }: { name: string; onBack: () => void }) {
  return (
    <DashboardLayout title="Account Intelligence">
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="w-16 h-16 bg-[#F5F6FA] rounded-2xl flex items-center justify-center border border-[#E2E4EA]">
          <Building2 className="w-8 h-8 text-[#C4C9D4]"/>
        </div>
        <p className="text-sm font-semibold text-[#9CA3AF]">No intelligence data for "{name}"</p>
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-bold text-[#1A7340] bg-[#E8F5EE] px-4 py-2 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all">
          <ArrowLeft className="w-3.5 h-3.5"/> Back to Enterprise Accounts
        </button>
      </div>
    </DashboardLayout>
  );
}

/* ══════════════════════════════════════════════════
   TAB PANELS
══════════════════════════════════════════════════ */

/* ── Overview ── */
function OverviewTab({ account }: { account: AccountIntelligence }) {
  const engMeta = ENGAGEMENT_META[account.engagementLevel];
  const probBar = account.closeProbability;
  return (
    <div className="space-y-5">
      {/* KPI row */}
      <div className="grid grid-cols-5 gap-3">
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
          <p className="text-[9px] font-bold text-[#9CA3AF] uppercase self-start">Opportunity Score</p>
          <ScoreGauge score={account.opportunityScore}/>
          <p className="text-[10px] text-[#9CA3AF]">Exceptional match potential</p>
        </div>
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
          <p className="text-[9px] font-bold text-[#9CA3AF] uppercase mb-3">Engagement Level</p>
          <div className="flex items-center gap-1.5 mb-2">
            <Flame className={`w-4 h-4 ${engMeta.color}`}/>
            <p className={`text-2xl font-black ${engMeta.color}`}>{account.engagementLevel}</p>
          </div>
          <div className="flex gap-1 mb-1.5">
            {Array.from({length:4}).map((_,i) => {
              const filled = ({Critical:4,High:3,Medium:2,Low:1} as Record<string,number>)[account.engagementLevel] > i;
              return <div key={i} className={`h-1.5 flex-1 rounded-full ${filled ? engMeta.dot : "bg-[#F0F1F5]"}`}/>;
            })}
          </div>
          <p className="text-[10px] text-[#9CA3AF]">Multiple buying signals</p>
        </div>
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <DollarSign className="w-3.5 h-3.5 text-[#9CA3AF]"/>
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Est. Deal Value</p>
          </div>
          <p className="text-3xl font-black text-[#111827] mb-1">{account.estDealValue}</p>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">+35% vs avg</span>
        </div>
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <Activity className="w-3.5 h-3.5 text-[#9CA3AF]"/>
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Close Probability</p>
          </div>
          <p className="text-3xl font-black text-[#111827] mb-2">{probBar}%</p>
          <div className="h-2 bg-[#F0F1F5] rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#1A7340] to-emerald-500" style={{width:`${probBar}%`}}/>
          </div>
          <p className="text-[10px] text-[#9CA3AF] mt-1">High conversion likelihood</p>
        </div>
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <Clock className="w-3.5 h-3.5 text-[#9CA3AF]"/>
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Decision Timeline</p>
          </div>
          <p className="text-3xl font-black text-[#111827] mb-1">{account.decisionTimelineMin}–{account.decisionTimelineMax}</p>
          <p className="text-[10px] text-[#6B7280] font-semibold">Days to decision</p>
          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full mt-1 inline-block">{account.decisionQuarter}</span>
        </div>
      </div>

      {/* Signals + Pain Points */}
      <div className="grid grid-cols-[1fr_380px] gap-4">
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#1A7340]"/>
                <h2 className="text-sm font-black text-[#111827]">Active Buying Signals</h2>
              </div>
              <p className="text-[11px] text-[#9CA3AF] mt-0.5 ml-6">Real-time intelligence from 15+ verified sources</p>
            </div>
            <span className="flex items-center gap-1.5 text-[10px] font-black text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"/>
              {account.buyingSignals.length} ACTIVE
            </span>
          </div>
          <div className="space-y-3">
            {account.buyingSignals.map(s => {
              const meta = SIGNAL_CATEGORY_META[s.category];
              const Icon = meta.icon;
              return (
                <div key={s.id} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 ${meta.bg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon className={`w-4 h-4 ${meta.color}`}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#111827] leading-tight">{s.title}</p>
                        <span className="text-[10px] text-[#9CA3AF] font-semibold flex-shrink-0 whitespace-nowrap">{s.timeAgo}</span>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {s.tags.map(t => (
                      <span key={t} className="text-[9px] font-bold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-full uppercase tracking-wide">{t}</span>
                    ))}
                    <span className="ml-auto text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">{s.opportunityIncrease}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {/* Pain Points */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-rose-500"/>
              <div>
                <h2 className="text-sm font-black text-[#111827]">Critical Pain Points</h2>
                <p className="text-[11px] text-[#9CA3AF]">Identified challenges</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {account.painPoints.map(p => {
                const meta = SEVERITY_META[p.severity];
                return (
                  <div key={p.id} className={`rounded-xl border p-3.5 space-y-1.5 ${meta.bg} ${meta.border}`}>
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle className={`w-3.5 h-3.5 ${meta.color} flex-shrink-0`}/>
                      <p className="text-xs font-bold text-[#111827]">{p.title}</p>
                    </div>
                    <p className="text-[11px] text-[#6B7280] leading-relaxed">{p.body}</p>
                    <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-full ${meta.color} ${meta.bg} border ${meta.border}`}>{meta.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Contacts */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-[#1A7340]"/>
              <h2 className="text-sm font-black text-[#111827]">Key Contacts</h2>
            </div>
            <div className="space-y-3">
              {account.contacts.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-black text-[#1A7340]">{c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-[#111827] truncate">{c.name}</p>
                      {c.decisionMaker && <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 border border-violet-200 px-1.5 py-0.5 rounded-full whitespace-nowrap">Decision Maker</span>}
                    </div>
                    <p className="text-[10px] text-[#9CA3AF]">{c.title}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="w-6 h-6 bg-[#F5F6FA] rounded-lg flex items-center justify-center hover:bg-[#E8F5EE] transition-colors">
                      <Mail className="w-3 h-3 text-[#9CA3AF]"/>
                    </button>
                    {c.linkedin && (
                      <button className="w-6 h-6 bg-[#F5F6FA] rounded-lg flex items-center justify-center hover:bg-sky-50 transition-colors">
                        <Linkedin className="w-3 h-3 text-[#9CA3AF]"/>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 text-amber-500"/>
          <h2 className="text-sm font-black text-[#111827]">Recommended Products & Playbook</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {account.recommendations.map((r, i) => (
            <div key={i} className="border border-[#E2E4EA] rounded-2xl p-4 hover:border-[#1A7340]/40 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${OEM_COLOR[r.oem] ?? "text-slate-600 bg-slate-50 border-slate-200"}`}>{r.oem}</span>
                <span className="text-sm font-black text-[#1A7340]">{r.value}</span>
              </div>
              <p className="text-xs font-bold text-[#111827] mb-1 leading-tight">{r.product}</p>
              <p className="text-[11px] text-[#9CA3AF] leading-relaxed">{r.rationale}</p>
              <button className="mt-3 w-full flex items-center justify-center gap-1.5 bg-[#E8F5EE] text-[#1A7340] text-[11px] font-bold px-3 py-2 rounded-xl hover:bg-[#1A7340] hover:text-white transition-all">
                <TrendingUp className="w-3 h-3"/> Add to Deal Reg
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Whitespaces ── */
function WhitespacesTab({ account, onSelectWhitespace }: { account: AccountIntelligence; onSelectWhitespace: (ws: Whitespace) => void }) {
  const [filter, setFilter] = useState<"All" | "Act Now" | "Nurture" | "Monitor">("All");
  const filtered = filter === "All" ? account.whitespaces : account.whitespaces.filter(w => w.status === filter);
  return (
    <div>
      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        {(["All","Act Now","Nurture","Monitor"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all ${filter === f ? "bg-[#1A7340] text-white shadow-md" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
            {f}
          </button>
        ))}
        <div className="flex-1"/>
        <span className="text-xs text-[#9CA3AF]">{filtered.length} whitespace{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="space-y-4">
        {filtered.map(ws => {
          const sm = STATUS_META[ws.status];
          return (
            <div key={ws.id} onClick={() => onSelectWhitespace(ws)}
              className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm hover:border-[#1A7340]/40 hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#1A7340] transition-colors">
                  <Layers className="w-5 h-5 text-[#1A7340] group-hover:text-white transition-colors"/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#1A7340] transition-colors">{ws.title}</h3>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded border text-emerald-700 bg-emerald-50 border-emerald-200">Whitespace</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${sm.bg} ${sm.text}`}>{ws.status}</span>
                      </div>
                      <p className="text-[11px] text-[#6B7280] leading-relaxed mb-3">{ws.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {ws.tags.map(t => (
                          <span key={t} className="text-[9px] font-semibold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[10px] text-[#9CA3AF] group-hover:text-[#1A7340] transition-colors font-semibold">View details →</span>
                      <button onClick={e => { e.stopPropagation(); }} className="flex items-center gap-1.5 bg-[#1A7340] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl hover:bg-[#155E35] transition-all whitespace-nowrap">
                        <Target className="w-3 h-3"/> Build Campaign
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 mt-4 pt-3 border-t border-[#F5F6FA] text-[10px] text-[#9CA3AF] font-semibold">
                    <span className="flex items-center gap-1.5"><Zap className="w-3 h-3 text-[#1A7340]"/><strong className="text-[#374151]">{ws.activeSignals}</strong> Active Signals</span>
                    <span className="flex items-center gap-1.5"><Users className="w-3 h-3"/><strong className="text-[#374151]">{ws.committeeMembers}</strong> Committee Members</span>
                    <span className="flex items-center gap-1.5"><Target className="w-3 h-3"/><strong className="text-[#374151]">{ws.initiatives}</strong> Initiatives</span>
                    <span className="flex items-center gap-1.5"><Briefcase className="w-3 h-3"/><strong className="text-[#374151]">{ws.products}</strong> Products</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Signals ── */
function SignalsTab({ account }: { account: AccountIntelligence }) {
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Most Recent");
  const [sentiment, setSentiment] = useState("All");

  const SENTIMENTS: Record<string, { pos: number; neu: number; neg: number }> = {
    investment: { pos: 28, neu: 12, neg: 3 },
    expansion:  { pos: 22, neu: 8,  neg: 2 },
    compliance: { pos: 5,  neu: 18, neg: 14 },
    leadership: { pos: 15, neu: 10, neg: 1 },
    contract:   { pos: 18, neu: 20, neg: 5 },
  };

  const filtered = account.buyingSignals.filter(s =>
    typeFilter === "All" || s.category === typeFilter.toLowerCase()
  );

  return (
    <div>
      {/* Filter row */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-[#9CA3AF]"/>
          <span className="text-xs text-[#9CA3AF] font-semibold">Type</span>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
            className="text-xs border border-[#E2E4EA] rounded-lg px-2 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340] transition-all">
            {["All","Expansion","Investment","Compliance","Leadership","Contract"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1.5">
          <SortAsc className="w-3.5 h-3.5 text-[#9CA3AF]"/>
          <span className="text-xs text-[#9CA3AF] font-semibold">Sort By</span>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="text-xs border border-[#E2E4EA] rounded-lg px-2 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340] transition-all">
            {["Most Recent","Highest Impact","Category"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1.5">
          <ThumbsUp className="w-3.5 h-3.5 text-[#9CA3AF]"/>
          <span className="text-xs text-[#9CA3AF] font-semibold">Sentiment</span>
          <select value={sentiment} onChange={e => setSentiment(e.target.value)}
            className="text-xs border border-[#E2E4EA] rounded-lg px-2 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340] transition-all">
            {["All","Positive","Neutral","Negative"].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="flex-1"/>
        <button className="flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-3.5 py-1.5 rounded-xl hover:bg-[#155E35] transition-all">
          <Plus className="w-3 h-3"/> Create Signal
        </button>
      </div>

      {/* Signal cards 2-column */}
      <div className="grid grid-cols-2 gap-4">
        {filtered.map(s => {
          const meta = SIGNAL_CATEGORY_META[s.category];
          const Icon = meta.icon;
          const sent = SENTIMENTS[s.category];
          return (
            <div key={s.id} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm space-y-3 hover:border-[#1A7340]/20 transition-all">
              {/* Title row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <div className={`w-7 h-7 ${meta.bg} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className={`w-3.5 h-3.5 ${meta.color}`}/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#1A7340] leading-snug hover:underline cursor-pointer">{s.title}</p>
                  </div>
                </div>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full flex-shrink-0 whitespace-nowrap">↑ Tracking</span>
              </div>

              {/* Summary */}
              <div>
                <p className="text-[10px] font-bold text-[#374151] mb-1">Bullet Summary</p>
                <p className="text-[10px] text-[#6B7280] leading-relaxed">{s.body}</p>
              </div>

              {/* Badges row */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[9px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2 py-0.5 rounded-full uppercase tracking-wide">AI Generated</span>
                {s.tags.slice(0, 2).map(t => (
                  <span key={t} className="text-[9px] font-semibold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-1.5 py-0.5 rounded-full">{t}</span>
                ))}
              </div>

              {/* Sentiment scores */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold text-emerald-600">↑ POSITIVE {sent.pos}</span>
                <span className="text-[9px] font-bold text-slate-500">— NEUTRAL {sent.neu}</span>
                <span className="text-[9px] font-bold text-rose-500">↓ {sent.neg}</span>
                <span className="ml-auto text-[9px] text-[#9CA3AF]">1 source</span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-[#F5F6FA]">
                <span className="flex items-center gap-1 text-[9px] text-[#9CA3AF]">
                  <Clock className="w-2.5 h-2.5"/> Updated {s.timeAgo}
                </span>
                <div className="flex items-center gap-1.5">
                  <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-[#1A7340] transition-colors"><Edit2 className="w-3 h-3"/></button>
                  <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-rose-500 transition-colors"><Trash2 className="w-3 h-3"/></button>
                  <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-[#374151] transition-colors"><MoreHorizontal className="w-3 h-3"/></button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Always show whitespace-derived signals as extra cards */}
        {account.whitespaces.slice(0, Math.max(0, 4 - filtered.length)).map(ws => (
          <div key={ws.id} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm space-y-3 hover:border-[#1A7340]/20 transition-all">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 flex-1 min-w-0">
                <div className="w-7 h-7 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-700"/>
                </div>
                <p className="text-xs font-bold text-[#1A7340] leading-snug hover:underline cursor-pointer flex-1 min-w-0">{ws.title}</p>
              </div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${ws.status === "Act Now" ? "text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20" : "text-slate-600 bg-slate-50 border border-slate-200"}`}>{ws.status}</span>
            </div>
            <p className="text-[10px] text-[#6B7280] leading-relaxed">{ws.summary}</p>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2 py-0.5 rounded-full uppercase tracking-wide">AI Generated</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold text-emerald-600">↑ POSITIVE {ws.activeSignals * 6}</span>
              <span className="text-[9px] font-bold text-slate-500">— NEUTRAL {ws.committeeMembers * 3}</span>
              <span className="ml-auto text-[9px] text-[#9CA3AF]">{ws.products} source{ws.products !== 1 ? "s" : ""}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F5F6FA]">
              <span className="flex items-center gap-1 text-[9px] text-[#9CA3AF]"><Clock className="w-2.5 h-2.5"/> Updated 3 days ago</span>
              <div className="flex items-center gap-1.5">
                <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-[#1A7340]"><Edit2 className="w-3 h-3"/></button>
                <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-rose-500"><Trash2 className="w-3 h-3"/></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Org Chart ── */
function OrgChartTab({ account }: { account: AccountIntelligence }) {
  const DEPARTMENTS: Record<string, string[]> = {
    "Financial Services": ["IT & Technology","Finance","Risk & Compliance","Digital Banking","Operations","Security"],
    "Telecommunications":  ["Network Engineering","IT Infrastructure","Product","Cloud & Platform","Security","Operations"],
    "Manufacturing":        ["IT","Engineering","Operations","Supply Chain","Security","Finance"],
    "Mining":               ["IT","Engineering","Operations","Safety & Compliance","Digital Innovation","Finance"],
  };
  const depts = DEPARTMENTS[account.industry] ?? DEPARTMENTS["Financial Services"];

  const generated = [
    { name: account.contacts[0]?.name ?? "CEO", title: account.contacts[0]?.title ?? "CEO", dept: "Executive", level: 0, dm: true },
    ...account.contacts.slice(1).map((c, i) => ({ name: c.name, title: c.title, dept: depts[i] ?? depts[0], level: 1, dm: c.decisionMaker })),
    ...depts.slice(0, 4).map((d, i) => ({ name: ["VP","Director","Head","Lead"][i] + " of " + d, title: ["Vice President","Director","Head","Lead"][i] + ", " + d, dept: d, level: 2, dm: false })),
    ...depts.slice(0, 4).map((d, i) => ({ name: ["Senior Manager","Manager","Team Lead","Manager"][i] + " — " + d, title: ["Senior Manager","Manager","Team Lead","Senior Analyst"][i], dept: d, level: 3, dm: false })),
  ];

  const byLevel = [0,1,2,3].map(l => generated.filter(n => n.level === l));

  const levelColors = ["bg-[#1A7340] text-white","bg-[#E8F5EE] text-[#1A7340]","bg-[#F5F6FA] text-[#374151]","bg-white text-[#6B7280] border border-[#E2E4EA]"];

  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Network className="w-4 h-4 text-[#1A7340]"/>
        <h3 className="text-sm font-black text-[#111827]">Organisational Hierarchy</h3>
        <span className="text-[10px] text-[#9CA3AF] ml-2">{account.employees} employees · {account.operatesIn}</span>
      </div>
      <div className="space-y-6">
        {byLevel.map((nodes, level) => (
          <div key={level}>
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-3">{["Executive Leadership","Senior Leadership","Department Heads","Management Layer"][level]}</p>
            <div className="flex flex-wrap gap-3">
              {nodes.map((node, i) => (
                <div key={i} className={`rounded-xl px-4 py-3 flex items-center gap-2.5 ${levelColors[level]} shadow-sm hover:shadow-md transition-all cursor-pointer`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-black ${level === 0 ? "bg-white/20 text-white" : "bg-white text-[#1A7340]"}`}>
                    {node.name.split(" ").map((n: string)=>n[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <p className="text-[11px] font-bold leading-tight">{node.name.length > 20 ? node.name.slice(0,20)+"..." : node.name}</p>
                    <p className={`text-[9px] leading-tight ${level === 0 ? "text-white/70" : "text-[#9CA3AF]"}`}>{node.title.length > 28 ? node.title.slice(0,28)+"..." : node.title}</p>
                  </div>
                  {node.dm && (
                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full flex-shrink-0 ${level === 0 ? "bg-white/20 text-white" : "text-[#1A7340] bg-[#E8F5EE]"}`}>DM</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-[#F5F6FA] flex items-center gap-6 text-[10px] text-[#9CA3AF]">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#1A7340]"/> Executive Leadership</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#E8F5EE]"/> Senior Leadership</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#F5F6FA]"/> Department Heads</span>
        <span className="flex items-center gap-1.5"><span className="text-[8px] font-black text-[#1A7340] bg-[#E8F5EE] px-1 py-0.5 rounded">DM</span> Decision Maker</span>
      </div>
    </div>
  );
}

/* ── Relationship Network ── */
function RelationshipNetworkTab({ account }: { account: AccountIntelligence }) {
  const [dept, setDept] = useState("All Departments");
  const [seniority, setSeniority] = useState("All Seniorities");
  const [tab, setTab] = useState<"champion" | "advisor">("champion");

  const EXTRA_CONTACTS_FS = [
    { name:"Yusuf Abate",      title:"Head of Cybersecurity",      dept:"IT & Security",  seniority:"Director", paths:14 },
    { name:"Nomsa Dlamini",    title:"VP Digital Transformation",   dept:"Digital",        seniority:"VP",       paths:22 },
    { name:"Pieter van Wyk",   title:"Enterprise Architect",        dept:"IT",             seniority:"Director", paths:9  },
    { name:"Lindiwe Mokoena",  title:"Head of Procurement",         dept:"Finance",        seniority:"Director", paths:17 },
    { name:"James Nkosi",      title:"Senior Network Engineer",     dept:"IT",             seniority:"Manager",  paths:6  },
    { name:"Ayesha Patel",     title:"CISO",                        dept:"Security",       seniority:"VP",       paths:31 },
  ];
  const EXTRA_CONTACTS_TC = [
    { name:"Emmanuel Adeyemi",  title:"VP Network Engineering",      dept:"Engineering",    seniority:"VP",       paths:19 },
    { name:"Zanele Sithole",    title:"Head of Cloud Infrastructure", dept:"Cloud",         seniority:"Director", paths:25 },
    { name:"David Kamau",       title:"Senior Solutions Architect",  dept:"Engineering",    seniority:"Manager",  paths:8  },
    { name:"Priya Sharma",      title:"Product Director — 5G",       dept:"Product",        seniority:"Director", paths:13 },
    { name:"Kofi Mensah",       title:"Enterprise Sales Director",   dept:"Sales",          seniority:"Director", paths:21 },
    { name:"Maria Santos",      title:"Head of IT Operations",       dept:"IT",             seniority:"Director", paths:11 },
  ];

  const extras = account.industry === "Telecommunications" ? EXTRA_CONTACTS_TC : EXTRA_CONTACTS_FS;
  const allContacts = [
    ...account.contacts.map((c, i) => ({
      name: c.name,
      title: c.title,
      dept: i === 0 ? "Executive" : "IT & Technology",
      seniority: c.decisionMaker ? (i === 0 ? "C-Suite" : "VP") : "Director",
      paths: 13 + i * 7,
      isChampion: true,
    })),
    ...extras.map(e => ({ ...e, isChampion: false })),
  ];

  const displayed = tab === "champion" ? allContacts.filter(c => c.isChampion) : allContacts.filter(c => !c.isChampion);
  const colors = ["bg-rose-100 text-rose-700","bg-sky-100 text-sky-700","bg-violet-100 text-emerald-700","bg-emerald-100 text-emerald-700","bg-amber-100 text-amber-700","bg-pink-100 text-pink-700","bg-indigo-100 text-indigo-700","bg-teal-100 text-teal-700"];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-[#6B7280] font-semibold">Showing 1–{allContacts.length} of {allContacts.length} Contacts</p>
        <div className="flex items-center gap-2">
          {(["champion","advisor"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${tab === t ? "bg-[#1A7340] text-white" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
              {t === "champion" ? "Champion Contacts" : "Internal Advisors"}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <select value={dept} onChange={e => setDept(e.target.value)}
          className="text-xs border border-[#E2E4EA] rounded-lg px-3 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340]">
          <option>All Departments</option>
          {["IT & Technology","Security","Digital","Finance","Engineering","Cloud","Product","Sales"].map(d => <option key={d}>{d}</option>)}
        </select>
        <select value={seniority} onChange={e => setSeniority(e.target.value)}
          className="text-xs border border-[#E2E4EA] rounded-lg px-3 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340]">
          <option>All Seniorities</option>
          {["C-Suite","VP","Director","Manager","Individual Contributor"].map(s => <option key={s}>{s}</option>)}
        </select>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C4C9D4]"/>
          <input placeholder="Search contacts..." className="text-xs border border-[#E2E4EA] rounded-lg pl-7 pr-3 py-1.5 text-[#374151] bg-white focus:outline-none focus:border-[#1A7340] w-48"/>
        </div>
        <div className="flex-1"/>
        <span className="text-xs text-[#9CA3AF]">{displayed.length} contact{displayed.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Contact grid */}
      <div className="grid grid-cols-3 gap-4">
        {displayed.map((c, i) => (
          <div key={i} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm hover:border-[#1A7340]/30 hover:shadow-md transition-all">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-black ${colors[i % colors.length]}`}>
                {c.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111827] truncate">{c.name}</p>
                    <p className="text-[10px] text-[#6B7280] leading-tight truncate">{c.title}</p>
                  </div>
                  <button className="w-5 h-5 flex items-center justify-center text-[#C4C9D4] hover:text-[#1A7340] flex-shrink-0">
                    <ChevronRight className="w-3 h-3"/>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              <MapPin className="w-2.5 h-2.5 text-[#9CA3AF]"/>
              <span className="text-[9px] text-[#9CA3AF]">{account.city}, {account.country}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1.5">
                {Array.from({length: Math.min(3, Math.ceil(c.paths / 8))}).map((_, j) => (
                  <div key={j} className={`w-4 h-4 rounded-full border border-white text-[7px] font-black flex items-center justify-center ${colors[(i + j + 1) % colors.length]}`}>
                    {["A","B","C","D"][j]}
                  </div>
                ))}
              </div>
              <span className="text-[9px] text-[#9CA3AF]">{c.paths} Warm Intro Path{c.paths !== 1 ? "s" : ""}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Workforce Analytics ── */
function WorkforceTab({ account }: { account: AccountIntelligence }) {
  const headcount = parseInt(account.employees.replace(/[^0-9]/g,"")) || 10000;

  const DEPT_BREAKDOWN: Record<string, { dept: string; pct: number; growth: string; color: string }[]> = {
    "Financial Services": [
      { dept:"IT & Technology",  pct:22, growth:"+8%",  color:"#1A7340" },
      { dept:"Operations",       pct:20, growth:"+2%",  color:"#10B981" },
      { dept:"Finance & Risk",   pct:18, growth:"+1%",  color:"#F59E0B" },
      { dept:"Digital Banking",  pct:15, growth:"+24%", color:"#3B82F6" },
      { dept:"Customer Service", pct:14, growth:"-3%",  color:"#EF4444" },
      { dept:"Other",            pct:11, growth:"+4%",  color:"#8B5CF6" },
    ],
    "Telecommunications": [
      { dept:"Network Engineering", pct:28, growth:"+12%", color:"#1A7340" },
      { dept:"IT & Cloud",          pct:20, growth:"+18%", color:"#10B981" },
      { dept:"Product & Strategy",  pct:16, growth:"+6%",  color:"#F59E0B" },
      { dept:"Customer Operations", pct:15, growth:"-2%",  color:"#3B82F6" },
      { dept:"Finance",             pct:11, growth:"+1%",  color:"#EF4444" },
      { dept:"Other",               pct:10, growth:"+3%",  color:"#8B5CF6" },
    ],
    "Manufacturing": [
      { dept:"Engineering",    pct:30, growth:"+5%",  color:"#1A7340" },
      { dept:"Operations",     pct:25, growth:"+3%",  color:"#10B981" },
      { dept:"IT",             pct:15, growth:"+10%", color:"#F59E0B" },
      { dept:"Supply Chain",   pct:14, growth:"+2%",  color:"#3B82F6" },
      { dept:"Finance & HR",   pct:10, growth:"+1%",  color:"#EF4444" },
      { dept:"Other",          pct:6,  growth:"+4%",  color:"#8B5CF6" },
    ],
    "Mining": [
      { dept:"Operations",     pct:35, growth:"+4%",  color:"#1A7340" },
      { dept:"Engineering",    pct:22, growth:"+8%",  color:"#10B981" },
      { dept:"IT & Digital",   pct:12, growth:"+22%", color:"#F59E0B" },
      { dept:"Safety",         pct:12, growth:"+6%",  color:"#3B82F6" },
      { dept:"Finance",        pct:10, growth:"+1%",  color:"#EF4444" },
      { dept:"Other",          pct:9,  growth:"+3%",  color:"#8B5CF6" },
    ],
  };

  const breakdown = DEPT_BREAKDOWN[account.industry] ?? DEPT_BREAKDOWN["Financial Services"];
  const openRoles = Math.round(headcount * 0.04);
  const techRoles = Math.round(headcount * (breakdown[0].pct / 100));

  const HIRING_TRENDS = [
    { role:"Cloud / DevOps Engineers", count: Math.round(techRoles * 0.12), trend:"up" },
    { role:"Cybersecurity Analysts",   count: Math.round(techRoles * 0.09), trend:"up" },
    { role:"Data Engineers",           count: Math.round(techRoles * 0.08), trend:"up" },
    { role:"Network Engineers",        count: Math.round(techRoles * 0.07), trend:"stable" },
    { role:"Solution Architects",      count: Math.round(techRoles * 0.05), trend:"up" },
  ];

  return (
    <div className="space-y-5">
      {/* Summary KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label:"Total Headcount",    val:account.employees,        sub:"FY 2026",           color:"text-[#1A7340]" },
          { label:"Open Roles",         val:openRoles.toLocaleString(), sub:"Active postings",  color:"text-amber-600" },
          { label:"Tech Employees",     val:techRoles.toLocaleString(), sub:breakdown[0].dept, color:"text-sky-600"   },
          { label:"Dept Growth (IT)",   val:breakdown[0].growth,      sub:"YoY change",         color:"text-emerald-600" },
        ].map((k, i) => (
          <div key={i} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase mb-2">{k.label}</p>
            <p className={`text-2xl font-black ${k.color} mb-1`}>{k.val}</p>
            <p className="text-[10px] text-[#9CA3AF]">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_320px] gap-4">
        {/* Department breakdown */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-[#1A7340]"/>
            <h3 className="text-sm font-black text-[#111827]">Department Breakdown</h3>
          </div>
          <div className="space-y-3">
            {breakdown.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-28 flex-shrink-0">
                  <p className="text-[10px] font-semibold text-[#374151] truncate">{b.dept}</p>
                </div>
                <div className="flex-1 h-2 bg-[#F5F6FA] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width:`${b.pct}%`, backgroundColor: b.color }}/>
                </div>
                <span className="text-[10px] font-bold text-[#374151] w-8 text-right">{b.pct}%</span>
                <span className={`text-[9px] font-bold w-10 text-right ${b.growth.startsWith("+") ? "text-emerald-600" : b.growth.startsWith("-") ? "text-rose-600" : "text-slate-500"}`}>{b.growth}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hiring trends */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-[#1A7340]"/>
            <h3 className="text-sm font-black text-[#111827]">Active Hiring Trends</h3>
          </div>
          <div className="space-y-3">
            {HIRING_TRENDS.map((h, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold text-[#374151] truncate">{h.role}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-black text-[#111827]">{h.count}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${h.trend === "up" ? "text-emerald-600 bg-emerald-50 border border-emerald-200" : "text-slate-500 bg-slate-50 border border-slate-200"}`}>
                    {h.trend === "up" ? "↑ Growing" : "→ Stable"}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#F5F6FA]">
            <p className="text-[10px] text-[#9CA3AF]">
              <strong className="text-[#374151]">{HIRING_TRENDS.filter(h=>h.trend==="up").length} of {HIRING_TRENDS.length}</strong> roles growing — indicates active IT investment cycle.
            </p>
          </div>
        </div>
      </div>

      {/* Tech investment signals */}
      <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-[#1A7340]"/>
          <h3 className="text-sm font-black text-[#111827]">Technology Investment Signals from Workforce Data</h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { signal:"Cloud Adoption Acceleration", detail:`${breakdown[0].growth} IT headcount growth signals active cloud programme`, severity:"high" },
            { signal:"Cybersecurity Team Expansion", detail:"CISO-level hiring across multiple departments indicates security investment cycle", severity:"high" },
            { signal:"Network Modernisation Underway", detail:"Network Engineer roles growing alongside SD-WAN and cloud connectivity programmes", severity:"medium" },
          ].map((s, i) => (
            <div key={i} className={`rounded-xl border p-3.5 ${i < 2 ? "bg-emerald-50 border-emerald-200" : "bg-sky-50 border-sky-200"}`}>
              <p className={`text-xs font-bold mb-1 ${i < 2 ? "text-emerald-700" : "text-sky-700"}`}>{s.signal}</p>
              <p className="text-[10px] text-[#6B7280] leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Competitors ── */
function CompetitorsTab({ account }: { account: AccountIntelligence }) {
  const POSITION_META = {
    Strong:   { color:"text-rose-700",   bg:"bg-rose-50",   border:"border-rose-200"   },
    Moderate: { color:"text-amber-700",  bg:"bg-amber-50",  border:"border-amber-200"  },
    Weak:     { color:"text-emerald-700",bg:"bg-emerald-50",border:"border-emerald-200" },
  };
  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <Trophy className="w-4 h-4 text-amber-500"/>
          <h3 className="text-sm font-black text-[#111827]">Competitive Landscape</h3>
        </div>
        <p className="text-[11px] text-[#9CA3AF] mb-5">Reddington/Cisco positioning vs identified competitors in {account.company}. Win rates based on similar-profile accounts.</p>
        <div className="grid grid-cols-3 gap-4">
          {account.competitors.map((c, i) => {
            const pm = POSITION_META[c.position];
            const tm = THREAT_META[c.threat];
            return (
              <div key={i} className="border border-[#E2E4EA] rounded-2xl p-4 hover:border-[#1A7340]/30 transition-all shadow-sm">
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-sm font-black text-[#111827]">{c.name}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${pm.color} ${pm.bg} ${pm.border}`}>{c.position}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${tm.color} ${tm.bg} ${tm.border}`}>{c.threat} Threat</span>
                    </div>
                  </div>
                </div>

                {/* Products */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {c.products.map(p => (
                    <span key={p} className="text-[9px] font-semibold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-1.5 py-0.5 rounded">{p}</span>
                  ))}
                </div>

                {/* Win rate */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-bold text-[#9CA3AF] uppercase">Cisco Win Rate vs {c.name}</span>
                    <span className={`text-xs font-black ${c.winRate >= 60 ? "text-emerald-600" : c.winRate >= 50 ? "text-amber-600" : "text-rose-600"}`}>{c.winRate}%</span>
                  </div>
                  <div className="h-1.5 bg-[#F0F1F5] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width:`${c.winRate}%`, background: c.winRate >= 60 ? "#10B981" : c.winRate >= 50 ? "#F59E0B" : "#EF4444" }}/>
                  </div>
                </div>

                {/* Notes */}
                <p className="text-[10px] text-[#6B7280] leading-relaxed">{c.notes}</p>

                {/* Actions */}
                <div className="mt-3 pt-3 border-t border-[#F5F6FA] flex items-center gap-2">
                  <button className="flex-1 text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-1.5 rounded-lg hover:bg-[#1A7340] hover:text-white transition-all text-center">Battle Card</button>
                  <button className="flex-1 text-[10px] font-bold text-[#6B7280] border border-[#E2E4EA] px-2 py-1.5 rounded-lg hover:border-[#1A7340]/40 transition-all text-center">Win Strategy</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cisco advantages */}
      <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Check className="w-4 h-4 text-emerald-500"/>
          <h3 className="text-sm font-black text-[#111827]">Cisco Competitive Advantages for {account.company}</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { title:"Reddington Pan-African Presence", detail:"Local deployment teams, support, and account management across all "+account.operatesIn },
            { title:"Full-Stack Cisco Portfolio", detail:"Network + Security + Observability in one portfolio — no multi-vendor complexity or integration risk" },
            { title:"Existing Cisco Footprint", detail:""+account.company+" already runs Cisco hardware. Expanding the stack eliminates re-training and speeds procurement" },
            { title:"Proven FSI / Telco References", detail:"30+ enterprise deployments in "+account.industry+" across MEA and APAC with documented outcomes and ROI" },
          ].map((a, i) => (
            <div key={i} className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
              <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-white"/>
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-700 mb-0.5">{a.title}</p>
                <p className="text-[10px] text-emerald-600 leading-relaxed">{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════ */
export default function AccountIntelligencePage({ params }: { params?: { company?: string } }) {
  const [, navigate] = useLocation();
  const companyName = decodeURIComponent(params?.company ?? "");
  const account: AccountIntelligence | undefined = findAccount(companyName);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const carouselRef = useRef<HTMLDivElement>(null);
  const [thumbs, setThumbs] = useState<"up" | "down" | null>(null);
  const [selectedWhitespace, setSelectedWhitespace] = useState<Whitespace | null>(null);

  if (!account) return <NotFound name={companyName} onBack={() => navigate("/accounts")}/>;

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <DashboardLayout title="Account Intelligence">
      <div className="px-6 lg:px-8 py-6 space-y-4 overflow-auto">

        {/* ── Breadcrumb ── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9CA3AF]">
            <button onClick={() => navigate("/accounts")} className="flex items-center gap-1 hover:text-[#1A7340] transition-colors">
              <ArrowLeft className="w-3.5 h-3.5"/> Enterprise Accounts
            </button>
            <ChevronRight className="w-3 h-3"/>
            <span className="text-[#374151]">{account.company}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>Analysis Complete
            </span>
            <span className="text-[10px] text-[#9CA3AF]">Updated: {account.lastUpdated}</span>
          </div>
        </div>

        {/* ── Company header (always visible) ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex gap-5">
            <div className="w-16 h-16 bg-[#F5F6FA] border border-[#E2E4EA] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-black text-[#1A7340]">{account.company[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h1 className="text-2xl font-black text-[#111827]">{account.company}</h1>
                    {account.verified && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3"/>VERIFIED
                      </span>
                    )}
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full uppercase">{account.tier}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-violet-200 px-2 py-0.5 rounded-full">{account.priority} PRIORITY</span>
                  </div>
                  <p className="text-sm text-[#6B7280] leading-relaxed max-w-2xl">{account.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => setThumbs("up")} className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all ${thumbs === "up" ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "text-[#9CA3AF] hover:bg-[#F5F6FA]"}`}>
                      <ThumbsUp className="w-3 h-3"/>
                    </button>
                    <button onClick={() => setThumbs("down")} className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all ${thumbs === "down" ? "bg-rose-50 text-rose-600 border border-rose-200" : "text-[#9CA3AF] hover:bg-[#F5F6FA]"}`}>
                      <ThumbsDown className="w-3 h-3"/>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button className="flex items-center gap-2 bg-[#1A7340] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#155E35] shadow-md hover:shadow-[0_4px_14px_rgba(26,115,64,.4)] transition-all whitespace-nowrap">
                    <Target className="w-3.5 h-3.5"/> Create Opportunity
                  </button>
                  <button className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors whitespace-nowrap">
                    <Download className="w-3.5 h-3.5"/> Export Full Report
                  </button>
                  <button className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors whitespace-nowrap">
                    <Share2 className="w-3.5 h-3.5"/> Share Analysis
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 flex-wrap mt-3 pt-3 border-t border-[#F0F1F5]">
                {[
                  { icon:Layers,     label:account.industry      },
                  { icon:MapPin,     label:`${account.city}, ${account.country}` },
                  { icon:Users,      label:account.employees      },
                  { icon:DollarSign, label:account.revenue        },
                  ...(account.stockTicker ? [{ icon:BarChart3, label:account.stockTicker }] : []),
                  { icon:Globe,      label:account.operatesIn     },
                ].map((m, i) => {
                  const MIcon = m.icon;
                  return (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6B7280]">
                      <MIcon className="w-3 h-3 text-[#9CA3AF]"/>
                      {m.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Whitespace carousel (always visible) ── */}
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1A7340]"/>
              <h2 className="text-sm font-black text-[#111827]">Product Whitespaces</h2>
              <span className="text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-0.5 rounded-full">{account.whitespaces.length} identified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => scrollCarousel("left")} className="w-7 h-7 flex items-center justify-center rounded-lg border border-[#E2E4EA] text-[#9CA3AF] hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all bg-white">
                <ChevronLeft className="w-3.5 h-3.5"/>
              </button>
              <button onClick={() => scrollCarousel("right")} className="w-7 h-7 flex items-center justify-center rounded-lg border border-[#E2E4EA] text-[#9CA3AF] hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all bg-white">
                <ChevronRight className="w-3.5 h-3.5"/>
              </button>
            </div>
          </div>
          <div ref={carouselRef} className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth:"none", msOverflowStyle:"none" }}>
            {account.whitespaces.map(ws => <WhitespaceCard key={ws.id} ws={ws} onSelect={() => setSelectedWhitespace(ws)}/>)}
          </div>
        </div>

        {/* ── Tab bar ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden">
          <div className="flex border-b border-[#E2E4EA] overflow-x-auto" style={{ scrollbarWidth:"none" }}>
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold whitespace-nowrap flex-shrink-0 border-b-2 transition-all ${isActive ? "border-[#1A7340] text-[#1A7340] bg-[#E8F5EE]/30" : "border-transparent text-[#9CA3AF] hover:text-[#374151] hover:border-[#E2E4EA]"}`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#1A7340]" : ""}`}/>
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="p-5">
            {activeTab === "overview"    && <OverviewTab    account={account}/>}
            {activeTab === "whitespaces" && <WhitespacesTab account={account} onSelectWhitespace={setSelectedWhitespace}/>}
            {activeTab === "signals"     && <SignalsTab     account={account}/>}
            {activeTab === "orgchart"    && <OrgChartTab    account={account}/>}
            {activeTab === "network"     && <RelationshipNetworkTab account={account}/>}
            {activeTab === "workforce"   && <WorkforceTab   account={account}/>}
            {activeTab === "competitors" && <CompetitorsTab account={account}/>}
          </div>
        </div>

      </div>

      {/* ── Whitespace detail drawer ── */}
      {selectedWhitespace && (
        <WhitespaceDetailPanel
          ws={selectedWhitespace}
          account={account}
          onClose={() => setSelectedWhitespace(null)}
        />
      )}
    </DashboardLayout>
  );
}
