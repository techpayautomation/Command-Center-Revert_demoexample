import { useState } from "react";
import { Image, Mail, FileText, Video, FolderOpen, Download } from "lucide-react";
import { useBrand, Asset } from "@/context/BrandContext";

type Folder = "All" | "Images" | "Videos" | "Brochures" | "Emails" | "Reference Files";
const FOLDERS: Folder[] = ["All", "Images", "Videos", "Brochures", "Emails", "Reference Files"];

const FOLDER_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Images: Image, Videos: Video, Brochures: FileText, Emails: Mail, "Reference Files": FolderOpen,
};

const TYPE_COLORS: Record<string, string> = {
  IMAGE: "text-emerald-700 bg-emerald-50 border-emerald-200",
  BANNER: "text-sky-600 bg-sky-50 border-sky-200",
  EMAIL: "text-emerald-600 bg-emerald-50 border-emerald-200",
  BROCHURE: "text-amber-600 bg-amber-50 border-amber-200",
  VIDEO: "text-pink-600 bg-pink-50 border-pink-200",
  REPORT: "text-orange-600 bg-orange-50 border-orange-200",
};

interface Props { projectId: string; }

export default function ProjectAssetsTab({ projectId }: Props) {
  const { getProjectAssets } = useBrand();
  const assets = getProjectAssets(projectId);
  const [active, setActive] = useState<Folder>("All");

  const filtered = active === "All" ? assets : assets.filter((a) => a.folder === active);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Folder pills */}
      <div className="flex-shrink-0 flex gap-2 px-4 py-3 border-b border-[#F5F6FA] overflow-x-auto">
        {FOLDERS.map((f) => {
          const count = f === "All" ? assets.length : assets.filter((a) => a.folder === f).length;
          const isActive = active === f;
          const Icon = FOLDER_ICONS[f];
          return (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap transition-all"
              style={isActive
                ? { background: "#E8F5EE", color: "#1A7340", borderColor: "rgba(26,115,64,0.3)" }
                : { background: "#F5F6FA", color: "#6B7280", borderColor: "#E2E4EA" }}
            >
              {Icon && <Icon className="w-3 h-3" />}
              {f}
              {count > 0 && (
                <span className="text-[10px] px-1.5 py-0 rounded-full" style={isActive ? { background: "#1A7340", color: "#fff" } : { background: "#E2E4EA", color: "#9CA3AF" }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Asset grid */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-16 text-center">
            <div className="w-14 h-14 bg-[#F5F6FA] rounded-2xl flex items-center justify-center mb-3">
              <FolderOpen className="w-6 h-6 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#374151]">No assets yet</p>
            <p className="text-xs text-[#9CA3AF] mt-1">Generate content in the Campaign Builder to see assets here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((asset) => <AssetCard key={asset.id} asset={asset} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function AssetCard({ asset }: { asset: Asset }) {
  const colorClass = TYPE_COLORS[asset.type] ?? "text-gray-600 bg-gray-50 border-gray-200";

  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group">
      {/* Thumbnail */}
      <div className="h-28 bg-gradient-to-br from-[#E8F5EE] to-[#F5F6FA] flex items-center justify-center overflow-hidden relative">
        {asset.imageUrl ? (
          <img src={asset.imageUrl} alt={asset.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center">
            <FileText className="w-5 h-5 text-[#1A7340]" />
          </div>
        )}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {asset.imageUrl && (
            <a href={asset.imageUrl} download target="_blank" rel="noreferrer"
              className="w-7 h-7 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-[#E8F5EE] transition-colors">
              <Download className="w-3.5 h-3.5 text-[#1A7340]" />
            </a>
          )}
        </div>
      </div>
      {/* Meta */}
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-[#111827] truncate mb-1">{asset.name}</p>
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${colorClass}`}>{asset.type}</span>
          <span className="text-[10px] text-[#9CA3AF]">{asset.createdAt}</span>
        </div>
      </div>
    </div>
  );
}
