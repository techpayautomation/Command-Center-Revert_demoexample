import { useState } from "react";
import { Download, Image, Mail, Bookmark, Video, Filter } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

type AssetType = "All" | "Images" | "Brochures" | "Emails" | "Videos";

const assets = [
  { type: "Images", label: "LinkedIn Product Launch Banner", date: "Apr 19", color: "bg-violet-50 text-violet-400", icon: Image, size: "1200×627" },
  { type: "Brochures", label: "AI Solutions Brochure — 2 Page", date: "Apr 18", color: "bg-emerald-50 text-emerald-400", icon: Bookmark, size: "A4" },
  { type: "Emails", label: "Webinar Promo — Email 1", date: "Apr 17", color: "bg-amber-50 text-amber-400", icon: Mail, size: "600px" },
  { type: "Images", label: "Instagram Story — Webinar Announcement", date: "Apr 16", color: "bg-pink-50 text-pink-400", icon: Image, size: "1080×1920" },
  { type: "Emails", label: "AI Summit Follow-Up Email", date: "Apr 15", color: "bg-amber-50 text-amber-400", icon: Mail, size: "600px" },
  { type: "Brochures", label: "Partner Co-Branded Brochure", date: "Apr 13", color: "bg-emerald-50 text-emerald-400", icon: Bookmark, size: "A4" },
  { type: "Videos", label: "Product Demo Video Script", date: "Apr 12", color: "bg-sky-50 text-sky-400", icon: Video, size: "16:9" },
  { type: "Images", label: "Twitter Header — Brand Refresh", date: "Apr 11", color: "bg-violet-50 text-violet-400", icon: Image, size: "1500×500" },
];

const filterOptions: AssetType[] = ["All", "Images", "Brochures", "Emails", "Videos"];

export default function AssetsPage() {
  const [filter, setFilter] = useState<AssetType>("All");

  const filtered = filter === "All" ? assets : assets.filter((a) => a.type === filter);

  return (
    <DashboardLayout title="Assets">
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Generated Assets</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">All your AI-created content, ready to download.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <Filter className="w-4 h-4" />
            <span>{filtered.length} assets</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              data-testid={`asset-filter-${opt.toLowerCase()}`}
              className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${
                filter === opt
                  ? "bg-[#EEE9FF] text-[#6B4EFF]"
                  : "bg-white border border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/30"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((asset, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E4EA] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              data-testid={`asset-card-${idx}`}
            >
              <div className={`h-32 flex flex-col items-center justify-center gap-2 ${asset.color}`}>
                <asset.icon className="w-10 h-10 opacity-50" />
                <span className="text-xs font-bold opacity-40 uppercase tracking-widest">{asset.type}</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-[#374151] leading-snug mb-1">{asset.label}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">{asset.date}</p>
                    <p className="text-xs text-[#C4C9D4]">{asset.size}</p>
                  </div>
                  <button
                    className="w-7 h-7 bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#EEE9FF] hover:border-[#6B4EFF]/30"
                    data-testid={`download-asset-${idx}`}
                  >
                    <Download className="w-3.5 h-3.5 text-[#6B4EFF]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
