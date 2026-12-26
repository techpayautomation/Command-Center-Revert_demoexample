import { useState, useRef, useEffect } from "react";
import {
  Image as ImageIcon, Video, FileText, Mic, Sparkles, Search,
  Download, Copy, Trash2, Eye, Plus, X, ChevronRight,
  Clock, Layers, CheckCircle2, Loader2, Play, ExternalLink,
  Filter, Star, FolderOpen, Link2, ChevronDown,
  SendHorizontal, RotateCcw, Wand2, ArrowLeft, History,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

interface ProjectStub { id: string; name: string; brand: string; linkedItems: { id: string; type: string; name: string; linkedAt: string }[] }

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
type AssetType = "image" | "video" | "text" | "audio";

interface Asset {
  id: string;
  chatId?: string;
  type: AssetType;
  title: string;
  campaign: string;
  oem: string;
  mediaUrl?: string;
  gradient: string;
  createdAt: string;       // display string
  rawDate: string;         // ISO for sorting
  status: string;
  dimensions?: string;
  duration?: string;
  wordCount?: number;
  preview?: string;
  tags: string[];
  prompt?: string;
}

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-AU", { day:"numeric", month:"short", year:"numeric" });
  } catch { return iso; }
}

function inferOem(title: string, campaign: string): string {
  const s = (title + " " + campaign).toLowerCase();
  if (s.includes("cisco")) return "Cisco";
  if (s.includes("aws"))   return "AWS";
  if (s.includes("hpe"))   return "HPE";
  return "Direct";
}

function inferGradient(type: AssetType, idx: number): string {
  const IMG = [
    "from-violet-600 via-indigo-700 to-slate-900",
    "from-amber-500 via-orange-600 to-red-700",
    "from-emerald-500 via-teal-600 to-cyan-800",
    "from-rose-400 via-pink-500 to-fuchsia-700",
    "from-sky-500 via-blue-600 to-indigo-800",
    "from-purple-500 via-violet-600 to-indigo-900",
    "from-teal-400 via-emerald-500 to-green-700",
    "from-orange-400 via-amber-500 to-yellow-600",
  ];
  const VID = [
    "from-slate-700 via-slate-800 to-slate-900",
    "from-zinc-700 via-zinc-800 to-zinc-900",
    "from-neutral-700 via-stone-800 to-stone-900",
  ];
  if (type === "video") return VID[idx % VID.length];
  return IMG[idx % IMG.length];
}

/* ─────────────────────────────────────────────
   CSV Assets — all 74 Mavic AI rows
───────────────────────────────────────────── */
type CsvRow = [string, string, AssetType, string, string, string, string]; // [id, chatId, type, campaign, title, mediaUrl, rawDate]

