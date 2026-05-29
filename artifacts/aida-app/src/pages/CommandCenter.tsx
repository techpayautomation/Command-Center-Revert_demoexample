import { useState } from "react";
import {
  TrendingUp, TrendingDown, Target, Users, Zap,
  BarChart3, ArrowUpRight, RefreshCw, Filter, X,
  Handshake, Bot, Repeat2,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─── OEM Campaign Data ─── */
const ALL_CAMPAIGNS = [
  { name: "Cisco SASE India Q1",           oem: "Cisco",  type: "ABM",              budget: 320000, pipeline: 1480000, mqlSql: 42, leads: 1840, closureDays: 28, status: "Active"    },
  { name: "Cisco Meraki Partner Push",      oem: "Cisco",  type: "Campaign Playbook",budget: 210000, pipeline: 882000,  mqlSql: 38, leads: 1130, closureDays: 31, status: "Active"    },
  { name: "Cisco SD-WAN Content Cluster",   oem: "Cisco",  type: "Content",          budget: 115000, pipeline: 506000,  mqlSql: 35, leads: 1450, closureDays: 36, status: "Paused"    },
  { name: "Cisco Partner Enablement MDF",   oem: "Cisco",  type: "MDF",              budget:  80000, pipeline: 352000,  mqlSql: 29, leads: 2100, closureDays: 44, status: "Completed" },
  { name: "HPE GreenLake Demand Gen",       oem: "HPE",    type: "ABM",              budget: 290000, pipeline: 1421000, mqlSql: 45, leads: 1960, closureDays: 24, status: "Active"    },
  { name: "HPE Compute Refresh Playbook",   oem: "HPE",    type: "Campaign Playbook",budget: 175000, pipeline: 735000,  mqlSql: 41, leads:  870, closureDays: 29, status: "Active"    },
  { name: "HPE Partner Event — India",      oem: "HPE",    type: "Event Playbook",   budget:  90000, pipeline: 342000,  mqlSql: 33, leads:  640, closureDays: 38, status: "Completed" },
  { name: "Dell PowerStore Mid-Market",     oem: "Dell",   type: "ABM",              budget: 180000, pipeline: 810000,  mqlSql: 39, leads: 1120, closureDays: 31, status: "Active"    },
  { name: "Dell Data Protection Campaign",  oem: "Dell",   type: "Content",          budget: 130000, pipeline: 494000,  mqlSql: 36, leads:  780, closureDays: 33, status: "Active"    },
  { name: "Dell Partner Activation — ANZ",  oem: "Dell",   type: "MDF",              budget: 160000, pipeline: 560000,  mqlSql: 31, leads:  910, closureDays: 40, status: "Completed" },
];

const MONTHLY = [
  { month: "Jul", leads: 180, pipeline: 620  },
  { month: "Aug", leads: 210, pipeline: 750  },
  { month: "Sep", leads: 195, pipeline: 700  },
  { month: "Oct", leads: 240, pipeline: 890  },
  { month: "Nov", leads: 280, pipeline: 1050 },
  { month: "Dec", leads: 310, pipeline: 1180 },
  { month: "Jan", leads: 260, pipeline: 980  },
  { month: "Feb", leads: 290, pipeline: 1120 },
  { month: "Mar", leads: 320, pipeline: 1250 },
  { month: "Apr", leads: 350, pipeline: 1420 },
  { month: "May", leads: 370, pipeline: 1580 },
  { month: "Jun", leads: 395, pipeline: 1650 },
];

const PIPELINE_STAGES = [
  { label: "Content Engine",    value: 38, color: "bg-emerald-600" },
  { label: "Data Engine",       value: 22, color: "bg-sky-500"    },
  { label: "Bot Layer",         value: 18, color: "bg-emerald-400"},
  { label: "Nurture Engine",    value: 14, color: "bg-amber-400"  },
  { label: "Partner Closure",   value:  8, color: "bg-pink-400"   },
];

const OEMS      = ["All OEMs", "Cisco", "HPE", "Dell"];
const STATUSES  = ["All Statuses", "Active", "Completed", "Paused"];
const TYPES     = ["All Types", ...Array.from(new Set(ALL_CAMPAIGNS.map(c => c.type))).sort()];
const DATE_RANGES = ["Last 12 Months", "Last 6 Months", "Last Quarter", "YTD"];

const OEM_COLORS: Record<string, string> = {
  Cisco: "text-sky-600 bg-sky-50 border-sky-200",
  HPE:   "text-emerald-600 bg-emerald-50 border-emerald-200",
  Dell:  "text-blue-600 bg-blue-50 border-blue-200",
};

const statusStyle: Record<string, string> = {
  Active:    "text-emerald-600 bg-emerald-50 border-emerald-200",
  Completed: "text-sky-600 bg-sky-50 border-sky-200",
  Paused:    "text-amber-600 bg-amber-50 border-amber-200",
};

/* ─── Mini SVG dual-line chart ─── */
function DualLineChart({ data }: { data: typeof MONTHLY }) {
  const W = 600; const H = 140; const PAD = 20;
  const maxY = Math.max(...data.map(d => Math.max(d.pipeline, d.leads))) * 1.1;
  const px = (i: number) => PAD + (i / (data.length - 1)) * (W - PAD * 2);
  const py = (v: number) => H - PAD - (v / maxY) * (H - PAD * 2);
  const pipePts  = data.map((d, i) => `${px(i)},${py(d.pipeline)}`).join(" ");
  const leadPts  = data.map((d, i) => `${px(i)},${py(d.leads)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradPipe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(26,115,64,0.18)" />
          <stop offset="100%" stopColor="rgba(26,115,64,0)" />
        </linearGradient>
      </defs>
      <polygon points={`${px(0)},${H} ${pipePts} ${px(data.length-1)},${H}`} fill="url(#gradPipe)" />
      <polyline points={pipePts} fill="none" stroke="#1A7340" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={leadPts} fill="none" stroke="#10B981" strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5,3" />
      {data.map((d, i) => <circle key={i} cx={px(i)} cy={py(d.pipeline)} r="3" fill="#1A7340" />)}
    </svg>
  );
}

const fmtK = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `$${(n / 1_000).toFixed(0)}K` : `$${n}`;

/* ─── Filter Pill ─── */
function FilterSelect({ label, options, value, onChange }: {
  label: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  const active = !value.startsWith("All");
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`appearance-none text-xs font-semibold pl-3 pr-7 py-2 rounded-xl border cursor-pointer focus:outline-none transition-all ${
          active
            ? "border-[#1A7340] bg-[#E8F5EE] text-[#1A7340]"
            : "border-[#E2E4EA] bg-white text-[#6B7280] hover:border-[#1A7340]/40"
        }`}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#9CA3AF]">▾</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
export default function CommandCenter() {
  const [dateRange,    setDateRange]    = useState("Last 12 Months");
  const [oemFilter,    setOemFilter]    = useState("All OEMs");
  const [typeFilter,   setTypeFilter]   = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  /* ── Filtered campaigns ── */
  const filtered = ALL_CAMPAIGNS.filter(c => {
    if (oemFilter    !== "All OEMs"     && c.oem    !== oemFilter)    return false;
    if (typeFilter   !== "All Types"    && c.type   !== typeFilter)   return false;
    if (statusFilter !== "All Statuses" && c.status !== statusFilter) return false;
    return true;
  });

  const filtersActive = oemFilter !== "All OEMs" || typeFilter !== "All Types" || statusFilter !== "All Statuses";
  const clearFilters  = () => { setOemFilter("All OEMs"); setTypeFilter("All Types"); setStatusFilter("All Statuses"); };

  /* ── KPIs derived from filtered set ── */
  const activeOemCampaigns   = filtered.filter(c => c.status === "Active").length;
  const totalLeads           = filtered.reduce((s, c) => s + c.leads, 0);
  const totalPipeline        = filtered.reduce((s, c) => s + c.pipeline, 0);
  const avgMqlSql            = filtered.length > 0
    ? (filtered.reduce((s, c) => s + c.mqlSql, 0) / filtered.length).toFixed(0)
    : "–";
  const avgClosureDays       = filtered.length > 0
    ? (filtered.reduce((s, c) => s + c.closureDays, 0) / filtered.length).toFixed(0)
    : "–";
  const partnerActivationRate = "74";

  const kpis = [
    { label: "Active OEM Campaigns",       value: activeOemCampaigns > 0 ? String(activeOemCampaigns) : "–", icon: Target,    color: "text-emerald-600 bg-emerald-50",   change: "+2 vs last Q",  up: true  },
    { label: "Partner Activation Rate",    value: `${partnerActivationRate}%`,                                icon: Handshake, color: "text-emerald-500 bg-emerald-50", change: "+22% vs prev",  up: true  },
    { label: "MQL → SQL Conversion",       value: `${avgMqlSql}%`,                                            icon: Repeat2,   color: "text-sky-500 bg-sky-50",         change: "+8pts vs avg",  up: true  },
    { label: "Total Leads Qualified",      value: totalLeads > 0 ? totalLeads.toLocaleString() : "–",         icon: Bot,       color: "text-emerald-600 bg-emerald-50",   change: "+9% vs last Q", up: true  },
    { label: "Pipeline Influenced",        value: totalPipeline > 0 ? fmtK(totalPipeline) : "–",             icon: BarChart3, color: "text-amber-500 bg-amber-50",     change: "+18% vs last Q",up: true  },
    { label: "Avg Campaign-to-Closure",    value: `${avgClosureDays} days`,                                   icon: Zap,       color: "text-pink-500 bg-pink-50",       change: "↓ 7 days",      up: true  },
  ];

  return (
    <DashboardLayout title="Command Center">
      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img src="/redington-logo-full.png" alt="Redington" className="h-8 object-contain" />
              <div className="w-px h-7 bg-[#E2E4EA]" />
              <img src="/unlock-next-logo.png" alt="Unlock Next" className="h-5 object-contain" />
            </div>
            <div className="w-px h-10 bg-[#E2E4EA]" />
            <div className="flex flex-col">
              <span className="text-xs text-[#9CA3AF]">Reporting Period</span>
              <span className="text-sm font-semibold text-[#374151]">Jul 2025 – Jun 2026</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl overflow-hidden">
              {DATE_RANGES.map(r => (
                <button key={r} onClick={() => setDateRange(r)}
                  className="text-xs font-semibold px-3 py-2 transition-all"
                  style={dateRange === r ? { background:"#1A7340", color:"#fff" } : { color:"#6B7280" }}>
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] bg-white px-3 py-2 rounded-xl hover:border-[#1A7340]/40 transition-all">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </div>

        {/* ── Filter Bar ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl px-4 py-3 flex items-center gap-3 flex-wrap shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF]">
            <Filter className="w-3.5 h-3.5" /> Filter by
          </div>
          <div className="w-px h-5 bg-[#E2E4EA]" />
          <FilterSelect label="OEM"    options={OEMS}     value={oemFilter}    onChange={setOemFilter}    />
          <FilterSelect label="Type"   options={TYPES}    value={typeFilter}   onChange={setTypeFilter}   />
          <FilterSelect label="Status" options={STATUSES} value={statusFilter} onChange={setStatusFilter} />
          {filtersActive && (
            <button onClick={clearFilters}
              className="flex items-center gap-1 text-[11px] font-bold text-rose-500 hover:text-rose-600 ml-1">
              <X className="w-3 h-3" /> Clear
            </button>
          )}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-[11px] text-[#9CA3AF]">
              Showing <span className="font-bold text-[#374151]">{filtered.length}</span> of {ALL_CAMPAIGNS.length} campaigns
            </span>
            {filtersActive && (
              <div className="flex gap-1.5">
                {oemFilter    !== "All OEMs"     && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${OEM_COLORS[oemFilter] ?? "text-[#1A7340] bg-[#E8F5EE] border-[#D1CBF9]"}`}>{oemFilter}</span>}
                {typeFilter   !== "All Types"    && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border text-[#1A7340] bg-[#E8F5EE] border-[#D1CBF9]">{typeFilter}</span>}
                {statusFilter !== "All Statuses" && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusStyle[statusFilter]}`}>{statusFilter}</span>}
              </div>
            )}
          </div>
        </div>

        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map(k => (
            <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 shadow-sm">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${k.color}`}>
                <k.icon className="w-4 h-4" />
              </div>
              <div className="text-xl font-black text-[#111827] tracking-tight mb-0.5">{k.value}</div>
              <div className="text-[11px] font-medium text-[#6B7280] mb-1.5 leading-tight">{k.label}</div>
              <div className={`flex items-center gap-1 text-[11px] font-bold ${k.up ? "text-emerald-500" : "text-rose-500"}`}>
                {k.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {k.change}
              </div>
            </div>
          ))}
        </div>

        {/* ── Charts row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Pipeline Influenced vs Leads Qualified</h3>
                <p className="text-xs text-[#9CA3AF]">Monthly trend — Jul 2025 to Jun 2026</p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#1A7340] inline-block rounded" /> Pipeline</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-400 inline-block rounded" /> Leads</span>
              </div>
            </div>
            <div className="h-36 mt-3"><DualLineChart data={MONTHLY} /></div>
            <div className="flex justify-between mt-1">
              {MONTHLY.map(m => <span key={m.month} className="text-[10px] text-[#C4C9D4]">{m.month}</span>)}
            </div>
          </div>

          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Pipeline Stage Mix</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Leads by MaaS pipeline stage</p>
            <div className="space-y-3">
              {PIPELINE_STAGES.map(c => (
                <div key={c.label} className="flex items-center gap-3">
                  <span className="text-[11px] text-[#6B7280] w-32 flex-shrink-0">{c.label}</span>
                  <div className="flex-1 h-2 bg-[#F5F6FA] rounded-full">
                    <div className={`h-2 rounded-full ${c.color} transition-all duration-700`} style={{ width:`${c.value * 2.5}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-[#374151] w-8 text-right">{c.value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-[#E8F5EE] px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1A7340]">Partner Activation</span>
              <span className="text-lg font-black text-[#1A7340]">74%</span>
            </div>
          </div>
        </div>

        {/* ── OEM Campaign Performance Table ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#111827]">OEM Campaign Performance</h3>
              <p className="text-xs text-[#9CA3AF]">{filtered.length} campaign{filtered.length !== 1 ? "s" : ""} · sorted by MQL→SQL rate</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#1A7340] hover:underline">
              Export <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-2 text-[#9CA3AF]">
              <Filter className="w-6 h-6 text-[#C4C9D4]" />
              <p className="text-sm font-semibold">No campaigns match these filters</p>
              <button onClick={clearFilters} className="text-xs text-[#1A7340] hover:underline font-semibold">Clear filters</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px]">
                <thead>
                  <tr className="bg-[#F5F6FA]">
                    {["Campaign", "OEM", "Type", "MQL→SQL", "Leads Qualified", "Pipeline Influenced", "Closure Days", "Status"].map(h => (
                      <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...filtered].sort((a, b) => b.mqlSql - a.mqlSql).map((c, i) => (
                    <tr key={i} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                      <td className="px-5 py-3 text-sm font-semibold text-[#111827] max-w-[200px] truncate">{c.name}</td>
                      <td className="px-5 py-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${OEM_COLORS[c.oem] ?? "text-[#1A7340] bg-[#E8F5EE] border-[#D1CBF9]"}`}>{c.oem}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-[11px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-0.5 rounded">{c.type}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-sm font-black ${c.mqlSql >= 40 ? "text-emerald-600" : c.mqlSql >= 33 ? "text-[#1A7340]" : "text-amber-600"}`}>
                          {c.mqlSql}%
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm text-[#374151]">{c.leads.toLocaleString()}</td>
                      <td className="px-5 py-3 text-sm font-semibold text-[#111827]">{fmtK(c.pipeline)}</td>
                      <td className="px-5 py-3 text-sm text-[#374151]">{c.closureDays}d</td>
                      <td className="px-5 py-3">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${statusStyle[c.status]}`}>{c.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Bottom row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-4">
          {/* Top Campaigns by MQL→SQL */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Top Campaigns by MQL→SQL Rate</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Ranked by lead-to-opportunity conversion</p>
            {filtered.length === 0 ? (
              <p className="text-xs text-[#C4C9D4] text-center py-6">No campaigns match current filters</p>
            ) : (
              <div className="space-y-3">
                {[...filtered].sort((a, b) => b.mqlSql - a.mqlSql).slice(0, 5).map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#E8F5EE] flex items-center justify-center text-[11px] font-black text-[#1A7340] flex-shrink-0">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#111827] truncate">{c.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_COLORS[c.oem] ?? ""}`}>{c.oem}</span>
                        <span className="text-[10px] text-[#9CA3AF]">{c.type} · {c.leads.toLocaleString()} leads</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-emerald-600 flex-shrink-0">{c.mqlSql}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* MaaS Scorecard */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">MaaS Scorecard</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Key pipeline health metrics at a glance</p>
            <div className="space-y-3">
              {[
                { label: "Active OEM Campaigns",        value: "6",       note: "3 OEMs · Phase 1 India",        good: true  },
                { label: "Partner Activation Rate",     value: "74%",     note: "+22% vs previous quarter",       good: true  },
                { label: "Total Leads Qualified",       value: "11,010",  note: "Via bot layer + nurture engine",  good: true  },
                { label: "Pipeline Influenced",         value: "$7.6M",   note: "Across 3 OEM programs",          good: true  },
                { label: "Avg Campaign-to-Closure",     value: "31 days", note: "↓ 7 days vs last quarter",       good: true  },
                { label: "Cost Per Qualified Lead",     value: "$134",    note: "↑ $12 vs last period",           good: false },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between py-1 border-b border-[#F5F6FA] last:border-0">
                  <div>
                    <p className="text-xs font-semibold text-[#374151]">{row.label}</p>
                    <p className="text-[10px] text-[#9CA3AF]">{row.note}</p>
                  </div>
                  <span className={`text-sm font-black ${row.good ? "text-emerald-600" : "text-rose-500"}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
