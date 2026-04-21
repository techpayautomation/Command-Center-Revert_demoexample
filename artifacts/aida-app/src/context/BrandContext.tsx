import { createContext, useContext, useState, ReactNode } from "react";

export type AssetType = "IMAGE" | "BROCHURE" | "EMAIL" | "BANNER" | "VIDEO" | "REPORT";

export type LibraryFile = {
  id: string;
  name: string;
  folder: "Logos" | "Brand Files" | "Guidelines" | "Reference Assets";
  url: string;
  uploadedAt: string;
  fileType: string;
};

export type Brand = {
  id: string;
  name: string;
  logo: string | null;
  industry: string;
  description: string;
  brandColor: string;
  websiteUrl: string;
  createdAt: string;
  libraryFiles: LibraryFile[];
};

export type Project = {
  id: string;
  brandId: string;
  name: string;
  objective: string;
  targetAudience: string;
  channels: string[];
  startDate: string;
  endDate: string;
  createdAt: string;
};

export type Asset = {
  id: string;
  brandId: string;
  projectId: string;
  name: string;
  type: AssetType;
  prompt: string;
  imageUrl?: string;
  folder: "Images" | "Videos" | "Brochures" | "Emails" | "Reference Files";
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "ai";
  content: string;
  imageUrl?: string;
  assetName?: string;
  assetType?: AssetType;
  timestamp: string;
};

export type ActivityLog = {
  id: string;
  text: string;
  brandName?: string;
  projectName?: string;
  type: "BRAND" | "PROJECT" | AssetType;
  time: string;
};

type BrandContextType = {
  brands: Brand[];
  activeBrandId: string | null;
  projects: Project[];
  activeProjectId: string | null;
  assets: Asset[];
  messages: Record<string, ChatMessage[]>;
  activity: ActivityLog[];
  activeBrand: Brand | null;
  activeProject: Project | null;
  brandProjects: Project[];
  createBrand: (data: Omit<Brand, "id" | "createdAt" | "libraryFiles">) => Brand;
  setActiveBrandId: (id: string | null) => void;
  createProject: (data: Omit<Project, "id" | "createdAt">) => Project;
  setActiveProjectId: (id: string | null) => void;
  addAsset: (asset: Omit<Asset, "id" | "createdAt">) => Asset;
  addMessage: (projectId: string, msg: Omit<ChatMessage, "id">) => void;
  addLibraryFile: (brandId: string, file: Omit<LibraryFile, "id" | "uploadedAt">) => void;
  addActivity: (log: Omit<ActivityLog, "id">) => void;
  getProjectAssets: (projectId: string) => Asset[];
  getProjectMessages: (projectId: string) => ChatMessage[];
};

const Ctx = createContext<BrandContextType>(null!);

function uid() { return Math.random().toString(36).slice(2, 10); }
function nowIso() { return new Date().toISOString(); }
function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [activeBrandId, setActiveBrandId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({});
  const [activity, setActivity] = useState<ActivityLog[]>([]);

  const activeBrand = brands.find((b) => b.id === activeBrandId) ?? null;
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;
  const brandProjects = projects.filter((p) => p.brandId === activeBrandId);

  const log = (entry: Omit<ActivityLog, "id">) => {
    setActivity((prev) => [{ ...entry, id: uid() }, ...prev.slice(0, 49)]);
  };

  const createBrand = (data: Omit<Brand, "id" | "createdAt" | "libraryFiles">) => {
    const logoFile: LibraryFile[] = data.logo
      ? [{ id: uid(), name: `${data.name} Logo`, folder: "Logos", url: data.logo, uploadedAt: nowLabel(), fileType: "image" }]
      : [];
    const brand: Brand = { ...data, id: uid(), createdAt: nowIso(), libraryFiles: logoFile };
    setBrands((prev) => [...prev, brand]);
    setActiveBrandId(brand.id);
    log({ text: `Brand "${brand.name}" created`, brandName: brand.name, type: "BRAND", time: "Just now" });
    return brand;
  };

  const createProject = (data: Omit<Project, "id" | "createdAt">) => {
    const project: Project = { ...data, id: uid(), createdAt: nowIso() };
    setProjects((prev) => [...prev, project]);
    setActiveProjectId(project.id);
    log({ text: `Project "${project.name}" created`, brandName: activeBrand?.name, projectName: project.name, type: "PROJECT", time: "Just now" });
    return project;
  };

  const addAsset = (data: Omit<Asset, "id" | "createdAt">) => {
    const asset: Asset = { ...data, id: uid(), createdAt: nowLabel() };
    setAssets((prev) => [asset, ...prev]);
    log({ text: `${data.type} generated — ${data.name}`, brandName: activeBrand?.name, projectName: activeProject?.name, type: data.type, time: "Just now" });
    return asset;
  };

  const addMessage = (projectId: string, msg: Omit<ChatMessage, "id">) => {
    setMessages((prev) => ({
      ...prev,
      [projectId]: [{ ...msg, id: uid() }, ...(prev[projectId] ?? [])],
    }));
  };

  const addLibraryFile = (brandId: string, file: Omit<LibraryFile, "id" | "uploadedAt">) => {
    setBrands((prev) => prev.map((b) =>
      b.id === brandId
        ? { ...b, libraryFiles: [...b.libraryFiles, { ...file, id: uid(), uploadedAt: nowLabel() }] }
        : b
    ));
  };

  const addActivity = (entry: Omit<ActivityLog, "id">) => log(entry);
  const getProjectAssets = (pid: string) => assets.filter((a) => a.projectId === pid);
  const getProjectMessages = (pid: string) => messages[pid] ?? [];

  return (
    <Ctx.Provider value={{
      brands, activeBrandId, projects, activeProjectId, assets, messages, activity,
      activeBrand, activeProject, brandProjects,
      createBrand, setActiveBrandId, createProject, setActiveProjectId,
      addAsset, addMessage, addLibraryFile, addActivity,
      getProjectAssets, getProjectMessages,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useBrand() { return useContext(Ctx); }