const CSV_ROWS: CsvRow[] = [
  ["69dba64a09054ee4398b243e","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d0-de379b11-a624-4c86-9000-7bc6510abdcd.jpeg","2026-04-12T14:03:54.010Z"],
  ["69dba64c09054ee4398b2444","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d1-097158e0-3260-4acb-a6e2-e495e9491a40.jpeg","2026-04-12T14:03:56.186Z"],
  ["69dba64d09054ee4398b244a","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d2-cf38c38f-7d26-430b-b8b3-ae5cd3012f96.jpeg","2026-04-12T14:03:57.163Z"],
  ["69dba64e09054ee4398b2450","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d3-fc9babe4-5065-4b44-ace7-e9bdb3a8cf19.jpeg","2026-04-12T14:03:58.579Z"],
  ["69dba65009054ee4398b2456","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d4-9a74f46a-fc6f-4072-beca-93eb33502576.jpeg","2026-04-12T14:04:00.005Z"],
  ["69dba65109054ee4398b245c","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d5-70d4ca01-4037-42a4-b9da-4180b88d46f5.jpeg","2026-04-12T14:04:01.410Z"],
  ["69dba65209054ee4398b2462","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d6-7217e1d1-7375-4877-8857-a6220545938a.jpeg","2026-04-12T14:04:02.870Z"],
  ["69dba65409054ee4398b2468","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d7-9f2302d6-a42d-44a9-87c2-023c75042cfe.jpeg","2026-04-12T14:04:04.076Z"],
  ["69dba65509054ee4398b246e","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d8-8d051bde-c559-4713-ad11-62b057fe96c2.jpeg","2026-04-12T14:04:05.168Z"],
  ["69dba65609054ee4398b2474","69dba4e709054ee4398b16c9","image","Hook Lab Carousel - AI Images","Hook Lab Method Carousel Slides","https://storage.googleapis.com/mavic-ai/media/69dba63e09054ee4398b23d9-9e9b4cbe-c486-4d92-af1b-cf166aa0c421.jpeg","2026-04-12T14:04:06.581Z"],
  ["69de86fef487f482c137d935","69de86bdf487f482c137d842","image","Satire Skincare Promotion Poster","Luxury Satire Product Poster","https://storage.googleapis.com/mavic-ai/media/69de86eff487f482c137d92a-c1f94f8f-8827-46ba-9d85-6441ba6f5a93.jpeg","2026-04-14T18:27:10.154Z"],
  ["69de8742900f8bd9619ac162","69de8735f487f482c137db89","video","Beautiful Advertising Video","Beautiful Advertising Video","https://storage.googleapis.com/mavic-ai/media/69de87c2900f8bd9619ac256-fcabce9e-f491-47be-81dc-544fec8e969d.mp4","2026-04-14T18:28:18.813Z"],
  ["69de8c05900f8bd9619acc54","69ddff69ea90ee36b4929619","image","YouTube Thumbnail for Product Release","Mavic Release YouTube Thumbnail","https://storage.googleapis.com/mavic-ai/media/69de9132900f8bd9619ad907-e2fb0c97-6a0d-4527-80ac-89518c423cad.png","2026-04-14T18:48:37.732Z"],
  ["69de91d1f487f482c137fb27","69de919c900f8bd9619ada9a","image","YouTube Thumbnail for New AI Models Release","New AI Models YouTube Thumbnail","https://storage.googleapis.com/mavic-ai/media/69de91cbf487f482c137fb1c-584ee407-0d5f-478c-810e-a6ad099dc17a.jpeg","2026-04-14T19:13:21.537Z"],
  ["69de9288900f8bd9619add78","69de923ff487f482c137fcee","image","YouTube Thumbnail: New AI Models","Gemini 3.1 and Kling v3 Announcement","https://storage.googleapis.com/mavic-ai/media/69de9281900f8bd9619add6d-8288d663-14c8-4a18-8d87-702fc1f8ae47.jpeg","2026-04-14T19:16:24.196Z"],
  ["69de9310f487f482c137ffaa","69de92edf487f482c137ff09","image","New AI Models Announcement Thumbnail","Gemini 3.1 and Kling v3 YouTube Thumbnail","https://storage.googleapis.com/mavic-ai/media/69de9309f487f482c137ffa3-68e6318f-d29d-4d37-abab-fffc1a2131da.png","2026-04-14T19:18:40.287Z"],
  ["69de939b900f8bd9619ae138","69de92edf487f482c137ff09","image","Making an Ad Thumbnail","Making an Ad with Gemini and Kling Thumbnail","https://storage.googleapis.com/mavic-ai/media/69de9394900f8bd9619ae12e-14fc5e4f-d67e-42a6-a8a4-b87341af29e2.png","2026-04-14T19:20:59.161Z"],
  ["69e8804e83c8304685ba4521","69e8803899c9ceda7e55cae3","video","Animated Food Marketing Content","Animated Food Marketing Content","https://storage.googleapis.com/mavic-ai/media/69e8807b83c8304685ba4cd8-1038cee3-6803-4799-9614-b9e85a49c552.mp4","2026-04-22T08:01:18.327Z"],
  ["69e881901b2acf226246e977","69e8817d83c8304685ba7e1c","video","Animated F&B Content","Animated F&B Content","https://storage.googleapis.com/mavic-ai/media/69e881bd1b2acf226246ee15-fc508d7a-838f-4be0-a30f-6799d3b0426d.mp4","2026-04-22T08:06:40.401Z"],
  ["69e8830983c8304685baa285","69e8817d83c8304685ba7e1c","video","Animated F&B Content - Corrected","Animated F&B Content - Corrected","https://storage.googleapis.com/mavic-ai/media/69e8836e83c8304685baaba3-d8161094-3f5d-4fbd-92f9-58d513c53c9c.mp4","2026-04-22T08:12:57.632Z"],
  ["69e88be01b2acf226247bf8f","69e88bcf1b2acf226247bd52","video","Mavic AI Robot Promo","Mavic AI Robot Promo","https://storage.googleapis.com/mavic-ai/media/69e88c821b2acf226247d039-2d6bfbc0-8397-4a09-8712-7ea41683f570.mp4","2026-04-22T08:50:40.361Z"],
  ["69e88cb483c8304685bb0388","69e88ca483c8304685bb0197","video","Sass AI Croissant Product Video","Sass AI Croissant Product Video","https://storage.googleapis.com/mavic-ai/media/69e88d1583c8304685bb0d84-a02ae23c-c988-495a-90be-7562ca656db3.mp4","2026-04-22T08:54:12.504Z"],
  ["69e9ce7fe2fd347b243543a0","69e9ce6ce2fd347b243540e2","video","Historical Singapore Life","Historical Singapore Life","https://storage.googleapis.com/mavic-ai/media/69e9cefae2fd347b243551a8-582eda40-0857-4570-8ecc-1e37fc2b4b00.mp4","2026-04-23T07:47:11.157Z"],
  ["69e9d069415933c94e9ad8a9","69e9d053e2fd347b24355e16","video","Museum of Ice Cream Singapore Promo","Museum of Ice Cream Singapore Promo","https://storage.googleapis.com/mavic-ai/media/69e9d0d8415933c94e9af17a-97e11975-6180-4118-a16f-ae5582319c71.mp4","2026-04-23T07:55:21.908Z"],
  ["69e9d131e2fd347b24356844","69e9d123415933c94e9b013b","video","Museum of Ice Cream Singapore Video","Museum of Ice Cream Singapore Video","https://storage.googleapis.com/mavic-ai/media/69e9d216e2fd347b243599e8-04e6d56e-a3b6-4916-ab40-f77201a74a19.mp4","2026-04-23T07:58:41.799Z"],
  ["69eb513b24c99748241b5cba","69eb50f40dd76b0276cca4be","video","Elegant Breakfast Animation","Elegant Breakfast Animation","https://storage.googleapis.com/mavic-ai/media/69eb51cc24c99748241b65a1-4451ac22-a517-4607-8b09-99a6cf5a56f9.mp4","2026-04-24T11:17:15.579Z"],
  ["69eb520724c99748241b671f","69eb52010dd76b0276ccab34","video","Mavic Brand Content - Whimsical Breakfast Assembly","Mavic Brand Content - Whimsical Breakfast Assembly","https://storage.googleapis.com/mavic-ai/media/69eb525424c99748241b6801-bb8d8926-85ff-4efa-8297-a93e7d4c4255.mp4","2026-04-24T11:20:39.987Z"],
  ["69eb52870dd76b0276ccb0bd","69eb527224c99748241b6951","video","Breakfast Assembly Animation Retrial","Breakfast Assembly Animation Retrial","https://storage.googleapis.com/mavic-ai/media/69eb52c80dd76b0276ccb74b-37f29b70-80b0-4fdc-ab6b-8cf5ad247937.mp4","2026-04-24T11:22:47.231Z"],
  ["69eb53f624c99748241b7820","69eb53f124c99748241b7729","video","Breakfast Assembly Animation","Breakfast Assembly Animation","https://storage.googleapis.com/mavic-ai/media/69eb547724c99748241b84ef-87f44d8a-fdd9-4597-af11-855aa44c5e94.mp4","2026-04-24T11:28:54.243Z"],
  ["69eb550124c99748241b936a","69eb54fc24c99748241b9288","video","Whimsical Breakfast Assembly Video","Whimsical Breakfast Assembly Video","https://storage.googleapis.com/mavic-ai/media/69eb558324c99748241ba09a-71dcdecc-47e8-492a-a2a3-86ba67c9c21d.mp4","2026-04-24T11:33:21.115Z"],
  ["69ec510224c9974824229330","69ea1625d941418507ef062a","image","Product Comparison Table Image","AI Video Models Comparison Table","https://storage.googleapis.com/mavic-ai/media/69ec510024c99748242292e9-f9bde77c-8ea7-4441-b2f6-08f15dfae699.png","2026-04-25T05:28:34.951Z"],
  ["69ef175a37003ab0225a4cb2","69ef173e21e714c9de99cceb","image","Malaysian Tax Income Infographic","Taxable vs Non-Taxable Income Malaysia","https://storage.googleapis.com/mavic-ai/media/69ef175737003ab0225a4bfc-2eb569db-4bbd-4cf2-b2fd-7396a1a315fb.png","2026-04-27T07:59:22.147Z"],
  ["69ef46ca21e714c9de9a69cb","69ef45fe37003ab0225d4787","image","GPT 5.5 Educational Post","GPT 5.5 AI Evolution Abstract Design","https://storage.googleapis.com/mavic-ai/media/69ef46c721e714c9de9a6981-98177ed1-e65b-4143-b071-e4b319f32a50.png","2026-04-27T11:21:46.620Z"],
  ["69f6f6b8e6bcef2b1400952b","69f6f6a0e6bcef2b1400947a","image","Generic High-Cut Sneaker","High-Cut Sneaker on Blank Background","https://storage.googleapis.com/mavic-ai/media/69f6f6b4e6bcef2b14009523-16bed6ad-73e7-48fc-a137-7f9569a87e27.png","2026-05-03T07:18:16.267Z"],
  ["69f6f817e6bcef2b14009c59","69f6f7f9e6bcef2b14009b4e","image","Energy Sneaker Street Art Showcase","Energy AI Sneaker Against Vibrant Street Art","https://storage.googleapis.com/mavic-ai/media/69f6f815e6bcef2b14009c52-a28eddad-690d-482d-ba3c-2f98bd7a6cb1.png","2026-05-03T07:24:07.906Z"],
  ["69f6fa79e6bcef2b14009eae","69f6fa5a5d2d7bfdcb86989c","image","Energy Sneakers Café Scene","Energy Sneakers in Casual Café","https://storage.googleapis.com/mavic-ai/media/69f6fa76e6bcef2b14009ea7-2c99a581-72ca-4349-b36a-77d0cd2d75e9.png","2026-05-03T07:34:17.681Z"],
  ["69f6fd91e6bcef2b1400a844","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd65e6bcef2b1400a7e8-fd6883d5-ad2c-48a7-8537-3189c788e606.png","2026-05-03T07:47:29.155Z"],
  ["69f6fd92e6bcef2b1400a84a","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd6de6bcef2b1400a800-5864a2b1-ca8e-4a52-8d85-7948d8e32671.png","2026-05-03T07:47:30.506Z"],
  ["69f6fd93e6bcef2b1400a850","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd74e6bcef2b1400a816-99c266e1-4199-4174-b805-23d00facc0f0.png","2026-05-03T07:47:31.348Z"],
  ["69f6fd94e6bcef2b1400a856","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd7ee6bcef2b1400a82f-fd4bee77-1cc8-419b-82ce-37e54f1e9ea0.png","2026-05-03T07:47:32.006Z"],
  ["69f6fd94e6bcef2b1400a85c","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd86e6bcef2b1400a836-94421bbc-d603-4c26-b13d-37590f6ee21f.png","2026-05-03T07:47:32.715Z"],
  ["69f6fd95e6bcef2b1400a862","69f6fd48e6bcef2b1400a710","image","Collagen Peptide Product Range","Generic Collagen Product Collection","https://storage.googleapis.com/mavic-ai/media/69f6fd8ee6bcef2b1400a83d-a0898a55-a37d-4b60-89af-b11984275718.png","2026-05-03T07:47:33.439Z"],
  ["69f6ff275d2d7bfdcb86a350","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6fed55d2d7bfdcb86a2ee-03f767aa-0788-4241-9dee-42050a99aa63.png","2026-05-03T07:54:15.483Z"],
  ["69f6ff285d2d7bfdcb86a356","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6fee05d2d7bfdcb86a2f5-8349080f-1358-4617-bf5b-aa580ff69924.png","2026-05-03T07:54:16.975Z"],
  ["69f6ff2a5d2d7bfdcb86a36d","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6feec5d2d7bfdcb86a2fc-97e82dd6-8f84-4c5f-a0ea-70f068bda44c.png","2026-05-03T07:54:18.405Z"],
  ["69f6ff2b5d2d7bfdcb86a373","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6fef75d2d7bfdcb86a303-b01ec337-b55c-439f-8c57-a327c3643ff0.png","2026-05-03T07:54:19.465Z"],
  ["69f6ff2c5d2d7bfdcb86a379","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6ff025d2d7bfdcb86a31b-a4127323-4d14-44c0-93ab-17a94386e51a.png","2026-05-03T07:54:20.539Z"],
  ["69f6ff2d5d2d7bfdcb86a37f","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6ff0d5d2d7bfdcb86a322-442bab01-be2f-4295-b3c8-51b5693e5f60.png","2026-05-03T07:54:21.656Z"],
  ["69f6ff2e5d2d7bfdcb86a396","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6ff185d2d7bfdcb86a342-ba33d63c-b8c0-425a-a798-0a69da57c7a7.png","2026-05-03T07:54:22.742Z"],
  ["69f6ff2f5d2d7bfdcb86a39f","69f6fea3e6bcef2b1400abfa","image","Harmony Peptide Pastel Lifestyle Shotlist","Organic Social Media Product Photography","https://storage.googleapis.com/mavic-ai/media/69f6ff235d2d7bfdcb86a349-aa5eb26d-821f-44ef-8237-8371b9d77b5c.png","2026-05-03T07:54:23.701Z"],
  ["69f703d05d2d7bfdcb86b7f7","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f7037f5d2d7bfdcb86b7ae-58331c80-2211-4ab2-b3f2-7af85588d375.png","2026-05-03T08:14:08.860Z"],
  ["69f703d25d2d7bfdcb86b7fd","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f7038a5d2d7bfdcb86b7b5-f0bdde6f-285f-434f-9e3f-efa3976b5a06.png","2026-05-03T08:14:10.514Z"],
  ["69f703d35d2d7bfdcb86b803","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703955d2d7bfdcb86b7cb-4d7c82b1-048e-4177-9ccc-da33c3d5fc23.png","2026-05-03T08:14:11.679Z"],
  ["69f703d45d2d7bfdcb86b809","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703a15d2d7bfdcb86b7d4-4ba6dfe3-9b5c-403b-a2e6-5d7ebdf99f3b.png","2026-05-03T08:14:12.790Z"],
  ["69f703d65d2d7bfdcb86b80f","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703ac5d2d7bfdcb86b7db-d3e93d74-b6f0-4fe3-afea-597614bcc8f4.png","2026-05-03T08:14:14.197Z"],
  ["69f703d85d2d7bfdcb86b815","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703b75d2d7bfdcb86b7e2-d34bc4f7-d9f2-4e62-97ac-ce5e1660f667.png","2026-05-03T08:14:16.007Z"],
  ["69f703d95d2d7bfdcb86b81b","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703c25d2d7bfdcb86b7e9-2f3a84bd-68e1-4530-b7f7-d455233aa4c4.png","2026-05-03T08:14:17.519Z"],
  ["69f703da5d2d7bfdcb86b821","69f7034fe6bcef2b1400c131","image","Glow Hearts Lifestyle Shotlist - Pastel Pink Theme","Glow Hearts Organic Social Media Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f703cd5d2d7bfdcb86b7f0-601ff3a0-2dae-4ae4-bf2e-669405e1ba67.png","2026-05-03T08:14:18.713Z"],
  ["69f755935d2d7bfdcb87803b","69f7557a5d2d7bfdcb877f5e","image","Gradient Blue Moisturizer Product","Beautiful Gradient Blue Moisturizer","https://storage.googleapis.com/mavic-ai/media/69f755905d2d7bfdcb878034-15610f14-a6c0-4654-8ee1-0316f678505e.png","2026-05-03T14:02:59.578Z"],
  ["69f7573ee6bcef2b1401918b","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f756ebe6bcef2b1401909d-1e04197d-5be2-42a9-86cd-e1a1429c027a.png","2026-05-03T14:10:06.516Z"],
  ["69f7573fe6bcef2b14019191","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f756f7e6bcef2b140190d4-4b160bfb-5a9f-42f8-8382-0861889a9595.png","2026-05-03T14:10:07.510Z"],
  ["69f75740e6bcef2b14019197","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f75703e6bcef2b1401912b-297cc047-66c9-485c-9814-7c2da41f0859.png","2026-05-03T14:10:08.343Z"],
  ["69f75741e6bcef2b1401919d","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f7570ee6bcef2b14019135-dbc3bd02-0cce-4bb7-a131-9a32dec66111.png","2026-05-03T14:10:09.187Z"],
  ["69f75742e6bcef2b140191a3","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f7571ae6bcef2b1401914d-e537518d-0a31-446c-85f0-1a84f32e2678.png","2026-05-03T14:10:10.108Z"],
  ["69f75743e6bcef2b140191a9","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f75725e6bcef2b14019165-0ddb0060-7eaf-4699-b8e7-97f7ac2c82f8.png","2026-05-03T14:10:11.280Z"],
  ["69f75744e6bcef2b140191af","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f75730e6bcef2b1401917d-a044cf09-0893-43d8-8f03-c52b7449944a.png","2026-05-03T14:10:12.172Z"],
  ["69f75745e6bcef2b140191b5","69f756c05d2d7bfdcb878397","image","Aqua Dew Product Shotlist - Water & Nature Theme","Aqua Dew Hydrating Lifestyle Collection","https://storage.googleapis.com/mavic-ai/media/69f7573be6bcef2b14019184-77f95c2b-88a5-4e2c-a3db-fb041c69e97c.png","2026-05-03T14:10:13.098Z"],
  ["69f897d9e4a6076fadf19ec2","69f897c8359352977f996cdf","video","Aqua Dew Moisturizer Animation","Aqua Dew Moisturizer Animation","https://storage.googleapis.com/mavic-ai/media/69f8983ce4a6076fadf19fad-361e2993-ca62-486b-8a34-c0cef86b79db.mp4","2026-05-04T12:58:01.602Z"],
  ["69f8992be4a6076fadf1b3d7","69f89917359352977f997fd8","video","Aqua Dew Water Drop Animation","Aqua Dew Water Drop Animation","https://storage.googleapis.com/mavic-ai/media/69f89aafe4a6076fadf1b477-8f71fd94-f208-4bb2-9071-bf2cca28443e.mp4","2026-05-04T13:03:39.893Z"],
  ["69f89b8d359352977f998744","69f89b7b359352977f99869f","video","Aqua Dew Product Animation","Aqua Dew Product Animation","https://storage.googleapis.com/mavic-ai/media/69f89bff359352977f9987de-0e62fd54-89f7-4d89-9c9a-6a7f8365329e.mp4","2026-05-04T13:13:49.770Z"],
  ["69f960865b98730ad77344d2","69f96011e2d6244be0cf7aed","image","Generated Images","Modern Digital Artwork","https://storage.googleapis.com/mavic-ai/generated-images/69f960825b98730ad77344c0-2e309558-04e7-4906-8b4b-ce444cb4c2bb.jpg","2026-05-05T03:14:14.356Z"],
  ["6a02cbd972bab419f595ae07","6a02cbb072bab419f595a9ba","image","Glow Hearts Sakura Photoshoot","Sakura Beauty Collection","https://storage.googleapis.com/mavic-ai/media/6a02cbd672bab419f595adbc-2db9453a-f2b2-4f78-82e6-88b2619641f2.png","2026-05-12T06:42:33.479Z"],
  ["6a02eae572bab419f5966372","6a02eabe72bab419f5966281","image","Glow Hearts Sakura Product Promotion","Sakura-themed Glow Hearts Beauty Promotion","https://storage.googleapis.com/mavic-ai/media/6a02eae272bab419f596636b-045739b1-477d-42cf-a464-c601d7994ada.png","2026-05-12T08:55:01.450Z"],
];

