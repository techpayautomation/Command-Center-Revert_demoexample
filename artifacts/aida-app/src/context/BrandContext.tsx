import { createContext, useContext, useState, useEffect, ReactNode } from "react";

/* ─── localStorage helpers ─── */
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function save<T>(key: string, val: T) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
}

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
  secondaryColor: string;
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

export type ActiveCampaign = {
  id: string;
  name: string;
  brandId: string;
  brandName: string;
  projectId: string;
  projectName: string;
  status: "generating" | "processing" | "completed";
  progress: number;
  startedAt: string;
};

export type ActivityLog = {
  id: string;
  text: string;
  brandName?: string;
  projectName?: string;
  type: "BRAND" | "PROJECT" | AssetType;
  time: string;
};

export type ContentMetric = {
  id: string;
  label: string;
  channel: string;
  subject?: string;
  sent: number;
  openRate: number;
  clickRate: number;
  replyRate: number;
};

export type CampaignReport = {
  id: string;
  name: string;
  brandId: string;
  brandName: string;
  campaignType: string;
  objective: string;
  createdAt: string;
  startDate: string;
  endDate: string;
  totalAccounts: number;
  totalContacts: number;
  status: "active" | "completed";
  totalSent: number;
  avgOpenRate: number;
  avgClickRate: number;
  avgReplyRate: number;
  contentMetrics: ContentMetric[];
};

type BrandContextType = {
  brands: Brand[];
  activeBrandId: string | null;
  projects: Project[];
  activeProjectId: string | null;
  assets: Asset[];
  messages: Record<string, ChatMessage[]>;
  activity: ActivityLog[];
  activeCampaigns: ActiveCampaign[];
  activeBrand: Brand | null;
  activeProject: Project | null;
  brandProjects: Project[];
  createBrand: (data: Omit<Brand, "id" | "createdAt" | "libraryFiles">) => Brand;
  updateBrand: (id: string, data: Partial<Omit<Brand, "id" | "createdAt" | "libraryFiles">>) => void;
  setActiveBrandId: (id: string | null) => void;
  createProject: (data: Omit<Project, "id" | "createdAt">) => Project;
  setActiveProjectId: (id: string | null) => void;
  addAsset: (asset: Omit<Asset, "id" | "createdAt">) => Asset;
  addMessage: (projectId: string, msg: Omit<ChatMessage, "id">) => void;
  addLibraryFile: (brandId: string, file: Omit<LibraryFile, "id" | "uploadedAt">) => void;
  addActivity: (log: Omit<ActivityLog, "id">) => void;
  addCampaign: (campaign: Omit<ActiveCampaign, "id">) => string;
  updateCampaign: (id: string, update: Partial<ActiveCampaign>) => void;
  completeCampaign: (id: string) => void;
  campaignReports: CampaignReport[];
  saveCampaignReport: (report: Omit<CampaignReport, "id">) => void;
  deleteCampaignReport: (id: string) => void;
  getProjectAssets: (projectId: string) => Asset[];
  getProjectMessages: (projectId: string) => ChatMessage[];
  getBrandProjects: (brandId: string) => Project[];
};

const Ctx = createContext<BrandContextType>(null!);

function uid() { return Math.random().toString(36).slice(2, 10); }
function nowIso() { return new Date().toISOString(); }
function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brands, setBrands]               = useState<Brand[]>(() => load("aida:brands", []));
  const [activeBrandId, setActiveBrandId] = useState<string | null>(() => load("aida:activeBrandId", null));
  const [projects, setProjects]           = useState<Project[]>(() => load("aida:projects", []));
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => load("aida:activeProjectId", null));
  const [assets, setAssets]               = useState<Asset[]>(() => load("aida:assets", []));
  const [messages, setMessages]           = useState<Record<string, ChatMessage[]>>(() => load("aida:messages", {}));
  const [activity, setActivity]           = useState<ActivityLog[]>(() => load("aida:activity", []));
  const [activeCampaigns, setActiveCampaigns] = useState<ActiveCampaign[]>([]);
  const [campaignReports, setCampaignReports] = useState<CampaignReport[]>(() => load("aida:campaignReports", []));

  /* Persist key state to localStorage on every change */
  useEffect(() => { save("aida:brands", brands); }, [brands]);
  useEffect(() => { save("aida:activeBrandId", activeBrandId); }, [activeBrandId]);
  useEffect(() => { save("aida:projects", projects); }, [projects]);
  useEffect(() => { save("aida:activeProjectId", activeProjectId); }, [activeProjectId]);
  useEffect(() => { save("aida:assets", assets); }, [assets]);
  useEffect(() => { save("aida:messages", messages); }, [messages]);
  useEffect(() => { save("aida:activity", activity); }, [activity]);
  useEffect(() => { save("aida:campaignReports", campaignReports); }, [campaignReports]);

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

  const updateBrand = (id: string, data: Partial<Omit<Brand, "id" | "createdAt" | "libraryFiles">>) => {
    setBrands((prev) => prev.map((b) => {
      if (b.id !== id) return b;
      const updated = { ...b, ...data };
      // If logo changed, update library logos folder
      if (data.logo !== undefined && data.logo !== b.logo) {
        const otherFiles = updated.libraryFiles.filter((f) => f.folder !== "Logos");
        const newLogoFile: LibraryFile[] = data.logo
          ? [{ id: uid(), name: `${updated.name} Logo`, folder: "Logos", url: data.logo, uploadedAt: nowLabel(), fileType: "image" }]
          : [];
        updated.libraryFiles = [...otherFiles, ...newLogoFile];
      }
      return updated;
    }));
    log({ text: `Brand updated`, brandName: brands.find((b) => b.id === id)?.name, type: "BRAND", time: "Just now" });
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

  const addCampaign = (campaign: Omit<ActiveCampaign, "id">) => {
    const id = uid();
    setActiveCampaigns((prev) => [{ ...campaign, id }, ...prev]);
    return id;
  };

  const updateCampaign = (id: string, update: Partial<ActiveCampaign>) => {
    setActiveCampaigns((prev) => prev.map((c) => c.id === id ? { ...c, ...update } : c));
  };

  const completeCampaign = (id: string) => {
    setActiveCampaigns((prev) => prev.map((c) => c.id === id ? { ...c, status: "completed", progress: 100 } : c));
    setTimeout(() => {
      setActiveCampaigns((prev) => prev.filter((c) => c.id !== id));
    }, 4000);
  };

  const saveCampaignReport = (report: Omit<CampaignReport, "id">) => {
    setCampaignReports((prev) => [{ ...report, id: uid() }, ...prev]);
  };

  const deleteCampaignReport = (id: string) => {
    setCampaignReports((prev) => prev.filter((r) => r.id !== id));
  };

  const getProjectAssets = (pid: string) => assets.filter((a) => a.projectId === pid);
  const getProjectMessages = (pid: string) => messages[pid] ?? [];
  const getBrandProjects = (brandId: string) => projects.filter((p) => p.brandId === brandId);

  return (
    <Ctx.Provider value={{
      brands, activeBrandId, projects, activeProjectId, assets, messages, activity, activeCampaigns,
      activeBrand, activeProject, brandProjects,
      createBrand, updateBrand, setActiveBrandId, createProject, setActiveProjectId,
      addAsset, addMessage, addLibraryFile, addActivity,
      addCampaign, updateCampaign, completeCampaign,
      campaignReports, saveCampaignReport, deleteCampaignReport,
      getProjectAssets, getProjectMessages, getBrandProjects,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useBrand() { return useContext(Ctx); }
