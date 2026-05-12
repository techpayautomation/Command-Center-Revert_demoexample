import { useState } from "react";
import {
  TrendingUp, TrendingDown, DollarSign, Target, Users, Zap,
  FileText, BarChart3, ArrowUpRight, Calendar, RefreshCw, Filter, X,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─── Campaign Data (with brand) ─── */
const ALL_CAMPAIGNS = [
  { name: "Q2 ABM Enterprise Push",      brand: "Cisco",      type: "ABM",              budget: 320000, revenue: 1480000, roas: 4.6, leads: 1840, status: "Active"    },
  { name: "Cisco SASE Market Expansion",  brand: "Cisco",      type: "ABM",              budget: 210000, revenue: 882000,  roas: 4.2, leads: 1130, status: "Active"    },
  { name: "Cisco Meraki SMB Push",        brand: "Cisco",      type: "Social",           budget: 115000, revenue: 506000,  roas: 4.4, leads: 1450, status: "Paused"    },
  { name: "SD-WAN Content Cluster",       brand: "Cisco",      type: "Content",          budget:  80000, revenue: 352000,  roas: 4.4, leads: 2100, status: "Active"    },
  { name: "Cisco Partner Enablement",     brand: "Cisco",      type: "MDF",              budget: 145000, revenue: 449500,  roas: 3.1, leads:  720, status: "Completed" },
  { name: "AWS GenAI Enterprise Push",    brand: "AWS",        type: "ABM",              budget: 290000, revenue: 1421000, roas: 4.9, leads: 1960, status: "Active"    },
  { name: "MDF Co-Marketing — AWS",       brand: "AWS",        type: "MDF",              budget: 175000, revenue: 735000,  roas: 4.2, leads:  870, status: "Active"    },
  { name: "AWS Cloud Migration Webinar",  brand: "AWS",        type: "Event Playbook",   budget:  90000, revenue: 342000,  roas: 3.8, leads:  640, status: "Completed" },
  { name: "AWS AEO Search Domination",    brand: "AWS",        type: "AEO / GEO",        budget: 110000, revenue: 352000,  roas: 3.2, leads:  640, status: "Paused"    },
  { name: "HPE GreenLake Demand Gen",     brand: "HPE",        type: "ABM",              budget: 180000, revenue: 810000,  roas: 4.5, leads: 1120, status: "Active"    },
  { name: "HPE Compute Refresh Playbook", brand: "HPE",        type: "Campaign Playbook",budget: 130000, revenue: 494000,  roas: 3.8, leads:  780, status: "Active"    },
  { name: "HPE Partner Event — ANZ",      brand: "HPE",        type: "Event Playbook",   budget: 160000, revenue: 560000,  roas: 3.5, leads:  910, status: "Completed" },
  { name: "Brand Awareness — EMEA",       brand: "Reddington", type: "Video",            budget: 180000, revenue: 612000,  roas: 3.4, leads:  920, status: "Active"    },
  { name: "Demand Gen — SMB Segment",     brand: "Reddington", type: "Social",           budget: 145000, revenue: 710500,  roas: 4.9, leads: 2140, status: "Active"    },
  { name: "SEO Content Cluster",          brand: "Reddington", type: "Content",          budget:  95000, revenue: 418000,  roas: 4.4, leads: 3200, status: "Active"    },
  { name: "Campaign Playbook — Q1",       brand: "Reddington", type: "Campaign Playbook",budget: 260000, revenue: 832000,  roas: 3.2, leads: 1120, status: "Completed" },
  { name: "Website Conversion Refresh",   brand: "Reddington", type: "Website",          budget:  85000, revenue: 476000,  roas: 5.6, leads:  980, status: "Completed" },
  { name: "Event Playbook — Dreamforce",  brand: "Reddington", type: "Event Playbook",   budget: 210000, revenue: 840000,  roas: 4.0, leads: 1560, status: "Completed" },
];

const MONTHLY = [
  { month: "Jul", spend: 180, revenue: 620  },
  { month: "Aug", spend: 210, revenue: 750  },
  { month: "Sep", spend: 195, revenue: 700  },
  { month: "Oct", spend: 240, revenue: 890  },
  { month: "Nov", spend: 280, revenue: 1050 },
  { month: "Dec", spend: 310, revenue: 1180 },
  { month: "Jan", spend: 260, revenue: 980  },
  { month: "Feb", spend: 290, revenue: 1120 },
  { month: "Mar", spend: 320, revenue: 1250 },
  { month: "Apr", spend: 350, revenue: 1420 },
  { month: "May", spend: 370, revenue: 1580 },
  { month: "Jun", spend: 395, revenue: 1650 },
];

const CHANNELS = [
  { label: "Paid Search",   value: 32, color: "bg-violet-500" },
  { label: "Social Ads",    value: 24, color: "bg-purple-400" },
  { label: "Content / SEO", value: 18, color: "bg-sky-400"    },
  { label: "Email",         value: 14, color: "bg-emerald-400"},
  { label: "Events",        value:  8, color: "bg-amber-400"  },
  { label: "MDF / Partner", value:  4, color: "bg-pink-400"   },
];

const BRANDS    = ["All Brands", "Cisco", "AWS", "HPE", "Reddington"];
const STATUSES  = ["All Statuses", "Active", "Completed", "Paused"];
const TYPES     = ["All Types", ...Array.from(new Set(ALL_CAMPAIGNS.map(c => c.type))).sort()];
const DATE_RANGES = ["Last 12 Months", "Last 6 Months", "Last Quarter", "YTD"];

const BRAND_COLORS: Record<string, string> = {
  Cisco:      "text-sky-600 bg-sky-50 border-sky-200",
  AWS:        "text-amber-600 bg-amber-50 border-amber-200",
  HPE:        "text-emerald-600 bg-emerald-50 border-emerald-200",
  Reddington: "text-violet-600 bg-violet-50 border-violet-200",
};

const statusStyle: Record<string, string> = {
  Active:    "text-emerald-600 bg-emerald-50 border-emerald-200",
  Completed: "text-sky-600 bg-sky-50 border-sky-200",
  Paused:    "text-amber-600 bg-amber-50 border-amber-200",
};

/* ─── Mini SVG dual-line chart ─── */
function DualLineChart({ data }: { data: typeof MONTHLY }) {
  const W = 600; const H = 140; const PAD = 20;
  const maxY = Math.max(...data.map(d => Math.max(d.revenue, d.spend))) * 1.1;
  const px = (i: number) => PAD + (i / (data.length - 1)) * (W - PAD * 2);
  const py = (v: number) => H - PAD - (v / maxY) * (H - PAD * 2);
  const revPts   = data.map((d, i) => `${px(i)},${py(d.revenue)}`).join(" ");
  const spendPts = data.map((d, i) => `${px(i)},${py(d.spend)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(107,78,255,0.18)" />
          <stop offset="100%" stopColor="rgba(107,78,255,0)" />
        </linearGradient>
      </defs>
      <polygon points={`${px(0)},${H} ${revPts} ${px(data.length-1)},${H}`} fill="url(#gradRev)" />
      <polyline points={revPts}   fill="none" stroke="#6B4EFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={spendPts} fill="none" stroke="#10B981" strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5,3" />
      {data.map((d, i) => <circle key={i} cx={px(i)} cy={py(d.revenue)} r="3" fill="#6B4EFF" />)}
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
            ? "border-[#6B4EFF] bg-[#EEE9FF] text-[#6B4EFF]"
            : "border-[#E2E4EA] bg-white text-[#6B7280] hover:border-[#6B4EFF]/40"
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
  const [brandFilter,  setBrandFilter]  = useState("All Brands");
  const [typeFilter,   setTypeFilter]   = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  /* ── Filtered campaigns ── */
  const filtered = ALL_CAMPAIGNS.filter(c => {
    if (brandFilter  !== "All Brands"   && c.brand  !== brandFilter)  return false;
    if (typeFilter   !== "All Types"    && c.type   !== typeFilter)   return false;
    if (statusFilter !== "All Statuses" && c.status !== statusFilter) return false;
    return true;
  });

  const filtersActive = brandFilter !== "All Brands" || typeFilter !== "All Types" || statusFilter !== "All Statuses";
  const clearFilters  = () => { setBrandFilter("All Brands"); setTypeFilter("All Types"); setStatusFilter("All Statuses"); };

  /* ── KPIs derived from filtered set ── */
  const totalSpend   = filtered.reduce((s, c) => s + c.budget, 0);
  const totalRevenue = filtered.reduce((s, c) => s + c.revenue, 0);
  const roas         = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(1) : "–";
  const totalLeads   = filtered.reduce((s, c) => s + c.leads, 0);
  const convRate     = "3.2";
  const totalContent = 847;

  const kpis = [
    { label: "Total Marketing Spend", value: totalSpend   > 0 ? fmtK(totalSpend)   : "–", icon: DollarSign, color: "text-violet-500 bg-violet-50",  change: "+12%", up: true  },
    { label: "Revenue Generated",     value: totalRevenue > 0 ? fmtK(totalRevenue) : "–", icon: TrendingUp,  color: "text-emerald-500 bg-emerald-50",change: "+18%", up: true  },
    { label: "ROAS",                  value: `${roas}×`,                                   icon: BarChart3,   color: "text-sky-500 bg-sky-50",        change: "+0.4×",up: true  },
    { label: "Leads Generated",       value: totalLeads > 0 ? totalLeads.toLocaleString() : "–", icon: Users, color: "text-purple-500 bg-purple-50",change: "+9%",  up: true  },
    { label: "Conversion Rate",       value: `${convRate}%`,                                icon: Target,     color: "text-amber-500 bg-amber-50",    change: "−0.3%",up: false },
    { label: "Content Pieces",        value: totalContent.toLocaleString(),                 icon: FileText,   color: "text-pink-500 bg-pink-50",      change: "+34%", up: true  },
  ];

  return (
    <DashboardLayout title="Command Center">
      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex flex-col leading-none">
              <img src="/redington-logo.webp" alt="Redington" className="h-8 object-contain" />
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#6B4EFF] uppercase mt-1">CMO Dashboard</span>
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
                  style={dateRange === r ? { background:"#6B4EFF", color:"#fff" } : { color:"#6B7280" }}>
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] bg-white px-3 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-all">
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
          <FilterSelect label="Brand"  options={BRANDS}   value={brandFilter}  onChange={setBrandFilter}  />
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
                {brandFilter  !== "All Brands"   && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${BRAND_COLORS[brandFilter]  ?? "text-[#6B4EFF] bg-[#EEE9FF] border-[#D1CBF9]"}`}>{brandFilter}</span>}
                {typeFilter   !== "All Types"    && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border text-[#6B4EFF] bg-[#EEE9FF] border-[#D1CBF9]">{typeFilter}</span>}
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
                {k.change} vs last period
              </div>
            </div>
          ))}
        </div>

        {/* ── Charts row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Revenue vs Marketing Spend</h3>
                <p className="text-xs text-[#9CA3AF]">Monthly trend — Jul 2025 to Jun 2026</p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#6B4EFF] inline-block rounded" /> Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-400 inline-block rounded" /> Spend</span>
              </div>
            </div>
            <div className="h-36 mt-3"><DualLineChart data={MONTHLY} /></div>
            <div className="flex justify-between mt-1">
              {MONTHLY.map(m => <span key={m.month} className="text-[10px] text-[#C4C9D4]">{m.month}</span>)}
            </div>
          </div>

          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Channel Mix</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Spend allocation by channel</p>
            <div className="space-y-3">
              {CHANNELS.map(c => (
                <div key={c.label} className="flex items-center gap-3">
                  <span className="text-[11px] text-[#6B7280] w-28 flex-shrink-0">{c.label}</span>
                  <div className="flex-1 h-2 bg-[#F5F6FA] rounded-full">
                    <div className={`h-2 rounded-full ${c.color} transition-all duration-700`} style={{ width:`${c.value * 3}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-[#374151] w-8 text-right">{c.value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-[#EEE9FF] px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B4EFF]">Overall ROAS</span>
              <span className="text-lg font-black text-[#6B4EFF]">{roas}×</span>
            </div>
          </div>
        </div>

        {/* ── Campaign Performance Table ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#111827]">Campaign Performance</h3>
              <p className="text-xs text-[#9CA3AF]">{filtered.length} campaign{filtered.length !== 1 ? "s" : ""} · sorted by ROAS</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6B4EFF] hover:underline">
              Export <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-2 text-[#9CA3AF]">
              <Filter className="w-6 h-6 text-[#C4C9D4]" />
              <p className="text-sm font-semibold">No campaigns match these filters</p>
              <button onClick={clearFilters} className="text-xs text-[#6B4EFF] hover:underline font-semibold">Clear filters</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px]">
                <thead>
                  <tr className="bg-[#F5F6FA]">
                    {["Campaign", "Brand", "Type", "Budget", "Revenue", "ROAS", "Leads", "Status"].map(h => (
                      <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...filtered].sort((a, b) => b.roas - a.roas).map((c, i) => (
                    <tr key={i} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                      <td className="px-5 py-3 text-sm font-semibold text-[#111827] max-w-[200px] truncate">{c.name}</td>
                      <td className="px-5 py-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${BRAND_COLORS[c.brand] ?? "text-[#6B4EFF] bg-[#EEE9FF] border-[#D1CBF9]"}`}>{c.brand}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-[11px] font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">{c.type}</span>
                      </td>
                      <td className="px-5 py-3 text-sm text-[#374151]">{fmtK(c.budget)}</td>
                      <td className="px-5 py-3 text-sm font-semibold text-[#111827]">{fmtK(c.revenue)}</td>
                      <td className="px-5 py-3">
                        <span className={`text-sm font-black ${c.roas >= 4.5 ? "text-emerald-600" : c.roas >= 3.5 ? "text-[#6B4EFF]" : "text-amber-600"}`}>
                          {c.roas}×
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm text-[#374151]">{c.leads.toLocaleString()}</td>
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
          {/* Top Campaigns by ROAS */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Top Campaigns by ROAS</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Ranked by return on ad spend</p>
            {filtered.length === 0 ? (
              <p className="text-xs text-[#C4C9D4] text-center py-6">No campaigns match current filters</p>
            ) : (
              <div className="space-y-3">
                {[...filtered].sort((a, b) => b.roas - a.roas).slice(0, 5).map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#EEE9FF] flex items-center justify-center text-[11px] font-black text-[#6B4EFF] flex-shrink-0">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#111827] truncate">{c.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${BRAND_COLORS[c.brand] ?? ""}`}>{c.brand}</span>
                        <span className="text-[10px] text-[#9CA3AF]">{c.type} · {fmtK(c.budget)} spend</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-emerald-600 flex-shrink-0">{c.roas}×</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CMO Scorecard */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">CMO Scorecard</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Key health metrics at a glance</p>
            <div className="space-y-3">
              {[
                { label:"Pipeline Influenced",       value:"$18.4M", note:"62% of total pipeline",    good:true  },
                { label:"Cost Per Lead",              value:"$134",   note:"↓ $22 vs last period",     good:true  },
                { label:"Marketing Qualified Leads",  value:"8,120",  note:"65% of total leads",       good:true  },
                { label:"Sales Accepted Leads",       value:"5,890",  note:"72% MQL→SAL rate",         good:true  },
                { label:"Brand Search Volume",        value:"+41%",   note:"YoY organic brand growth",  good:true  },
                { label:"Customer Acquisition Cost",  value:"$1,240", note:"↑ $80 vs last period",     good:false },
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