const CSV_ASSETS: Asset[] = CSV_ROWS.map(([id, chatId, type, campaign, title, mediaUrl, rawDate], idx) => ({
  id, chatId, type, campaign, title, mediaUrl, rawDate,
  oem: inferOem(title, campaign),
  gradient: inferGradient(type, idx),
  createdAt: fmtDate(rawDate),
  status: "completed",
  tags: [type === "image" ? "Image" : type === "video" ? "Video" : type, campaign],
  prompt: undefined,
}));

/* ─── Demo-generated image (served from /public) ─── */
const DEMO_IMAGE_ASSETS: Asset[] = [
  {
    id:"DEMO001", type:"image",
    title:"Aqua Dew Hydrating Lifestyle Collection",
    prompt:"Premium blue gradient moisturizer serum bottle with pump dispenser, placed on smooth river rocks beside crystal clear flowing water, lush green foliage in background, soft natural daylight, luxury beauty product photography",
    campaign:"Aqua Dew Product Shotlist – Water & Nature Theme",
    oem:"Direct",
    mediaUrl:"/demo-aqua-dew-asset.png",
    gradient:"from-sky-400 via-cyan-500 to-teal-700",
    createdAt:"3 May 2026", rawDate:"2026-05-03T14:15:00Z",
    status:"completed", dimensions:"1024×1280",
    tags:["Image","Lifestyle","Beauty","Product"],
  },
];

