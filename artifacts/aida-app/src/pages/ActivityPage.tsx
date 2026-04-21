import { Building2, FolderKanban, Image, Mail, FileText, BarChart3, Zap } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

const TYPE_ICON: Record<string, React.FC<{ className?: string }>> = {
  BRAND: Building2,
  PROJECT: FolderKanban,
  IMAGE: Image,
  BANNER: Image,
  EMAIL: Mail,
  BROCHURE: FileText,
  VIDEO: BarChart3,
  REPORT: FileText,
};

const TYPE_COLOR: Record<string, string> = {
  BRAND:    "text-violet-600 bg-violet-50",
  PROJECT:  "text-sky-600 bg-sky-50",
  IMAGE:    "text-pink-600 bg-pink-50",
  BANNER:   "text-amber-600 bg-amber-50",
  EMAIL:    "text-emerald-600 bg-emerald-50",
  BROCHURE: "text-orange-600 bg-orange-50",
  VIDEO:    "text-purple-600 bg-purple-50",
  REPORT:   "text-gray-600 bg-gray-50",
};

export default function ActivityPage() {
  const { activity } = useBrand();

  return (
    <DashboardLayout title="Activity">
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Activity Feed</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              All actions across your brands and projects.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] bg-white border border-[#E2E4EA] rounded-xl px-3 py-2 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-[#6B4EFF]" />
            {activity.length} events
          </div>
        </div>

        {activity.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mb-4">
              <Zap className="w-7 h-7 text-[#6B4EFF]" />
            </div>
            <h3 className="text-sm font-bold text-[#111827] mb-1">No activity yet</h3>
            <p className="text-xs text-[#6B7280]">Create a brand and start generating content to see activity here.</p>
          </div>
        ) : (
          <div className="space-y-2 max-w-2xl">
            {activity.map((log, i) => {
              const Icon = TYPE_ICON[log.type] ?? Zap;
              const colorClass = TYPE_COLOR[log.type] ?? "text-gray-600 bg-gray-50";
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-4 bg-white border border-[#E2E4EA] rounded-2xl px-5 py-3.5 shadow-sm hover:border-[#6B4EFF]/20 transition-all"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#111827] leading-tight">{log.text}</p>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-[#9CA3AF]">
                      {log.brandName && <span className="text-[#6B4EFF] font-medium">{log.brandName}</span>}
                      {log.brandName && log.projectName && <span>→</span>}
                      {log.projectName && <span>{log.projectName}</span>}
                    </div>
                  </div>
                  <span className="text-xs text-[#C4C9D4] flex-shrink-0 mt-0.5">{log.time}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
