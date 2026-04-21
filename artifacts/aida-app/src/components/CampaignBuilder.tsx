import { useState, useRef, useEffect } from "react";
import { Send, Bot, Download, Sparkles, Image as ImageIcon } from "lucide-react";
import { useBrand, ChatMessage, AssetType } from "@/context/BrandContext";

const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=700&q=80",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
];

function pickImage(prompt: string): string {
  let hash = 0;
  for (let i = 0; i < prompt.length; i++) hash = (hash * 31 + prompt.charCodeAt(i)) & 0xffffffff;
  return DEMO_IMAGES[Math.abs(hash) % DEMO_IMAGES.length];
}

function detectVisual(prompt: string): boolean {
  return /image|banner|poster|social|linkedin|instagram|facebook|twitter|ad|visual|graphic|design|illustration/i.test(prompt);
}

function detectAssetType(prompt: string): AssetType {
  if (/email|newsletter|sequence/i.test(prompt)) return "EMAIL";
  if (/brochure|pdf|report|whitepaper|guide/i.test(prompt)) return "BROCHURE";
  if (/banner|display|ad|advertisement/i.test(prompt)) return "BANNER";
  if (/video|animation|reel/i.test(prompt)) return "VIDEO";
  return "IMAGE";
}

function aiResponse(prompt: string, brandName: string, projectName: string): string {
  const type = detectAssetType(prompt);
  const isVisual = detectVisual(prompt);

  const intros = [
    `I've analysed your brief for the **${projectName}** project and generated the following asset for **${brandName}**:`,
    `Based on your prompt, here's what I've created for **${brandName}** — **${projectName}**:`,
    `Generating for **${brandName}** / **${projectName}**: here's the result:`,
  ];
  const intro = intros[Math.floor(Math.random() * intros.length)];

  if (isVisual) return `${intro}\n\n**${prompt.trim()}**\n\nThis ${type.toLowerCase()} has been saved to your Project Assets.`;
  if (type === "EMAIL") return `${intro}\n\n**Subject:** Introducing — built for your audience\n\nHi [First Name],\n\nWe're excited to share this with you. ${prompt.slice(0, 120)}...\n\nBest,\nThe ${brandName} Team\n\n*Saved to Project Assets → Emails.*`;
  if (type === "BROCHURE") return `${intro}\n\n**Brochure outline generated:**\n• Cover — ${brandName}\n• Challenge & Solution\n• Key Features\n• Case Studies\n• CTA\n\n*Saved to Project Assets → Brochures.*`;
  return `${intro}\n\nContent generated for your prompt:\n\n*${prompt.trim()}*\n\n*Saved to Project Assets.*`;
}

interface Props { projectId: string; }

