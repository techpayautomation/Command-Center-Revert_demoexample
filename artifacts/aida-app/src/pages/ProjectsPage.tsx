import { useState, useEffect } from "react";
import {
  FolderOpen, Plus, Calendar, DollarSign, FileText, Sparkles,
  X, Loader2, Tag, Mail, UserPlus, TrendingUp, Image, Trash2,
  ChevronDown, ChevronUp, Building2, BarChart3, Edit3,
  CheckCircle2, Pause, Clock, Link2, Unlink,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─── Types ─── */
export interface LinkedItem {
  id: string;
  type: "campaign" | "acquisition" | "opportunity" | "asset" | "icp";
  name: string;
  linkedAt: string;
}

export interface Project {
  id: string;
  name: string;
  brand: string;
  startDate: string;
  budget: number;
  brief: string;
  createdAt: string;
  status: "active" | "completed" | "paused";
  linkedItems: LinkedItem[];
}

/* ─── Helpers ─── */
const fmt = (n: number) =>
  n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(1)}M`
    : n >= 1_000
    ? `$${(n / 1_000).toFixed(0)}K`
    : `$${n}`;

const STATUS_META = {
  active:    { label: "Active",    icon: Clock,          color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  completed: { label: "Completed", icon: CheckCircle2,   color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  paused:    { label: "Paused",    icon: Pause,          color: "text-amber-700 bg-amber-50 border-amber-200" },
};

const ITEM_META: Record<LinkedItem["type"], { label: string; color: string; icon: React.FC<{ className?: string }> }> = {
  campaign:    { label: "Campaign",    color: "text-emerald-700 bg-emerald-50 border-emerald-200",  icon: Mail      },
  acquisition: { label: "Acquisition", color: "text-sky-700 bg-sky-50 border-sky-200",           icon: UserPlus  },
  opportunity: { label: "Opportunity", color: "text-amber-700 bg-amber-50 border-amber-200",     icon: TrendingUp},
  asset:       { label: "Asset",       color: "text-emerald-700 bg-emerald-50 border-emerald-200",icon: Image     },
  icp:         { label: "ICP",         color: "text-rose-700 bg-rose-50 border-rose-200",         icon: UserPlus  },
};

const BRANDS = ["Cisco", "AWS", "HPE", "Microsoft", "Palo Alto", "Fortinet"];

/* ─── AI brief generator ─── */
const AI_BRIEFS: Record<string, string> = {
  "Cisco SD-WAN": "A strategic programme to drive SD-WAN adoption across Reddington's enterprise accounts, targeting CIOs and IT Directors. Includes demand generation, ROI workshops, and co-branded content with Cisco. Primary KPIs: pipeline created, proof-of-concept conversions, and deal velocity.",
  "Cisco Security": "A security transformation campaign aligned with Cisco XDR and SASE, addressing compliance, zero-trust, and threat detection. Targets CISOs and security teams at financial, healthcare, and mining enterprises. Includes webinar series, EBC sessions, and executive roundtables.",
  "Default": "An integrated go-to-market programme for Reddington's enterprise accounts. Combines digital demand generation, direct outreach, thought leadership content, and partner co-marketing. Targets senior IT and business decision-makers to drive pipeline growth and accelerate deal cycles.",
};

function generateAIBrief(name: string): string {
  if (/sd-wan|wan/i.test(name)) return AI_BRIEFS["Cisco SD-WAN"];
  if (/security|xdr|sase|firewall/i.test(name)) return AI_BRIEFS["Cisco Security"];
  return AI_BRIEFS["Default"];
}

/* ─── New Project Modal ─── */
function NewProjectModal({
  onClose, onCreate,
}: {
  onClose: () => void;
  onCreate: (p: Omit<Project, "id" | "createdAt" | "linkedItems">) => void;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [name, setName]           = useState("");
  const [brand, setBrand]         = useState("Cisco");
  const [startDate, setStartDate] = useState(today);
  const [budget, setBudget]       = useState("");
  const [brief, setBrief]         = useState("");
  const [genBrief, setGenBrief]   = useState(false);

  const canSave = name.trim() && startDate;

  const handleGenBrief = () => {
    if (!name.trim()) return;
    setGenBrief(true);
    setTimeout(() => {
      setBrief(generateAIBrief(name));
      setGenBrief(false);
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(17,24,39,0.5)", backdropFilter: "blur(4px)" }}
      onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E4EA] flex items-center gap-3 sticky top-0 bg-white z-10">
          <div className="w-9 h-9 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0">
            <FolderOpen className="w-4 h-4 text-[#1A7340]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-[#111827]">New Project</p>
            <p className="text-[10px] text-[#9CA3AF]">Create a project to group campaigns and actionables</p>
          </div>
          <button onClick={onClose}
            className="w-7 h-7 rounded-xl bg-[#F5F6FA] flex items-center justify-center hover:bg-rose-50 transition-colors">
            <X className="w-3.5 h-3.5 text-[#9CA3AF]" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Project Name */}
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Project Name *</label>
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="e.g. Cisco SD-WAN Q3 Push"
              className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#111827]" />
          </div>

          {/* Brand */}
          <div>
            <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Brand / OEM</label>
            <div className="flex flex-wrap gap-2">
              {BRANDS.map(b => (
                <button key={b} onClick={() => setBrand(b)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${brand === b ? "bg-[#1A7340] text-white border-[#1A7340]" : "bg-[#F5F6FA] text-[#6B7280] border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Start Date + Budget */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Start Date *</label>
              <input type="date" value={startDate} min={today} onChange={e => setStartDate(e.target.value)}
                className="w-full text-sm border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151]" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1.5 block">Budget (USD)</label>
              <div className="relative">
                <DollarSign className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="number" value={budget} onChange={e => setBudget(e.target.value)}
                  placeholder="e.g. 50000"
                  className="w-full text-sm border border-[#E2E4EA] rounded-xl pl-8 pr-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151]" />
              </div>
            </div>
          </div>

          {/* Brief */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-bold text-[#9CA3AF] uppercase">
                Project Brief <span className="text-[#C4C9D4] normal-case font-normal">(optional)</span>
              </label>
              <button onClick={handleGenBrief} disabled={!name.trim() || genBrief}
                className="flex items-center gap-1 text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] border border-[#1A7340]/20 px-2.5 py-1 rounded-lg hover:bg-[#1A7340] hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                {genBrief ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <Sparkles className="w-2.5 h-2.5" />}
                {genBrief ? "Generating…" : "Generate with AI"}
              </button>
            </div>
            <textarea value={brief} onChange={e => setBrief(e.target.value)}
              placeholder="Describe the project goals, target audience, key deliverables and success metrics…"
              rows={4}
              className="w-full text-xs border border-[#E2E4EA] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#1A7340]/50 text-[#374151] resize-none leading-relaxed" />
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-2 sticky bottom-0 bg-white border-t border-[#F0F1F5] pt-4">
          <button onClick={onClose}
            className="flex-1 border border-[#E2E4EA] text-xs font-bold text-[#374151] py-2.5 rounded-xl hover:border-[#1A7340]/40 transition-colors">
            Cancel
          </button>
          <button
            onClick={() => {
              if (!canSave) return;
              onCreate({ name: name.trim(), brand, startDate, budget: Number(budget) || 0, brief, status: "active" });
              onClose();
            }}
            disabled={!canSave}
            className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-1.5">
            <FolderOpen className="w-3.5 h-3.5" />Create Project
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Edit Status Menu ─── */
function StatusPicker({ current, onChange }: { current: Project["status"]; onChange: (s: Project["status"]) => void }) {
  const [open, setOpen] = useState(false);
  const meta = STATUS_META[current];
  const Icon = meta.icon;
  return (
    <div className="relative">
      <button onClick={() => setOpen(v => !v)}
        className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full border ${meta.color}`}>
        <Icon className="w-3 h-3" />{meta.label}
        <ChevronDown className="w-2.5 h-2.5" />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white border border-[#E2E4EA] rounded-xl shadow-lg z-20 overflow-hidden min-w-[130px]">
          {(["active", "paused", "completed"] as const).map(s => {
            const m = STATUS_META[s]; const SI = m.icon;
            return (
              <button key={s} onClick={() => { onChange(s); setOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-left hover:bg-[#F5F6FA] transition-colors ${current === s ? "text-[#1A7340]" : "text-[#374151]"}`}>
                <SI className="w-3 h-3" />{m.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─── Project Card ─── */
function ProjectCard({
  project, onDelete, onStatusChange, onUnlinkItem,
}: {
  project: Project;
  onDelete: () => void;
  onStatusChange: (s: Project["status"]) => void;
  onUnlinkItem: (itemId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const campaignCount    = project.linkedItems.filter(i => i.type === "campaign").length;
  const acquisitionCount = project.linkedItems.filter(i => i.type === "acquisition").length;
  const totalItems       = project.linkedItems.length;

  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm">
      {/* Header row */}
      <div className="px-5 py-4 flex items-start gap-4">
        <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center flex-shrink-0">
          <FolderOpen className="w-5 h-5 text-[#1A7340]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <p className="text-sm font-black text-[#111827]">{project.name}</p>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F5EE] text-[#1A7340] border border-[#1A7340]/20">
              {project.brand}
            </span>
            <StatusPicker current={project.status} onChange={onStatusChange} />
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
              <Calendar className="w-2.5 h-2.5" />
              {new Date(project.startDate + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </span>
            {project.budget > 0 && (
              <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
                <DollarSign className="w-2.5 h-2.5" />{fmt(project.budget)}
              </span>
            )}
            <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1">
              <Link2 className="w-2.5 h-2.5" />{totalItems} linked item{totalItems !== 1 ? "s" : ""}
            </span>
          </div>
          {project.brief && (
            <p className="text-[11px] text-[#6B7280] leading-relaxed mt-1.5 line-clamp-2">{project.brief}</p>
          )}
        </div>

        {/* Right stats */}
        <div className="hidden sm:flex items-center gap-5 flex-shrink-0">
          {[
            { l: "Campaigns",    v: campaignCount,    c: "text-emerald-700" },
            { l: "Acquisitions", v: acquisitionCount, c: "text-sky-600"    },
            { l: "Total Items",  v: totalItems,       c: "text-[#1A7340]"  },
          ].map(s => (
            <div key={s.l} className="text-center">
              <p className={`text-lg font-black ${s.c}`}>{s.v}</p>
              <p className="text-[9px] text-[#9CA3AF] font-bold uppercase">{s.l}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={() => setExpanded(v => !v)}
            className="flex items-center gap-1.5 border border-[#E2E4EA] text-xs font-bold text-[#374151] px-3 py-1.5 rounded-xl hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all">
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expanded ? "Collapse" : "View"}
          </button>
          <button onClick={onDelete}
            className="w-7 h-7 flex items-center justify-center rounded-xl border border-[#E2E4EA] hover:border-rose-200 hover:bg-rose-50 transition-all">
            <Trash2 className="w-3 h-3 text-[#C4C9D4]" />
          </button>
        </div>
      </div>

      {/* Expanded — linked items */}
      {expanded && (
        <div className="border-t border-[#F0F1F5] px-5 pb-5 pt-4 bg-[#FAFAFA]">
          <p className="text-xs font-bold text-[#9CA3AF] uppercase mb-3 flex items-center gap-1.5">
            <Tag className="w-3 h-3" />Linked Items
          </p>
          {project.linkedItems.length === 0 ? (
            <div className="py-8 flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 bg-[#F5F6FA] rounded-xl flex items-center justify-center border border-[#E2E4EA]">
                <Link2 className="w-5 h-5 text-[#C4C9D4]" />
              </div>
              <p className="text-xs font-semibold text-[#9CA3AF]">No items linked yet</p>
              <p className="text-[10px] text-[#C4C9D4] max-w-[260px]">
                Tag campaigns from the Nurture builder, or acquisitions from the New Acquisition flow to link them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.linkedItems.map(item => {
                const meta = ITEM_META[item.type];
                const ItemIcon = meta.icon;
                return (
                  <div key={item.id}
                    className="flex items-center gap-3 bg-white border border-[#E2E4EA] rounded-xl px-3 py-2.5">
                    <div className="w-7 h-7 bg-[#F5F6FA] rounded-lg flex items-center justify-center flex-shrink-0">
                      <ItemIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#111827] truncate">{item.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${meta.color}`}>
                          {meta.label}
                        </span>
                        <span className="text-[9px] text-[#C4C9D4]">
                          {new Date(item.linkedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                        </span>
                      </div>
                    </div>
                    <button onClick={() => onUnlinkItem(item.id)}
                      className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-rose-50 transition-colors flex-shrink-0">
                      <Unlink className="w-3 h-3 text-[#C4C9D4] hover:text-rose-400" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Main Page ─── */
export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showNew, setShowNew]   = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("aida-projects");
      if (raw) setProjects(JSON.parse(raw));
    } catch {/**/}
  }, []);

  const save = (next: Project[]) => {
    setProjects(next);
    localStorage.setItem("aida-projects", JSON.stringify(next));
  };

  const createProject = (data: Omit<Project, "id" | "createdAt" | "linkedItems">) => {
    const project: Project = {
      ...data,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
      linkedItems: [],
    };
    save([project, ...projects]);
  };

  const deleteProject = (id: string) => save(projects.filter(p => p.id !== id));

  const updateStatus = (id: string, status: Project["status"]) =>
    save(projects.map(p => p.id === id ? { ...p, status } : p));

  const unlinkItem = (projectId: string, itemId: string) =>
    save(projects.map(p => p.id === projectId
      ? { ...p, linkedItems: p.linkedItems.filter(i => i.id !== itemId) }
      : p));

  /* ── Stats ── */
  const active    = projects.filter(p => p.status === "active").length;
  const totalBudget = projects.reduce((s, p) => s + p.budget, 0);
  const totalLinked = projects.reduce((s, p) => s + p.linkedItems.length, 0);
  const totalCampaigns = projects.reduce((s, p) => s + p.linkedItems.filter(i => i.type === "campaign").length, 0);

  return (
    <DashboardLayout title="Projects">
      {showNew && <NewProjectModal onClose={() => setShowNew(false)} onCreate={createProject} />}

      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">

        {/* Page header */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl font-black text-[#111827]">Projects</h1>
            <p className="text-sm text-[#6B7280] mt-0.5">Organise campaigns, acquisitions, and actionables by project</p>
          </div>
          <button onClick={() => setShowNew(true)}
            className="flex items-center gap-2 bg-[#1A7340] text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-[#155E35] shadow-md transition-all">
            <Plus className="w-4 h-4" />New Project
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Projects",  value: String(projects.length), icon: FolderOpen,  color: "text-[#1A7340]"   },
            { label: "Active",          value: String(active),          icon: Clock,        color: "text-emerald-700"  },
            { label: "Total Budget",    value: totalBudget > 0 ? fmt(totalBudget) : "—", icon: DollarSign, color: "text-emerald-600" },
            { label: "Linked Campaigns",value: String(totalCampaigns),  icon: Mail,         color: "text-sky-600"     },
          ].map(k => {
            const KIcon = k.icon;
            return (
              <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                  <KIcon className={`w-4 h-4 ${k.color}`} />
                </div>
                <div>
                  <p className={`text-lg font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Projects list */}
        {projects.length === 0 ? (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl py-24 flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-[#F5F6FA] rounded-2xl flex items-center justify-center border border-[#E2E4EA]">
              <FolderOpen className="w-7 h-7 text-[#C4C9D4]" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-[#9CA3AF]">No projects yet</p>
              <p className="text-xs text-[#C4C9D4] mt-1 max-w-[280px]">
                Create your first project to start organising campaigns, acquisitions, and other marketing actions.
              </p>
            </div>
            <button onClick={() => setShowNew(true)}
              className="flex items-center gap-2 bg-[#1A7340] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#155E35] shadow-md">
              <Plus className="w-3.5 h-3.5" />Create First Project
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#9CA3AF] uppercase">
                {projects.length} project{projects.length !== 1 ? "s" : ""}
                {totalLinked > 0 && ` · ${totalLinked} linked item${totalLinked !== 1 ? "s" : ""}`}
              </p>
            </div>
            {projects.map(p => (
              <ProjectCard
                key={p.id}
                project={p}
                onDelete={() => deleteProject(p.id)}
                onStatusChange={s => updateStatus(p.id, s)}
                onUnlinkItem={itemId => unlinkItem(p.id, itemId)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
