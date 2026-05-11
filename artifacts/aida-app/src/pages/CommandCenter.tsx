import { useState } from "react";
import {
  TrendingUp, TrendingDown, DollarSign, Target, Users, Zap,
  FileText, BarChart3, ArrowUpRight, Calendar, RefreshCw,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─── Sample Data ─── */
const MONTHLY = [
  { month: "Jul", spend: 180, revenue: 620 },
  { month: "Aug", spend: 210, revenue: 750 },
  { month: "Sep", spend: 195, revenue: 700 },
  { month: "Oct", spend: 240, revenue: 890 },
  { month: "Nov", spend: 280, revenue: 1050 },
  { month: "Dec", spend: 310, revenue: 1180 },
  { month: "Jan", spend: 260, revenue: 980 },
  { month: "Feb", spend: 290, revenue: 1120 },
  { month: "Mar", spend: 320, revenue: 1250 },
  { month: "Apr", spend: 350, revenue: 1420 },
  { month: "May", spend: 370, revenue: 1580 },
  { month: "Jun", spend: 395, revenue: 1650 },
];

const CAMPAIGNS = [
  { name: "Q2 ABM Enterprise Push",      type: "ABM",              budget: 320000, revenue: 1480000, roas: 4.6, leads: 1840, status: "Active"    },
  { name: "Brand Awareness — EMEA",      type: "Video",            budget: 180000, revenue: 612000,  roas: 3.4, leads:  920, status: "Active"    },
  { name: "Demand Gen — SMB Segment",    type: "Social",           budget: 145000, revenue: 710500,  roas: 4.9, leads: 2140, status: "Active"    },
  { name: "Event Playbook — Dreamforce", type: "Event Playbook",   budget: 210000, revenue: 840000,  roas: 4.0, leads: 1560, status: "Completed" },
  { name: "SEO Content Cluster",         type: "Content",          budget:  95000, revenue: 418000,  roas: 4.4, leads: 3200, status: "Active"    },
  { name: "Campaign Playbook — Q1",      type: "Campaign Playbook",budget: 260000, revenue: 832000,  roas: 3.2, leads: 1120, status: "Completed" },
  { name: "MDF Co-Marketing — AWS",      type: "MDF",              budget: 175000, revenue: 735000,  roas: 4.2, leads:  870, status: "Active"    },
  { name: "AEO Search Domination",       type: "AEO / GEO",        budget: 110000, revenue: 352000,  roas: 3.2, leads:  640, status: "Paused"    },
  { name: "Website Conversion Refresh",  type: "Website",          budget:  85000, revenue: 476000,  roas: 5.6, leads:  980, status: "Completed" },
];

const CHANNELS = [
  { label: "Paid Search",   value: 32, color: "bg-violet-500" },
  { label: "Social Ads",    value: 24, color: "bg-purple-400" },
  { label: "Content / SEO", value: 18, color: "bg-sky-400"    },
  { label: "Email",         value: 14, color: "bg-emerald-400"},
  { label: "Events",        value:  8, color: "bg-amber-400"  },
  { label: "MDF / Partner", value:  4, color: "bg-pink-400"   },
];

/* ─── Mini SVG dual-line chart ─── */
function DualLineChart({ data }: { data: typeof MONTHLY }) {
  const W = 600; const H = 140; const PAD = 20;
  const maxRev = Math.max(...data.map(d => d.revenue));
  const maxSpend = Math.max(...data.map(d => d.spend));
  const maxY = Math.max(maxRev, maxSpend) * 1.1;

  const px = (i: number) => PAD + (i / (data.length - 1)) * (W - PAD * 2);
  const pyRev = (v: number) => H - PAD - (v / maxY) * (H - PAD * 2);
  const pySpend = (v: number) => H - PAD - (v / maxY) * (H - PAD * 2);

  const revPts = data.map((d, i) => `${px(i)},${pyRev(d.revenue)}`).join(" ");
  const spendPts = data.map((d, i) => `${px(i)},${pySpend(d.spend)}`).join(" ");

  const firstRev = px(0) + "," + H;
  const lastRev = px(data.length - 1) + "," + H;
  const firstSpend = px(0) + "," + H;
  const lastSpend = px(data.length - 1) + "," + H;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(107,78,255,0.18)" />
          <stop offset="100%" stopColor="rgba(107,78,255,0)" />
        </linearGradient>
        <linearGradient id="gradSpend" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(16,185,129,0.12)" />
          <stop offset="100%" stopColor="rgba(16,185,129,0)" />
        </linearGradient>
      </defs>
      <polygon points={`${firstRev} ${revPts} ${lastRev}`} fill="url(#gradRev)" />
      <polygon points={`${firstSpend} ${spendPts} ${lastSpend}`} fill="url(#gradSpend)" />
      <polyline points={revPts} fill="none" stroke="#6B4EFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={spendPts} fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5,3" />
      {data.map((d, i) => (
        <circle key={i} cx={px(i)} cy={pyRev(d.revenue)} r="3" fill="#6B4EFF" />
      ))}
    </svg>
  );
}