/* ─── Existing Text & Audio (kept as-is) ─── */
const TEXT_AUDIO_ASSETS: Asset[] = [
  {
    id:"A010", type:"text", title:"Telstra SD-WAN Executive Email — Day 1",
    prompt:"Day 1 outreach email for Telstra Network Architect, SD-WAN MPLS replacement, pain point focus, consultative tone",
    campaign:"Q2 Enterprise Nurture", oem:"Cisco", gradient:"from-violet-500 to-indigo-700",
    createdAt:"12 May 2026", rawDate:"2026-05-12T00:00:00Z", status:"completed", wordCount:248,
    preview:"Subject: Cutting Telstra's WAN costs before the September MPLS renewal\n\nHi Michael,\n\nWith your MPLS contract renewal coming up in September, the window to lock in significant cost savings is closing fast. Enterprise networks of Telstra's scale typically see 38–45% WAN cost reduction in year one with Cisco Catalyst SD-WAN — and Reddington is the only Diamond Cisco Partner in ANZ with the capacity to deliver this at your timeline...",
    tags:["Email","Day 1","Outreach","Cisco"],
  },
  {
    id:"A011", type:"text", title:"NAB GreenLake RFP Executive Summary",
    prompt:"Executive summary for NAB Banking Group HPE GreenLake RFP response, $750K scope, financial services compliance focus",
    campaign:"NAB GreenLake Proposal", oem:"HPE", gradient:"from-emerald-500 to-teal-700",
    createdAt:"12 May 2026", rawDate:"2026-05-12T00:01:00Z", status:"completed", wordCount:520,
    preview:"Executive Summary\n\nReddington recommends a HPE GreenLake Flex Capacity deployment to address NAB Banking Group's compute modernisation requirements ahead of the June financial year-end deadline. This proposal covers a 600-core primary compute environment with managed services wrapper, delivering full infrastructure-as-a-service with 99.99% SLA...",
    tags:["RFP","Executive Summary","Proposal","HPE"],
  },
  {
    id:"A012", type:"text", title:"Woolworths GenAI LinkedIn Post",
    prompt:"LinkedIn post announcing Reddington and Woolworths AI platform partnership, professional B2B tone, 150 words max",
    campaign:"Woolworths GenAI POC", oem:"AWS", gradient:"from-amber-500 to-orange-700",
    createdAt:"11 May 2026", rawDate:"2026-05-11T00:00:00Z", status:"completed", wordCount:142,
    preview:"Excited to share that Reddington has partnered with Woolworths Group to build Australia's most advanced retail GenAI platform on AWS SageMaker.\n\nThe results from our 90-day POC speak for themselves: 94% accuracy on demand forecasting, 31% reduction in overstock events, and a pathway to $40M in annual supply chain savings...",
    tags:["LinkedIn","Announcement","Social","AWS"],
  },
  {
    id:"A013", type:"text", title:"BHP SD-WAN Pilot Proposal — Executive Brief",
    prompt:"One-page executive brief for BHP Billiton IT Director, Cisco SD-WAN pilot at Newman WA, 60-day timeline, business case",
    campaign:"BHP SD-WAN Demo", oem:"Cisco", gradient:"from-sky-500 to-blue-700",
    createdAt:"11 May 2026", rawDate:"2026-05-11T00:01:00Z", status:"completed", wordCount:380,
    preview:"To: James Rodriguez, IT Director — Global, BHP Billiton\nRe: Cisco SD-WAN Pilot — Newman WA Site\n\nFollowing our live demonstration on 11 May 2026, Reddington proposes a 60-day pilot deployment of Cisco Catalyst SD-WAN at the Newman, Western Australia site...",
    tags:["Proposal","Pilot","Brief","Cisco"],
  },
  {
    id:"A014", type:"audio", title:"Reddington Podcast Intro — 15 Sec",
    prompt:"15-second podcast intro jingle for 'Reddington Tech Insights', corporate and modern, upbeat but professional",
    campaign:"Brand Awareness", oem:"Direct", gradient:"from-rose-500 via-pink-600 to-fuchsia-700",
    createdAt:"10 May 2026", rawDate:"2026-05-10T00:00:00Z", status:"completed", duration:"0:15",
    tags:["Podcast","Intro","Brand"],
  },
  {
    id:"A015", type:"audio", title:"Cisco SD-WAN Ad Spot — 30 Sec",
    prompt:"30-second radio/podcast ad spot for Cisco SD-WAN with Reddington, enterprise audience, problem-solution narrative",
    campaign:"Q2 Enterprise Nurture", oem:"Cisco", gradient:"from-indigo-500 via-violet-600 to-purple-800",
    createdAt:"10 May 2026", rawDate:"2026-05-10T00:01:00Z", status:"completed", duration:"0:31",
    tags:["Ad","Radio","Podcast","Cisco"],
  },
  {
    id:"A016", type:"audio", title:"AWS GenAI Platform Voiceover",
    prompt:"Professional voiceover for AWS GenAI platform explainer video, warm authoritative tone, 90 seconds",
    campaign:"Woolworths GenAI POC", oem:"AWS", gradient:"from-amber-400 via-orange-500 to-red-600",
    createdAt:"9 May 2026", rawDate:"2026-05-09T00:00:00Z", status:"completed", duration:"1:28",
    tags:["Voiceover","Explainer","Video","AWS"],
  },
];

