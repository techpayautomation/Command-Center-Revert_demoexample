import { useState, useRef, useEffect } from "react";
import {
  Play, Pause, Mic, Filter, Send, CheckSquare, Square,
  ChevronDown, Search, Tag, Building2, Wifi, Cloud, Server,
  TrendingUp, AlertCircle, Star, X,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
interface Deal {
  id: string;
  company: string;
  contact: string;
  title: string;
  oem: "Cisco" | "AWS" | "HPE" | "Direct";
  dealType: "New Logo" | "Expansion" | "Renewal" | "Partner Led";
  dealSize: number;
  status: "New" | "Contacted" | "Qualified" | "Proposal";
  bantB: number; bantA: number; bantN: number; bantT: number;
  source: string;
  lastActivity: string;
  duration: string;
  aiSummary: string;
}

const DEALS: Deal[] = [
  { id:"D001", company:"Telstra Enterprise",    contact:"Michael O'Brien",  title:"Network Architect",    oem:"Cisco",  dealType:"New Logo",    dealSize:920000,  status:"Qualified",  bantB:25,bantA:24,bantN:25,bantT:23, source:"Cisco Partner Portal",   lastActivity:"1h ago",  duration:"5:18", aiSummary:"Prospect confirmed $1M+ budget for FY26. Decision maker on the call. Strong need to replace aging MPLS with SD-WAN by Q3. Cisco SASE shortlisted." },
  { id:"D002", company:"NAB Banking Group",     contact:"Emma Thompson",    title:"VP Infrastructure",    oem:"HPE",   dealType:"Expansion",   dealSize:740000,  status:"Proposal",   bantB:24,bantA:23,bantN:24,bantT:22, source:"HPE Alliance Program",   lastActivity:"3h ago",  duration:"4:52", aiSummary:"Expanding HPE GreenLake footprint. Emma has board approval for $750K. Infrastructure refresh due before June EOY. RFP in draft stage." },
  { id:"D003", company:"BHP Billiton IT",       contact:"James Rodriguez",  title:"IT Director — Global", oem:"Cisco",  dealType:"New Logo",    dealSize:580000,  status:"Qualified",  bantB:21,bantA:20,bantN:22,bantT:22, source:"LinkedIn Outreach",      lastActivity:"5h ago",  duration:"3:44", aiSummary:"Mining ops require SD-WAN across 18 remote sites. James owns budget and vendor selection. Cisco vs Fortinet bake-off scheduled for next month." },
  { id:"D004", company:"Optus Networks",        contact:"Sarah Mitchell",   title:"Head of IT Infra",     oem:"Cisco",  dealType:"Renewal",     dealSize:480000,  status:"Qualified",  bantB:22,bantA:20,bantN:23,bantT:18, source:"Cisco Partner Portal",   lastActivity:"2h ago",  duration:"4:28", aiSummary:"Contract renewal due in 4 months. Sarah wants to add Cisco Meraki across 32 branches. Budget pre-approved in existing renewal envelope." },
  { id:"D005", company:"Virgin Australia Tech", contact:"Priya Sharma",     title:"Head of Technology",   oem:"AWS",   dealType:"New Logo",    dealSize:660000,  status:"Proposal",   bantB:23,bantA:21,bantN:20,bantT:19, source:"AWS Marketplace",        lastActivity:"Yesterday", duration:"6:02", aiSummary:"Cloud-first transformation post-restructure. Priya confirmed AWS as preferred CSP. Managed services wrapper needed. Decision Q2 this year." },
  { id:"D006", company:"Woolworths Group",      contact:"David Chen",       title:"Group CTO",            oem:"AWS",   dealType:"Expansion",   dealSize:1120000, status:"Proposal",   bantB:25,bantA:25,bantN:24,bantT:23, source:"AWS Direct",             lastActivity:"2h ago",  duration:"7:14", aiSummary:"GenAI workloads expanding to AWS. David is CTO and sole decision maker. $1.1M+ scoped for data lake + SageMaker. POC results were positive." },
  { id:"D007", company:"Lendlease Digital",     contact:"Rachel Kim",       title:"Chief Information Officer",oem:"HPE", dealType:"New Logo",   dealSize:395000,  status:"Qualified",  bantB:22,bantA:20,bantN:22,bantT:21, source:"HPE Alliance Program",   lastActivity:"4h ago",  duration:"3:58", aiSummary:"PropTech transformation program. HPE GreenLake for edge compute at construction sites. Rachel chairs the tech committee, budget confirmed for FY26." },
  { id:"D008", company:"ANZ Banking Corp",      contact:"Tom Williams",     title:"IT Infrastructure Mgr",oem:"Cisco",  dealType:"Renewal",     dealSize:290000,  status:"Contacted",  bantB:15,bantA:12,bantN:18,bantT:14, source:"Inbound Web",            lastActivity:"3 days ago",duration:"2:31", aiSummary:"Interest in Cisco Collab refresh but Tom is not the decision maker. Budget not confirmed. Need to escalate to VP level." },
  { id:"D009", company:"Qantas Digital",        contact:"Lisa Park",        title:"Digital Transformation Dir",oem:"AWS",dealType:"New Logo",   dealSize:320000,  status:"New",        bantB:14,bantA:16,bantN:15,bantT:13, source:"AWS Marketplace",        lastActivity:"5 days ago",duration:"3:10", aiSummary:"Early stage interest in AWS analytics stack. Lisa flagged budget committee approval needed. Timeline not confirmed — likely FY27." },
  { id:"D010", company:"Westfield Group",       contact:"Mark Johnson",     title:"Infrastructure Lead",   oem:"HPE",   dealType:"Expansion",   dealSize:175000,  status:"New",        bantB:18,bantA:14,bantN:16,bantT:12, source:"Partner Referral",       lastActivity:"1 week ago",duration:"2:48", aiSummary:"HPE storage expansion for retail analytics platform. Mark is evaluating 3 vendors. Budget capped at $180K. No clear timeline given." },
  { id:"D011", company:"Origin Energy",         contact:"Karen Brown",      title:"IT Architect",          oem:"Cisco",  dealType:"Partner Led",  dealSize:140000,  status:"Contacted",  bantB:12,bantA:10,bantN:14,bantT:11, source:"Cisco Partner Portal",   lastActivity:"1 week ago",duration:"2:05", aiSummary:"Security review project. Karen is an influencer, not a buyer. Budget unknown. Cisco SecureX POC proposed but no commitment." },
  { id:"D012", company:"Macquarie Bank",        contact:"Alex Turner",      title:"VP Technology",        oem:"AWS",   dealType:"New Logo",    dealSize:410000,  status:"Contacted",  bantB:16,bantA:18,bantN:15,bantT:14, source:"LinkedIn Outreach",      lastActivity:"2 days ago",duration:"3:33", aiSummary:"AWS GenAI platform for wealth management. Alex is engaged but has 2 competing priorities. Budget allocation uncertain. Follow-up booked for next week." },
  { id:"D013", company:"Transurban Holdings",   contact:"Sophie Lee",       title:"CTO",                  oem:"HPE",   dealType:"New Logo",    dealSize:225000,  status:"New",        bantB:13,bantA:11,bantN:12,bantT:10, source:"Inbound Web",            lastActivity:"2 weeks ago",duration:"1:58", aiSummary:"Edge computing for tolling infrastructure. Sophie is early in evaluation. No budget confirmed and timeline vague. Needs nurturing." },
  { id:"D014", company:"Mirvac Group",          contact:"Daniel Walsh",     title:"Head of IT",            oem:"Cisco",  dealType:"Partner Led",  dealSize:185000,  status:"Contacted",  bantB:19,bantA:15,bantN:17,bantT:16, source:"Partner Referral",       lastActivity:"3 days ago",duration:"2:44", aiSummary:"Cisco UCCE for contact centre modernisation. Daniel wants ROI justification before presenting to CFO. Competing against Genesys." },
  { id:"D015", company:"AGL Energy",            contact:"Brian Costa",      title:"Digital Director",      oem:"AWS",   dealType:"Expansion",   dealSize:530000,  status:"Qualified",  bantB:21,bantA:22,bantN:20,bantT:21, source:"AWS Direct",             lastActivity:"6h ago",  duration:"4:47", aiSummary:"Expanding AWS data platform for smart meter analytics. Brian has confirmed $550K budget envelope. AWS preferred, scoping call done. Strong BANT." },
];

const bantTotal = (d: Deal) => d.bantB + d.bantA + d.bantN + d.bantT;
const bantPct   = (d: Deal) => Math.round(bantTotal(d));
const isRegistered = (d: Deal) => bantPct(d) >= 80;

const OEM_ICONS: Record<string, React.FC<{className?:string}>> = {
  Cisco: Wifi, AWS: Cloud, HPE: Server, Direct: Building2,
};
const OEM_COLORS: Record<string, string> = {
  Cisco: "text-sky-600 bg-sky-50 border-sky-200",
  AWS:   "text-amber-600 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-600 bg-emerald-50 border-emerald-200",
  Direct:"text-violet-600 bg-violet-50 border-violet-200",
};
const STATUS_COLORS: Record<string, string> = {
  New:       "text-slate-600 bg-slate-50 border-slate-200",
  Contacted: "text-blue-600 bg-blue-50 border-blue-200",
  Qualified: "text-violet-600 bg-violet-50 border-violet-200",
  Proposal:  "text-emerald-600 bg-emerald-50 border-emerald-200",
};

const fmt = (n: number) =>
  n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

/* ─────────────────────────────────────────────
   Waveform SVG
───────────────────────────────────────────── */
const WAVE = [3,6,9,5,12,7,14,10,8,15,11,6,13,9,4,11,7,14,10,5,12,8,15,9,6,13,7,11,5,14,10,8,12,6,9,15,7,11,4,12];
function Waveform({ progress, playing }: { progress: number; playing: boolean }) {
  return (
    <div className="flex items-center gap-[2px] h-8">
      {WAVE.map((h, i) => {
        const filled = i / WAVE.length <= progress;
        return (
          <div
            key={i}
            className={`rounded-full transition-all duration-75 ${filled ? "bg-[#6B4EFF]" : "bg-[#E2E4EA]"} ${playing && filled ? "animate-pulse" : ""}`}
            style={{ width: 2, height: `${h * 1.5}px` }}
          />
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Audio Player Row
───────────────────────────────────────────── */
function AudioPlayer({ deal }: { deal: Deal }) {
  const [playing, setPlaying]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 1) { setPlaying(false); clearInterval(timerRef.current!); return 0; }
          return p + 0.004;
        });
      }, 80);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing]);

  const elapsed = (() => {
    const [m, s] = deal.duration.split(":").map(Number);
    const total = m * 60 + s;
    const cur = Math.floor(total * progress);
    return `${Math.floor(cur/60)}:${String(cur%60).padStart(2,"0")}`;
  })();

  return (
    <div className="mt-2.5">
      <button
        onClick={() => setExpanded(v => !v)}
        className="flex items-center gap-2 text-[11px] font-semibold text-[#6B4EFF] hover:underline"
      >
        <Mic className="w-3.5 h-3.5" />
        AI Sales Call Recording — {deal.duration}
        <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      {expanded && (
        <div className="mt-2 bg-[#F8F7FF] border border-[#6B4EFF]/20 rounded-xl p-3 space-y-2">
          {/* Player */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying(v => !v)}
              className="w-8 h-8 rounded-full bg-[#6B4EFF] flex items-center justify-center flex-shrink-0 hover:bg-[#5a3de8] transition-colors"
            >
              {playing
                ? <Pause className="w-3.5 h-3.5 text-white" />
                : <Play  className="w-3.5 h-3.5 text-white ml-0.5" />
              }
            </button>
            <div className="flex-1 cursor-pointer" onClick={() => setPlaying(v => !v)}>
              <Waveform progress={progress} playing={playing} />
            </div>
            <span className="text-[11px] font-mono text-[#6B7280] flex-shrink-0">
              {elapsed} / {deal.duration}
            </span>
          </div>
          {/* AI Summary */}
          <div className="text-[11px] text-[#374151] leading-relaxed bg-white rounded-lg px-3 py-2 border border-[#E2E4EA]">
            <span className="font-bold text-[#6B4EFF]">AI Summary: </span>{deal.aiSummary}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   BANT Badge
───────────────────────────────────────────── */
function BANTBadge({ deal }: { deal: Deal }) {
  const pct = bantPct(deal);
  const reg = pct >= 80;
  return (
    <div className="flex flex-col items-end gap-1">
      <div className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${reg ? "text-emerald-600 bg-emerald-50 border-emerald-200" : "text-amber-600 bg-amber-50 border-amber-200"}`}>
        {reg ? "Registered" : "Prospect"}
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-20 h-1.5 bg-[#E2E4EA] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${reg ? "bg-emerald-400" : "bg-amber-400"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-[11px] font-bold text-[#374151]">{pct}%</span>
      </div>
      <div className="flex gap-1 text-[9px] font-bold">
        {[["B", deal.bantB],["A",deal.bantA],["N",deal.bantN],["T",deal.bantT]].map(([l,v]) => (
          <span key={String(l)} className="text-[#9CA3AF]">{l}:{v}</span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Nurture Toast
───────────────────────────────────────────── */
function NurtureModal({ count, onClose }: { count: number; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(17,24,39,0.45)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center" onClick={e => e.stopPropagation()}>
        <div className="w-14 h-14 bg-[#EEE9FF] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Send className="w-7 h-7 text-[#6B4EFF]" />
        </div>
        <h3 className="text-base font-bold text-[#111827] mb-2">Sent for Nurturing</h3>
        <p className="text-sm text-[#6B7280] mb-5">
          <strong className="text-[#6B4EFF]">{count} lead{count !== 1 ? "s" : ""}</strong> have been added to the AI nurturing sequence. They will receive personalised follow-up content over the next 14 days.
        </p>
        <button onClick={onClose} className="w-full bg-[#6B4EFF] text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all">
          Done
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
export default function DealsPage() {
  const [search,     setSearch]     = useState("");
  const [filterOEM,  setFilterOEM]  = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus,setFilterStatus] = useState("All");
  const [filterTier, setFilterTier] = useState("All");
  const [selected,   setSelected]   = useState<Set<string>>(new Set());
  const [showNurture, setShowNurture] = useState(false);

  const oems     = ["All","Cisco","AWS","HPE","Direct"];
  const types    = ["All","New Logo","Expansion","Renewal","Partner Led"];
  const statuses = ["All","New","Contacted","Qualified","Proposal"];
  const tiers    = ["All","Registered (≥80%)","Prospect (<80%)"];

  const filtered = DEALS.filter(d => {
    const q = search.toLowerCase();
    if (q && !d.company.toLowerCase().includes(q) && !d.contact.toLowerCase().includes(q)) return false;
    if (filterOEM    !== "All" && d.oem      !== filterOEM)    return false;
    if (filterType   !== "All" && d.dealType !== filterType)   return false;
    if (filterStatus !== "All" && d.status   !== filterStatus) return false;
    if (filterTier === "Registered (≥80%)" && !isRegistered(d)) return false;
    if (filterTier === "Prospect (<80%)"   &&  isRegistered(d)) return false;
    return true;
  });

  const registered = filtered.filter(isRegistered);
  const prospects  = filtered.filter(d => !isRegistered(d));

  const toggleSelect = (id: string) =>
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const toggleAll = (ids: string[]) =>
    setSelected(prev => {
      const n = new Set(prev);
      const allOn = ids.every(id => n.has(id));
      ids.forEach(id => allOn ? n.delete(id) : n.add(id));
      return n;
    });

  const totalPipeline = DEALS.reduce((s, d) => s + d.dealSize, 0);
  const regPipeline   = DEALS.filter(isRegistered).reduce((s, d) => s + d.dealSize, 0);

  const SelectBox = ({ id }: { id: string }) => (
    <button onClick={(e) => { e.stopPropagation(); toggleSelect(id); }} className="flex-shrink-0">
      {selected.has(id)
        ? <CheckSquare className="w-4 h-4 text-[#6B4EFF]" />
        : <Square className="w-4 h-4 text-[#C4C9D4] hover:text-[#6B4EFF]" />}
    </button>
  );

  const DealCard = ({ deal }: { deal: Deal }) => {
    const OEMIcon = OEM_ICONS[deal.oem];
    return (
      <div className={`bg-white border rounded-2xl p-4 transition-all ${selected.has(deal.id) ? "border-[#6B4EFF] shadow-md" : "border-[#E2E4EA] hover:border-[#6B4EFF]/40"}`}>
        <div className="flex items-start gap-3">
          <SelectBox id={deal.id} />
          <div className="flex-1 min-w-0">
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-[#111827] truncate">{deal.company}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border flex items-center gap-1 flex-shrink-0 ${OEM_COLORS[deal.oem]}`}>
                    <OEMIcon className="w-2.5 h-2.5" />{deal.oem}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border flex-shrink-0 ${STATUS_COLORS[deal.status]}`}>
                    {deal.status}
                  </span>
                </div>
                <p className="text-xs text-[#6B7280] mt-0.5">{deal.contact} · {deal.title}</p>
                <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                  <span className="text-[11px] text-[#9CA3AF]">
                    <span className="font-semibold text-[#374151]">{fmt(deal.dealSize)}</span> deal value
                  </span>
                  <span className="text-[11px] text-[#9CA3AF]">{deal.dealType}</span>
                  <span className="text-[11px] text-[#9CA3AF]">via {deal.source}</span>
                  <span className="text-[11px] text-[#C4C9D4]">· {deal.lastActivity}</span>
                </div>
              </div>
              <BANTBadge deal={deal} />
            </div>
            {/* Audio player */}
            <AudioPlayer deal={deal} />
          </div>
        </div>
      </div>
    );
  };

  const Section = ({ title, icon: Icon, deals, color }: { title: string; icon: React.FC<{className?:string}>; deals: Deal[]; color: string }) => {
    const ids = deals.map(d => d.id);
    return (
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 ${color}`} />
            <h3 className="text-sm font-bold text-[#111827]">{title}</h3>
            <span className="text-xs font-bold text-[#9CA3AF] bg-[#F5F6FA] px-2 py-0.5 rounded-full">{deals.length}</span>
          </div>
          {deals.length > 0 && (
            <button
              onClick={() => toggleAll(ids)}
              className="text-[11px] font-semibold text-[#6B4EFF] hover:underline"
            >
              {ids.every(id => selected.has(id)) ? "Deselect all" : "Select all"}
            </button>
          )}
        </div>
        {deals.length === 0 ? (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl py-10 flex flex-col items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#C4C9D4]" />
            <p className="text-xs text-[#C4C9D4]">No deals match current filters</p>
          </div>
        ) : (
          <div className="space-y-3">
            {deals.map(d => <DealCard key={d.id} deal={d} />)}
          </div>
        )}
      </div>
    );
  };

  const FilterSelect = ({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) => (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="appearance-none bg-white border border-[#E2E4EA] text-xs font-semibold text-[#374151] px-3 py-2 pr-7 rounded-xl hover:border-[#6B4EFF]/40 focus:outline-none focus:border-[#6B4EFF]/60 transition-all cursor-pointer"
      >
        {options.map(o => <option key={o}>{o === "All" ? `${label}: All` : o}</option>)}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#9CA3AF] pointer-events-none" />
    </div>
  );

  return (
    <DashboardLayout title="Deals">
      {showNurture && <NurtureModal count={selected.size} onClose={() => { setShowNurture(false); setSelected(new Set()); }} />}

      <div className="px-6 lg:px-8 py-6 space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Deals Pipeline</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Reddington · Cisco, AWS &amp; HPE partnerships</p>
          </div>
          {/* KPI strip */}
          <div className="flex items-center gap-4">
            {[
              { label: "Total Pipeline",  value: fmt(totalPipeline), color: "text-[#6B4EFF]" },
              { label: "Registered",      value: fmt(regPipeline),   color: "text-emerald-600" },
              { label: "Registered Deals",value: String(DEALS.filter(isRegistered).length), color: "text-emerald-600" },
              { label: "Prospects",       value: String(DEALS.filter(d=>!isRegistered(d)).length), color: "text-amber-600" },
            ].map(k => (
              <div key={k.label} className="text-right">
                <p className={`text-lg font-black ${k.color}`}>{k.value}</p>
                <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters + Search + Nurture */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search company or contact..."
              className="w-full pl-8 pr-3 py-2 bg-white border border-[#E2E4EA] rounded-xl text-xs text-[#374151] focus:outline-none focus:border-[#6B4EFF]/60 placeholder-[#C4C9D4]"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <FilterSelect label="OEM"    value={filterOEM}    options={oems}     onChange={setFilterOEM}    />
            <FilterSelect label="Type"   value={filterType}   options={types}    onChange={setFilterType}   />
            <FilterSelect label="Status" value={filterStatus} options={statuses} onChange={setFilterStatus} />
            <FilterSelect label="Tier"   value={filterTier}   options={tiers}    onChange={setFilterTier}   />
          </div>

          {selected.size > 0 && (
            <button
              onClick={() => setShowNurture(true)}
              className="flex items-center gap-2 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#5a3de8] transition-all shadow-md hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] ml-auto"
            >
              <Send className="w-3.5 h-3.5" />
              Send {selected.size} for Nurturing
              <X className="w-3 h-3 opacity-70" onClick={e => { e.stopPropagation(); setSelected(new Set()); }} />
            </button>
          )}
        </div>

        {/* Deal Sections */}
        <div className="space-y-8">
          <Section title="Registered Deals" icon={Star} deals={registered} color="text-emerald-500" />
          <Section title="Prospects"        icon={TrendingUp} deals={prospects}  color="text-amber-500" />
        </div>

      </div>
    </DashboardLayout>
  );
}
