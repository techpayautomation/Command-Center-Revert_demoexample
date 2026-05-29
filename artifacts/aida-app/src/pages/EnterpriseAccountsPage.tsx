import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import ACCOUNTS from "@/data/accountIntelligence";
import type { AccountIntelligence, EngagementLevel } from "@/data/accountIntelligence";
import {
  Search, Building2, MapPin, Users, TrendingUp, DollarSign,
  ChevronRight, Zap, AlertTriangle, Filter, X, Activity,
  BarChart3, Globe,
} from "lucide-react";

const ENGAGEMENT_META: Record<EngagementLevel, { color: string; bg: string; border: string; dot: string }> = {
  Critical: { color: "text-rose-700",   bg: "bg-rose-50",   border: "border-rose-200",   dot: "bg-rose-500"   },
  High:     { color: "text-amber-700",  bg: "bg-amber-50",  border: "border-amber-200",  dot: "bg-amber-500"  },
  Medium:   { color: "text-sky-700",    bg: "bg-sky-50",    border: "border-sky-200",    dot: "bg-sky-500"    },
  Low:      { color: "text-slate-600",  bg: "bg-slate-50",  border: "border-slate-200",  dot: "bg-slate-400"  },
};

const PRIORITY_COLOR: Record<string, string> = {
  "A+": "text-emerald-700 bg-emerald-50 border-emerald-200",
  "A":  "text-sky-700 bg-sky-50 border-sky-200",
  "B":  "text-slate-600 bg-slate-50 border-slate-200",
};

const ALL_INDUSTRIES = [...new Set(ACCOUNTS.map(a => a.industry))].sort();
const ALL_COUNTRIES  = [...new Set(ACCOUNTS.map(a => a.country))].sort();
const ALL_ENGAGEMENT: EngagementLevel[] = ["Critical", "High", "Medium", "Low"];

function ScoreBar({ score }: { score: number }) {
  const colour = score >= 90 ? "#10B981" : score >= 75 ? "#1A7340" : score >= 60 ? "#F59E0B" : "#EF4444";
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-black" style={{ color: colour }}>{score}</span>
      <div className="flex-1 h-1.5 bg-[#F0F1F5] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: colour }}/>
      </div>
    </div>
  );
}

function AccountCard({ account, onClick }: { account: AccountIntelligence; onClick: () => void }) {
  const eng = ENGAGEMENT_META[account.engagementLevel];
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-[#E2E4EA] rounded-2xl p-4 hover:border-[#1A7340]/50 hover:shadow-[0_4px_16px_rgba(26,115,64,0.1)] transition-all group"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-base font-black text-[#1A7340]">{account.company[0]}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <p className="text-sm font-bold text-[#111827] group-hover:text-[#1A7340] transition-colors truncate">{account.company}</p>
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${PRIORITY_COLOR[account.priority]}`}>{account.priority}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
            <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5"/>{account.city}, {account.country}</span>
            <span>·</span>
            <span>{account.industry}</span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#C4C9D4] group-hover:text-[#1A7340] transition-colors flex-shrink-0 mt-1"/>
      </div>

      {/* Opportunity score */}
      <div className="mb-3">
        <p className="text-[9px] font-bold text-[#9CA3AF] uppercase mb-1">Opportunity Score</p>
        <ScoreBar score={account.opportunityScore}/>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div>
          <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Deal Value</p>
          <p className="text-sm font-black text-[#111827]">{account.estDealValue}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Close Prob.</p>
          <p className="text-sm font-black text-[#111827]">{account.closeProbability}%</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-[#9CA3AF] uppercase">Timeline</p>
          <p className="text-sm font-black text-[#111827]">{account.decisionTimelineMin}–{account.decisionTimelineMax}d</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 border-t border-[#F0F1F5]">
        <div className="flex items-center gap-1.5">
          <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${eng.bg} ${eng.color} ${eng.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${eng.dot} ${account.engagementLevel === "Critical" ? "animate-pulse" : ""}`}/>
            {account.engagementLevel}
          </span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#9CA3AF]">
          <Zap className="w-3 h-3 text-[#1A7340]"/>
          <span className="font-semibold">{account.buyingSignals.length} signals</span>
          <span>·</span>
          <AlertTriangle className="w-3 h-3 text-rose-400"/>
          <span className="font-semibold">{account.painPoints.length} pain points</span>
        </div>
      </div>
    </button>
  );
}

