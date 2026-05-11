import { useState, useRef } from "react";
import {
  Image as ImageIcon, Video, FileText, Mic, Sparkles, Search,
  Download, Copy, Trash2, Eye, Plus, X, ChevronRight,
  Clock, Layers, CheckCircle2, Loader2, Play, LayoutGrid,
  List, Filter, Wifi, Cloud, Server, Building2, Zap,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─────────────────────────────────────────────
   Types & Data
───────────────────────────────────────────── */
type AssetType = "image" | "video" | "text" | "audio";

interface Asset {
  id: string;
  type: AssetType;
  title: string;
  prompt: string;
  createdAt: string;
  campaign: string;
  oem: string;
  gradient: string;
  dimensions?: string;
  duration?: string;
  wordCount?: number;
  preview?: string;
  tags: string[];
}

const SEED_ASSETS: Asset[] = [
  {
    id:"A001", type:"image", title:"Cisco SD-WAN Enterprise Banner",
    prompt:"Enterprise network transformation hero banner, deep violet and dark navy, futuristic data flow aesthetic",
    createdAt:"12 May 2026", campaign:"Q2 Enterprise Nurture", oem:"Cisco",
    gradient:"from-violet-600 via-indigo-700 to-slate-900",
    dimensions:"1920×1080", tags:["Banner","Social","LinkedIn"],
  },
  {
    id:"A002", type:"image", title:"AWS GenAI Platform Social Card",
    prompt:"AWS cloud AI platform social card, orange gradient, neural network nodes, professional and modern",
    createdAt:"12 May 2026", campaign:"Woolworths GenAI POC", oem:"AWS",
    gradient:"from-amber-500 via-orange-600 to-red-700",
    dimensions:"1200×628", tags:["Social","Twitter","Open Graph"],
  },
  {
    id:"A003", type:"image", title:"HPE GreenLake ROI Infographic",
    prompt:"HPE GreenLake financial ROI infographic, emerald green, bar chart visualization, enterprise IT spending",
    createdAt:"11 May 2026", campaign:"NAB GreenLake Proposal", oem:"HPE",
    gradient:"from-emerald-500 via-teal-600 to-cyan-800",
    dimensions:"800×1200", tags:["Infographic","Email","Proposal"],
  },
  {
    id:"A004", type:"image", title:"Reddington Partner Announcement",
    prompt:"Technology partnership announcement card, violet and gold accents, professional B2B aesthetic",
    createdAt:"10 May 2026", campaign:"Brand Awareness", oem:"Direct",
    gradient:"from-purple-600 via-violet-700 to-fuchsia-900",
    dimensions:"1080×1080", tags:["Square","Instagram","Brand"],
  },
  {
    id:"A005", type:"image", title:"BHP SD-WAN Site Topology Map",
    prompt:"Mining enterprise network topology diagram, 18 remote sites, dark background, glowing connection lines",
    createdAt:"11 May 2026", campaign:"BHP SD-WAN Demo", oem:"Cisco",
    gradient:"from-sky-600 via-blue-700 to-indigo-900",
    dimensions:"1600×900", tags:["Diagram","Deck","Technical"],
  },
  {
    id:"A006", type:"image", title:"Telstra MPLS-to-SD-WAN Migration Timeline",
    prompt:"Enterprise migration roadmap timeline graphic, clean corporate style, milestone markers, purple accent",
    createdAt:"10 May 2026", campaign:"Telstra SD-WAN Proposal", oem:"Cisco",
    gradient:"from-violet-500 via-purple-600 to-indigo-800",
    dimensions:"2400×800", tags:["Timeline","Proposal","Wide"],
  },
  {
    id:"A007", type:"video", title:"Cisco SD-WAN 60-Second Explainer",
    prompt:"60-second animated explainer for Cisco Catalyst SD-WAN, enterprise audience, network transformation benefits, professional voiceover",
    createdAt:"12 May 2026", campaign:"Q2 Enterprise Nurture", oem:"Cisco",
    gradient:"from-blue-600 via-cyan-700 to-teal-900",
    duration:"0:58", tags:["Explainer","Social","LinkedIn"],
  },
  {
    id:"A008", type:"video", title:"AWS GreenLake POC Results Recap",
    prompt:"Short-form video recap of AWS SageMaker POC results for enterprise retail, data visualisation overlays",
    createdAt:"11 May 2026", campaign:"Woolworths GenAI POC", oem:"AWS",
    gradient:"from-orange-500 via-amber-600 to-yellow-700",
    duration:"1:24", tags:["Recap","Demo","Follow-up"],
  },
  {
    id:"A009", type:"video", title:"Reddington Partner Value Reel",
    prompt:"90-second partner value reel highlighting Diamond Cisco, AWS Premier, and HPE Platinum status, B2B enterprise tone",
    createdAt:"9 May 2026", campaign:"Brand Awareness", oem:"Direct",
    gradient:"from-violet-700 via-purple-800 to-indigo-900",
    duration:"1:32", tags:["Brand","Reel","YouTube"],
  },
  {
    id:"A010", type:"text", title:"Telstra SD-WAN Executive Email — Day 1",
    prompt:"Day 1 outreach email for Telstra Network Architect, SD-WAN MPLS replacement, pain point focus, consultative tone",
    createdAt:"12 May 2026", campaign:"Q2 Enterprise Nurture", oem:"Cisco",
    gradient:"from-violet-500 to-indigo-700",
    wordCount:248,
    preview:"Subject: Cutting Telstra's WAN costs before the September MPLS renewal\n\nHi Michael,\n\nWith your MPLS contract renewal coming up in September, the window to lock in significant cost savings is closing fast. Enterprise networks of Telstra's scale typically see 38–45% WAN cost reduction in year one with Cisco Catalyst SD-WAN — and Reddington is the only Diamond Cisco Partner in ANZ with the capacity to deliver this at your timeline...",
    tags:["Email","Day 1","Outreach"],
  },
  {
    id:"A011", type:"text", title:"NAB GreenLake RFP Executive Summary",
    prompt:"Executive summary for NAB Banking Group HPE GreenLake RFP response, $750K scope, financial services compliance focus",
    createdAt:"12 May 2026", campaign:"NAB GreenLake Proposal", oem:"HPE",
    gradient:"from-emerald-500 to-teal-700",
    wordCount:520,
    preview:"Executive Summary\n\nReddington recommends a HPE GreenLake Flex Capacity deployment to address NAB Banking Group's compute modernisation requirements ahead of the June financial year-end deadline. This proposal covers a 600-core primary compute environment with managed services wrapper, delivering full infrastructure-as-a-service with 99.99% SLA...",
    tags:["RFP","Executive Summary","Proposal"],
  },
  {
    id:"A012", type:"text", title:"Woolworths GenAI LinkedIn Post",
    prompt:"LinkedIn post announcing Reddington and Woolworths AI platform partnership, professional B2B tone, 150 words max",
    createdAt:"11 May 2026", campaign:"Woolworths GenAI POC", oem:"AWS",
    gradient:"from-amber-500 to-orange-700",
    wordCount:142,
    preview:"Excited to share that Reddington has partnered with Woolworths Group to build Australia's most advanced retail GenAI platform on AWS SageMaker.\n\nThe results from our 90-day POC speak for themselves: 94% accuracy on demand forecasting, 31% reduction in overstock events, and a pathway to $40M in annual supply chain savings...",
    tags:["LinkedIn","Announcement","Social"],
  },
  {
    id:"A013", type:"text", title:"BHP SD-WAN Pilot Proposal — Executive Brief",
    prompt:"One-page executive brief for BHP Billiton IT Director, Cisco SD-WAN pilot at Newman WA, 60-day timeline, business case",
    createdAt:"11 May 2026", campaign:"BHP SD-WAN Demo", oem:"Cisco",
    gradient:"from-sky-500 to-blue-700",
    wordCount:380,
    preview:"To: James Rodriguez, IT Director — Global, BHP Billiton\nRe: Cisco SD-WAN Pilot — Newman WA Site\n\nFollowing our live demonstration on 11 May 2026, Reddington proposes a 60-day pilot deployment of Cisco Catalyst SD-WAN at the Newman, Western Australia site. The pilot is designed to validate sub-second failover performance under real mining operations conditions...",
    tags:["Proposal","Pilot","Brief"],
  },
  {
    id:"A014", type:"audio", title:"Reddington Podcast Intro — 15 Sec",
    prompt:"15-second podcast intro jingle for 'Reddington Tech Insights', corporate and modern, upbeat but professional",
    createdAt:"10 May 2026", campaign:"Brand Awareness", oem:"Direct",
    gradient:"from-rose-500 via-pink-600 to-fuchsia-700",
    duration:"0:15", tags:["Podcast","Intro","Brand"],
  },
  {
    id:"A015", type:"audio", title:"Cisco SD-WAN Ad Spot — 30 Sec",
    prompt:"30-second radio/podcast ad spot for Cisco SD-WAN with Reddington, enterprise audience, problem-solution narrative",
    createdAt:"10 May 2026", campaign:"Q2 Enterprise Nurture", oem:"Cisco",
    gradient:"from-indigo-500 via-violet-600 to-purple-800",
    duration:"0:31", tags:["Ad","Radio","Podcast"],
  },
  {
    id:"A016", type:"audio", title:"AWS GenAI Platform Voiceover",
    prompt:"Professional voiceover for AWS GenAI platform explainer video, warm authoritative tone, 90 seconds",
    createdAt:"9 May 2026", campaign:"Woolworths GenAI POC", oem:"AWS",
    gradient:"from-amber-400 via-orange-500 to-red-600",
    duration:"1:28", tags:["Voiceover","Explainer","Video"],
  },
];

const TYPE_META: Record<AssetType, { label: string; color: string; bg: string; icon: React.FC<{className?:string}> }> = {
  image: { label:"Image",  color:"text-violet-600", bg:"bg-violet-50 border-violet-200",  icon: ImageIcon },
  video: { label:"Video",  color:"text-sky-600",    bg:"bg-sky-50 border-sky-200",         icon: Video     },
  text:  { label:"Text",   color:"text-emerald-600",bg:"bg-emerald-50 border-emerald-200", icon: FileText  },
  audio: { label:"Audio",  color:"text-rose-600",   bg:"bg-rose-50 border-rose-200",       icon: Mic       },
};
const OEM_COLORS: Record<string, string> = {
  Cisco: "text-sky-600 bg-sky-50 border-sky-200",
  AWS:   "text-amber-600 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-600 bg-emerald-50 border-emerald-200",
  Direct:"text-violet-600 bg-violet-50 border-violet-200",
};

/* ─── Generate Modal ─── */
const ASSET_TYPES: { type: AssetType; label: string; desc: string; icon: React.FC<{className?:string}> }[] = [
  { type:"image", label:"Image",  desc:"Banners, social cards, infographics", icon: ImageIcon },
  { type:"video", label:"Video",  desc:"Explainers, reels, ad spots",          icon: Video     },
  { type:"text",  label:"Text",   desc:"Emails, copy, proposals, social posts",icon: FileText  },
  { type:"audio", label:"Audio",  desc:"Voiceovers, jingles, podcast intros",  icon: Mic       },
];

function GenerateModal({ onClose, onGenerated }: { onClose: () => void; onGenerated: (a: Asset) => void }) {
  const [step,     setStep]     = useState<"type" | "prompt" | "generating" | "done">("type");
  const [selType,  setSelType]  = useState<AssetType | null>(null);
  const [prompt,   setPrompt]   = useState("");
  const [campaign, setCampaign] = useState("");
  const [oem,      setOem]      = useState("Cisco");
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startGeneration = () => {
    setStep("generating");
    setProgress(0);
    timerRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timerRef.current!);
          setStep("done");
          return 100;
        }
        return p + 2;
      });
    }, 50);
  };

  const confirmGenerated = () => {
    if (!selType) return;
    const meta = TYPE_META[selType];
    const gradients: Record<AssetType, string> = {
      image:"from-violet-600 via-indigo-700 to-slate-900",
      video:"from-sky-600 via-blue-700 to-indigo-900",
      text: "from-emerald-500 via-teal-600 to-cyan-800",
      audio:"from-rose-500 via-pink-600 to-fuchsia-700",
    };
    onGenerated({
      id:`A${Date.now()}`, type:selType,
      title: prompt.length > 0 ? prompt.slice(0, 48) + (prompt.length > 48 ? "…" : "") : `New ${meta.label}`,
      prompt, createdAt:"Just now", campaign: campaign || "Uncategorised",
      oem, gradient: gradients[selType],
      wordCount: selType === "text" ? Math.floor(Math.random() * 300 + 150) : undefined,
      duration: selType === "video" || selType === "audio" ? `${Math.floor(Math.random()*2)}:${String(Math.floor(Math.random()*59)).padStart(2,"0")}` : undefined,
      dimensions: selType === "image" ? "1200×628" : undefined,
      preview: selType === "text" ? `AI-generated content based on your prompt:\n\n"${prompt}"` : undefined,
      tags:["AI Generated", oem],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:"rgba(17,24,39,0.55)", backdropFilter:"blur(6px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#E2E4EA]">
          <div className="w-8 h-8 bg-[#EEE9FF] rounded-xl flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#6B4EFF]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#111827]">Generate with AI</h3>
            <p className="text-xs text-[#9CA3AF]">
              {step === "type" ? "Choose an asset type" : step === "prompt" ? `Describe your ${selType}` : step === "generating" ? "AIDA is generating your asset…" : "Asset ready!"}
            </p>
          </div>
          <button onClick={onClose} className="ml-auto"><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#6B4EFF]" /></button>
        </div>

        <div className="px-6 py-5">
          {/* Step 1: Type */}
          {step === "type" && (
            <div className="grid grid-cols-2 gap-3">
              {ASSET_TYPES.map(t => {
                const Icon = t.icon;
                return (
                  <button key={t.type} onClick={() => { setSelType(t.type); setStep("prompt"); }}
                    className="flex flex-col items-start gap-2 p-4 border-2 border-[#E2E4EA] rounded-2xl hover:border-[#6B4EFF] hover:bg-[#F8F7FF] transition-all group text-left">
                    <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center group-hover:bg-[#EEE9FF]">
                      <Icon className="w-4.5 h-4.5 text-[#6B7280] group-hover:text-[#6B4EFF]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">{t.label}</p>
                      <p className="text-[11px] text-[#9CA3AF]">{t.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 2: Prompt */}
          {step === "prompt" && selType && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#374151] block mb-1.5">Describe what you want</label>
                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={4}
                  placeholder={
                    selType === "image" ? "e.g. Enterprise banner for Cisco SD-WAN campaign, deep violet gradient, modern tech aesthetic…" :
                    selType === "video" ? "e.g. 60-second explainer video for HPE GreenLake, enterprise IT audience, ROI focus…" :
                    selType === "text"  ? "e.g. Outreach email to CTO at a banking group about AWS cloud modernisation, consultative tone…" :
                                         "e.g. 30-second podcast ad spot for Cisco SD-WAN with Reddington, professional voiceover…"
                  }
                  className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#374151] resize-none focus:outline-none focus:border-[#6B4EFF]/60 placeholder-[#C4C9D4]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#374151] block mb-1.5">Campaign (optional)</label>
                  <input value={campaign} onChange={e => setCampaign(e.target.value)} placeholder="e.g. Q2 Enterprise Nurture"
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2 text-xs text-[#374151] focus:outline-none focus:border-[#6B4EFF]/60 placeholder-[#C4C9D4]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#374151] block mb-1.5">Brand / OEM</label>
                  <select value={oem} onChange={e => setOem(e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2 text-xs text-[#374151] focus:outline-none focus:border-[#6B4EFF]/60 bg-white">
                    {["Cisco","AWS","HPE","Direct"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setStep("type")} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl hover:border-[#9CA3AF]">Back</button>
                <button disabled={!prompt.trim()} onClick={startGeneration}
                  className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Generate
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Generating */}
          {step === "generating" && (
            <div className="py-6 flex flex-col items-center gap-5">
              <div className="w-16 h-16 bg-[#EEE9FF] rounded-2xl flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#6B4EFF] animate-spin" />
              </div>
              <div className="w-full space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#374151]">AIDA is generating your {selType}…</span>
                  <span className="font-bold text-[#6B4EFF]">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#F5F6FA] rounded-full overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-[#6B4EFF] to-[#9B84FF] rounded-full transition-all duration-100" style={{ width:`${progress}%` }} />
                </div>
                <p className="text-[11px] text-[#9CA3AF]">
                  {progress < 30 ? "Analysing prompt and context…" : progress < 60 ? "Generating content with AIDA AI…" : progress < 90 ? "Applying brand guidelines and optimising…" : "Finalising and quality-checking…"}
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Done */}
          {step === "done" && (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-500" />
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-1">Asset Generated!</h3>
              <p className="text-xs text-[#6B7280] mb-5">Your {selType} has been created and added to your asset library.</p>
              <div className="flex gap-2">
                <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Close</button>
                <button onClick={confirmGenerated} className="flex-1 bg-[#6B4EFF] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#5a3de8] flex items-center justify-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> View in Library
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Asset Detail Modal ─── */
function AssetDetail({ asset, onClose }: { asset: Asset; onClose: () => void }) {
  const meta = TYPE_META[asset.type];
  const Icon = meta.icon;
  const [copied, setCopied] = useState(false);
  const copyText = () => { if (asset.preview) { navigator.clipboard.writeText(asset.preview); setCopied(true); setTimeout(() => setCopied(false), 2000); } };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:"rgba(17,24,39,0.55)", backdropFilter:"blur(6px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2E4EA] flex-shrink-0">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${meta.bg}`}>
            <Icon className={`w-4 h-4 ${meta.color}`} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[#111827] truncate">{asset.title}</h3>
            <p className="text-[11px] text-[#9CA3AF]">{asset.createdAt} · {asset.campaign}</p>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#6B4EFF]" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Preview area */}
          {asset.type === "text" && asset.preview ? (
            <div className="bg-[#F5F6FA] rounded-xl p-4 text-xs text-[#374151] leading-relaxed whitespace-pre-wrap font-mono border border-[#E2E4EA]">
              {asset.preview}
            </div>
          ) : (
            <div className={`w-full h-52 rounded-2xl bg-gradient-to-br ${asset.gradient} flex flex-col items-center justify-center gap-3 relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage:"radial-gradient(circle at 30% 70%, white 1px, transparent 1px), radial-gradient(circle at 70% 30%, white 1px, transparent 1px)", backgroundSize:"40px 40px" }} />
              {(asset.type === "video" || asset.type === "audio") && (
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Play className="w-6 h-6 text-white ml-1" />
                </div>
              )}
              <Icon className="w-8 h-8 text-white/60" />
              <span className="text-white/80 text-xs font-semibold">{asset.dimensions ?? asset.duration ?? meta.label}</span>
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F5F6FA] rounded-xl p-3">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Type</p>
              <p className="text-xs font-semibold text-[#374151]">{meta.label}</p>
            </div>
            <div className="bg-[#F5F6FA] rounded-xl p-3">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Campaign</p>
              <p className="text-xs font-semibold text-[#374151] truncate">{asset.campaign}</p>
            </div>
            {asset.dimensions && (
              <div className="bg-[#F5F6FA] rounded-xl p-3">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Dimensions</p>
                <p className="text-xs font-semibold text-[#374151]">{asset.dimensions}</p>
              </div>
            )}
            {asset.duration && (
              <div className="bg-[#F5F6FA] rounded-xl p-3">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Duration</p>
                <p className="text-xs font-semibold text-[#374151]">{asset.duration}</p>
              </div>
            )}
            {asset.wordCount && (
              <div className="bg-[#F5F6FA] rounded-xl p-3">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Word Count</p>
                <p className="text-xs font-semibold text-[#374151]">{asset.wordCount} words</p>
              </div>
            )}
          </div>

          <div>
            <p className="text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">Prompt Used</p>
            <p className="text-xs text-[#374151] italic bg-[#F5F6FA] rounded-xl px-3 py-2 leading-relaxed">"{asset.prompt}"</p>
          </div>

          <div>
            <p className="text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {asset.tags.map(t => <span key={t} className="text-[11px] font-semibold text-[#6B4EFF] bg-[#EEE9FF] px-2.5 py-1 rounded-full">{t}</span>)}
            </div>
          </div>
        </div>

        <div className="flex gap-2 px-5 py-4 border-t border-[#E2E4EA] flex-shrink-0">
          {asset.type === "text" ? (
            <button onClick={copyText} className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 rounded-xl transition-all ${copied ? "bg-emerald-500 text-white" : "bg-[#6B4EFF] text-white hover:bg-[#5a3de8]"}`}>
              {copied ? <><CheckCircle2 className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy Text</>}
            </button>
          ) : (
            <button className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 bg-[#6B4EFF] text-white rounded-xl hover:bg-[#5a3de8]">
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          )}
          <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl hover:border-[#9CA3AF]">Close</button>
        </div>
      </div>
    </div>
  );
}

/* ─── Asset Card ─── */
function AssetCard({ asset, onClick }: { asset: Asset; onClick: () => void }) {
  const meta = TYPE_META[asset.type];
  const Icon = meta.icon;
  return (
    <div onClick={onClick} className="bg-white border-2 border-[#E2E4EA] rounded-2xl overflow-hidden cursor-pointer hover:border-[#6B4EFF]/50 hover:shadow-md transition-all group">
      {/* Thumbnail */}
      <div className={`w-full h-36 bg-gradient-to-br ${asset.gradient} relative overflow-hidden flex items-center justify-center`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage:"radial-gradient(circle at 25% 75%, white 1px, transparent 1px), radial-gradient(circle at 75% 25%, white 1px, transparent 1px)", backgroundSize:"32px 32px" }} />
        {asset.type === "text" && asset.preview ? (
          <div className="absolute inset-0 p-3 overflow-hidden">
            <p className="text-white/70 text-[9px] leading-relaxed font-mono line-clamp-6">{asset.preview}</p>
          </div>
        ) : (
          <>
            {(asset.type === "video" || asset.type === "audio") && (
              <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-1 group-hover:bg-white/30 transition-all">
                <Play className="w-5 h-5 text-white ml-0.5" />
              </div>
            )}
            <Icon className="w-7 h-7 text-white/40" />
          </>
        )}
        <div className="absolute top-2 left-2">
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${meta.bg} ${meta.color}`}>{meta.label}</span>
        </div>
        {(asset.dimensions || asset.duration) && (
          <div className="absolute bottom-2 right-2">
            <span className="text-[9px] text-white/70 bg-black/30 px-1.5 py-0.5 rounded backdrop-blur-sm">{asset.dimensions ?? asset.duration}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs font-bold text-[#111827] line-clamp-1">{asset.title}</p>
        <p className="text-[10px] text-[#9CA3AF] mt-0.5 line-clamp-1">{asset.campaign}</p>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_COLORS[asset.oem]}`}>{asset.oem}</span>
          <span className="text-[9px] text-[#C4C9D4]"><Clock className="w-2.5 h-2.5 inline mr-0.5" />{asset.createdAt}</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
const FILTERS: { label: string; type: AssetType | "all" }[] = [
  { label:"All Assets", type:"all" },
  { label:"Images",     type:"image" },
  { label:"Videos",     type:"video" },
  { label:"Text",       type:"text" },
  { label:"Audio",      type:"audio" },
];

export default function AssetsPage() {
  const [assets,       setAssets]       = useState<Asset[]>(SEED_ASSETS);
  const [typeFilter,   setTypeFilter]   = useState<AssetType | "all">("all");
  const [oemFilter,    setOemFilter]    = useState("All");
  const [search,       setSearch]       = useState("");
  const [showGenerate, setShowGenerate] = useState(false);
  const [detailAsset,  setDetailAsset]  = useState<Asset | null>(null);

  const filtered = assets.filter(a => {
    if (typeFilter !== "all" && a.type !== typeFilter) return false;
    if (oemFilter !== "All" && a.oem !== oemFilter) return false;
    const q = search.toLowerCase();
    if (q && !a.title.toLowerCase().includes(q) && !a.campaign.toLowerCase().includes(q)) return false;
    return true;
  });

  const counts = {
    all:   assets.length,
    image: assets.filter(a => a.type === "image").length,
    video: assets.filter(a => a.type === "video").length,
    text:  assets.filter(a => a.type === "text").length,
    audio: assets.filter(a => a.type === "audio").length,
  };

  const handleGenerated = (a: Asset) => { setAssets(prev => [a, ...prev]); setShowGenerate(false); };

  return (
    <DashboardLayout title="Assets">
      {showGenerate && <GenerateModal onClose={() => setShowGenerate(false)} onGenerated={handleGenerated} />}
      {detailAsset  && <AssetDetail asset={detailAsset} onClose={() => setDetailAsset(null)} />}

      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Asset Library</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">All AI-generated images, videos, text and audio for Reddington campaigns</p>
          </div>
          <button onClick={() => setShowGenerate(true)}
            className="flex items-center gap-2 bg-[#6B4EFF] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-colors shadow-sm shadow-[#6B4EFF]/30">
            <Sparkles className="w-3.5 h-3.5" /> Generate with AI
          </button>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-5 gap-3">
          {([
            { label:"Total Assets", value:counts.all,   color:"text-[#6B4EFF]", icon: Layers   },
            { label:"Images",       value:counts.image,  color:"text-violet-600", icon: ImageIcon },
            { label:"Videos",       value:counts.video,  color:"text-sky-600",    icon: Video     },
            { label:"Text",         value:counts.text,   color:"text-emerald-600",icon: FileText  },
            { label:"Audio",        value:counts.audio,  color:"text-rose-600",   icon: Mic       },
          ] as const).map(k => {
            const KIcon = k.icon;
            return (
              <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0">
                  <KIcon className={`w-4 h-4 ${k.color}`} />
                </div>
                <div>
                  <p className={`text-xl font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[10px] font-semibold text-[#9CA3AF]">{k.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Type pills */}
          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map(f => (
              <button key={f.type} onClick={() => setTypeFilter(f.type)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${typeFilter === f.type ? "bg-[#6B4EFF] text-white" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#6B4EFF]/40"}`}>
                {f.label} {f.type !== "all" ? `(${counts[f.type]})` : ""}
              </button>
            ))}
          </div>
          <div className="w-px h-5 bg-[#E2E4EA]" />
          {/* OEM filter */}
          <div className="flex gap-1.5">
            {["All","Cisco","AWS","HPE","Direct"].map(o => (
              <button key={o} onClick={() => setOemFilter(o)}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-full transition-all ${oemFilter === o ? "bg-[#6B4EFF] text-white" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#6B4EFF]/40"}`}>
                {o}
              </button>
            ))}
          </div>
          {/* Search */}
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets…"
              className="pl-8 pr-3 py-2 bg-white border border-[#E2E4EA] rounded-xl text-xs text-[#374151] focus:outline-none focus:border-[#6B4EFF]/60 placeholder-[#C4C9D4] w-52" />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-14 h-14 bg-[#F5F6FA] rounded-2xl flex items-center justify-center">
              <Layers className="w-7 h-7 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#9CA3AF]">No assets match your filters</p>
            <button onClick={() => setShowGenerate(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-[#6B4EFF] hover:underline">
              <Plus className="w-3.5 h-3.5" /> Generate your first asset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Generate card */}
            <div onClick={() => setShowGenerate(true)}
              className="border-2 border-dashed border-[#D1CBF9] rounded-2xl h-[13.5rem] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#6B4EFF] hover:bg-[#F8F7FF] transition-all group">
              <div className="w-10 h-10 bg-[#EEE9FF] rounded-xl flex items-center justify-center group-hover:bg-[#6B4EFF] transition-all">
                <Plus className="w-5 h-5 text-[#6B4EFF] group-hover:text-white" />
              </div>
              <p className="text-xs font-bold text-[#6B4EFF]">Generate New</p>
              <p className="text-[10px] text-[#9CA3AF]">AI-powered</p>
            </div>
            {filtered.map(a => (
              <AssetCard key={a.id} asset={a} onClick={() => setDetailAsset(a)} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
