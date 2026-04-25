import { useState, useEffect } from "react";
import { FolderOpen, ChevronLeft, Clock } from "lucide-react";
import { useBrand, Brand, Project } from "@/context/BrandContext";
import BrandLibraryTab from "./BrandLibraryTab";
import ProjectWorkspace from "./ProjectWorkspace";
import CapabilityGrid, { Capability } from "./CapabilityGrid";
import CapabilityIframe from "./CapabilityIframe";

type ProjectView = "grid" | "iframe" | "workspace" | "library";

interface StoredCapability {
  capabilityId: string;
  capabilityTitle: string;
  iframeURL: string;
  projectName: string;
  timestamp: number;
}

interface Props { brand: Brand; }

const getStorageKey = (brandId: string) => `aida-capability-map-${brandId}`;

function loadCapabilityMap(brandId: string): Record<string, StoredCapability> {
  try {
    const raw = localStorage.getItem(getStorageKey(brandId));
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveCapabilityMap(brandId: string, map: Record<string, StoredCapability>) {
  try { localStorage.setItem(getStorageKey(brandId), JSON.stringify(map)); } catch {}
}

export default function BrandWorkspace({ brand }: Props) {
  const { brandProjects, activeProjectId, setActiveProjectId, createProject } = useBrand();

  const [projectView, setProjectView] = useState<ProjectView>("grid");
  const [activeCapability, setActiveCapability] = useState<Capability | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Persist capability per project using localStorage
  const [capabilityMap, setCapabilityMap] = useState<Record<string, StoredCapability>>(
    () => loadCapabilityMap(brand.id)
  );

  useEffect(() => {
    saveCapabilityMap(brand.id, capabilityMap);
  }, [brand.id, capabilityMap]);

  const activeProject = brandProjects.find((p) => p.id === activeProjectId) ?? null;

  const storeCapability = (projectId: string, capability: Capability) => {
    const entry: StoredCapability = {
      capabilityId: capability.id,
      capabilityTitle: capability.title,
      iframeURL: capability.iframeURL,
      projectName: capability.projectName,
      timestamp: Date.now(),
    };
    setCapabilityMap((prev) => ({ ...prev, [projectId]: entry }));
  };

  const handleCapabilitySelect = (capability: Capability) => {
    const project = createProject({
      brandId: brand.id,
      name: capability.projectName,
      objective: capability.description,
      targetAudience: "",
      channels: [],
      startDate: "",
      endDate: "",
    });
    storeCapability(project.id, capability);
    setActiveProjectId(project.id);
    setActiveCapability(capability);
    setProjectView("iframe");
  };

  const handleSelectProject = (project: Project) => {
    setActiveProjectId(project.id);
    const stored = capabilityMap[project.id];
    if (stored) {
      // Rebuild minimal Capability object from stored data to reopen iframe
      const capabilityStub: Capability = {
        id: stored.capabilityId,
        emoji: capabilityEmojiFor(stored.capabilityId),
        title: stored.capabilityTitle,
        projectName: stored.projectName,
        description: project.objective ?? "",
        gradient: "",
        glow: "",
        iframeURL: stored.iframeURL,
      };
      setActiveCapability(capabilityStub);
      setProjectView("iframe");
    } else {
      setActiveCapability(null);
      setProjectView("workspace");
    }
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

  // Sort projects most recent first for history display
  const sortedProjects = [...brandProjects].sort((a, b) => {
    const ta = capabilityMap[a.id]?.timestamp ?? 0;
    const tb = capabilityMap[b.id]?.timestamp ?? 0;
    return tb - ta;
  });

  return (
    <div className="flex h-full gap-3">
      {/* ── History panel ── */}
      <div
        className="flex-shrink-0 flex flex-col bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden transition-all duration-300"
        style={{ width: historyOpen ? "200px" : "44px" }}
      >
        {/* Toggle */}
        <button
          onClick={() => setHistoryOpen((v) => !v)}
          title={historyOpen ? "Collapse history" : "Project history"}
          className="flex items-center gap-2.5 px-3 py-3.5 text-[#9CA3AF] hover:text-[#6B4EFF] hover:bg-[#F5F6FA] transition-colors flex-shrink-0 w-full"
        >
          {historyOpen ? (
            <>
              <ChevronLeft className="w-4 h-4 flex-shrink-0 text-[#6B4EFF]" />
              <span className="text-xs font-semibold text-[#374151] whitespace-nowrap">History</span>
            </>
          ) : (
            <Clock className="w-4 h-4 flex-shrink-0" />
          )}
        </button>

        {/* Project history list */}
        {historyOpen && (
          <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
            {sortedProjects.length === 0 ? (
              <p className="text-[10px] text-[#C4C9D4] px-2 py-2 leading-relaxed">
                No projects yet. Click a capability to begin.
              </p>
            ) : (
              sortedProjects.map((p) => {
                const stored = capabilityMap[p.id];
                const isCurrentIframe = projectView === "iframe" && activeProjectId === p.id;
                const isCurrentWorkspace = projectView === "workspace" && activeProjectId === p.id;
                const isActive = isCurrentIframe || isCurrentWorkspace;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleSelectProject(p)}
                    className="w-full text-left px-2.5 py-2.5 rounded-xl transition-all"
                    style={isActive
                      ? { background: "#EEE9FF", color: "#6B4EFF" }
                      : { color: "#6B7280" }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <div className="flex items-start gap-2">
                      <FolderOpen className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold truncate leading-tight">{p.name}</p>
                        {stored && (
                          <p className="text-[10px] text-[#9CA3AF] mt-0.5 truncate">{stored.capabilityTitle}</p>
                        )}
                      </div>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 mt-1" />}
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
              projectId={activeProjectId ?? ""}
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

function capabilityEmojiFor(id: string): string {
  const map: Record<string, string> = {
    video: "🎬", social: "📱", content: "📄",
    playbook: "📢", event: "🎟", website: "🌐",
    abm: "🎯", aeo: "🔍", mdf: "💰",
  };
  return map[id] ?? "📁";
}
