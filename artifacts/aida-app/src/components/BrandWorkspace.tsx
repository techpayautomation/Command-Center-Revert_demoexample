import { useState } from "react";
import { FolderOpen, ChevronLeft, Building2 } from "lucide-react";
import { useBrand, Brand, Project } from "@/context/BrandContext";
import BrandLibraryTab from "./BrandLibraryTab";
import ProjectWorkspace from "./ProjectWorkspace";
import CapabilityGrid, { Capability } from "./CapabilityGrid";
import CapabilityIframe from "./CapabilityIframe";

type ProjectView = "grid" | "iframe" | "workspace" | "library";

interface Props { brand: Brand; }

export default function BrandWorkspace({ brand }: Props) {
  const { brandProjects, activeProjectId, setActiveProjectId, getProjectAssets, createProject } = useBrand();
  const [projectView, setProjectView] = useState<ProjectView>("grid");
  const [activeCapability, setActiveCapability] = useState<Capability | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const activeProject = brandProjects.find((p) => p.id === activeProjectId) ?? null;

  const handleCapabilitySelect = (capability: Capability) => {
    createProject({
      brandId: brand.id,
      name: capability.projectName,
      objective: capability.description,
      targetAudience: "",
      channels: [],
      startDate: "",
      endDate: "",
    });
    setActiveCapability(capability);
    setProjectView("iframe");
  };

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    setProjectView("workspace");
    setActiveCapability(null);
    setHistoryOpen(false);
  };

  const handleIframeBack = () => {
    setProjectView("grid");
    setActiveCapability(null);
    setActiveProjectId(null);
  };

  const handleIframeClose = () => {
    setProjectView("grid");
    setActiveCapability(null);
  };

  const mainView: ProjectView =
    projectView === "workspace" && activeProject ? "workspace" :
    projectView === "iframe" && activeCapability ? "iframe" :
    projectView === "library" ? "library" :
    "grid";

  return (
    <div className="flex h-full gap-3">
      {/* ── Collapsed / expanded history panel ── */}
      <div
        className="flex-shrink-0 flex flex-col bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden transition-all duration-300"
        style={{ width: historyOpen ? "200px" : "44px" }}
      >
        {/* Toggle button */}
        <button
          onClick={() => setHistoryOpen((v) => !v)}
          title={historyOpen ? "Collapse history" : "Project history"}
          className="flex items-center gap-2.5 px-3 py-3.5 text-[#9CA3AF] hover:text-[#6B4EFF] hover:bg-[#F5F6FA] transition-colors flex-shrink-0 w-full"
        >
          {historyOpen ? (
            <>
              <ChevronLeft className="w-4 h-4 flex-shrink-0 text-[#6B4EFF]" />
              <span className="text-xs font-semibold text-[#374151] whitespace-nowrap overflow-hidden">History</span>
            </>
          ) : (
            <FolderOpen className="w-4 h-4 flex-shrink-0" />
          )}
        </button>

        {/* Project list */}
        {historyOpen && (
          <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
            {brandProjects.length === 0 ? (
              <p className="text-[10px] text-[#C4C9D4] px-2 py-2 leading-relaxed">
                No projects yet. Click a capability block to begin.
              </p>
            ) : (
              brandProjects.map((p) => {
                const isActive = p.id === activeProjectId && mainView === "workspace";
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSelectProject(p.id)}
                    className="w-full text-left px-2.5 py-2 rounded-xl transition-all"
                    style={isActive
                      ? { background: "#EEE9FF", color: "#6B4EFF" }
                      : { color: "#6B7280" }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-3 h-3 flex-shrink-0" />
                      <span className="text-[11px] font-semibold truncate">{p.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 ml-auto" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 min-w-0 h-full">
        {mainView === "grid" && (
          <div className="h-full bg-white rounded-2xl border border-[#E2E4EA] overflow-hidden shadow-sm page-enter">
            <CapabilityGrid onSelect={handleCapabilitySelect} />
          </div>
        )}

        {mainView === "iframe" && activeCapability && (
          <div className="h-full page-enter">
            <CapabilityIframe
              capability={activeCapability}
              brandName={brand.name}
              brandLogo={brand.logo}
              brandColor={brand.brandColor}
              projectName={activeCapability.projectName}
              onBack={handleIframeBack}
              onClose={handleIframeClose}
            />
          </div>
        )}

        {mainView === "workspace" && activeProject && (
          <ProjectWorkspace project={activeProject} />
        )}

        {mainView === "library" && (
          <div className="h-full bg-white rounded-2xl border border-[#E2E4EA] overflow-hidden shadow-sm">
            <BrandLibraryTab brand={brand} />
          </div>
        )}
      </div>
    </div>
  );
}
