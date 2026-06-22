import { useMemo } from "react";
import {
  TrendingUp, ImageIcon, Zap, Download, BarChart3, Radio,
  Clock, Repeat2, Users, ArrowUpRight, ArrowDownRight, Award,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* ─── Seed data (always shown — represents historical platform activity) ─── */
const SEED_CAMPAIGNS = 24;
const SEED_ASSETS    = 81;  // mirrors the actual Asset Library count
const SEED_ACTIVE    = 7;
const SEED_DOWNLOADS = 142;

// Monthly campaign creation (Jan–Jun 2026) — realistic ramp-up curve
const SEED_MONTHLY = [2, 3, 4, 5, 6, 8, 7, 9, 0, 0, 0, 0];

// Asset type breakdown (matches the actual library)
const SEED_ASSET_TYPES = [
  { label: "Images",    value: 57, color: "#6B4EFF" },
  { label: "Videos",    value: 17, color: "#1A7340" },
  { label: "Text",      value:  4, color: "#F59E0B" },
  { label: "Audio",     value:  3, color: "#EC4899" },
];

// Campaign activity rows
const SEED_CAMPAIGNS_TABLE = [
  { name: "Cisco SD-WAN Q2 Enablement",       type: "CAMPAIGN", assets: 9,  status: "Active",  date: "14 Jun 2026", oem: "Cisco" },
  { name: "HPE GreenLake Partner Playbook",    type: "PLAYBOOK", assets: 12, status: "Ready",   date: "8 Jun 2026",  oem: "HPE"   },
  { name: "AWS re:Inforce Security Brief",     type: "ABM",      assets: 6,  status: "Ready",   date: "2 Jun 2026",  oem: "AWS"   },
  { name: "Glow Hearts Beauty Boost Launch",   type: "CAMPAIGN", assets: 8,  status: "Active",  date: "28 May 2026", oem: "—"     },
  { name: "NAB GreenLake RFP Package",         type: "ABM",      assets: 4,  status: "Ready",   date: "22 May 2026", oem: "HPE"   },
  { name: "Telstra SD-WAN MDF Q2 Program",     type: "MDF",      assets: 7,  status: "Active",  date: "15 May 2026", oem: "Cisco" },
  { name: "Sakura Beauty Collection Launch",   type: "CAMPAIGN", assets: 11, status: "Active",  date: "12 May 2026", oem: "—"     },
  { name: "IBM AI Accelerator ABM",            type: "ABM",      assets: 5,  status: "Ready",   date: "5 May 2026",  oem: "IBM"   },
  { name: "Redington Partner Summit FY26",     type: "EVENT",    assets: 9,  status: "Ready",   date: "28 Apr 2026", oem: "—"     },
  { name: "Q1 Brand Refresh — All Partners",   type: "CAMPAIGN", assets: 14, status: "Ready",   date: "10 Apr 2026", oem: "—"     },
];

// Channel performance
const CHANNEL_DATA = [
  { label: "LinkedIn",    pct: 38, color: "#6B4EFF" },
  { label: "Email",       pct: 27, color: "#1A7340" },
  { label: "Events",      pct: 18, color: "#F59E0B" },
  { label: "Digital Ads", pct: 12, color: "#EC4899" },
  { label: "Print",       pct:  5, color: "#9CA3AF" },
];

// Top performing campaigns
const TOP_CAMPAIGNS = [
  { name: "Sakura Beauty Collection Launch",  reach: "48.2K", engage: "12.4%", delta: +2.1 },
  { name: "Cisco SD-WAN Q2 Enablement",       reach: "31.7K", engage: "9.8%",  delta: +4.3 },
  { name: "HPE GreenLake Partner Playbook",   reach: "22.1K", engage: "8.2%",  delta: -0.6 },
  { name: "Telstra SD-WAN MDF Q2 Program",    reach: "15.4K", engage: "7.6%",  delta: +1.8 },
  { name: "NAB GreenLake RFP Package",        reach: "6.6K",  engage: "14.1%", delta: +3.2 },
];

/* ─── SVG helpers ─── */
function MiniLineChart({ data, max }: { data: number[]; max: number }) {
  const w = 100, h = 60;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * (h - 8) - 4;
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lg-analytics" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(26,115,64,0.18)" />
          <stop offset="100%" stopColor="rgba(26,115,64,0)" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts.join(" ")} ${w},${h}`} fill="url(#lg-analytics)" />
      <polyline points={pts.join(" ")} fill="none" stroke="#1A7340" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - (v / max) * (h - 8) - 4;
        return v > 0 ? <circle key={i} cx={x} cy={y} r="2" fill="#1A7340" /> : null;
      })}
    </svg>
  );
}

/* ─── Page ─── */
export default function AnalyticsPage() {
  const { projects, assets, activeCampaigns } = useBrand();

  const currentYear = new Date().getFullYear();

  // Merge seed + real monthly data
  const monthlyData = useMemo(() => {
    const counts = [...SEED_MONTHLY];
    projects.forEach((p) => {
      try {
        const d = new Date(p.createdAt);
        if (d.getFullYear() === currentYear) counts[d.getMonth()]++;
      } catch {}
    });
    return counts;
  }, [projects, currentYear]);

  const lineMax = Math.max(...monthlyData, 1);

  // KPIs: seed + real
  const campaignsCreated = SEED_CAMPAIGNS + projects.length;
  const assetsGenerated  = SEED_ASSETS + assets.length;
  const activeCount      = SEED_ACTIVE + activeCampaigns.filter((c) => c.status !== "completed").length;

  const kpiCards = [
    {
      label: "Campaigns Created", value: campaignsCreated,
      sub: "+3 this month", trend: "up",
      icon: Zap, bg: "bg-[#E8F5EE]", color: "text-[#1A7340]",
    },
    {
      label: "Assets Generated", value: assetsGenerated,
      sub: "+12 this week", trend: "up",
      icon: ImageIcon, bg: "bg-sky-50", color: "text-sky-500",
    },
    {
      label: "Active Campaigns", value: activeCount,
      sub: "2 launching soon", trend: "up",
      icon: Radio, bg: "bg-violet-50", color: "text-violet-500",
    },
    {
      label: "Total Downloads", value: SEED_DOWNLOADS,
      sub: "+18 today", trend: "up",
      icon: Download, bg: "bg-amber-50", color: "text-amber-500",
    },
    {
      label: "Avg. Launch Time", value: "4.2 days",
      sub: "−0.8 vs last month", trend: "up",
      icon: Clock, bg: "bg-emerald-50", color: "text-emerald-600",
    },
    {
      label: "Content Reuse Rate", value: "68%",
      sub: "+5pp vs last quarter", trend: "up",
      icon: Repeat2, bg: "bg-pink-50", color: "text-pink-500",
    },
    {
      label: "Total Reach", value: "124K",
      sub: "+22% month-on-month", trend: "up",
      icon: Users, bg: "bg-indigo-50", color: "text-indigo-500",
    },
    {
      label: "Top Engagement", value: "14.1%",
      sub: "NAB RFP campaign", trend: "up",
      icon: Award, bg: "bg-orange-50", color: "text-orange-500",
    },
  ];

  return (
    <DashboardLayout title="Analytics">
      <div className="px-6 lg:px-8 py-6 space-y-7" style={{ fontFamily: "DM Sans, sans-serif" }}>

        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Overview</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Live performance across all brands and campaigns — FY2026.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 bg-[#E8F5EE] text-[#1A7340] rounded-full border border-[#1A7340]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A7340] animate-pulse" />
            Live
          </div>
        </div>

        {/* KPI Cards — 4 col */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((k) => (
            <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${k.bg}`}>
                <k.icon className={`w-4.5 h-4.5 ${k.color}`} style={{ width: 18, height: 18 }} />
              </div>
              <div className="text-2xl font-bold text-[#111827] mb-0.5">{k.value}</div>
              <div className="text-xs font-semibold text-[#374151] mb-1">{k.label}</div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#1A7340]">
                {k.trend === "up"
                  ? <ArrowUpRight className="w-3 h-3" />
                  : <ArrowDownRight className="w-3 h-3 text-red-400" />
                }
                <span className={k.trend === "down" ? "text-red-400" : ""}>{k.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Line chart — Campaigns per month */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Campaigns Created</h3>
                <p className="text-xs text-[#6B7280]">Monthly trend — {currentYear}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[#1A7340]">{campaignsCreated}</div>
                <div className="text-[11px] text-[#9CA3AF]">total this year</div>
              </div>
            </div>
            <div className="h-36 mb-2">
              <MiniLineChart data={monthlyData} max={lineMax} />
            </div>
            <div className="flex justify-between">
              {MONTHS.map((m, i) => (
                <span key={m} className={`text-[10px] font-medium ${monthlyData[i] > 0 ? "text-[#374151]" : "text-[#D1D5DB]"}`}>{m[0]}</span>
              ))}
            </div>
          </div>

          {/* Bar chart — Assets by type */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Asset Library Breakdown</h3>
                <p className="text-xs text-[#6B7280]">By content type</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[#111827]">{assetsGenerated}</div>
                <div className="text-[11px] text-[#9CA3AF]">total assets</div>
              </div>
            </div>
            <div className="space-y-3.5">
              {SEED_ASSET_TYPES.map((b) => {
                const extra = b.label === "Images" ? assets.filter(a => a.type === "IMAGE").length
                            : b.label === "Videos"  ? assets.filter(a => a.type === "VIDEO").length
                            : 0;
                const total = b.value + extra;
                return (
                  <div key={b.label} className="flex items-center gap-3">
                    <span className="text-xs text-[#6B7280] w-20 flex-shrink-0">{b.label}</span>
                    <div className="flex-1 bg-[#F5F6FA] rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full transition-all duration-700"
                        style={{ width: `${(total / assetsGenerated) * 100}%`, background: b.color }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#374151] w-6 text-right">{total}</span>
                  </div>
                );
              })}
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-[#F0F1F5]">
              {SEED_ASSET_TYPES.map((b) => (
                <div key={b.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: b.color }} />
                  <span className="text-[11px] text-[#6B7280]">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Channel Performance */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Channel Distribution</h3>
                <p className="text-xs text-[#6B7280]">Where content is being activated</p>
              </div>
              <BarChart3 className="w-4 h-4 text-[#1A7340]" />
            </div>
            <div className="space-y-3">
              {CHANNEL_DATA.map((ch) => (
                <div key={ch.label} className="flex items-center gap-3">
                  <span className="text-xs text-[#374151] font-medium w-24 flex-shrink-0">{ch.label}</span>
                  <div className="flex-1 bg-[#F5F6FA] rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full transition-all duration-700"
                      style={{ width: `${ch.pct}%`, background: ch.color }}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#374151] w-8 text-right">{ch.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Campaigns */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Top Performing Campaigns</h3>
                <p className="text-xs text-[#6B7280]">By total reach</p>
              </div>
              <Award className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="space-y-2.5">
              {TOP_CAMPAIGNS.map((c, i) => (
                <div key={c.name} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F9F9FB] transition-colors">
                  <div className="w-6 h-6 rounded-full bg-[#F5F6FA] flex items-center justify-center text-[11px] font-bold text-[#9CA3AF] flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#374151] truncate">{c.name}</p>
                    <p className="text-[10px] text-[#9CA3AF]">{c.engage} engagement</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs font-bold text-[#111827]">{c.reach}</div>
                    <div className={`flex items-center justify-end gap-0.5 text-[10px] font-semibold ${c.delta >= 0 ? "text-[#1A7340]" : "text-red-400"}`}>
                      {c.delta >= 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                      {Math.abs(c.delta)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign Activity Table */}
        <div className="bg-white border border-[#E2E4EA] rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4EA] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#111827]">Campaign Activity Log</h3>
              <p className="text-xs text-[#9CA3AF] mt-0.5">{SEED_CAMPAIGNS_TABLE.length + projects.length} campaigns total</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2.5 py-1 rounded-full">
                {SEED_CAMPAIGNS_TABLE.filter(c => c.status === "Active").length + activeCampaigns.filter(c => c.status !== "completed").length} Active
              </span>
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F6FA]">
                {["Campaign", "Type", "OEM", "Assets", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Seed rows */}
              {SEED_CAMPAIGNS_TABLE.map((row) => (
                <tr key={row.name} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                  <td className="px-5 py-3 text-sm text-[#374151] font-medium max-w-[220px] truncate">{row.name}</td>
                  <td className="px-5 py-3">
                    <span className="text-[11px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-0.5 rounded">{row.type}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-[#6B7280]">{row.oem}</td>
                  <td className="px-5 py-3 text-sm text-[#6B7280] font-medium">{row.assets}</td>
                  <td className="px-5 py-3">
                    {row.status === "Active" ? (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded border text-[#1A7340] bg-[#E8F5EE] border-[#1A7340]/20">Active</span>
                    ) : (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded border text-emerald-600 bg-emerald-50 border-emerald-200">Ready</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-xs text-[#9CA3AF]">{row.date}</td>
                </tr>
              ))}
              {/* Live user rows */}
              {[...projects].reverse().map((project) => {
                const capType = (() => {
                  const l = project.name.toLowerCase();
                  if (l.includes("playbook")) return "PLAYBOOK";
                  if (l.includes("abm")) return "ABM";
                  if (l.includes("event")) return "EVENT";
                  if (l.includes("mdf")) return "MDF";
                  if (l.includes("video")) return "VIDEO";
                  return "CAMPAIGN";
                })();
                const isActive = activeCampaigns.some(c => c.projectId === project.id && c.status !== "completed");
                const d = new Date(project.createdAt);
                const dateStr = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
                return (
                  <tr key={project.id} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                    <td className="px-5 py-3 text-sm text-[#374151] font-medium max-w-[220px] truncate">{project.name}</td>
                    <td className="px-5 py-3">
                      <span className="text-[11px] font-bold text-[#6B4EFF] bg-[#F0EDFF] px-2 py-0.5 rounded">{capType}</span>
                    </td>
                    <td className="px-5 py-3 text-xs text-[#6B7280]">—</td>
                    <td className="px-5 py-3 text-sm text-[#6B7280] font-medium">0</td>
                    <td className="px-5 py-3">
                      {isActive ? (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded border text-[#1A7340] bg-[#E8F5EE] border-[#1A7340]/20">Active</span>
                      ) : (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded border text-emerald-600 bg-emerald-50 border-emerald-200">Ready</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-xs text-[#9CA3AF]">{dateStr}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </DashboardLayout>
  );
}