export default function CampaignBuilder({ projectId }: Props) {
  const { addMessage, addAsset, getProjectMessages, activeBrand, activeProject, addCampaign, updateCampaign, completeCampaign } = useBrand();
  const msgs = getProjectMessages(projectId);
  const [input, setInput] = useState("");
  const [generating, setGenerating] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length, generating]);

  const submit = async () => {
    const text = input.trim();
    if (!text || generating) return;
    setInput("");

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    addMessage(projectId, { role: "user", content: text, timestamp: now });
    setGenerating(true);

    const assetName = text.slice(0, 50) + (text.length > 50 ? "..." : "");
    const campaignId = addCampaign({
      name: assetName,
      brandId: activeBrand?.id ?? "",
      brandName: activeBrand?.name ?? "Brand",
      projectId,
      projectName: activeProject?.name ?? "Project",
      status: "generating",
      progress: 0,
      startedAt: now,
    });

    const totalMs = 1800 + Math.random() * 800;
    const steps = [
      { pct: 20, status: "generating" as const, delay: totalMs * 0.2 },
      { pct: 55, status: "processing" as const, delay: totalMs * 0.5 },
      { pct: 85, status: "processing" as const, delay: totalMs * 0.8 },
    ];
    for (const step of steps) {
      await new Promise((r) => setTimeout(r, step.delay - (steps.indexOf(step) > 0 ? steps[steps.indexOf(step) - 1].delay : 0)));
      updateCampaign(campaignId, { status: step.status, progress: step.pct });
    }
    await new Promise((r) => setTimeout(r, totalMs * 0.2));

    const isVisual = detectVisual(text);
    const imageUrl = isVisual ? pickImage(text) : undefined;
    const assetType = detectAssetType(text);
    const content = aiResponse(text, activeBrand?.name ?? "Brand", activeProject?.name ?? "Project");

    addMessage(projectId, { role: "ai", content, imageUrl, assetName, assetType, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });

    const folder = isVisual ? "Images" : assetType === "EMAIL" ? "Emails" : assetType === "BROCHURE" ? "Brochures" : "Images";
    addAsset({ brandId: activeBrand!.id, projectId, name: assetName, type: assetType, prompt: text, imageUrl, folder });

    completeCampaign(campaignId);
    setGenerating(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
  };

  const displayedMsgs = [...msgs].reverse();

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {displayedMsgs.length === 0 && !generating && (
          <div className="flex flex-col items-center justify-center h-full py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EEE9FF] to-[#F5F6FA] flex items-center justify-center mb-4">
              <Sparkles className="w-7 h-7 text-[#6B4EFF]" />
            </div>
            <h3 className="text-sm font-bold text-[#111827] mb-1">Campaign Builder</h3>
            <p className="text-xs text-[#6B7280] max-w-xs leading-relaxed">
              Type a prompt to generate banners, social posts, emails, brochures, and more — all saved automatically to your project.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 justify-center">
              {["Create LinkedIn banner", "Write product email", "Generate social post", "Create campaign brochure"].map((s) => (
                <button
                  key={s}
                  onClick={() => { setInput(s); }}
                  className="text-xs font-medium text-[#6B4EFF] border border-[#6B4EFF]/20 bg-[#EEE9FF]/60 px-3 py-1.5 rounded-full hover:bg-[#EEE9FF] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {displayedMsgs.map((msg) => (
          <MessageBubble key={msg.id} msg={msg} />
        ))}

        {generating && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6B4EFF] to-[#9B7DFF] flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white border border-[#E2E4EA] rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                <span className="ml-1">AI is generating...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="flex-shrink-0 border-t border-[#F5F6FA] px-4 py-3 bg-white">
        <div className="flex items-end gap-3">
          <div className="flex-1 border border-[#E2E4EA] rounded-2xl px-4 py-3 focus-within:border-[#6B4EFF] focus-within:ring-1 focus-within:ring-[#6B4EFF]/20 transition-all bg-[#FAFAFA]">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="e.g. Create a LinkedIn banner for our AI product launch..."
              rows={2}
              className="w-full bg-transparent text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none resize-none"
            />
          </div>
          <button
            onClick={submit}
            disabled={!input.trim() || generating}
            className="w-10 h-10 flex items-center justify-center bg-[#6B4EFF] text-white rounded-xl hover:bg-[#5a3de8] transition-all disabled:opacity-40 hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-[#C4C9D4] mt-1.5 text-center">Press Enter to send — Shift+Enter for new line</p>
      </div>
    </div>
  );
}

function parseContent(content: string) {
  return content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>");
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div
          className="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm text-white"
          style={{ background: "linear-gradient(135deg,#6B4EFF,#9B7DFF)" }}
        >
          {msg.content}
          <div className="text-[10px] text-white/60 mt-1 text-right">{msg.timestamp}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6B4EFF] to-[#9B7DFF] flex items-center justify-center flex-shrink-0 mt-0.5">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="max-w-[80%] space-y-2">
        <div className="bg-white border border-[#E2E4EA] rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <p className="text-sm text-[#374151] leading-relaxed" dangerouslySetInnerHTML={{ __html: parseContent(msg.content) }} />
          <div className="text-[10px] text-[#C4C9D4] mt-1">{msg.timestamp}</div>
        </div>

        {msg.imageUrl && (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm">
            <img
              src={msg.imageUrl}
              alt={msg.assetName ?? "Generated asset"}
              className="w-full object-cover max-h-48"
              loading="lazy"
            />
            <div className="px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5 text-[#6B4EFF]" />
                <span className="text-xs font-semibold text-[#374151] truncate max-w-[200px]">{msg.assetName}</span>
              </div>
              <a
                href={msg.imageUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-[#6B4EFF] hover:underline"
              >
                <Download className="w-3 h-3" />
                Download
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
