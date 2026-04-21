import { useState } from "react";
import { Plus, Building2, ChevronDown, CheckCircle2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import CreateBrandModal from "@/components/CreateBrandModal";
import BrandWorkspace from "@/components/BrandWorkspace";
import { useBrand } from "@/context/BrandContext";
import { useUser } from "@/context/UserContext";

export default function CommandCenter() {
  const { brands, activeBrandId, setActiveBrandId, activeBrand } = useBrand();
  const { user } = useUser();
  const [showCreateBrand, setShowCreateBrand] = useState(false);
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <>
      {showCreateBrand && <CreateBrandModal onClose={() => setShowCreateBrand(false)} />}

      <DashboardLayout title="Command Center">
        <div className="flex flex-col h-full px-6 lg:px-8 py-5 min-h-0">
          {/* Top header */}
          <div className="flex-shrink-0 flex items-start justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">
                Welcome back, {firstName}
              </h2>
              <p className="text-sm text-[#6B7280] mt-0.5">
                {brands.length === 0
                  ? "Create your first brand to start building campaigns."
                  : "Select a brand workspace to continue."}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Brand selector dropdown */}
              {brands.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowBrandDropdown((v) => !v)}
                    className="flex items-center gap-2 bg-white border border-[#E2E4EA] text-sm font-semibold text-[#374151] px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 transition-all shadow-sm"
                  >
                    {activeBrand?.logo ? (
                      <img src={activeBrand.logo} alt={activeBrand.name} className="w-5 h-5 object-contain rounded" />
                    ) : (
                      <Building2 className="w-4 h-4 text-[#6B4EFF]" />
                    )}
                    <span className="max-w-[140px] truncate">{activeBrand?.name ?? "Select Brand"}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  </button>

                  {showBrandDropdown && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setShowBrandDropdown(false)} />
                      <div className="absolute top-full right-0 mt-1.5 w-56 bg-white border border-[#E2E4EA] rounded-2xl shadow-xl z-40 overflow-hidden">
                        {brands.map((b) => (
                          <button
                            key={b.id}
                            onClick={() => { setActiveBrandId(b.id); setShowBrandDropdown(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F6FA] transition-colors text-left"
                          >
                            {b.logo ? (
                              <img src={b.logo} alt={b.name} className="w-7 h-7 object-contain rounded-lg border border-[#E2E4EA]" />
                            ) : (
                              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: b.brandColor + "22" }}>
                                <Building2 className="w-3.5 h-3.5" style={{ color: b.brandColor }} />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#111827] truncate">{b.name}</p>
                              {b.industry && <p className="text-[10px] text-[#9CA3AF] truncate">{b.industry}</p>}
                            </div>
                            {b.id === activeBrandId && <CheckCircle2 className="w-3.5 h-3.5 text-[#6B4EFF] flex-shrink-0 ml-auto" />}
                          </button>
                        ))}
                        <div className="border-t border-[#F5F6FA] p-2">
                          <button
                            onClick={() => { setShowBrandDropdown(false); setShowCreateBrand(true); }}
                            className="w-full flex items-center gap-2 text-xs font-semibold text-[#6B4EFF] px-3 py-2 rounded-xl hover:bg-[#EEE9FF] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Create New Brand
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Primary create brand button */}
              <button
                onClick={() => setShowCreateBrand(true)}
                className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                Create Brand
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 min-h-0">
            {brands.length === 0 ? (
              /* Empty state */
              <div className="h-full flex flex-col items-center justify-center text-center pb-16">
                <div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center mb-5"
                  style={{ background: "linear-gradient(135deg,#EEE9FF,#F5F6FA)" }}
                >
                  <Building2 className="w-11 h-11 text-[#6B4EFF]" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-2">No brands created yet</h3>
                <p className="text-sm text-[#6B7280] max-w-sm mb-6">
                  Create your first brand to begin building projects, campaigns, and AI-generated marketing assets.
                </p>
                <button
                  onClick={() => setShowCreateBrand(true)}
                  className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)]"
                >
                  <Plus className="w-4 h-4" />
                  Create First Brand
                </button>

                {/* Workflow hint */}
                <div className="mt-10 flex items-center gap-3 text-xs text-[#9CA3AF]">
                  {["Create Brand", "Create Project", "Campaign Builder", "Project Assets"].map((step, i, arr) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full border border-[#E2E4EA] flex items-center justify-center text-[10px] font-bold text-[#C4C9D4]">{i + 1}</span>
                        <span>{step}</span>
                      </div>
                      {i < arr.length - 1 && <span className="text-[#E2E4EA]">→</span>}
                    </div>
                  ))}
                </div>
              </div>
            ) : activeBrand ? (
              <BrandWorkspace brand={activeBrand} />
            ) : (
              /* Brands exist but none selected */
              <div className="h-full flex flex-col items-center justify-center text-center pb-16">
                <div className="w-16 h-16 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mb-4">
                  <Building2 className="w-7 h-7 text-[#6B4EFF]" />
                </div>
                <h3 className="text-sm font-bold text-[#111827] mb-2">Select a brand to continue</h3>
                <p className="text-xs text-[#6B7280] mb-4">Use the Brand Selector above to open a workspace.</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {brands.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setActiveBrandId(b.id)}
                      className="flex items-center gap-2 bg-white border border-[#E2E4EA] text-sm font-semibold text-[#374151] px-4 py-2.5 rounded-xl hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/30 transition-all shadow-sm"
                    >
                      {b.logo ? (
                        <img src={b.logo} alt={b.name} className="w-5 h-5 object-contain rounded" />
                      ) : (
                        <Building2 className="w-4 h-4" style={{ color: b.brandColor }} />
                      )}
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
