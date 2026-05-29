import { createContext, useContext, useState } from "react";

export type AssetType = "IMAGE" | "BROCHURE" | "EMAIL" | "BANNER" | "REPORT";

export type Asset = {
  id: string;
  projectId: string;
  name: string;
  type: AssetType;
  prompt: string;
  createdAt: string;
};

export type ActivityLog = {
  id: string;
  text: string;
  time: string;
  type: AssetType | "PROJECT";
};

export type Project = {
  id: string;
  companyName: string;
  name: string;
  logo: string | null;
  industry: string;
  description: string;
  targetAudience: string;
  brandColor: string;
  createdAt: string;
};

type ProjectContextType = {
  projects: Project[];
  activeProjectId: string | null;
  assets: Asset[];
  activity: ActivityLog[];
  createProject: (p: Omit<Project, "id" | "createdAt">) => Project;
  setActiveProjectId: (id: string | null) => void;
  addAssets: (items: Omit<Asset, "id" | "createdAt">[]) => void;
  addActivity: (log: Omit<ActivityLog, "id">) => void;
};

const ProjectContext = createContext<ProjectContextType>({
  projects: [],
  activeProjectId: null,
  assets: [],
  activity: [],
  createProject: () => ({ id: "", companyName: "", name: "", logo: null, industry: "", description: "", targetAudience: "", brandColor: "#1A7340", createdAt: "" }),
  setActiveProjectId: () => {},
  addAssets: () => {},
  addActivity: () => {},
});

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [activity, setActivity] = useState<ActivityLog[]>([
    { id: uid(), text: "Social campaign generated", time: "2 min ago", type: "IMAGE" },
    { id: uid(), text: "Brochure exported", time: "18 min ago", type: "BROCHURE" },
    { id: uid(), text: "Email sequence created", time: "1 hr ago", type: "EMAIL" },
  ]);

  const createProject = (data: Omit<Project, "id" | "createdAt">) => {
    const p: Project = { ...data, id: uid(), createdAt: new Date().toISOString() };
    setProjects((prev) => [...prev, p]);
    setActiveProjectId(p.id);
    setActivity((prev) => [
      { id: uid(), text: `Project "${p.name}" created`, time: "Just now", type: "PROJECT" },
      ...prev,
    ]);
    return p;
  };

  const addAssets = (items: Omit<Asset, "id" | "createdAt">[]) => {
    const now = nowLabel();
    const newAssets = items.map((a) => ({ ...a, id: uid(), createdAt: now }));
    setAssets((prev) => [...newAssets, ...prev]);
  };

  const addActivity = (log: Omit<ActivityLog, "id">) => {
    setActivity((prev) => [{ ...log, id: uid() }, ...prev.slice(0, 19)]);
  };

  return (
    <ProjectContext.Provider value={{ projects, activeProjectId, assets, activity, createProject, setActiveProjectId, addAssets, addActivity }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  return useContext(ProjectContext);
}
