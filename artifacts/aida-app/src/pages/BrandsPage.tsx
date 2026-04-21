import { useState } from "react";
import { Plus, Building2, ExternalLink, Pencil, ArrowRight, FolderKanban } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import CreateBrandModal from "@/components/CreateBrandModal";
import EditBrandModal from "@/components/EditBrandModal";
import { useBrand, Brand } from "@/context/BrandContext";
import { useLocation } from "wouter";

const INDUSTRY_COLORS: Record<string, string> = {
  Technology:    "text-violet-600 bg-violet-50 border-violet-200",
  Healthcare:    "text-emerald-600 bg-emerald-50 border-emerald-200",
  Finance:       "text-sky-600 bg-sky-50 border-sky-200",
  Retail:        "text-amber-600 bg-amber-50 border-amber-200",
  Manufacturing: "text-orange-600 bg-orange-50 border-orange-200",
  Education:     "text-pink-600 bg-pink-50 border-pink-200",
  Other:         "text-gray-600 bg-gray-50 border-gray-200",
};

export default function BrandsPage() {
  const { brands } = useBrand();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <>
      {showCreate && <CreateBrandModal onClose={() => setShowCreate(false)} />}

      <DashboardLayout title="Brands">
        <div className="px-6 lg:px-8 py-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-7">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">All Brands</h2>
              <p className="text-sm text-[#6B7280] mt-0.5">
                {brands.length === 0
                  ? "No brands yet. Create your first to get started."
                  : `${brands.length} brand${brands.length !== 1 ? "s" : ""} — click to open workspace.`}
              </p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              Create Brand
            </button>
          </div>

          {brands.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5" style={{ background: "linear-gradient(135deg,#EEE9FF,#F5F6FA)" }}>
                <Building2 className="w-9 h-9 text-[#6B4EFF]" />
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-2">No brands yet</h3>
              <p className="text-sm text-[#6B7280] max-w-xs mb-6">Create your first brand workspace to organise projects, campaigns, and assets.</p>
              <button
                onClick={() => setShowCreate(true)}
                className="inline-flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)]"
              >
                <Plus className="w-4 h-4" />
                Create First Brand
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {brands.map((b) => <BrandCard key={b.id} brand={b} />)}

              <button
                onClick={() => setShowCreate(true)}
                className="border-2 border-dashed border-[#E2E4EA] rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/20 transition-all min-h-[200px] group"
              >
                <div className="w-11 h-11 bg-[#EEE9FF] rounded-xl flex items-center justify-center group-hover:bg-[#6B4EFF] transition-colors">
                  <Plus className="w-5 h-5 text-[#6B4EFF] group-hover:text-white transition-colors" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-[#6B4EFF]">New Brand</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Add another workspace</p>
                </div>
              </button>
            </div>
          )}
        </div>
      </DashboardLayout>
    </>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const { setActiveBrandId, getBrandProjects } = useBrand();
  const [, navigate] = useLocation();
  const [showEdit, setShowEdit] = useState(false);
  const projectCount = getBrandProjects(brand.id).length;
  const industryClass = INDUSTRY_COLORS[brand.industry] ?? INDUSTRY_COLORS["Other"];

  const openWorkspace = () => {
    setActiveBrandId(brand.id);
    navigate("/dashboard");
  };

  return (
    <>
      {showEdit && <EditBrandModal brand={brand} onClose={() => setShowEdit(false)} />}
      <div
        className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm transition-all duration-250 hover:-translate-y-0.5 hover:shadow-md group flex flex-col gap-4"
        style={{ borderColor: "#E2E4EA" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(107,78,255,0.2)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#E2E4EA"; }}
      >
        {/* Top row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {brand.logo ? (
              <img src={brand.logo} alt={brand.name} className="w-12 h-12 object-contain rounded-xl border border-[#E2E4EA] bg-white" />
            ) : (
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: brand.brandColor + "22", border: `1px solid ${brand.brandColor}33` }}>
                <Building2 className="w-5 h-5" style={{ color: brand.brandColor }} />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#111827] truncate">{brand.name}</p>
              {brand.websiteUrl && (
                <a href={brand.websiteUrl} target="_blank" rel="noreferrer" className="text-xs text-[#6B4EFF] flex items-center gap-0.5 hover:underline mt-0.5">
                  <ExternalLink className="w-3 h-3" />
                  <span className="truncate max-w-[100px]">{brand.websiteUrl.replace(/^https?:\/\//, "")}</span>
                </a>
              )}
            </div>
          </div>

          <button
            onClick={() => setShowEdit(true)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-[#C4C9D4] hover:text-[#6B4EFF] hover:bg-[#EEE9FF] transition-colors flex-shrink-0"
            title="Edit Brand"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {brand.industry && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${industryClass}`}>{brand.industry}</span>
          )}
          <div className="flex items-center gap-1 text-xs text-[#6B7280]">
            <FolderKanban className="w-3 h-3" />
            <span className="font-semibold text-[#374151]">{projectCount}</span>
            <span>{projectCount === 1 ? "project" : "projects"}</span>
          </div>
        </div>

        {/* Description */}
        {brand.description && (
          <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">{brand.description}</p>
        )}

        {/* Color swatches */}
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.brandColor }} title="Primary" />
          {brand.secondaryColor && (
            <div className="w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.secondaryColor }} title="Secondary" />
          )}
          <span className="text-[10px] font-mono text-[#9CA3AF] ml-0.5">{brand.brandColor}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1 border-t border-[#F5F6FA] mt-auto">
          <button
            onClick={openWorkspace}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#6B4EFF] px-3 py-2 rounded-lg hover:bg-[#5a3de8] transition-all hover:shadow-md"
          >
            Open Brand
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setShowEdit(true)}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#6B7280] border border-[#E2E4EA] px-3 py-2 rounded-lg hover:border-[#6B4EFF]/30 hover:text-[#6B4EFF] hover:bg-[#EEE9FF]/30 transition-all"
          >
            <Pencil className="w-3 h-3" />
            Edit
          </button>
        </div>
      </div>
    </>
  );
}
