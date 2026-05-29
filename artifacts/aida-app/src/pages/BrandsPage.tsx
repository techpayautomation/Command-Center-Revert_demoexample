import { useState } from "react";
import { Plus, Building2, ExternalLink, Pencil, ArrowRight, FolderKanban, Layers, Megaphone, FileText, Sparkles } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import EditBrandModal from "@/components/EditBrandModal";
import { useBrand, Brand } from "@/context/BrandContext";
import { useLocation } from "wouter";

const INDUSTRY_COLORS: Record<string, string> = {
  "Financial Services": "text-sky-600 bg-sky-50 border-sky-200",
  Technology:           "text-emerald-700 bg-emerald-50 border-emerald-200",
  Healthcare:           "text-emerald-600 bg-emerald-50 border-emerald-200",
  Manufacturing:        "text-orange-600 bg-orange-50 border-orange-200",
  Retail:               "text-amber-600 bg-amber-50 border-amber-200",
  Telecommunications:   "text-blue-600 bg-blue-50 border-blue-200",
  Insurance:            "text-indigo-600 bg-indigo-50 border-indigo-200",
  Government:           "text-gray-600 bg-gray-50 border-gray-200",
  Automotive:           "text-red-600 bg-red-50 border-red-200",
  Education:            "text-pink-600 bg-pink-50 border-pink-200",
  Other:                "text-gray-600 bg-gray-50 border-gray-200",
};

