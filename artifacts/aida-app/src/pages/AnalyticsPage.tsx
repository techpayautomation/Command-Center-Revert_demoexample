import { TrendingUp, ImageIcon, Zap, Download, BarChart3 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const kpiCards = [
  { label: "Campaigns Created", value: "12", change: "+3 vs last month", icon: Zap, color: "bg-violet-50 text-violet-500" },
  { label: "Assets Generated", value: "48", change: "+12 vs last month", icon: ImageIcon, color: "bg-sky-50 text-sky-500" },
  { label: "Active Campaigns", value: "3", change: "+1 vs last month", icon: TrendingUp, color: "bg-emerald-50 text-emerald-500" },
  { label: "Downloads", value: "104", change: "+28 vs last month", icon: Download, color: "bg-amber-50 text-amber-500" },
];

const lineChartData = [10, 18, 14, 24, 30, 28, 36, 42, 38, 48, 44, 52];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const barChartData = [
  { label: "Social Images", value: 18, color: "bg-violet-400" },
  { label: "Emails", value: 12, color: "bg-sky-400" },
  { label: "Brochures", value: 8, color: "bg-emerald-400" },
  { label: "Ad Banners", value: 6, color: "bg-amber-400" },
  { label: "Videos", value: 4, color: "bg-pink-400" },
];

const maxBar = Math.max(...barChartData.map((b) => b.value));

const lineMax = Math.max(...lineChartData);

function MiniLineChart({ data, max }: { data: number[]; max: number }) {
  const w = 100;
  const h = 60;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * (h - 8) - 4;
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(107,78,255,0.15)" />
          <stop offset="100%" stopColor="rgba(107,78,255,0)" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${pts.join(" ")} ${w},${h}`}
        fill="url(#lg)"
      />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="#6B4EFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - (v / max) * (h - 8) - 4;
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#6B4EFF" />;
      })}
    </svg>
  );
}

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics">
      <div className="px-6 lg:px-8 py-6 space-y-7">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">This Month Overview</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">Performance summary — April 2026.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((k) => (
            <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${k.color}`}>
                <k.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-[#111827] mb-0.5">{k.value}</div>
              <div className="text-xs font-medium text-[#374151]">{k.label}</div>
              <div className="text-xs text-emerald-600 mt-1 font-medium">{k.change}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Line chart — Assets Generated */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Assets Generated</h3>
                <p className="text-xs text-[#6B7280]">Monthly trend over 12 months</p>
              </div>
              <TrendingUp className="w-4 h-4 text-[#6B4EFF]" />
            </div>
            <div className="h-40 mb-3">
              <MiniLineChart data={lineChartData} max={lineMax} />
            </div>
            <div className="flex justify-between">
              {months.map((m) => (
                <span key={m} className="text-xs text-[#C4C9D4]">{m[0]}</span>
              ))}
            </div>
          </div>

          {/* Bar chart — Campaign Performance */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Campaign Performance</h3>
                <p className="text-xs text-[#6B7280]">Assets by content type</p>
              </div>
              <BarChart3 className="w-4 h-4 text-[#6B4EFF]" />
            </div>
            <div className="space-y-3">
              {barChartData.map((b) => (
                <div key={b.label} className="flex items-center gap-3">
                  <span className="text-xs text-[#6B7280] w-24 flex-shrink-0">{b.label}</span>
                  <div className="flex-1 bg-[#F5F6FA] rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${b.color} transition-all duration-700`}
                      style={{ width: `${(b.value / maxBar) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#374151] w-5 text-right">{b.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="bg-white border border-[#E2E4EA] rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4EA]">
            <h3 className="text-sm font-bold text-[#111827]">Campaign Activity Log</h3>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F6FA]">
                {["Campaign", "Type", "Assets", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left px-5 py-2.5 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Product Launch — Social Image", "IMAGE", "4", "Ready", "Apr 19"],
                ["AI Solutions Brochure", "BROCHURE", "2", "Ready", "Apr 18"],
                ["AI Summit Webinar Promo", "EMAIL", "6", "Active", "Apr 15"],
                ["Q2 Account-Based Campaign", "CAMPAIGN", "12", "Draft", "Apr 12"],
              ].map(([name, type, assets, status, date], i) => (
                <tr key={i} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                  <td className="px-5 py-3 text-sm text-[#374151] font-medium">{name}</td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">{type}</span>
                  </td>
                  <td className="px-5 py-3 text-sm text-[#6B7280]">{assets}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                      status === "Ready" ? "text-emerald-600 bg-emerald-50 border-emerald-200" :
                      status === "Active" ? "text-[#6B4EFF] bg-[#EEE9FF] border-[#6B4EFF]/20" :
                      "text-[#9CA3AF] bg-[#F3F4F6] border-[#E2E4EA]"
                    }`}>{status}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-[#9CA3AF]">{date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
