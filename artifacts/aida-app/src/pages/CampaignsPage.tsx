import { useState } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand, CampaignReport } from "@/context/BrandContext";
import {
  Zap, BarChart3, Mail, Linkedin, Video, Target, CalendarDays,
  Briefcase, Users, Calendar, ChevronDown, ChevronUp, Trash2,
  TrendingUp, Building2, Clock, CheckCircle2, Activity,
} from "lucide-react";

/* ─── helpers ─── */
const TYPE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  "Email Sequence":    Mail,
  "LinkedIn Campaign": Linkedin,
  "Webinar":           Video,
  "ABM Campaign":      Target,
  "Event Playbook":    CalendarDays,
  "Partner MDF":       Briefcase,
};

function pct(n: number) { return `${n}%`; }
function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function RateBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-[#F0F1F5] rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
      <span className="text-xs font-bold text-[#374151]">{pct(value)}</span>
    </div>
  );
}

/* ─── Empty state ─── */
function EmptyState({ onNew }: { onNew: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 bg-[#F5F6FA] rounded-3xl flex items-center justify-center mb-4 border border-[#E2E4EA]">
        <BarChart3 className="w-8 h-8 text-[#C4C9D4]" />
      </div>
      <p className="text-sm font-bold text-[#374151] mb-1">No campaign reports yet</p>
      <p className="text-xs text-[#9CA3AF] mb-6 max-w-xs">Run a campaign from the Campaign Builder to see performance reports here.</p>
      <button
        onClick={onNew}
        className="inline-flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all"
      >
        <Zap className="w-4 h-4" /> New Campaign
      </button>
    </div>
  );
}

/* ─── Campaign report card ─── */
function ReportCard({ report, onDelete }: { report: CampaignReport; onDelete: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const TypeIcon = TYPE_ICONS[report.campaignType] ?? Zap;

  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm">
      {/* Header row */}
      <div className="px-5 py-4 flex items-center gap-4 flex-wrap">
        {/* Icon + name */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${report.status === "completed" ? "bg-[#1A7340]" : "bg-[#E8F5EE]"}`}>
            <TypeIcon className={`w-4 h-4 ${report.status === "completed" ? "text-white" : "text-[#1A7340]"}`} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm font-bold text-[#111827] truncate">{report.name}</p>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                report.status === "completed"
                  ? "text-emerald-700 bg-emerald-50 border-emerald-200"
                  : "text-amber-700 bg-amber-50 border-amber-200"
              }`}>
                {report.status === "completed" ? "Completed" : "Active"}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border text-[#1A7340] bg-[#E8F5EE] border-[#1A7340]/20">
                {report.campaignType}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-0.5 flex-wrap">
              <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
                <Building2 className="w-2.5 h-2.5" />{report.brandName}
              </span>
              <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
                <Calendar className="w-2.5 h-2.5" />{fmtDate(report.createdAt)}
              </span>
              <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
                <Users className="w-2.5 h-2.5" />{report.totalContacts.toLocaleString()} contacts
              </span>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="hidden md:flex items-center gap-6">
          {[
            { label: "Sent",      value: report.totalSent.toLocaleString(), color: "text-[#1A7340]" },
            { label: "Open Rate", value: pct(report.avgOpenRate),           color: "text-sky-600"   },
            { label: "CTR",       value: pct(report.avgClickRate),          color: "text-emerald-700" },
            { label: "Replies",   value: pct(report.avgReplyRate),          color: "text-violet-600" },
          ].map(m => (
            <div key={m.label} className="text-center">
              <p className={`text-base font-black ${m.color}`}>{m.value}</p>
              <p className="text-[9px] text-[#9CA3AF] font-bold uppercase tracking-wide">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(e => !e)}
            className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-1.5 rounded-xl hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all"
          >
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            Report
          </button>
          <button
            onClick={onDelete}
            className="w-7 h-7 flex items-center justify-center rounded-xl border border-[#E2E4EA] hover:border-rose-200 hover:bg-rose-50 transition-all"
          >
            <Trash2 className="w-3 h-3 text-[#C4C9D4]" />
          </button>
        </div>
      </div>

      {/* Expanded report */}
      {expanded && (
        <div className="border-t border-[#F0F1F5] px-5 pb-5 pt-4 bg-[#FAFAFA] space-y-4">

          {/* Summary stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Campaign Period",    value: `${report.startDate} → ${report.endDate}`, icon: Clock          },
              { label: "Target Accounts",    value: `${report.totalAccounts} accounts`,        icon: Building2      },
              { label: "Total Contacts",     value: report.totalContacts.toLocaleString(),     icon: Users          },
              { label: "Content Pieces",     value: `${report.contentMetrics.length} pieces`,  icon: Activity       },
            ].map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="bg-white border border-[#E2E4EA] rounded-xl px-3 py-2.5 flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-[#F5F6FA] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-[#1A7340]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#9CA3AF] font-semibold">{s.label}</p>
                    <p className="text-xs font-bold text-[#111827]">{s.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Per-content-piece table */}
          <div>
            <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wide mb-2">Per-Piece Performance</p>
            <div className="bg-white rounded-xl border border-[#E2E4EA] overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F5F6FA]">
                    {["Content Piece", "Channel", "Sent", "Open Rate", "CTR", "Reply Rate"].map(h => (
                      <th key={h} className="text-left px-4 py-2.5 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.contentMetrics.map((cm, i) => (
                    <tr key={cm.id} className={`border-t border-[#F5F6FA] ${i % 2 === 1 ? "bg-[#FAFAFA]" : ""}`}>
                      <td className="px-4 py-3">
                        <p className="text-xs font-bold text-[#111827]">{cm.label}</p>
                        {cm.subject && <p className="text-[10px] text-[#9CA3AF] truncate max-w-[180px]">{cm.subject}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#E8F5EE] text-[#1A7340]">{cm.channel}</span>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold text-[#1A7340]">{cm.sent.toLocaleString()}</td>
                      <td className="px-4 py-3"><RateBar value={cm.openRate}  color="bg-sky-400" /></td>
                      <td className="px-4 py-3"><RateBar value={cm.clickRate} color="bg-emerald-500" /></td>
                      <td className="px-4 py-3"><RateBar value={cm.replyRate} color="bg-violet-400" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Overall open rate bar */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-[#374151]">Overall Engagement</p>
              <div className="flex items-center gap-4">
                {[
                  { label: "Open",  val: report.avgOpenRate,  color: "bg-sky-400"      },
                  { label: "Click", val: report.avgClickRate, color: "bg-emerald-500"  },
                  { label: "Reply", val: report.avgReplyRate, color: "bg-violet-400"   },
                ].map(b => (
                  <div key={b.label} className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${b.color}`} />
                    <span className="text-[10px] text-[#6B7280] font-semibold">{b.label}: {b.val}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-1 h-3 rounded-full overflow-hidden bg-[#F0F1F5]">
              <div className="bg-sky-400 rounded-l-full transition-all" style={{ width: `${report.avgOpenRate}%` }} />
              <div className="bg-emerald-500 transition-all" style={{ width: `${report.avgClickRate}%` }} />
              <div className="bg-violet-400 transition-all" style={{ width: `${report.avgReplyRate}%` }} />
            </div>
          </div>

          {/* Completed badge */}
          {report.status === "completed" && (
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Campaign completed · all content pieces delivered
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Main page ─── */
export default function CampaignsPage() {
  const { campaignReports, deleteCampaignReport } = useBrand();
  const [, navigate] = useLocation();
  const [typeFilter, setTypeFilter] = useState("All");

  const campaignTypes = ["All", ...Array.from(new Set(campaignReports.map(r => r.campaignType)))];
  const filtered = typeFilter === "All"
    ? campaignReports
    : campaignReports.filter(r => r.campaignType === typeFilter);

  /* Aggregate KPIs */
  const totalSent    = campaignReports.reduce((s, r) => s + r.totalSent, 0);
  const avgOpen      = campaignReports.length ? Math.round(campaignReports.reduce((s, r) => s + r.avgOpenRate, 0) / campaignReports.length) : 0;
  const avgClick     = campaignReports.length ? Math.round(campaignReports.reduce((s, r) => s + r.avgClickRate, 0) / campaignReports.length) : 0;
  const totalReach   = campaignReports.reduce((s, r) => s + r.totalContacts, 0);

  return (
    <DashboardLayout title="Campaign Reports">
      <div className="px-6 lg:px-8 py-6 max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 bg-[#1A7340] rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-[#111827]">Campaign Reports</h1>
            </div>
            <p className="text-sm text-[#6B7280] ml-9">Performance reports for all campaigns run through the Campaign Builder.</p>
          </div>
          <button
            onClick={() => navigate("/campaign-builder")}
            className="inline-flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all hover:shadow-[0_4px_14px_rgba(26,115,64,.3)]"
          >
            <Zap className="w-4 h-4" /> New Campaign
          </button>
        </div>

        {/* KPI strip */}
        {campaignReports.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Campaigns Run",    value: String(campaignReports.length),         icon: TrendingUp, color: "text-[#1A7340]"   },
              { label: "Total Sent",       value: totalSent.toLocaleString(),             icon: Mail,       color: "text-sky-600"     },
              { label: "Avg Open Rate",    value: `${avgOpen}%`,                          icon: BarChart3,  color: "text-emerald-700" },
              { label: "Total Reach",      value: totalReach.toLocaleString(),            icon: Users,      color: "text-violet-600"  },
            ].map(k => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                  <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className={`w-4 h-4 ${k.color}`} />
                  </div>
                  <div>
                    <p className={`text-lg font-black ${k.color}`}>{k.value}</p>
                    <p className="text-[10px] font-semibold text-[#9CA3AF] leading-tight">{k.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Filter pills */}
        {campaignTypes.length > 2 && (
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {campaignTypes.map(t => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
                  typeFilter === t
                    ? "bg-[#1A7340] text-white border-[#1A7340]"
                    : "border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40 bg-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        {campaignReports.length === 0 ? (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl">
            <EmptyState onNew={() => navigate("/campaign-builder")} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl py-12 text-center">
            <p className="text-sm text-[#9CA3AF]">No campaigns match the selected filter.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(r => (
              <ReportCard
                key={r.id}
                report={r}
                onDelete={() => deleteCampaignReport(r.id)}
              />
            ))}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
