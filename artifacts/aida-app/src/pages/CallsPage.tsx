import { useState, useRef, useEffect } from "react";
import {
  Phone, PhoneCall, PhoneIncoming, Search, Filter, ChevronDown,
  Play, Pause, Mic, TrendingUp, TrendingDown, AlertTriangle,
  CheckCircle2, Clock, Calendar, User, Building2, Star,
  MessageSquare, Lightbulb, Target, ArrowRight, X, BarChart3,
  Wifi, Cloud, Server, Zap,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

/* ─────────────────────────────────────────────
   Types & Data
───────────────────────────────────────────── */
interface TranscriptLine { speaker: "AI" | "Contact"; name: string; time: string; text: string; }
interface SalesCall {
  id: string;
  type: "deal" | "discovery" | "demo" | "follow-up";
  company: string; contact: string; title: string;
  oem: "Cisco" | "AWS" | "HPE" | "Direct";
  date: string; duration: string;
  outcome: "positive" | "neutral" | "negative" | "scheduled";
  dealSize: number; bantPct: number;
  sentiment: number;
  summary: string;
  keyTopics: string[]; nextSteps: string[];
  buyingSignals: string[]; riskFactors: string[];
  transcript: TranscriptLine[];
}

const CALLS: SalesCall[] = [
  {
    id:"C001", type:"deal", company:"Telstra Enterprise", contact:"Michael O'Brien", title:"Network Architect",
    oem:"Cisco", date:"12 May 2026, 2:15 PM", duration:"5:18", outcome:"positive",
    dealSize:920000, bantPct:97, sentiment:84,
    summary:"Strong discovery call. Michael confirmed $1M+ budget for FY26 and sole decision-making authority. Clear need to replace aging MPLS with Cisco SD-WAN before Q3 deadline. Cisco SASE shortlisted alongside one competitor.",
    keyTopics:["SD-WAN migration","Budget approval","MPLS replacement","Security posture"],
    nextSteps:["Send Cisco SD-WAN architecture proposal","Schedule executive briefing with Telstra CTO","Provide MPLS-to-SD-WAN migration case study"],
    buyingSignals:["Confirmed $1M+ FY26 budget","Q3 hard deadline mentioned","Decision maker on call","Asked for implementation timeline"],
    riskFactors:["One undisclosed competitor in evaluation","Security team not yet engaged","Procurement process unknown"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good afternoon Michael, thank you for making time today. I understand you're evaluating SD-WAN options for Telstra's WAN modernisation — is that still the primary focus?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"0:18", text:"That's correct. We've been on MPLS for about 8 years now and the costs are completely unsustainable. We're looking at SD-WAN but also thinking about SASE for the security angle."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:42", text:"That makes a lot of sense — most enterprises we work with are combining those two workstreams. Can you tell me a bit about your current environment? How many sites are we talking about, and what's driving the Q3 timeline?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"1:05", text:"We have 43 sites across ANZ, with 8 major data centres. The timeline is driven by our MPLS contract renewal coming up in September — if we don't act now, we're locked in for another 3 years."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:38", text:"Understood, that's a critical window. Based on similar Telco-scale deployments with Cisco Catalyst SD-WAN, we typically see 38–45% WAN cost reduction in year one. Has a budget been allocated for this initiative?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"2:04", text:"Yes, I have board approval for up to $1.1M for this financial year. That covers infrastructure, implementation and the first year of managed services. I'm the decision maker on vendor selection."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:35", text:"That's very helpful to know. Reddington is a Diamond Cisco Partner — one of only three in ANZ — so we can offer direct pricing advantages and a 90-day ROI guarantee. Are there other vendors currently in your evaluation?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"3:02", text:"There's one other vendor we're looking at, but I'm not going to name them. What I will say is that the Cisco brand and Reddington's track record with enterprise clients is a significant factor for us."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"3:28", text:"We appreciate that. I'd like to propose scheduling a technical deep-dive with our Cisco solutions architect next week — we'll map the proposal specifically to your 43-site topology. Would Tuesday or Wednesday work for your team?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"4:10", text:"Wednesday afternoon would work well. Can you also send through a case study from a similar telco environment? That would help me build the internal business case."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"4:38", text:"Absolutely — I'll send the Vocus Communications case study over today. That's a 38-site deployment we completed in 2025 with a 42% cost saving. I'll also include the architecture proposal template so you can see the scope. Is there anything else you'd like me to cover before we wrap up?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"5:05", text:"No, that covers it. Looking forward to the case study. Wednesday at 2pm for the deep dive."},
    ],
  },
  {
    id:"C002", type:"deal", company:"NAB Banking Group", contact:"Emma Thompson", title:"VP Infrastructure",
    oem:"HPE", date:"12 May 2026, 10:30 AM", duration:"4:52", outcome:"positive",
    dealSize:740000, bantPct:93, sentiment:88,
    summary:"Emma confirmed HPE GreenLake expansion with board-approved $750K budget. Infrastructure refresh must complete before June financial year-end. RFP is in draft and Reddington is the preferred partner. Architecture deep-dive booked for next week.",
    keyTopics:["HPE GreenLake expansion","Financial year-end deadline","RFP process","Compute refresh"],
    nextSteps:["Submit formal RFP response by 20 May","Schedule architecture deep-dive with NAB infra team","Provide GreenLake flex capacity ROI model"],
    buyingSignals:["Board approval confirmed for $750K","June FY deadline creates urgency","Described Reddington as 'preferred partner'","RFP already in draft"],
    riskFactors:["Formal RFP process may bring in competitors","Procurement team involvement adds complexity","June deadline is tight for full deployment"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good morning Emma, thank you for joining. My understanding is that NAB is looking to expand the HPE GreenLake footprint — specifically around the compute layer for the core banking refresh?"},
      {speaker:"Contact", name:"Emma Thompson", time:"0:22", text:"That's right. We've had a very positive experience with GreenLake for our edge workloads and the board has approved expanding it to our primary compute environment. We're under pressure to complete this before end of financial year."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:55", text:"Understood. What's driving the June deadline specifically — is this a budget consumption requirement or is there a system dependency?"},
      {speaker:"Contact", name:"Emma Thompson", time:"1:18", text:"Both, really. We have $750K approved in this financial year's budget that needs to be committed by June 30th. And we have a legacy IBM system being decommissioned that depends on the new compute being in place."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:48", text:"That's a clear and compelling timeline. Reddington has completed three GreenLake deployments in the Australian banking sector this year, all delivered on time. What does the procurement process look like on your end?"},
      {speaker:"Contact", name:"Emma Thompson", time:"2:15", text:"We'll need to run a formal RFP, but I'll be honest with you — we've already had good conversations with the Reddington account team and you're the preferred partner going in. The RFP is largely a compliance exercise."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:48", text:"I appreciate that transparency, Emma. To make sure our RFP response is as strong as possible, can we schedule a technical deep-dive this week? We'd like to understand the full topology before we scope the solution."},
      {speaker:"Contact", name:"Emma Thompson", time:"3:20", text:"Yes, let's do that. I can bring in our infrastructure lead and the HPE account team on the NAB side. Would Thursday morning work?"},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"3:45", text:"Thursday morning works perfectly. I'll send the calendar invite with our solutions architect. One last question — is there a specific GreenLake capacity tier you're targeting, or should we model a few scenarios?"},
      {speaker:"Contact", name:"Emma Thompson", time:"4:15", text:"Model a few scenarios — we're looking at somewhere between 500 and 800 cores depending on the migration plan. Include the managed services wrapper as well."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"4:38", text:"Will do. I'll have three GreenLake scenarios with full TCO analysis ready for Thursday. Looking forward to it Emma."},
    ],
  },
  {
    id:"C003", type:"demo", company:"BHP Billiton IT", contact:"James Rodriguez", title:"IT Director — Global",
    oem:"Cisco", date:"11 May 2026, 3:00 PM", duration:"32:08", outcome:"positive",
    dealSize:580000, bantPct:85, sentiment:79,
    summary:"Live Cisco SD-WAN demo conducted across simulated 18-site mining environment. James was highly engaged with the real-time analytics dashboard. Questions focused on resilience and failover at remote sites. Next step is a pilot at one WA site.",
    keyTopics:["SD-WAN demo","Remote site resilience","Real-time analytics","Pilot proposal"],
    nextSteps:["Propose single-site pilot at Newman WA","Send post-demo technical Q&A document","Schedule commercial discussion with BHP procurement"],
    buyingSignals:["Stayed 8 minutes over scheduled time","Asked detailed resilience questions","Requested pilot proposal during call","Mentioned board approval is 'not an obstacle'"],
    riskFactors:["Fortinet still in evaluation","Remote site connectivity constraints","BHP has long procurement cycles"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good afternoon James, thank you for joining the live demo. Today we'll walk through a Cisco Catalyst SD-WAN environment modelled on an 18-site mining operation — very similar to BHP's WA footprint. I'll hand to our solutions architect now."},
      {speaker:"Contact", name:"James Rodriguez", time:"0:25", text:"Great, I'm keen to see how it handles the connectivity challenges we have at remote sites. Our Newman operation in particular has very limited bandwidth options."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:02", text:"That's exactly what we've modelled here. You can see in the dashboard that Newman is configured with a primary 4G LTE link and a satellite backup — the SD-WAN policy automatically fails over within 800 milliseconds if the primary link degrades."},
      {speaker:"Contact", name:"James Rodriguez", time:"2:14", text:"800 milliseconds is impressive. What happens to active mining operations systems during that failover window? We can't have any interruption to our SCADA systems."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:45", text:"Great question. SCADA traffic is tagged with the highest QoS priority, so it's protected from the failover entirely — it holds the active session across the link transition. I'll show you the policy configuration now."},
      {speaker:"Contact", name:"James Rodriguez", time:"8:30", text:"This analytics dashboard is exactly what we need. Can we get this kind of visibility across all 18 sites in a single pane of glass?"},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"8:52", text:"Absolutely — every site, every link, every application, all in one view. You can drill down to individual site performance and set threshold alerts that go directly to your NOC team."},
      {speaker:"Contact", name:"James Rodriguez", time:"15:20", text:"I'm satisfied with the demo. What would a pilot look like? I'd want to start with one site before committing to the full rollout."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"15:48", text:"We'd recommend starting with Newman as the pilot — it's your most challenging connectivity environment, so if it works there, the rest of the sites will be straightforward. A 60-day pilot with full monitoring. We can have hardware on-site within 2 weeks."},
      {speaker:"Contact", name:"James Rodriguez", time:"16:30", text:"Budget isn't going to be the issue — I can get that approved. Let's talk about the timeline and what the commercial model looks like."},
    ],
  },
  {
    id:"C004", type:"deal", company:"Woolworths Group", contact:"David Chen", title:"Group CTO",
    oem:"AWS", date:"12 May 2026, 9:00 AM", duration:"7:14", outcome:"positive",
    dealSize:1120000, bantPct:97, sentiment:91,
    summary:"David Chen (CTO) confirmed $1.1M AWS GenAI platform scope and positive POC results. He is the sole decision maker. Commercial proposal expected within 5 business days. Reddington positioned as AWS Premier Partner for the engagement.",
    keyTopics:["AWS GenAI platform","SageMaker POC results","Commercial proposal","Data lake architecture"],
    nextSteps:["Deliver commercial proposal by 17 May","Include AWS SageMaker + data lake architecture diagram","Executive contract review scheduled for 22 May"],
    buyingSignals:["CTO is sole decision maker on call","POC results described as 'impressive'","Asked for proposal timeline","Mentioned competitor is no longer in consideration"],
    riskFactors:["Large contract requires legal review","AWS direct pricing may create conflict","Internal Woolworths IT team resource constraints"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good morning David, thanks for making time. I wanted to follow up on the GenAI POC results — from the data we reviewed, the SageMaker pipeline achieved a 94% accuracy rate on product demand forecasting. What was your team's reaction?"},
      {speaker:"Contact", name:"David Chen", time:"0:28", text:"Honestly, I was impressed. The accuracy exceeded what our internal team modelled, and the latency was well within acceptable range. I think we're ready to move forward to the production platform."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:55", text:"That's great to hear. To scope the production environment correctly — are we still talking about the three initial use cases: demand forecasting, supplier analytics, and the customer personalisation engine?"},
      {speaker:"Contact", name:"David Chen", time:"1:22", text:"Yes, all three. And I want to add the automated promotional pricing model as a fourth use case. The team has been pushing for that one for two years and this platform can finally deliver it."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:58", text:"Excellent — that's a natural extension and we can architect it within the same data lake foundation. What's your preferred timeline for having the production platform live?"},
      {speaker:"Contact", name:"David Chen", time:"2:25", text:"I want it production-ready by end of Q3. That means we need to start the implementation program in the next 4–6 weeks. I've had the board approve $1.1M for this initiative and I'm the only sign-off required."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"3:02", text:"That's very clear, thank you David. Reddington is AWS Premier Partner with a dedicated AI and ML practice — we have 12 certified SageMaker architects available to start immediately. Is there a commercial proposal format that works best for Woolworths procurement?"},
      {speaker:"Contact", name:"David Chen", time:"3:45", text:"Keep it straightforward — total project cost, milestone-based payment schedule, and the managed services SLA. And I need it within the week so I can schedule the contract review."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"4:10", text:"We'll have it to you by Friday. One last question — are there any other vendors we should be aware of that are still in consideration?"},
      {speaker:"Contact", name:"David Chen", time:"4:38", text:"No. We had one other AWS partner in the mix but after the POC results, they're out of the picture. This is between Reddington and going direct with AWS, and honestly the managed services layer is why we're leaning towards Reddington."},
    ],
  },
  {
    id:"C005", type:"follow-up", company:"AGL Energy", contact:"Brian Costa", title:"Digital Director",
    oem:"AWS", date:"11 May 2026, 11:00 AM", duration:"4:47", outcome:"positive",
    dealSize:530000, bantPct:84, sentiment:82,
    summary:"Follow-up to initial discovery. Brian confirmed AWS as the preferred cloud for smart meter analytics. $550K budget envelope confirmed. Scoping session completed with full requirements documented. Commercial proposal in progress.",
    keyTopics:["Smart meter analytics","AWS data platform","IoT data ingestion","Real-time dashboards"],
    nextSteps:["Complete commercial proposal scoping","Propose AWS IoT Core + Kinesis architecture","Schedule architecture review with AGL data team"],
    buyingSignals:["Budget confirmed at $550K","AWS explicitly preferred over Azure","Requirements fully documented","Asked about start date availability"],
    riskFactors:["Energy sector compliance requirements","Legacy metering data format migration","AGL IT team capacity constraints"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good morning Brian, thanks for the follow-up call. I've reviewed the requirements document your team sent through — the smart meter data volume is significant. You're looking at approximately 4 million meter reads per day across the residential portfolio?"},
      {speaker:"Contact", name:"Brian Costa", time:"0:25", text:"That's correct. And that's just the residential side. When you include the commercial and industrial meters, we're closer to 6.5 million events per day. The challenge is getting that into a real-time analytics platform without the current 24-hour lag."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:58", text:"AWS Kinesis Data Streams is built exactly for this use case — it can handle millions of events per second with sub-second latency. Paired with AWS IoT Core for the device connectivity layer, you'd go from 24 hours to under 30 seconds."},
      {speaker:"Contact", name:"Brian Costa", time:"1:35", text:"That's the goal. We also need a dashboard layer that the network operations team can use in real-time — outage detection, load balancing alerts, that sort of thing."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:05", text:"Amazon Managed Grafana integrates natively with the Kinesis pipeline — your NOC team would have a live dashboard with configurable thresholds and automated alerting. I can show you a reference implementation from a similar energy utility we delivered this for last year."},
      {speaker:"Contact", name:"Brian Costa", time:"2:48", text:"Yes, I'd like to see that. Also — what's the ballpark investment for the full platform including managed services?"},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"3:15", text:"Based on the requirements scoped today, we're looking at approximately $480K–$530K for the platform build and first year of managed services. That's within the budget envelope you mentioned last time."},
      {speaker:"Contact", name:"Brian Costa", time:"3:52", text:"Yes, I have $550K confirmed. When could Reddington start if we gave you the go-ahead today?"},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"4:20", text:"We have an AWS IoT team available to begin the architecture sprint within two weeks. I'd like to get the commercial proposal to you by end of this week — would that work?"},
      {speaker:"Contact", name:"Brian Costa", time:"4:38", text:"That works. Get it to me by Friday and we can look at a start date for the following Monday."},
    ],
  },
  {
    id:"C006", type:"deal", company:"ANZ Banking Corp", contact:"Tom Williams", title:"IT Infrastructure Mgr",
    oem:"Cisco", date:"9 May 2026, 2:00 PM", duration:"2:31", outcome:"neutral",
    dealSize:290000, bantPct:59, sentiment:52,
    summary:"Short discovery call. Tom is an influencer, not a decision maker. Budget for Cisco Collab refresh has not been confirmed and needs to be escalated to VP level. Suggested requesting a meeting with Tom's direct manager to progress the evaluation.",
    keyTopics:["Cisco Collab refresh","Budget escalation","Decision maker identification","Contact centre modernisation"],
    nextSteps:["Request introduction to VP of Technology","Send Cisco Collab business case template","Follow up in 2 weeks if no VP connection made"],
    buyingSignals:["Clear need acknowledged","Familiar with Cisco Collab platform","Asked about implementation timeline"],
    riskFactors:["Not the decision maker","Budget not confirmed","Timeline vague","Genesys also mentioned as an option"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good afternoon Tom, thanks for connecting. I understand ANZ is evaluating a refresh of the Cisco Collaboration platform — can you tell me a bit about what's driving that initiative?"},
      {speaker:"Contact", name:"Tom Williams", time:"0:22", text:"We've been on Cisco UCM for about 6 years and it's getting end-of-life support issues. The contact centre team has been pushing for a more modern solution for a while."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:52", text:"Understood. Has a budget been allocated for this project, and who would be the final decision maker on the vendor selection?"},
      {speaker:"Contact", name:"Tom Williams", time:"1:15", text:"Budget-wise, I'm not sure — that would be above my level. I manage the infrastructure but the commercial decisions go up to my VP. I'm really just doing the initial evaluation work."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:42", text:"I appreciate you being upfront about that Tom. What would be most helpful is if we could get your VP of Technology involved in a follow-up conversation — would you be comfortable making that introduction?"},
      {speaker:"Contact", name:"Tom Williams", time:"2:05", text:"I can try. He's pretty busy but if I send him a summary of what we discussed, he might be open to a quick call. What's the timeframe you're working with?"},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:18", text:"We're flexible on timing — this is about what works for ANZ. I'll send you a brief executive summary and a business case template that might help you frame the conversation with your VP. Does that sound helpful?"},
      {speaker:"Contact", name:"Tom Williams", time:"2:28", text:"Yes, that would be great. Thanks."},
    ],
  },
  {
    id:"C007", type:"discovery", company:"Telstra Enterprise", contact:"Michael O'Brien", title:"Network Architect",
    oem:"Cisco", date:"10 May 2026, 10:00 AM", duration:"28:14", outcome:"positive",
    dealSize:920000, bantPct:97, sentiment:90,
    summary:"Executive briefing with Telstra CTO and Michael O'Brien. Cisco SD-WAN architecture reviewed in detail. CTO confirmed this is a board-level priority and provided direct approval pathway. Proposal formally requested. Deal probability now at 90%.",
    keyTopics:["Executive alignment","Cisco architecture review","Board-level approval","Commercial proposal request"],
    nextSteps:["Deliver commercial proposal by 15 May","Include executive summary for board presentation","Schedule contract negotiation for week of 19 May"],
    buyingSignals:["CTO personally attended and endorsed the project","Board-level priority confirmed","Formal proposal requested with specific formatting requirements","Contract negotiation timeline discussed"],
    riskFactors:["Legal review may extend timeline","Possible multi-year contract negotiation complexity"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good morning everyone — thank you for making time at the executive level. I understand this call includes both Michael and the Telstra CTO. I'll focus on the strategic and commercial aspects of the Cisco SD-WAN program."},
      {speaker:"Contact", name:"Michael O'Brien", time:"0:30", text:"Thanks for joining. I've asked Helen — our CTO — to join because she wants to understand the program scope before we move to the formal proposal stage."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:05", text:"That's exactly the right approach. Helen, based on the technical discovery with Michael, we've mapped a Cisco Catalyst SD-WAN deployment across all 43 Telstra sites with integrated SASE security. The program delivers 42% WAN cost reduction in year one and complete MPLS elimination by month eight."},
      {speaker:"Contact", name:"Michael O'Brien", time:"5:45", text:"Helen, the architecture aligns perfectly with our network modernisation strategy and the September MPLS contract deadline gives us a concrete forcing function."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"12:20", text:"From a commercial perspective, Reddington can structure this as an OpEx engagement through Cisco Capital — no upfront CapEx requirement. The first-year savings offset the program cost entirely."},
      {speaker:"Contact", name:"Michael O'Brien", time:"18:30", text:"That's the model the board has been asking for. Helen, this addresses the CapEx concern that came up in the budget committee."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"22:15", text:"I'd like to formally request approval to submit a commercial proposal. We can have it ready by Thursday — is that the right next step?"},
      {speaker:"Contact", name:"Michael O'Brien", time:"25:40", text:"Yes. Send it directly to me and copy Helen. We'll get it in front of the procurement committee by end of next week."},
    ],
  },
  {
    id:"C008", type:"deal", company:"Virgin Australia Tech", contact:"Priya Sharma", title:"Head of Technology",
    oem:"AWS", date:"8 May 2026, 4:00 PM", duration:"6:02", outcome:"positive",
    dealSize:660000, bantPct:83, sentiment:76,
    summary:"Priya confirmed AWS as preferred CSP for post-restructure cloud-first transformation. Managed services wrapper is the key differentiator. Decision expected in Q2. Reddington to submit formal proposal covering AWS managed services and migration services.",
    keyTopics:["Cloud-first transformation","AWS managed services","Post-restructure IT strategy","Q2 decision timeline"],
    nextSteps:["Submit AWS managed services proposal","Include Virgin Australia case study from aviation sector","Book executive alignment call with Virgin CIO"],
    buyingSignals:["AWS explicitly confirmed as preferred CSP","Managed services is key differentiator","Q2 decision timeline confirmed","Asked about Reddington's aviation sector experience"],
    riskFactors:["Post-restructure budget constraints still possible","Board approval process unknown","Microsoft Azure still being considered for some workloads"],
    transcript:[
      {speaker:"AI",   name:"AIDA Sales AI",  time:"0:00", text:"Good afternoon Priya, thank you for your time today. Following your organisation's restructure, I understand the IT strategy has shifted significantly towards cloud-first — can you tell me where AWS fits into that picture?"},
      {speaker:"Contact", name:"Priya Sharma", time:"0:28", text:"It's front and centre. Post-restructure, we've made a clear decision that AWS is our preferred cloud platform. The previous leadership had a hybrid approach which created a lot of complexity. We're simplifying."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"1:02", text:"That's a clear and sensible direction. Reddington is an AWS Premier Partner and we've completed several aviation-sector transformations. What's the priority workload you're looking to move first?"},
      {speaker:"Contact", name:"Priya Sharma", time:"1:35", text:"Our reservations and check-in systems are priority one — they're currently on-premise and the infrastructure refresh cost would be significant. Moving to AWS with a managed services layer is the right answer."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"2:08", text:"Critical airline operations on AWS requires a very specific architecture — multi-region active-active, sub-second failover, and strict regulatory compliance. We've delivered this for two other carriers. What does the decision timeline look like?"},
      {speaker:"Contact", name:"Priya Sharma", time:"2:50", text:"We're targeting a decision by end of Q2 — so end of June. I need to get a board-ready proposal in front of our CIO by the 15th of June at the latest."},
      {speaker:"AI",   name:"AIDA Sales AI",  time:"3:25", text:"That's a workable timeline. What's the biggest factor in the vendor decision — is it the AWS managed services capability, the migration methodology, or the commercial model?"},
      {speaker:"Contact", name:"Priya Sharma", time:"4:00", text:"Managed services. We don't have the internal capability to run AWS at this scale, so we need a partner who will essentially be our cloud operations team. That's the key differentiator."},
    ],
  },
];

const OEM_ICONS: Record<string, React.FC<{className?:string}>> = { Cisco: Wifi, AWS: Cloud, HPE: Server, Direct: Building2 };
const OEM_COLORS: Record<string, string> = {
  Cisco: "text-sky-600 bg-sky-50 border-sky-200",
  AWS:   "text-amber-600 bg-amber-50 border-amber-200",
  HPE:   "text-emerald-600 bg-emerald-50 border-emerald-200",
  Direct:"text-emerald-700 bg-emerald-50 border-emerald-200",
};
const OUTCOME_META: Record<string, { label: string; color: string; icon: React.FC<{className?:string}> }> = {
  positive:  { label:"Positive",   color:"text-emerald-600 bg-emerald-50 border-emerald-200", icon: TrendingUp    },
  neutral:   { label:"Neutral",    color:"text-amber-600 bg-amber-50 border-amber-200",       icon: TrendingDown  },
  negative:  { label:"Needs Work", color:"text-rose-600 bg-rose-50 border-rose-200",          icon: AlertTriangle },
  scheduled: { label:"Scheduled",  color:"text-emerald-700 bg-emerald-50 border-emerald-200",    icon: Calendar      },
};
const TYPE_COLORS: Record<string, string> = {
  deal:       "text-emerald-700 bg-emerald-50",
  discovery:  "text-sky-600 bg-sky-50",
  demo:       "text-emerald-600 bg-emerald-50",
  "follow-up":"text-amber-600 bg-amber-50",
};
const fmt = (n: number) => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

/* ─── Waveform ─── */
const WAVE = [3,6,9,5,12,7,14,10,8,15,11,6,13,9,4,11,7,14,10,5,12,8,15,9,6,13,7,11,5,14,10,8];
function Waveform({ progress, playing }: { progress: number; playing: boolean }) {
  return (
    <div className="flex items-center gap-[2px] h-7">
      {WAVE.map((h, i) => {
        const filled = i / WAVE.length <= progress;
        return <div key={i} className={`rounded-full transition-all duration-75 ${filled ? "bg-[#1A7340]" : "bg-[#E2E4EA]"} ${playing && filled ? "animate-pulse" : ""}`} style={{ width:2, height:`${h*1.3}px` }} />;
      })}
    </div>
  );
}

/* ─── Audio Player ─── */
function AudioPlayer({ duration }: { duration: string }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => setProgress(p => { if (p >= 1) { setPlaying(false); clearInterval(timerRef.current!); return 0; } return p + 0.003; }), 60);
    } else { if (timerRef.current) clearInterval(timerRef.current); }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing]);
  const [m, s] = duration.split(":").map(Number);
  const total = m * 60 + s;
  const cur = Math.floor(total * progress);
  const elapsed = `${Math.floor(cur/60)}:${String(cur%60).padStart(2,"0")}`;
  return (
    <div className="flex items-center gap-3 bg-[#F8F7FF] border border-[#1A7340]/20 rounded-xl px-3 py-2.5">
      <button onClick={() => setPlaying(v => !v)} className="w-8 h-8 rounded-full bg-[#1A7340] flex items-center justify-center flex-shrink-0 hover:bg-[#155E35] transition-colors">
        {playing ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 text-white ml-0.5" />}
      </button>
      <div className="flex-1 cursor-pointer" onClick={() => setPlaying(v => !v)}><Waveform progress={progress} playing={playing} /></div>
      <span className="text-[11px] font-mono text-[#6B7280]">{elapsed} / {duration}</span>
    </div>
  );
}

/* ─── Sentiment Gauge ─── */
function SentimentGauge({ score }: { score: number }) {
  const color = score >= 80 ? "#10B981" : score >= 60 ? "#1A7340" : "#F59E0B";
  const label = score >= 80 ? "Very Positive" : score >= 60 ? "Positive" : "Neutral";
  const r = 36; const circ = 2 * Math.PI * r; const arc = circ * 0.75; const fill = arc * (score / 100);
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="100" height="70" viewBox="0 0 100 70">
        <circle cx="50" cy="55" r={r} fill="none" stroke="#E2E4EA" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${arc} ${circ}`} strokeDashoffset={-circ * 0.125} transform="rotate(0 50 55)" />
        <circle cx="50" cy="55" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${fill} ${circ}`} strokeDashoffset={-circ * 0.125} transform="rotate(0 50 55)" style={{ transition:"stroke-dasharray .8s ease" }} />
        <text x="50" y="50" textAnchor="middle" fontSize="16" fontWeight="900" fill={color}>{score}</text>
      </svg>
      <span className="text-[11px] font-bold" style={{ color }}>{label}</span>
    </div>
  );
}

/* ─── Call Detail Panel ─── */
function CallDetail({ call, onClose }: { call: SalesCall; onClose: () => void }) {
  const [tab, setTab] = useState<"overview" | "transcript" | "insights">("overview");
  const OEMIcon = OEM_ICONS[call.oem];
  const outcome = OUTCOME_META[call.outcome];
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E2E4EA] flex-shrink-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] flex items-center justify-center flex-shrink-0">
              <PhoneCall className="w-5 h-5 text-[#1A7340]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#111827]">{call.company}</h3>
              <p className="text-xs text-[#6B7280]">{call.contact} · {call.title}</p>
            </div>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-[#9CA3AF] hover:text-[#1A7340]" /></button>
        </div>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${OEM_COLORS[call.oem]} flex items-center gap-1`}>
            <OEMIcon className="w-2.5 h-2.5" />{call.oem}
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[call.type]} capitalize`}>{call.type.replace("-"," ")}</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${outcome.color}`}>{outcome.label}</span>
          <span className="text-[10px] text-[#9CA3AF]"><Clock className="w-2.5 h-2.5 inline mr-0.5" />{call.duration}</span>
          <span className="text-[10px] text-[#9CA3AF]"><Calendar className="w-2.5 h-2.5 inline mr-0.5" />{call.date}</span>
        </div>
        {/* Recording */}
        <div className="mt-3">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-1.5"><Mic className="w-3 h-3 inline mr-1" />AI Sales Call Recording</p>
          <AudioPlayer duration={call.duration} />
        </div>
        {/* Tabs */}
        <div className="flex gap-1 mt-4">
          {(["overview","transcript","insights"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg capitalize transition-all ${tab === t ? "bg-[#1A7340] text-white" : "text-[#6B7280] hover:bg-[#F5F6FA]"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {tab === "overview" && (
          <>
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-1.5">Call Summary</p>
              <p className="text-sm text-[#374151] leading-relaxed">{call.summary}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F5F6FA] rounded-xl p-3">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">Deal Value</p>
                <p className="text-lg font-black text-[#1A7340]">{fmt(call.dealSize)}</p>
              </div>
              <div className="bg-[#F5F6FA] rounded-xl p-3">
                <p className="text-[10px] font-bold text-[#9CA3AF] uppercase mb-1">BANT Score</p>
                <p className="text-lg font-black text-emerald-600">{call.bantPct}%</p>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-2">Next Steps</p>
              <div className="space-y-1.5">
                {call.nextSteps.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#374151]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1A7340] mt-0.5 flex-shrink-0" />{s}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "transcript" && (
          <div className="space-y-3">
            {call.transcript.map((line, i) => (
              <div key={i} className={`flex gap-3 ${line.speaker === "AI" ? "" : "flex-row-reverse"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-black ${line.speaker === "AI" ? "bg-[#1A7340] text-white" : "bg-[#E2E4EA] text-[#374151]"}`}>
                  {line.speaker === "AI" ? "AI" : line.name.split(" ").map(w => w[0]).join("").slice(0,2)}
                </div>
                <div className={`flex-1 max-w-[85%] ${line.speaker !== "AI" ? "items-end flex flex-col" : ""}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-[#374151]">{line.name}</span>
                    <span className="text-[10px] text-[#C4C9D4]">{line.time}</span>
                  </div>
                  <div className={`text-xs text-[#374151] leading-relaxed px-3 py-2 rounded-xl ${line.speaker === "AI" ? "bg-[#E8F5EE] text-[#374151]" : "bg-[#F5F6FA]"}`}>
                    {line.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "insights" && (
          <>
            <div className="flex items-center gap-4 bg-[#F5F6FA] rounded-xl p-4">
              <SentimentGauge score={call.sentiment} />
              <div className="flex-1">
                <p className="text-xs font-bold text-[#374151] mb-1">Call Sentiment Score</p>
                <p className="text-[11px] text-[#6B7280]">Based on tone analysis, keyword detection, and engagement signals across {call.transcript.length} exchanges.</p>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-2"><Lightbulb className="w-3 h-3 inline mr-1" />Key Topics</p>
              <div className="flex flex-wrap gap-1.5">
                {call.keyTopics.map(t => <span key={t} className="text-[11px] font-semibold text-[#1A7340] bg-[#E8F5EE] px-2.5 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-2"><TrendingUp className="w-3 h-3 inline mr-1 text-emerald-500" />Buying Signals</p>
              <div className="space-y-1.5">
                {call.buyingSignals.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg">
                    <Star className="w-3 h-3 mt-0.5 flex-shrink-0 text-emerald-500" />{s}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wide mb-2"><AlertTriangle className="w-3 h-3 inline mr-1 text-amber-500" />Risk Factors</p>
              <div className="space-y-1.5">
                {call.riskFactors.map((r, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-lg">
                    <AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0 text-amber-500" />{r}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
const TYPE_FILTERS = ["All","Deal Calls","Discovery","Demo","Follow-up"];
const OEM_FILTERS  = ["All","Cisco","AWS","HPE"];
const OUTCOME_FILTERS = ["All","Positive","Neutral"];

export default function CallsPage() {
  const [search,       setSearch]       = useState("");
  const [typeFilter,   setTypeFilter]   = useState("All");
  const [oemFilter,    setOemFilter]    = useState("All");
  const [outcomeFilter,setOutcomeFilter]= useState("All");
  const [selected,     setSelected]     = useState<SalesCall | null>(null);

  const filtered = CALLS.filter(c => {
    const q = search.toLowerCase();
    if (q && !c.company.toLowerCase().includes(q) && !c.contact.toLowerCase().includes(q)) return false;
    if (typeFilter === "Deal Calls"  && c.type !== "deal")       return false;
    if (typeFilter === "Discovery"   && c.type !== "discovery")  return false;
    if (typeFilter === "Demo"        && c.type !== "demo")       return false;
    if (typeFilter === "Follow-up"   && c.type !== "follow-up")  return false;
    if (oemFilter  !== "All" && c.oem !== oemFilter)             return false;
    if (outcomeFilter === "Positive" && c.outcome !== "positive") return false;
    if (outcomeFilter === "Neutral"  && c.outcome !== "neutral")  return false;
    return true;
  });

  const totalCalls    = CALLS.length;
  const avgSentiment  = Math.round(CALLS.reduce((s,c) => s + c.sentiment, 0) / CALLS.length);
  const positiveCalls = CALLS.filter(c => c.outcome === "positive").length;
  const totalPipeline = CALLS.reduce((s,c) => s + c.dealSize, 0);

  return (
    <DashboardLayout title="AI Calls">
      <div className="flex h-full overflow-hidden">

        {/* ── Left: Call List ── */}
        <div className={`flex flex-col border-r border-[#E2E4EA] bg-[#F5F6FA] transition-all duration-300 ${selected ? "w-[380px] flex-shrink-0" : "flex-1"}`}>
          <div className="px-4 py-4 border-b border-[#E2E4EA] bg-white space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#111827]">AI Sales Rep Calls</h2>
                <p className="text-xs text-[#9CA3AF]">{totalCalls} calls · Reddington</p>
              </div>
              <img src="/redington-logo.webp" alt="Redington" className="h-6 object-contain" />
            </div>
            {/* KPI strip */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { label:"Total Calls",  value:String(totalCalls),   color:"text-[#1A7340]" },
                { label:"Positive",     value:String(positiveCalls),color:"text-emerald-600"},
                { label:"Avg Sentiment",value:`${avgSentiment}%`,   color:"text-sky-600"   },
                { label:"Pipeline",     value:fmt(totalPipeline),   color:"text-amber-600" },
              ].map(k => (
                <div key={k.label} className="bg-[#F5F6FA] rounded-xl p-2 text-center">
                  <p className={`text-base font-black ${k.color}`}>{k.value}</p>
                  <p className="text-[9px] font-semibold text-[#9CA3AF]">{k.label}</p>
                </div>
              ))}
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or contact…"
                className="w-full pl-8 pr-3 py-2 bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl text-xs text-[#374151] focus:outline-none focus:border-[#1A7340]/60 placeholder-[#C4C9D4]" />
            </div>
            {/* Filter row */}
            <div className="flex gap-1.5 flex-wrap">
              {TYPE_FILTERS.map(f => (
                <button key={f} onClick={() => setTypeFilter(f)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all ${typeFilter === f ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] border border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                  {f}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              {OEM_FILTERS.map(f => (
                <button key={f} onClick={() => setOemFilter(f)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all ${oemFilter === f ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] border border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                  {f}
                </button>
              ))}
              <div className="w-px bg-[#E2E4EA]" />
              {OUTCOME_FILTERS.map(f => (
                <button key={f} onClick={() => setOutcomeFilter(f)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all ${outcomeFilter === f ? "bg-[#1A7340] text-white" : "bg-[#F5F6FA] text-[#6B7280] border border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Call list */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filtered.map(call => {
              const OEMIcon = OEM_ICONS[call.oem];
              const outcome = OUTCOME_META[call.outcome];
              const isActive = selected?.id === call.id;
              return (
                <div key={call.id} onClick={() => setSelected(isActive ? null : call)}
                  className={`bg-white border-2 rounded-2xl p-3.5 cursor-pointer transition-all ${isActive ? "border-[#1A7340] shadow-md" : "border-[#E2E4EA] hover:border-[#1A7340]/40"}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111827] truncate">{call.company}</p>
                      <p className="text-[10px] text-[#6B7280] truncate">{call.contact} · {call.title}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${outcome.color}`}>{outcome.label}</span>
                      <span className="text-[10px] font-black text-[#1A7340]">{call.bantPct}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${OEM_COLORS[call.oem]} flex items-center gap-1`}>
                      <OEMIcon className="w-2 h-2" />{call.oem}
                    </span>
                    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded capitalize ${TYPE_COLORS[call.type]}`}>{call.type.replace("-"," ")}</span>
                    <span className="text-[9px] text-[#9CA3AF] ml-auto"><Clock className="w-2.5 h-2.5 inline mr-0.5" />{call.duration}</span>
                  </div>
                  <p className="text-[10px] text-[#9CA3AF] mt-1.5 flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />{call.date}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <div className="flex-1 h-1 bg-[#F5F6FA] rounded-full">
                      <div className={`h-1 rounded-full ${call.sentiment >= 80 ? "bg-emerald-400" : call.sentiment >= 60 ? "bg-[#1A7340]" : "bg-amber-400"}`}
                        style={{ width:`${call.sentiment}%` }} />
                    </div>
                    <span className="text-[9px] font-bold text-[#9CA3AF]">{call.sentiment}% sentiment</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 text-[#1A7340]">
                    <Mic className="w-2.5 h-2.5" />
                    <span className="text-[9px] font-semibold">Recording available · {call.duration}</span>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 gap-2">
                <Phone className="w-6 h-6 text-[#C4C9D4]" />
                <p className="text-xs text-[#C4C9D4]">No calls match current filters</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Detail Panel ── */}
        {selected ? (
          <div className="flex-1 min-w-0 bg-white overflow-hidden flex flex-col">
            <CallDetail call={selected} onClose={() => setSelected(null)} />
          </div>
        ) : (
          <div className="flex-1 hidden lg:flex items-center justify-center bg-white">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8F5EE] rounded-2xl flex items-center justify-center mx-auto mb-3">
                <PhoneCall className="w-8 h-8 text-[#1A7340]" />
              </div>
              <p className="text-sm font-semibold text-[#374151]">Select a call to view details</p>
              <p className="text-xs text-[#9CA3AF] mt-1">Transcript, AI insights, and recording</p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
