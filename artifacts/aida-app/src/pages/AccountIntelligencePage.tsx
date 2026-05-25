import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { findAccount } from "@/data/accountIntelligence";
import type { AccountIntelligence, BuyingSignal, PainPoint } from "@/data/accountIntelligence";
import {
  ArrowLeft, CheckCircle2, Building2, MapPin, Users, DollarSign,
  Globe, BarChart3, Zap, Target, TrendingUp, AlertTriangle,
  Calendar, ExternalLink, Share2, Download, ChevronRight,
  Linkedin, Mail, Phone, Star, Clock, Flame, ShieldAlert,
  Activity, Layers,
} from "lucide-react";

/* ── helpers ── */
const ENGAGEMENT_META = {
  Critical: { color: "text-rose-600",   bg: "bg-rose-50",   border: "border-rose-200",   dot: "bg-rose-500",   dotAnim: "animate-pulse" },
  High:     { color: "text-amber-600",  bg: "bg-amber-50",  border: "border-amber-200",  dot: "bg-amber-500",  dotAnim: "" },
  Medium:   { color: "text-sky-600",    bg: "bg-sky-50",    border: "border-sky-200",    dot: "bg-sky-500",    dotAnim: "" },
  Low:      { color: "text-slate-500",  bg: "bg-slate-50",  border: "border-slate-200",  dot: "bg-slate-400",  dotAnim: "" },
};

const SIGNAL_CATEGORY_META = {
  expansion:  { icon: TrendingUp,  color: "text-emerald-600", bg: "bg-emerald-50"  },
  investment: { icon: DollarSign,  color: "text-violet-600",  bg: "bg-violet-50"   },
  compliance: { icon: ShieldAlert, color: "text-rose-600",    bg: "bg-rose-50"     },
  leadership: { icon: Users,       color: "text-sky-600",     bg: "bg-sky-50"      },
  contract:   { icon: Layers,      color: "text-amber-600",   bg: "bg-amber-50"    },
};