/* ─── Merged & sorted ─── */
const SEED_ASSETS: Asset[] = [...CSV_ASSETS, ...DEMO_IMAGE_ASSETS, ...TEXT_AUDIO_ASSETS]
  .sort((a, b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime());

/* ─────────────────────────────────────────────
   UI Constants
───────────────────────────────────────────── */
const TYPE_META: Record<AssetType, { label: string; color: string; bg: string; icon: React.FC<{className?:string}> }> = {
  image: { label:"Image",  color:"text-emerald-700", bg:"bg-emerald-50 border-emerald-200",  icon: ImageIcon },
  video: { label:"Video",  color:"text-sky-600",    bg:"bg-sky-50 border-sky-200",         icon: Video     },
  text:  { label:"Text",   color:"text-emerald-600",bg:"bg-emerald-50 border-emerald-200", icon: FileText  },
  audio: { label:"Audio",  color:"text-rose-600",   bg:"bg-rose-50 border-rose-200",       icon: Mic       },
};
const OEM_COLORS: Record<string, string> = {
  Cisco:      "text-sky-600 bg-sky-50 border-sky-200",
  AWS:        "text-amber-600 bg-amber-50 border-amber-200",
  HPE:        "text-emerald-600 bg-emerald-50 border-emerald-200",
  Direct:     "text-emerald-700 bg-emerald-50 border-emerald-200",
};

/* ─── Thumbnail ─── */
function Thumbnail({ asset, className = "w-full h-36" }: { asset: Asset; className?: string }) {
  const [imgErr, setImgErr] = useState(false);
  const meta = TYPE_META[asset.type];
  const Icon = meta.icon;

  if (asset.mediaUrl && !imgErr) {
    if (asset.type === "image") {
      return (
        <div className={`${className} overflow-hidden bg-[#F0F0F0] relative`}>
          <img src={asset.mediaUrl} alt={asset.title} className="w-full h-full object-cover"
            onError={() => setImgErr(true)} />
        </div>
      );
    }
    if (asset.type === "video") {
      return (
        <div className={`${className} overflow-hidden bg-slate-900 relative`}>
          <video src={asset.mediaUrl} className="w-full h-full object-cover opacity-75"
            preload="metadata" muted playsInline />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-11 h-11 bg-white/25 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Play className="w-5 h-5 text-white ml-0.5" />
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className={`${className} bg-gradient-to-br ${asset.gradient} flex items-center justify-center relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage:"radial-gradient(circle at 25% 75%, white 1px, transparent 1px)", backgroundSize:"28px 28px" }} />
      {asset.type === "text" && asset.preview ? (
        <div className="absolute inset-0 p-3 overflow-hidden">
          <p className="text-white/60 text-[8px] leading-relaxed font-mono line-clamp-6">{asset.preview}</p>
        </div>
      ) : (
        <>
          {(asset.type === "video" || asset.type === "audio") && (
            <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Play className="w-5 h-5 text-white ml-0.5" />
            </div>
          )}
          <Icon className="w-7 h-7 text-white/30" />
        </>
      )}
    </div>
  );
}

/* ─── All unique group titles (for dropdown) ─── */
const ALL_GROUPS: string[] = Array.from(
  new Set(SEED_ASSETS.map(a => a.campaign).filter(Boolean))
).sort();

/* ─── Generate Modal ─── */
const ASSET_TYPES: { type: AssetType; label: string; desc: string; icon: React.FC<{className?:string}> }[] = [
  { type:"image", label:"Image",  desc:"Banners, social cards, infographics", icon: ImageIcon },
  { type:"video", label:"Video",  desc:"Explainers, reels, ad spots",          icon: Video     },
  { type:"text",  label:"Text",   desc:"Emails, copy, proposals, social posts",icon: FileText  },
  { type:"audio", label:"Audio",  desc:"Voiceovers, jingles, podcast intros",  icon: Mic       },
];

function GenerateModal({ onClose, onGenerated }: { onClose: () => void; onGenerated: (a: Asset) => void }) {
  const [step,       setStep]       = useState<"type" | "prompt" | "generating" | "done">("type");
  const [selType,    setSelType]    = useState<AssetType | null>(null);
  const [prompt,     setPrompt]     = useState("");
  const [campaign,   setCampaign]   = useState("");
  const [oem,        setOem]        = useState("Cisco");
  const [progress,   setProgress]   = useState(0);
  const [genError,   setGenError]   = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const timerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const abortRef   = useRef<AbortController | null>(null);

  const startGeneration = async () => {
    setStep("generating");
    setProgress(0);
    setGenError(null);
    setImageDataUrl(null);

    if (selType === "image") {
      abortRef.current = new AbortController();
      const tickInterval = setInterval(() => {
        setProgress(p => (p < 90 ? p + 1 : p));
      }, 300);

      try {
        const res = await fetch("/api/generate-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, aspectRatio: "16:9" }),
          signal: abortRef.current.signal,
        });

        clearInterval(tickInterval);

        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: "Unknown error" }));
          setGenError((err as { error: string }).error ?? "Generation failed");
          setStep("prompt");
          return;
        }

        const data = await res.json() as { b64_json: string };
        setImageDataUrl(`data:image/jpeg;base64,${data.b64_json}`);
        setProgress(100);
        setTimeout(() => setStep("done"), 400);
      } catch (e: unknown) {
        clearInterval(tickInterval);
        if (e instanceof Error && e.name !== "AbortError") {
          setGenError("Network error — please try again.");
          setStep("prompt");
        }
      }
    } else {
      timerRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { clearInterval(timerRef.current!); setStep("done"); return 100; }
          return p + 2;
        });
      }, 50);
    }
  };

  const confirmGenerated = () => {
    if (!selType) return;
    const gradients: Record<AssetType, string> = {
      image:"from-violet-600 via-indigo-700 to-slate-900",
      video:"from-slate-700 via-slate-800 to-slate-900",
      text: "from-emerald-500 via-teal-600 to-cyan-800",
      audio:"from-rose-500 via-pink-600 to-fuchsia-700",
    };
    const now = new Date().toISOString();
    onGenerated({
      id:`A${Date.now()}`, type:selType,
      title: prompt.length > 0 ? prompt.slice(0,60) + (prompt.length > 60 ? "…" : "") : `New ${TYPE_META[selType].label}`,
      prompt, campaign: campaign || "Uncategorised", oem,
      gradient: gradients[selType],
      mediaUrl: imageDataUrl ?? undefined,
      createdAt:"Just now", rawDate: now, status:"completed",
      wordCount: selType === "text" ? Math.floor(Math.random()*300+150) : undefined,
      duration: (selType === "video" || selType === "audio") ? `${Math.floor(Math.random()*2)}:${String(Math.floor(Math.random()*59)).padStart(2,"0")}` : undefined,
      tags:["AI Generated", oem],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:"rgba(17,24,39,0.55)", backdropFilter:"blur(6px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#E2E4EA]">
          <div className="w-8 h-8 bg-[#E8F5EE] rounded-xl flex items-center justify-center"><Sparkles className="w-4 h-4 text-[#1A7340]" /></div>
          <div>
            <h3 className="text-sm font-bold text-[#111827]">Generate with AI</h3>
            <p className="text-xs text-[#9CA3AF]">{step === "type" ? "Choose an asset type" : step === "prompt" ? `Describe your ${selType}` : step === "generating" ? "AIDA is generating…" : "Asset ready!"}</p>
          </div>
          <button onClick={onClose} className="ml-auto"><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#1A7340]" /></button>
        </div>
        <div className="px-6 py-5">
          {step === "type" && (
            <div className="grid grid-cols-2 gap-3">
              {ASSET_TYPES.map(t => { const Icon = t.icon; return (
                <button key={t.type} onClick={() => { setSelType(t.type); setStep("prompt"); }}
                  className="flex flex-col items-start gap-2 p-4 border-2 border-[#E2E4EA] rounded-2xl hover:border-[#1A7340] hover:bg-[#F8F7FF] transition-all group text-left">
                  <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center group-hover:bg-[#E8F5EE]">
                    <Icon className="w-4 h-4 text-[#6B7280] group-hover:text-[#1A7340]" />
                  </div>
                  <div><p className="text-sm font-bold text-[#111827]">{t.label}</p><p className="text-[11px] text-[#9CA3AF]">{t.desc}</p></div>
                </button>
              );})}
            </div>
          )}
          {step === "prompt" && selType && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#374151] block mb-1.5">Describe what you want</label>
                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={4} placeholder="Describe your asset in detail…"
                  className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#374151] resize-none focus:outline-none focus:border-[#1A7340]/60 placeholder-[#C4C9D4]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-bold text-[#374151] block mb-1.5">Campaign</label>
                  <input value={campaign} onChange={e => setCampaign(e.target.value)} placeholder="e.g. Q2 Enterprise Nurture"
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2 text-xs text-[#374151] focus:outline-none focus:border-[#1A7340]/60 placeholder-[#C4C9D4]" /></div>
                <div><label className="text-xs font-bold text-[#374151] block mb-1.5">Brand / OEM</label>
                  <select value={oem} onChange={e => setOem(e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2 text-xs text-[#374151] focus:outline-none focus:border-[#1A7340]/60 bg-white">
                    {["Cisco","AWS","HPE","Direct"].map(o => <option key={o}>{o}</option>)}
                  </select></div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setStep("type")} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Back</button>
                <button disabled={!prompt.trim()} onClick={startGeneration}
                  className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Generate
                </button>
              </div>
            </div>
          )}
          {step === "prompt" && genError && (
            <div className="mt-2 flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              <span className="text-xs text-red-600 font-medium">{genError}</span>
            </div>
          )}
          {step === "generating" && (
            <div className="py-6 flex flex-col items-center gap-5">
              <div className="w-16 h-16 bg-[#E8F5EE] rounded-2xl flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#1A7340] animate-spin" />
              </div>
              <div className="w-full space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#374151]">
                    {selType === "image" ? "Generating image with AIDA AI…" : "Generating with AIDA AI…"}
                  </span>
                  <span className="font-bold text-[#1A7340]">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#F5F6FA] rounded-full overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-[#1A7340] to-[#9B84FF] rounded-full transition-all duration-300" style={{ width:`${progress}%` }} />
                </div>
                <p className="text-[11px] text-[#9CA3AF]">
                  {progress < 30 ? "Analysing prompt and brand context…" : progress < 65 ? "Generating visual with gpt-image-1…" : progress < 90 ? "Applying brand guidelines…" : "Finalising…"}
                </p>
              </div>
            </div>
          )}
          {step === "done" && (
            <div className="text-center py-2">
              {imageDataUrl ? (
                <div className="mb-4 rounded-xl overflow-hidden border border-[#E2E4EA] bg-[#F5F6FA]">
                  <img src={imageDataUrl} alt="Generated" className="w-full object-contain max-h-64" />
                </div>
              ) : (
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                </div>
              )}
              <h3 className="text-base font-bold text-[#111827] mb-1">Asset Generated!</h3>
              <p className="text-xs text-[#6B7280] mb-4">Your {selType} has been created and added to your library.</p>
              <div className="flex gap-2">
                <button onClick={onClose} className="flex-1 border border-[#E2E4EA] text-xs font-semibold text-[#6B7280] py-2.5 rounded-xl">Close</button>
                <button onClick={confirmGenerated} className="flex-1 bg-[#1A7340] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#155E35] flex items-center justify-center gap-1.5">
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

/* ─── Image Workspace ─── */
interface WorkspaceVersion {
  id: string;
  prompt: string;
  imageUrl: string;
  createdAt: string;
}

const REFINEMENT_CHIPS = [
  "Make the background darker",
  "Add golden hour lighting",
  "Make colours more vibrant",
  "Increase water detail",
  "Add morning mist effect",
  "Make it more cinematic",
  "Sharpen product focus",
  "Add bokeh background blur",
];

function ImageWorkspace({ asset, onClose, onSave }: {
  asset: Asset;
  onClose: () => void;
  onSave: (newUrl: string, prompt: string) => void;
}) {
  const [versions, setVersions]   = useState<WorkspaceVersion[]>(() => {
    const initial: WorkspaceVersion[] = [];
    if (asset.mediaUrl) {
      initial.push({
        id: "v1",
        prompt: asset.prompt ?? "Original asset",
        imageUrl: asset.mediaUrl,
        createdAt: asset.createdAt,
      });
    }
    return initial;
  });
  const [activeIdx,  setActiveIdx]  = useState(0);
  const [prompt,     setPrompt]     = useState("");
  const [generating, setGenerating] = useState(false);
  const [progress,   setProgress]   = useState(0);
  const [error,      setError]      = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const tickRef     = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeVersion = versions[activeIdx];

  const runGeneration = async (finalPrompt: string) => {
    if (!finalPrompt.trim() || generating) return;
    setGenerating(true);
    setProgress(0);
    setError(null);

    tickRef.current = setInterval(() => {
      setProgress(p => (p < 90 ? p + 1 : p));
    }, 300);

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: finalPrompt, aspectRatio: "3:4" }),
      });

      clearInterval(tickRef.current!);

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Unknown error" }));
        setError((err as { error: string }).error ?? "Generation failed");
        setGenerating(false);
        return;
      }

      const data = await res.json() as { b64_json: string };
      const newUrl = `data:image/jpeg;base64,${data.b64_json}`;
      const versionId = `v${versions.length + 1}`;

      setProgress(100);
      setTimeout(() => {
        const newVersion: WorkspaceVersion = {
          id: versionId,
          prompt: finalPrompt,
          imageUrl: newUrl,
          createdAt: "Just now",
        };
        setVersions(prev => [...prev, newVersion]);
        setActiveIdx(versions.length);
        setPrompt("");
        setGenerating(false);
        setProgress(0);
      }, 300);
    } catch {
      clearInterval(tickRef.current!);
      setError("Network error — please try again.");
      setGenerating(false);
    }
  };

  const handleSend = () => runGeneration(prompt);
  const handleChip = (chip: string) => {
    const base = versions[activeIdx]?.prompt ?? asset.prompt ?? "";
    const combined = base ? `${base}. ${chip}` : chip;
    runGeneration(combined);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F5F6FA]" style={{ fontFamily:"DM Sans, sans-serif" }}>

      {/* Top bar */}
      <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-[#E2E4EA] flex-shrink-0">
        <button onClick={onClose} className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#111827] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="w-px h-4 bg-[#E2E4EA]" />
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="w-6 h-6 bg-[#E8F5EE] rounded-lg flex items-center justify-center flex-shrink-0">
            <Wand2 className="w-3.5 h-3.5 text-[#1A7340]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#111827] truncate">{asset.title}</p>
            <p className="text-[10px] text-[#9CA3AF]">AI Workspace — refine with prompts</p>
          </div>
        </div>
        {versions.length > 1 && (
          <button
            onClick={() => { onSave(versions[activeIdx].imageUrl, versions[activeIdx].prompt); onClose(); }}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-[#1A7340] text-white rounded-xl hover:bg-[#155E35] transition-colors flex-shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" /> Save Version
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left — image canvas */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-[#E2E4EA] bg-white">

          {/* Version tabs */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#F0F1F5] overflow-x-auto flex-shrink-0">
            <History className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
            {versions.map((v, i) => (
              <button key={v.id} onClick={() => setActiveIdx(i)}
                className={`flex-shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg transition-all ${
                  activeIdx === i
                    ? "bg-[#1A7340] text-white"
                    : "bg-[#F5F6FA] text-[#6B7280] hover:bg-[#E8F5EE] hover:text-[#1A7340]"
                }`}>
                {v.id}
              </button>
            ))}
            {generating && (
              <span className="flex-shrink-0 flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#F5F6FA] text-[#9CA3AF]">
                <Loader2 className="w-3 h-3 animate-spin" />
                v{versions.length + 1}
              </span>
            )}
          </div>

          {/* Image area */}
          <div className="flex-1 overflow-auto flex items-center justify-center p-6 bg-[#F9F9FB]">
            {generating ? (
              <div className="flex flex-col items-center gap-5 w-full max-w-xs">
                <div className="w-20 h-20 bg-[#E8F5EE] rounded-2xl flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-[#1A7340] animate-spin" />
                </div>
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#374151]">Generating new version…</span>
                    <span className="font-bold text-[#1A7340]">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#E2E4EA] rounded-full overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-[#1A7340] to-[#9B84FF] rounded-full transition-all duration-300" style={{ width:`${progress}%` }} />
                  </div>
                  <p className="text-[11px] text-[#9CA3AF] text-center">
                    {progress < 30 ? "Reading your refinement prompt…" : progress < 65 ? "Generating with gpt-image-1…" : "Applying final adjustments…"}
                  </p>
                </div>
              </div>
            ) : activeVersion ? (
              <div className="flex flex-col items-center gap-3 max-w-md w-full">
                <img
                  src={activeVersion.imageUrl}
                  alt={activeVersion.prompt}
                  className="w-full rounded-2xl shadow-lg object-contain max-h-[65vh]"
                />
                <div className="w-full bg-white border border-[#E2E4EA] rounded-xl px-3 py-2">
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-0.5">Prompt used</p>
                  <p className="text-xs text-[#374151] leading-relaxed line-clamp-3">{activeVersion.prompt}</p>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-[#E2E4EA] mx-auto mb-3" />
                <p className="text-sm text-[#9CA3AF]">No preview available</p>
              </div>
            )}
          </div>
        </div>

        {/* Right — prompt panel */}
        <div className="w-[380px] flex-shrink-0 flex flex-col bg-white overflow-hidden">

          {/* Prompt history */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <p className="text-[11px] font-bold text-[#9CA3AF] uppercase">Refinement History</p>
            {versions.length === 0 && !generating && (
              <div className="text-center py-8">
                <Wand2 className="w-8 h-8 text-[#E2E4EA] mx-auto mb-2" />
                <p className="text-xs text-[#9CA3AF]">Describe how you want to improve the image</p>
              </div>
            )}
            {versions.map((v, i) => (
              <button key={v.id} onClick={() => setActiveIdx(i)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                  activeIdx === i ? "border-[#1A7340]/40 bg-[#E8F5EE]/50" : "border-[#E2E4EA] hover:border-[#1A7340]/30 hover:bg-[#F5F6FA]"
                }`}>
                <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-bold mt-0.5 ${
                  activeIdx === i ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#9CA3AF] border border-[#E2E4EA]"
                }`}>{i + 1}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-[#9CA3AF] mb-0.5">{v.id} · {v.createdAt}</p>
                  <p className="text-xs text-[#374151] line-clamp-2 leading-relaxed">{v.prompt}</p>
                </div>
                {v.imageUrl && (
                  <img src={v.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-[#E2E4EA]" />
                )}
              </button>
            ))}
          </div>

          {/* Suggestion chips */}
          <div className="px-4 py-3 border-t border-[#F0F1F5]">
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-2">Quick refinements</p>
            <div className="flex flex-wrap gap-1.5">
              {REFINEMENT_CHIPS.map(chip => (
                <button key={chip} onClick={() => handleChip(chip)} disabled={generating}
                  className="text-[11px] font-semibold px-2.5 py-1 bg-[#F5F6FA] border border-[#E2E4EA] rounded-full text-[#374151] hover:border-[#1A7340]/40 hover:bg-[#E8F5EE] hover:text-[#1A7340] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt input */}
          <div className="px-4 pb-4 pt-2 border-t border-[#E2E4EA] flex-shrink-0">
            {error && (
              <div className="mb-2 px-3 py-2 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}
            <div className="flex items-end gap-2 bg-[#F5F6FA] border border-[#E2E4EA] rounded-2xl px-3 py-2 focus-within:border-[#1A7340]/50 transition-colors">
              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={generating}
                placeholder="Describe how to improve the image…"
                rows={3}
                className="flex-1 bg-transparent text-xs text-[#374151] placeholder:text-[#C4C9D4] resize-none outline-none leading-relaxed disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={generating || !prompt.trim()}
                className="flex-shrink-0 w-8 h-8 bg-[#1A7340] text-white rounded-xl flex items-center justify-center hover:bg-[#155E35] disabled:opacity-40 disabled:cursor-not-allowed transition-colors mb-0.5">
                {generating
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <SendHorizontal className="w-3.5 h-3.5" />
                }
              </button>
            </div>
            <p className="text-[10px] text-[#C4C9D4] mt-1.5 text-center">Press Enter to generate · Shift+Enter for new line</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Asset Detail Modal ─── */
function AssetDetail({ asset, onClose, onOpenWorkspace, projects, onLinkToProject }: {
  asset: Asset;
  onClose: () => void;
  onOpenWorkspace: () => void;
  projects: ProjectStub[];
  onLinkToProject: (assetId: string, assetTitle: string, projectId: string) => void;
}) {
  const meta = TYPE_META[asset.type];
  const Icon = meta.icon;
  const [copied, setCopied] = useState(false);
  const copyText = () => { if (asset.preview) { navigator.clipboard.writeText(asset.preview); setCopied(true); setTimeout(() => setCopied(false), 2000); } };
  const [imgErr, setImgErr] = useState(false);
  const [showProjectPicker, setShowProjectPicker] = useState(false);
  const linkedProjectIds = projects.filter(p => p.linkedItems.some(i => i.id === asset.id)).map(p => p.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:"rgba(17,24,39,0.55)", backdropFilter:"blur(6px)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[88vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2E4EA] flex-shrink-0">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${meta.bg}`}><Icon className={`w-4 h-4 ${meta.color}`} /></div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[#111827] truncate">{asset.title}</h3>
            <p className="text-[11px] text-[#9CA3AF]">{asset.createdAt} · {asset.campaign}</p>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#1A7340]" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Media preview */}
          {asset.type === "image" && asset.mediaUrl && !imgErr ? (
            <div className="w-full rounded-2xl overflow-hidden bg-[#F0F0F0]">
              <img src={asset.mediaUrl} alt={asset.title} className="w-full object-contain max-h-72" onError={() => setImgErr(true)} />
            </div>
          ) : asset.type === "video" && asset.mediaUrl ? (
            <div className="w-full rounded-2xl overflow-hidden bg-slate-900">
              <video src={asset.mediaUrl} controls className="w-full max-h-64 object-contain" playsInline />
            </div>
          ) : asset.type === "text" && asset.preview ? (
            <div className="bg-[#F5F6FA] rounded-xl p-4 text-xs text-[#374151] leading-relaxed whitespace-pre-wrap font-mono border border-[#E2E4EA]">{asset.preview}</div>
          ) : (
            <div className={`w-full h-48 rounded-2xl bg-gradient-to-br ${asset.gradient} flex items-center justify-center`}>
              <Icon className="w-10 h-10 text-white/40" />
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Type</p><p className="text-xs font-semibold text-[#374151]">{meta.label}</p></div>
            <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Status</p><p className="text-xs font-semibold text-emerald-600 capitalize">{asset.status}</p></div>
            <div className="bg-[#F5F6FA] rounded-xl p-3 col-span-2">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Group</p>
              <p className="text-xs font-semibold text-[#374151]">{asset.campaign}</p>
            </div>
            <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Created</p><p className="text-xs font-semibold text-[#374151]">{asset.createdAt}</p></div>
            {asset.oem !== "Direct" && <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Brand</p><p className={`text-xs font-bold ${asset.oem === "Cisco" ? "text-sky-600" : asset.oem === "AWS" ? "text-amber-600" : "text-emerald-600"}`}>{asset.oem}</p></div>}
            {asset.wordCount  && <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Word Count</p><p className="text-xs font-semibold text-[#374151]">{asset.wordCount} words</p></div>}
            {asset.duration   && <div className="bg-[#F5F6FA] rounded-xl p-3"><p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Duration</p><p className="text-xs font-semibold text-[#374151]">{asset.duration}</p></div>}
          </div>

          {asset.tags.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase mb-1.5">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {asset.tags.map(t => <span key={t} className="text-[11px] font-semibold text-[#1A7340] bg-[#E8F5EE] px-2.5 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        {/* Link to Project */}
        {projects.length > 0 && (
          <div className="px-5 pb-4 relative">
            <button
              onClick={() => setShowProjectPicker(v => !v)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all ${linkedProjectIds.length > 0 ? "bg-[#E8F5EE] border-[#1A7340]/30 text-[#1A7340]" : "bg-[#F5F6FA] border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40 hover:text-[#1A7340]"}`}>
              <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="flex-1 text-left">
                {linkedProjectIds.length > 0
                  ? `Linked to ${linkedProjectIds.length} project${linkedProjectIds.length > 1 ? "s" : ""}`
                  : "Link to Project"}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {showProjectPicker && (
              <div className="absolute left-5 right-5 bottom-full mb-1 bg-white border border-[#E2E4EA] rounded-xl shadow-lg z-20 overflow-hidden">
                <div className="px-3 py-2 border-b border-[#F0F1F5]">
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase">Select a project</p>
                </div>
                {projects.map(p => {
                  const isLinked = linkedProjectIds.includes(p.id);
                  return (
                    <button key={p.id}
                      onClick={() => { onLinkToProject(asset.id, asset.title, p.id); setShowProjectPicker(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2.5 text-xs text-left transition-colors hover:bg-[#F5F6FA] ${isLinked ? "text-[#1A7340] font-bold" : "text-[#374151] font-semibold"}`}>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#1A7340] border border-[#1A7340]/20 flex-shrink-0">{p.brand}</span>
                      <span className="truncate flex-1">{p.name}</span>
                      {isLinked && <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-0.5"><CheckCircle2 className="w-3 h-3" />Linked</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="flex gap-2 px-5 py-4 border-t border-[#E2E4EA] flex-shrink-0">
          <button
            onClick={onOpenWorkspace}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 bg-[#1A7340] text-white rounded-xl hover:bg-[#155E35] transition-colors">
            <Wand2 className="w-3.5 h-3.5" /> Reopen Workspace
          </button>
          {asset.mediaUrl && (
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = asset.mediaUrl!;
                a.download = asset.title || "asset";
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 border border-[#E2E4EA] text-[#6B7280] rounded-xl hover:border-[#9CA3AF] transition-colors">
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          )}
          {asset.mediaUrl && (
            <a href={asset.mediaUrl} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 border border-[#E2E4EA] text-[#6B7280] rounded-xl hover:border-[#9CA3AF]">
              <ExternalLink className="w-3.5 h-3.5" /> Open in New Tab
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Asset Card ─── */
function AssetCard({ asset, onClick, isLinked, onQuickLink }: {
  asset: Asset;
  onClick: () => void;
  isLinked?: boolean;
  onQuickLink?: (e: React.MouseEvent) => void;
}) {
  const meta = TYPE_META[asset.type];
  return (
    <div onClick={onClick} className="bg-white border-2 border-[#E2E4EA] rounded-2xl overflow-hidden cursor-pointer hover:border-[#1A7340]/50 hover:shadow-md transition-all group">
      <div className="relative">
        <Thumbnail asset={asset} className="w-full h-36" />
        <div className="absolute top-2 left-2">
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${meta.bg} ${meta.color}`}>{meta.label}</span>
        </div>
        {onQuickLink && (
          <button
            onClick={onQuickLink}
            title="Link to project"
            className={`absolute top-2 right-2 w-6 h-6 rounded-lg flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-sm ${isLinked ? "bg-[#1A7340] text-white" : "bg-white/90 text-[#1A7340] hover:bg-[#1A7340] hover:text-white"}`}>
            <FolderOpen className="w-3 h-3" />
          </button>
        )}
      </div>
      <div className="p-3">
        <p className="text-xs font-bold text-[#111827] line-clamp-1">{asset.title}</p>
        <div className="flex items-center justify-between mt-2 gap-1">
          {asset.oem !== "Direct" ? (
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border flex-shrink-0 ${OEM_COLORS[asset.oem] ?? "text-[#6B7280] bg-[#F5F6FA] border-[#E2E4EA]"}`}>{asset.oem}</span>
          ) : (
            <span className="text-[9px] font-semibold text-[#9CA3AF] truncate max-w-[120px]">{asset.campaign}</span>
          )}
          <div className="flex items-center gap-1">
            {isLinked && <Link2 className="w-3 h-3 text-[#1A7340] flex-shrink-0" />}
            <span className="text-[9px] text-[#C4C9D4] flex-shrink-0"><Clock className="w-2.5 h-2.5 inline mr-0.5" />{asset.createdAt}</span>
          </div>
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
  { label:"Text",       type:"text"  },
  { label:"Audio",      type:"audio" },
];

export default function AssetsPage() {
  const [assets,       setAssets]       = useState<Asset[]>(SEED_ASSETS);
  const [typeFilter,   setTypeFilter]   = useState<AssetType | "all">("all");
  const [oemFilter,    setOemFilter]    = useState("All");
  const [groupFilter,  setGroupFilter]  = useState("All Groups");
  const [search,       setSearch]       = useState("");
  const [showGenerate,   setShowGenerate]   = useState(false);
  const [detailAsset,    setDetailAsset]    = useState<Asset | null>(null);
  const [workspaceAsset, setWorkspaceAsset] = useState<Asset | null>(null);
  const [projects,       setProjects]       = useState<ProjectStub[]>([]);
  const [quickLinkAsset, setQuickLinkAsset] = useState<Asset | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("aida-projects");
      if (raw) setProjects(JSON.parse(raw));
    } catch {/**/}
  }, []);

  const handleLinkToProject = (assetId: string, assetTitle: string, projectId: string) => {
    try {
      const raw = localStorage.getItem("aida-projects");
      const projs: ProjectStub[] = raw ? JSON.parse(raw) : [];
      const updated = projs.map(p => {
        if (p.id !== projectId) return p;
        const already = p.linkedItems.some(i => i.id === assetId);
        if (already) return p;
        return { ...p, linkedItems: [...p.linkedItems, { id: assetId, type: "asset", name: assetTitle, linkedAt: new Date().toISOString() }] };
      });
      localStorage.setItem("aida-projects", JSON.stringify(updated));
      setProjects(updated);
    } catch {/**/}
  };

  const linkedAssetIds = new Set(projects.flatMap(p => p.linkedItems.filter(i => i.type === "asset").map(i => i.id)));

  const filtered = assets.filter(a => {
    if (typeFilter  !== "all"        && a.type     !== typeFilter)  return false;
    if (oemFilter   !== "All"        && a.oem      !== oemFilter)   return false;
    if (groupFilter !== "All Groups" && a.campaign !== groupFilter) return false;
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

  const recentlyGenerated = [...assets]
    .sort((a,b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime())
    .slice(0, 4);

  const handleGenerated = (a: Asset) => {
    setAssets(prev => [a, ...prev]);
    setShowGenerate(false);
  };

  const handleWorkspaceSave = (newUrl: string, newPrompt: string) => {
    if (!workspaceAsset) return;
    setAssets(prev => prev.map(a =>
      a.id === workspaceAsset.id
        ? { ...a, mediaUrl: newUrl, prompt: newPrompt, createdAt: "Just now", rawDate: new Date().toISOString() }
        : a
    ));
    setDetailAsset(prev => prev?.id === workspaceAsset.id
      ? { ...prev, mediaUrl: newUrl, prompt: newPrompt, createdAt: "Just now" }
      : prev
    );
  };

  return (
    <DashboardLayout title="Assets">
      {showGenerate && <GenerateModal onClose={() => setShowGenerate(false)} onGenerated={handleGenerated} />}
      {workspaceAsset && (
        <ImageWorkspace
          asset={workspaceAsset}
          onClose={() => setWorkspaceAsset(null)}
          onSave={handleWorkspaceSave}
        />
      )}
      {detailAsset && !workspaceAsset && (
        <AssetDetail
          asset={detailAsset}
          onClose={() => setDetailAsset(null)}
          onOpenWorkspace={() => setWorkspaceAsset(detailAsset)}
          projects={projects}
          onLinkToProject={handleLinkToProject}
        />
      )}

      {/* Quick-link project picker (from hover button on card) */}
      {quickLinkAsset && projects.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:"rgba(17,24,39,0.4)", backdropFilter:"blur(4px)" }} onClick={() => setQuickLinkAsset(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-4 py-3 border-b border-[#E2E4EA] flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#1A7340]" />
              <p className="text-sm font-bold text-[#111827] flex-1 truncate">Link to Project</p>
              <button onClick={() => setQuickLinkAsset(null)}><X className="w-4 h-4 text-[#9CA3AF]" /></button>
            </div>
            <p className="px-4 pt-3 text-[10px] font-semibold text-[#9CA3AF] truncate">{quickLinkAsset.title}</p>
            <div className="p-2 space-y-0.5">
              {projects.map(p => {
                const isLinked = p.linkedItems.some(i => i.id === quickLinkAsset.id);
                return (
                  <button key={p.id}
                    onClick={() => { handleLinkToProject(quickLinkAsset.id, quickLinkAsset.title, p.id); setQuickLinkAsset(null); }}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs text-left transition-colors hover:bg-[#F5F6FA] ${isLinked ? "text-[#1A7340] font-bold bg-[#E8F5EE]" : "text-[#374151] font-semibold"}`}>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#1A7340] border border-[#1A7340]/20 flex-shrink-0">{p.brand}</span>
                    <span className="truncate flex-1">{p.name}</span>
                    {isLinked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="px-6 lg:px-8 py-6 space-y-5 overflow-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Asset Library</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">AI-generated images, videos, text and audio · powered by Mavic AI</p>
          </div>
          <button onClick={() => setShowGenerate(true)}
            className="flex items-center gap-2 bg-[#1A7340] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#155E35] transition-colors shadow-sm shadow-[#1A7340]/30">
            <Sparkles className="w-3.5 h-3.5" /> Generate with AI
          </button>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-5 gap-3">
          {([
            { label:"Total Assets", value:counts.all,   color:"text-[#1A7340]", icon: Layers   },
            { label:"Images",       value:counts.image,  color:"text-emerald-700",icon: ImageIcon},
            { label:"Videos",       value:counts.video,  color:"text-sky-600",   icon: Video    },
            { label:"Text",         value:counts.text,   color:"text-emerald-600",icon:FileText },
            { label:"Audio",        value:counts.audio,  color:"text-rose-600",  icon: Mic      },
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

        {/* Recently Generated */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-[#111827]">Recently Generated</h3>
              <p className="text-xs text-[#9CA3AF]">Latest 4 assets from Mavic AI</p>
            </div>
            <span className="text-[10px] font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-1 rounded-full flex items-center gap-1">
              <Star className="w-2.5 h-2.5" /> Live
            </span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {recentlyGenerated.map(a => (
              <div key={a.id} onClick={() => setDetailAsset(a)}
                className="rounded-xl overflow-hidden border border-[#E2E4EA] cursor-pointer hover:border-[#1A7340]/50 hover:shadow-sm transition-all">
                <Thumbnail asset={a} className="w-full h-28" />
                <div className="p-2">
                  <p className="text-[10px] font-bold text-[#111827] line-clamp-1">{a.title}</p>
                  <p className="text-[9px] text-[#9CA3AF]">{a.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map(f => (
              <button key={f.type} onClick={() => setTypeFilter(f.type)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${typeFilter === f.type ? "bg-[#1A7340] text-white" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
                {f.label} ({counts[f.type]})
              </button>
            ))}
          </div>
          <div className="w-px h-5 bg-[#E2E4EA]" />
          <div className="flex gap-1.5">
            {["All","Cisco","AWS","HPE"].map(o => (
              <button key={o} onClick={() => { setOemFilter(o); setGroupFilter("All Groups"); }}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-full transition-all ${oemFilter === o && groupFilter === "All Groups" ? "bg-[#1A7340] text-white" : "bg-white border border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
                {o}
              </button>
            ))}
            <div className="relative">
              <select
                value={groupFilter}
                onChange={e => { setGroupFilter(e.target.value); setOemFilter("All"); }}
                className={`appearance-none text-[11px] font-bold pl-2.5 pr-6 py-1.5 rounded-full border cursor-pointer focus:outline-none transition-all bg-white ${groupFilter !== "All Groups" ? "border-[#1A7340] text-[#1A7340]" : "border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40"}`}>
                <option value="All Groups">Group ▾</option>
                {ALL_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets…"
              className="pl-8 pr-3 py-2 bg-white border border-[#E2E4EA] rounded-xl text-xs text-[#374151] focus:outline-none focus:border-[#1A7340]/60 placeholder-[#C4C9D4] w-52" />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-14 h-14 bg-[#F5F6FA] rounded-2xl flex items-center justify-center"><Layers className="w-7 h-7 text-[#C4C9D4]" /></div>
            <p className="text-sm font-semibold text-[#9CA3AF]">No assets match your filters</p>
            <button onClick={() => setShowGenerate(true)} className="flex items-center gap-1.5 text-xs font-bold text-[#1A7340] hover:underline">
              <Plus className="w-3.5 h-3.5" /> Generate your first asset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <div onClick={() => setShowGenerate(true)}
              className="border-2 border-dashed border-[#D1CBF9] rounded-2xl h-[13.5rem] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#1A7340] hover:bg-[#F8F7FF] transition-all group">
              <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center group-hover:bg-[#1A7340] transition-all">
                <Plus className="w-5 h-5 text-[#1A7340] group-hover:text-white" />
              </div>
              <p className="text-xs font-bold text-[#1A7340]">Generate New</p>
              <p className="text-[10px] text-[#9CA3AF]">Mavic AI</p>
            </div>
            {filtered.map(a => (
              <AssetCard key={a.id} asset={a} onClick={() => setDetailAsset(a)}
                isLinked={linkedAssetIds.has(a.id)}
                onQuickLink={projects.length > 0 ? (e) => { e.stopPropagation(); setQuickLinkAsset(a); } : undefined} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