export default function BrandsPage() {
  const { brands } = useBrand();
  const [, navigate] = useLocation();

  return (
    <DashboardLayout title="All Brands">
      <div className="px-6 lg:px-8 py-6">

        {/* Header */}
        <div className="flex items-start justify-between mb-7 flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">All Brands</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              {brands.length === 0
                ? "No brands yet. Create your first brand to get started."
                : `${brands.length} brand${brands.length !== 1 ? "s" : ""} — click any card to open its workspace.`}
            </p>
          </div>
          <button
            onClick={() => navigate("/brand-lab")}
            className="flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#155E35] transition-all hover:shadow-[0_4px_14px_rgba(26,115,64,.4)] hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4" />
            New Brand
          </button>
        </div>

        {brands.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5" style={{ background: "linear-gradient(135deg,#E8F5EE,#F5F6FA)" }}>
              <Building2 className="w-9 h-9 text-[#1A7340]" />
            </div>
            <h3 className="text-base font-bold text-[#111827] mb-2">No brands yet</h3>
            <p className="text-sm text-[#6B7280] max-w-xs mb-6">
              Create your first brand workspace to organise campaigns, projects, and assets under a single identity.
            </p>
            <button
              onClick={() => navigate("/brand-lab")}
              className="inline-flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all hover:shadow-[0_4px_14px_rgba(26,115,64,.4)]"
            >
              <Sparkles className="w-4 h-4" />
              Create First Brand in Brand Lab
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {brands.map((b) => <BrandCard key={b.id} brand={b} />)}

            {/* Add brand tile */}
            <button
              onClick={() => navigate("/brand-lab")}
              className="border-2 border-dashed border-[#E2E4EA] rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#1A7340]/40 hover:bg-[#E8F5EE]/20 transition-all min-h-[260px] group"
            >
              <div className="w-12 h-12 bg-[#E8F5EE] rounded-2xl flex items-center justify-center group-hover:bg-[#1A7340] transition-colors">
                <Sparkles className="w-5 h-5 text-[#1A7340] group-hover:text-white transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-[#1A7340]">New Brand</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Open Brand Lab wizard</p>
              </div>
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function StatChip({ icon: Icon, value, label, color }: {
  icon: React.FC<{ className?: string }>; value: number; label: string; color: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${color}`}>
      <Icon className="w-3 h-3 flex-shrink-0" />
      <span className="font-black">{value}</span>
      <span className="font-medium opacity-80">{label}</span>
    </div>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const { setActiveBrandId, getBrandProjects, assets, activeCampaigns } = useBrand();
  const [, navigate] = useLocation();
  const [showEdit, setShowEdit] = useState(false);

  const projects   = getBrandProjects(brand.id);
  const brandAssets = assets.filter(a => a.brandId === brand.id);
  const campaigns  = activeCampaigns.filter(c => c.brandId === brand.id);
  const libraryFiles = brand.libraryFiles.length;

  const industryClass = INDUSTRY_COLORS[brand.industry] ?? INDUSTRY_COLORS["Other"];

  const openWorkspace = () => {
    setActiveBrandId(brand.id);
    navigate("/dashboard");
  };

  /* Derived "last active" from most recent project or asset */
  const createdDate = new Date(brand.createdAt).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <>
      {showEdit && <EditBrandModal brand={brand} onClose={() => setShowEdit(false)} />}

      <div
        className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group flex flex-col"
        onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(26,115,64,0.25)")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "#E2E4EA")}
      >
        {/* ── Top banner strip (brand colour) ── */}
        <div className="h-1.5 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${brand.brandColor}, ${brand.secondaryColor || brand.brandColor}88)` }} />

        <div className="p-5 flex flex-col gap-4 flex-1">

          {/* Brand header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="w-12 h-12 object-contain rounded-xl border border-[#E2E4EA] bg-[#F5F6FA] p-1 flex-shrink-0" />
              ) : (
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: brand.brandColor + "18", border: `1.5px solid ${brand.brandColor}30` }}>
                  <Building2 className="w-5 h-5" style={{ color: brand.brandColor }} />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111827] truncate leading-tight">{brand.name}</p>
                {brand.websiteUrl ? (
                  <a href={brand.websiteUrl.startsWith("http") ? brand.websiteUrl : `https://${brand.websiteUrl}`}
                    target="_blank" rel="noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="text-xs text-[#1A7340] flex items-center gap-0.5 hover:underline mt-0.5">
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate max-w-[120px]">{brand.websiteUrl.replace(/^https?:\/\//, "")}</span>
                  </a>
                ) : (
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Added {createdDate}</p>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowEdit(true)}
              className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-lg text-[#C4C9D4] hover:text-[#1A7340] hover:bg-[#E8F5EE] transition-colors"
              title="Edit brand"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Industry + description */}
          <div className="space-y-2">
            {brand.industry && (
              <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded border ${industryClass}`}>{brand.industry}</span>
            )}
            {brand.description && (
              <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">{brand.description}</p>
            )}
          </div>

          {/* ── Stat chips ── */}
          <div className="flex flex-wrap gap-2">
            <StatChip
              icon={Megaphone}
              value={campaigns.length}
              label={campaigns.length === 1 ? "campaign" : "campaigns"}
              color="text-emerald-700 bg-emerald-50 border-violet-100"
            />
            <StatChip
              icon={FolderKanban}
              value={projects.length}
              label={projects.length === 1 ? "project" : "projects"}
              color="text-sky-600 bg-sky-50 border-sky-100"
            />
            <StatChip
              icon={Layers}
              value={brandAssets.length}
              label={brandAssets.length === 1 ? "asset" : "assets"}
              color="text-emerald-600 bg-emerald-50 border-emerald-100"
            />
            <StatChip
              icon={FileText}
              value={libraryFiles}
              label={libraryFiles === 1 ? "file" : "files"}
              color="text-amber-600 bg-amber-50 border-amber-100"
            />
          </div>

          {/* Colour swatches */}
          <div className="flex items-center gap-2">
            {[brand.brandColor, brand.secondaryColor].filter(Boolean).map((c, i) => (
              <div key={i} className="w-4 h-4 rounded-full border-2 border-white shadow-sm flex-shrink-0" style={{ backgroundColor: c }} />
            ))}
            <span className="text-[10px] font-mono text-[#C4C9D4] ml-0.5">{brand.brandColor}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-3 border-t border-[#F5F6FA] mt-auto">
            <button
              onClick={openWorkspace}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#1A7340] px-3 py-2.5 rounded-xl hover:bg-[#155E35] transition-all hover:shadow-md"
            >
              Open Brand
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => setShowEdit(true)}
              className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] px-3 py-2.5 rounded-xl hover:border-[#1A7340]/30 hover:text-[#1A7340] hover:bg-[#E8F5EE]/30 transition-all"
            >
              <Pencil className="w-3 h-3" />
              Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