const SEVERITY_META = {
  critical: { label: "Critical Priority", color: "text-rose-700",  bg: "bg-rose-50",  border: "border-rose-200"  },
  high:     { label: "High Priority",     color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
  medium:   { label: "Medium Priority",   color: "text-sky-700",   bg: "bg-sky-50",   border: "border-sky-200"   },
};

const OEM_COLOR: Record<string, string> = {
  Cisco: "text-sky-700 bg-sky-50 border-sky-200",
  AWS:   "text-amber-700 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-700 bg-emerald-50 border-emerald-200",
};

/* ── Score arc ── */
function ScoreGauge({ score }: { score: number }) {
  const colour = score >= 90 ? "#10B981" : score >= 75 ? "#6B4EFF" : score >= 60 ? "#F59E0B" : "#EF4444";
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

/* ── Signal card ── */
function SignalCard({ signal }: { signal: BuyingSignal }) {
  const meta = SIGNAL_CATEGORY_META[signal.category];
  const Icon = meta.icon;
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 space-y-2.5">
      <div className="flex items-start gap-3">
        <div className={`w-8 h-8 ${meta.bg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
          <Icon className={`w-4 h-4 ${meta.color}`}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-bold text-[#111827] leading-tight">{signal.title}</p>
            <span className="text-[10px] text-[#9CA3AF] font-semibold flex-shrink-0 whitespace-nowrap">{signal.timeAgo}</span>
          </div>
          <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{signal.body}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {signal.tags.map(t => (
          <span key={t} className="text-[9px] font-bold text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded-full uppercase tracking-wide">{t}</span>
        ))}
        <span className="ml-auto text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">{signal.opportunityIncrease}</span>
      </div>
    </div>
  );
}

/* ── Pain point card ── */
function PainCard({ pain }: { pain: PainPoint }) {
  const meta = SEVERITY_META[pain.severity];
  return (
    <div className={`rounded-xl border p-3.5 space-y-1.5 ${meta.bg} ${meta.border}`}>
      <div className="flex items-center gap-1.5">
        <AlertTriangle className={`w-3.5 h-3.5 ${meta.color} flex-shrink-0`}/>
        <p className="text-xs font-bold text-[#111827]">{pain.title}</p>
      </div>
      <p className="text-[11px] text-[#6B7280] leading-relaxed">{pain.body}</p>
      <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-full ${meta.color} ${meta.bg} border ${meta.border}`}>{meta.label}</span>
    </div>
  );
}

/* ── Not found ── */
function NotFound({ name, onBack }: { name: string; onBack: () => void }) {
  return (
    <DashboardLayout title="Account Intelligence">
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="w-16 h-16 bg-[#F5F6FA] rounded-2xl flex items-center justify-center border border-[#E2E4EA]">
          <Building2 className="w-8 h-8 text-[#C4C9D4]"/>
        </div>
        <p className="text-sm font-semibold text-[#9CA3AF]">No intelligence data for "{name}"</p>
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-4 py-2 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all">
          <ArrowLeft className="w-3.5 h-3.5"/> Back to Enterprise Accounts
        </button>
      </div>
    </DashboardLayout>
  );
}

/* ── Main page ── */
export default function AccountIntelligencePage({ params }: { params?: { company?: string } }) {
  const [, navigate] = useLocation();
  const companyName = decodeURIComponent(params?.company ?? "");
  const account: AccountIntelligence | undefined = findAccount(companyName);

  if (!account) return <NotFound name={companyName} onBack={() => navigate("/accounts")}/>;

  const engMeta = ENGAGEMENT_META[account.engagementLevel];
  const scoreColour = account.opportunityScore >= 90 ? "text-emerald-600" : account.opportunityScore >= 75 ? "text-[#6B4EFF]" : "text-amber-600";
  const probBar = account.closeProbability;

  return (
    <DashboardLayout title="Account Intelligence">
      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* ── Breadcrumb ── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9CA3AF]">
            <button onClick={() => navigate("/accounts")} className="flex items-center gap-1 hover:text-[#6B4EFF] transition-colors">
              <ArrowLeft className="w-3.5 h-3.5"/> Enterprise Accounts
            </button>
            <ChevronRight className="w-3 h-3"/>
            <span className="text-[#374151]">{account.company} Analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>Analysis Complete
            </span>
            <span className="text-[10px] text-[#9CA3AF]">Generated: {account.lastUpdated}</span>
          </div>
        </div>

        {/* ── Company hero card ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex gap-5">
            {/* Logo placeholder */}
            <div className="w-16 h-16 bg-[#F5F6FA] border border-[#E2E4EA] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-black text-[#6B4EFF]">{account.company[0]}</span>
            </div>

            {/* Info */}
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
                    <span className="text-[10px] font-bold text-violet-700 bg-violet-50 border border-violet-200 px-2 py-0.5 rounded-full">{account.priority} PRIORITY</span>
                  </div>
                  <p className="text-sm text-[#6B7280] leading-relaxed max-w-2xl">{account.description}</p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button className="flex items-center gap-2 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] shadow-md hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] transition-all whitespace-nowrap">
                    <Target className="w-3.5 h-3.5"/> Create Opportunity
                  </button>
                  <button className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors whitespace-nowrap">
                    <Download className="w-3.5 h-3.5"/> Export Full Report
                  </button>
                  <button className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-colors whitespace-nowrap">
                    <Share2 className="w-3.5 h-3.5"/> Share Analysis
                  </button>
                </div>
              </div>

              {/* Meta strip */}
              <div className="flex items-center gap-4 flex-wrap mt-3 pt-3 border-t border-[#F0F1F5]">
                {[
                  { icon: Layers,   label: account.industry      },
                  { icon: MapPin,   label: `${account.city}, ${account.country}` },
                  { icon: Users,    label: account.employees      },
                  { icon: DollarSign, label: account.revenue      },
                  ...(account.stockTicker ? [{ icon: BarChart3, label: account.stockTicker }] : []),
                  { icon: Globe,    label: account.operatesIn     },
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

        {/* ── KPI cards ── */}
        <div className="grid grid-cols-5 gap-3">
          {/* Opportunity Score */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase self-start">Opportunity Score</p>
            <ScoreGauge score={account.opportunityScore}/>
            <p className="text-[10px] text-[#9CA3AF]">Exceptional match potential</p>
          </div>

          {/* Engagement Level */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
            <p className="text-[9px] font-bold text-[#9CA3AF] uppercase mb-3">Engagement Level</p>
            <div className="flex items-center gap-1.5 mb-2">
              <Flame className={`w-4 h-4 ${engMeta.color}`}/>
              <p className={`text-2xl font-black ${engMeta.color}`}>{account.engagementLevel}</p>
            </div>
            <div className="flex gap-1 mb-1.5">
              {Array.from({length: 4}).map((_, i) => {
                const filled = { Critical:4, High:3, Medium:2, Low:1 }[account.engagementLevel] > i;
                return <div key={i} className={`h-1.5 flex-1 rounded-full ${filled ? engMeta.dot : "bg-[#F0F1F5]"}`}/>;
              })}
            </div>
            <p className="text-[10px] text-[#9CA3AF]">Multiple buying signals</p>
          </div>

          {/* Est. Deal Value */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-1.5 mb-3">
              <DollarSign className="w-3.5 h-3.5 text-[#9CA3AF]"/>
              <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Est. Deal Value</p>
            </div>
            <p className="text-3xl font-black text-[#111827] mb-1">{account.estDealValue}</p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">+35% vs avg</span>
          </div>

          {/* Close Probability */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-1.5 mb-3">
              <Activity className="w-3.5 h-3.5 text-[#9CA3AF]"/>
              <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Close Probability</p>
            </div>
            <p className="text-3xl font-black text-[#111827] mb-2">{probBar}%</p>
            <div className="h-2 bg-[#F0F1F5] rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#6B4EFF] to-emerald-500 transition-all duration-1000" style={{width:`${probBar}%`}}/>
            </div>
            <p className="text-[10px] text-[#9CA3AF] mt-1">High conversion likelihood</p>
          </div>

          {/* Decision Timeline */}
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

        {/* ── Signals + Pain Points ── */}
        <div className="grid grid-cols-[1fr_380px] gap-4">

          {/* Active Buying Signals */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#6B4EFF]"/>
                  <h2 className="text-sm font-black text-[#111827]">Active Buying Signals</h2>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5 ml-6">Real-time intelligence from 15+ verified sources</p>
              </div>
              <span className="flex items-center gap-1.5 text-[10px] font-black text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"/>
                {account.buyingSignals.length} ACTIVE SIGNALS
              </span>
            </div>
            <div className="space-y-3">
              {account.buyingSignals.map(s => <SignalCard key={s.id} signal={s}/>)}
            </div>
          </div>

          {/* Critical Pain Points */}
          <div className="space-y-4">
            <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-rose-500"/>
                <div>
                  <h2 className="text-sm font-black text-[#111827]">Critical Pain Points</h2>
                  <p className="text-[11px] text-[#9CA3AF]">Identified challenges</p>
                </div>
              </div>
              <div className="space-y-2.5">
                {account.painPoints.map(p => <PainCard key={p.id} pain={p}/>)}
              </div>
            </div>

            {/* Key Contacts */}
            <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-[#6B4EFF]"/>
                <h2 className="text-sm font-black text-[#111827]">Key Contacts</h2>
              </div>
              <div className="space-y-3">
                {account.contacts.map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-black text-[#6B4EFF]">{c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-[#111827] truncate">{c.name}</p>
                        {c.decisionMaker && <span className="text-[9px] font-bold text-violet-600 bg-violet-50 border border-violet-200 px-1.5 py-0.5 rounded-full whitespace-nowrap">Decision Maker</span>}
                      </div>
                      <p className="text-[10px] text-[#9CA3AF]">{c.title}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button className="w-6 h-6 bg-[#F5F6FA] rounded-lg flex items-center justify-center hover:bg-[#EEE9FF] transition-colors">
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

        {/* ── Recommended Products ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-amber-500"/>
            <h2 className="text-sm font-black text-[#111827]">Recommended Products & Playbook</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {account.recommendations.map((r, i) => (
              <div key={i} className="border border-[#E2E4EA] rounded-2xl p-4 hover:border-[#6B4EFF]/40 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${OEM_COLOR[r.oem] ?? "text-slate-600 bg-slate-50 border-slate-200"}`}>{r.oem}</span>
                  <span className="text-sm font-black text-[#6B4EFF]">{r.value}</span>
                </div>
                <p className="text-xs font-bold text-[#111827] mb-1 leading-tight">{r.product}</p>
                <p className="text-[11px] text-[#9CA3AF] leading-relaxed">{r.rationale}</p>
                <button className="mt-3 w-full flex items-center justify-center gap-1.5 bg-[#EEE9FF] text-[#6B4EFF] text-[11px] font-bold px-3 py-2 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all">
                  <TrendingUp className="w-3 h-3"/> Add to Deal Reg
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