export default function EnterpriseAccountsPage() {
  const [, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [filterIndustry, setFilterIndustry] = useState<string>("");
  const [filterCountry, setFilterCountry] = useState<string>("");
  const [filterEngagement, setFilterEngagement] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return ACCOUNTS.filter(a => {
      const q = query.toLowerCase();
      const matchQ = !q || a.company.toLowerCase().includes(q) || a.industry.toLowerCase().includes(q) || a.country.toLowerCase().includes(q);
      const matchI = !filterIndustry || a.industry === filterIndustry;
      const matchC = !filterCountry || a.country === filterCountry;
      const matchE = !filterEngagement || a.engagementLevel === filterEngagement;
      return matchQ && matchI && matchC && matchE;
    }).sort((a, b) => b.opportunityScore - a.opportunityScore);
  }, [query, filterIndustry, filterCountry, filterEngagement]);

  const totalPipeline = filtered.reduce((s, a) => s + a.estDealValueRaw, 0);
  const criticalCount = filtered.filter(a => a.engagementLevel === "Critical").length;
  const avgScore = filtered.length ? Math.round(filtered.reduce((s, a) => s + a.opportunityScore, 0) / filtered.length) : 0;

  const activeFilters = [filterIndustry, filterCountry, filterEngagement].filter(Boolean).length;

  function fmt(n: number) {
    if (n >= 1_000_000) return `$${(n/1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `$${Math.round(n/1_000)}K`;
    return `$${n}`;
  }

  return (
    <DashboardLayout title="Enterprise Accounts">
      <div className="px-6 lg:px-8 py-6 space-y-5">

        {/* ── Search bar ── */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search accounts by name, industry, or country…"
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#E2E4EA] rounded-2xl text-sm text-[#111827] placeholder-[#C4C9D4] outline-none focus:border-[#1A7340] focus:ring-2 focus:ring-[#1A7340]/10 transition-all"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#374151]">
                <X className="w-3.5 h-3.5"/>
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(v => !v)}
            className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-bold transition-all ${showFilters || activeFilters > 0 ? "bg-[#E8F5EE] text-[#1A7340] border-[#1A7340]/40" : "bg-white text-[#374151] border-[#E2E4EA] hover:border-[#1A7340]/40"}`}
          >
            <Filter className="w-4 h-4"/>
            Filters
            {activeFilters > 0 && <span className="w-5 h-5 bg-[#1A7340] text-white text-[10px] font-black rounded-full flex items-center justify-center">{activeFilters}</span>}
          </button>
        </div>

        {/* ── Filter bar ── */}
        {showFilters && (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3 flex-wrap">
            <select
              value={filterIndustry}
              onChange={e => setFilterIndustry(e.target.value)}
              className="text-xs font-semibold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl px-3 py-2 outline-none focus:border-[#1A7340] transition-colors cursor-pointer"
            >
              <option value="">All Industries</option>
              {ALL_INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
            <select
              value={filterCountry}
              onChange={e => setFilterCountry(e.target.value)}
              className="text-xs font-semibold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl px-3 py-2 outline-none focus:border-[#1A7340] transition-colors cursor-pointer"
            >
              <option value="">All Countries</option>
              {ALL_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={filterEngagement}
              onChange={e => setFilterEngagement(e.target.value)}
              className="text-xs font-semibold text-[#374151] bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl px-3 py-2 outline-none focus:border-[#1A7340] transition-colors cursor-pointer"
            >
              <option value="">All Engagement Levels</option>
              {ALL_ENGAGEMENT.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
            {activeFilters > 0 && (
              <button
                onClick={() => { setFilterIndustry(""); setFilterCountry(""); setFilterEngagement(""); }}
                className="flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 ml-auto"
              >
                <X className="w-3 h-3"/> Clear filters
              </button>
            )}
          </div>
        )}

        {/* ── KPI strip ── */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Building2,  label: "Total Accounts",     value: String(filtered.length),   color: "text-[#1A7340]", bg: "bg-[#E8F5EE]" },
            { icon: BarChart3,  label: "Avg Opportunity Score", value: `${avgScore}/100`,       color: "text-emerald-600", bg: "bg-emerald-50" },
            { icon: DollarSign, label: "Total Pipeline",     value: fmt(totalPipeline),         color: "text-amber-600",  bg: "bg-amber-50"   },
            { icon: Activity,   label: "Critical Accounts",  value: String(criticalCount),      color: "text-rose-600",   bg: "bg-rose-50"    },
          ].map(k => {
            const KIcon = k.icon;
            return (
              <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3">
                <div className={`w-9 h-9 ${k.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <KIcon className={`w-4.5 h-4.5 ${k.color}`}/>
                </div>
                <div>
                  <p className={`text-xl font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Account cards grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-3 gap-3">
            {filtered.map(account => (
              <AccountCard
                key={account.id}
                account={account}
                onClick={() => navigate(`/accounts/${encodeURIComponent(account.company)}`)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-20 gap-3">
            <div className="w-14 h-14 bg-white border border-[#E2E4EA] rounded-2xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-[#C4C9D4]"/>
            </div>
            <p className="text-sm font-semibold text-[#9CA3AF]">No accounts match your search</p>
            <button onClick={() => { setQuery(""); setFilterIndustry(""); setFilterCountry(""); setFilterEngagement(""); }} className="text-xs font-bold text-[#1A7340] hover:underline">Clear all filters</button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