const fmtK = (n: number) =>
  n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`;

const statusStyle: Record<string, string> = {
  Active:    "text-emerald-600 bg-emerald-50 border-emerald-200",
  Completed: "text-sky-600 bg-sky-50 border-sky-200",
  Paused:    "text-amber-600 bg-amber-50 border-amber-200",
};

const DATE_RANGES = ["Last 12 Months", "Last 6 Months", "Last Quarter", "YTD"];

export default function CommandCenter() {
  const [dateRange, setDateRange] = useState("Last 12 Months");

  const totalSpend   = CAMPAIGNS.reduce((s, c) => s + c.budget, 0);
  const totalRevenue = CAMPAIGNS.reduce((s, c) => s + c.revenue, 0);
  const roas         = (totalRevenue / totalSpend).toFixed(1);
  const totalLeads   = CAMPAIGNS.reduce((s, c) => s + c.leads, 0);
  const convRate     = "3.2";
  const totalContent = 847;

  const kpis = [
    { label: "Total Marketing Spend", value: fmtK(totalSpend),   icon: DollarSign,   color: "text-violet-500 bg-violet-50",  change: "+12%", up: true  },
    { label: "Revenue Generated",     value: fmtK(totalRevenue), icon: TrendingUp,   color: "text-emerald-500 bg-emerald-50",change: "+18%", up: true  },
    { label: "ROAS",                  value: `${roas}×`,          icon: BarChart3,    color: "text-sky-500 bg-sky-50",        change: "+0.4×",up: true  },
    { label: "Leads Generated",       value: totalLeads.toLocaleString(), icon: Users, color: "text-purple-500 bg-purple-50",change: "+9%",  up: true  },
    { label: "Conversion Rate",       value: `${convRate}%`,     icon: Target,       color: "text-amber-500 bg-amber-50",    change: "−0.3%",up: false },
    { label: "Content Pieces",        value: totalContent.toLocaleString(), icon: FileText, color: "text-pink-500 bg-pink-50", change: "+34%", up: true },
  ];

  return (
    <DashboardLayout title="Command Center">
      <div className="px-6 lg:px-8 py-6 space-y-6 overflow-auto">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            {/* Reddington wordmark */}
            <div className="flex flex-col leading-none">
              <span className="text-[22px] font-black tracking-tight text-[#111827]" style={{ letterSpacing: "-0.02em" }}>
                REDDINGTON
              </span>
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#6B4EFF] uppercase">
                CMO Dashboard
              </span>
            </div>
            <div className="w-px h-10 bg-[#E2E4EA]" />
            <div className="flex flex-col">
              <span className="text-xs text-[#9CA3AF]">Reporting Period</span>
              <span className="text-sm font-semibold text-[#374151]">Jul 2025 – Jun 2026</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl overflow-hidden">
              {DATE_RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => setDateRange(r)}
                  className="text-xs font-semibold px-3 py-2 transition-all"
                  style={dateRange === r
                    ? { background: "#6B4EFF", color: "#fff" }
                    : { color: "#6B7280" }}
                >
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] bg-white px-3 py-2 rounded-xl hover:border-[#6B4EFF]/40 transition-all">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </div>

        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((k) => (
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
          {/* Revenue vs Spend trend */}
          <div className="lg:col-span-2 bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Revenue vs Marketing Spend</h3>
                <p className="text-xs text-[#9CA3AF]">Monthly trend — Jul 2025 to Jun 2026</p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#6B4EFF] inline-block rounded" /> Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-400 inline-block rounded border-dashed" /> Spend</span>
              </div>
            </div>
            <div className="h-36 mt-3">
              <DualLineChart data={MONTHLY} />
            </div>
            <div className="flex justify-between mt-1">
              {MONTHLY.map((m) => (
                <span key={m.month} className="text-[10px] text-[#C4C9D4]">{m.month}</span>
              ))}
            </div>
          </div>

          {/* Channel Mix */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Channel Mix</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Spend allocation by channel</p>
            <div className="space-y-3">
              {CHANNELS.map((c) => (
                <div key={c.label} className="flex items-center gap-3">
                  <span className="text-[11px] text-[#6B7280] w-28 flex-shrink-0">{c.label}</span>
                  <div className="flex-1 h-2 bg-[#F5F6FA] rounded-full">
                    <div className={`h-2 rounded-full ${c.color} transition-all duration-700`} style={{ width: `${c.value * 3}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-[#374151] w-8 text-right">{c.value}%</span>
                </div>
              ))}
            </div>
            {/* ROAS callout */}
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
              <p className="text-xs text-[#9CA3AF]">{CAMPAIGNS.length} campaigns • sorted by ROAS</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-[#6B4EFF] hover:underline">
              Export <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="bg-[#F5F6FA]">
                  {["Campaign", "Type", "Budget", "Revenue", "ROAS", "Leads", "Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...CAMPAIGNS].sort((a, b) => b.roas - a.roas).map((c, i) => (
                  <tr key={i} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                    <td className="px-5 py-3 text-sm font-semibold text-[#111827] max-w-[220px] truncate">{c.name}</td>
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
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${statusStyle[c.status]}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Bottom row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-4">
          {/* Top Campaigns by ROAS */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">Top Campaigns by ROAS</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Ranked by return on ad spend</p>
            <div className="space-y-3">
              {[...CAMPAIGNS].sort((a, b) => b.roas - a.roas).slice(0, 5).map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#EEE9FF] flex items-center justify-center text-[11px] font-black text-[#6B4EFF] flex-shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#111827] truncate">{c.name}</p>
                    <p className="text-[10px] text-[#9CA3AF]">{c.type} · {fmtK(c.budget)} spend</p>
                  </div>
                  <span className="text-sm font-black text-emerald-600 flex-shrink-0">{c.roas}×</span>
                </div>
              ))}
            </div>
          </div>

          {/* CMO Scorecard */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-[#111827] mb-0.5">CMO Scorecard</h3>
            <p className="text-xs text-[#9CA3AF] mb-4">Key health metrics at a glance</p>
            <div className="space-y-3">
              {[
                { label: "Pipeline Influenced",       value: "$18.4M", note: "62% of total pipeline",     good: true  },
                { label: "Cost Per Lead",             value: "$134",   note: "↓ $22 vs last period",      good: true  },
                { label: "Marketing Qualified Leads", value: "8,120",  note: "65% of total leads",        good: true  },
                { label: "Sales Accepted Leads",      value: "5,890",  note: "72% MQL→SAL rate",          good: true  },
                { label: "Brand Search Volume",       value: "+41%",   note: "YoY organic brand growth",   good: true  },
                { label: "Customer Acquisition Cost", value: "$1,240", note: "↑ $80 vs last period",      good: false },
              ].map((row) => (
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
