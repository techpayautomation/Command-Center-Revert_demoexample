export type EngagementLevel = "Critical" | "High" | "Medium" | "Low";
export type Tier = "Enterprise" | "Mid-Market";
export type Priority = "A+" | "A" | "B";

export interface BuyingSignal {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  tags: string[];
  opportunityIncrease: string;
  category: "expansion" | "investment" | "compliance" | "leadership" | "contract";
}

export interface PainPoint {
  id: string;
  title: string;
  body: string;
  severity: "critical" | "high" | "medium";
}

export interface AccountContact {
  name: string;
  title: string;
  email: string;
  linkedin: boolean;
  decisionMaker: boolean;
}

export interface AccountRecommendation {
  product: string;
  oem: string;
  value: string;
  rationale: string;
}

export interface Whitespace {
  id: string;
  title: string;
  summary: string;
  status: "Act Now" | "Nurture" | "Monitor";
  tags: string[];
  activeSignals: number;
  committeeMembers: number;
  initiatives: number;
  products: number;
}

export interface Competitor {
  name: string;
  position: "Strong" | "Moderate" | "Weak";
  products: string[];
  threat: "High" | "Medium" | "Low";
  winRate: number;
  notes: string;
}

export interface AccountIntelligence {
  id: string;
  company: string;
  industry: string;
  country: string;
  city: string;
  description: string;
  employees: string;
  revenue: string;
  stockTicker?: string;
  operatesIn: string;
  website: string;
  verified: boolean;
  tier: Tier;
  priority: Priority;
  opportunityScore: number;
  engagementLevel: EngagementLevel;
  estDealValue: string;
  estDealValueRaw: number;
  closeProbability: number;
  decisionTimelineMin: number;
  decisionTimelineMax: number;
  decisionQuarter: string;
  buyingSignals: BuyingSignal[];
  painPoints: PainPoint[];
  contacts: AccountContact[];
  recommendations: AccountRecommendation[];
  whitespaces: Whitespace[];
  competitors: Competitor[];
  lastUpdated: string;
}

const ACCOUNTS: AccountIntelligence[] = [
  /* ─── 1. Tata Consultancy Services ─────────────────────────── */
  {
    id: "tcs",
    company: "Tata Consultancy Services",
    industry: "IT Services",
    country: "India",
    city: "Mumbai",
    description: "India's largest IT services company and a global leader in consulting, technology, and business solutions, serving clients across 150+ countries with a workforce of over 600,000 professionals.",
    employees: "614,000+",
    revenue: "₹2,40,893 Cr Annual Revenue",
    stockTicker: "NSE: TCS",
    operatesIn: "150+ Countries",
    website: "tcs.com",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 96,
    engagementLevel: "Critical",
    estDealValue: "$1.2M",
    estDealValueRaw: 1200000,
    closeProbability: 88,
    decisionTimelineMin: 30,
    decisionTimelineMax: 45,
    decisionQuarter: "Q3 FY26",
    buyingSignals: [
      {
        id: "tcs1",
        title: "AI & Cloud Infrastructure Expansion — ₹5,000 Cr Investment",
        body: "TCS announced a ₹5,000 Cr investment in AI-ready data centre infrastructure across its India delivery centres. Network refresh and security uplift are explicitly scoped in Q2 FY26 capex approvals.",
        timeAgo: "4 days ago",
        tags: ["Critical Impact", "AI Infrastructure", "Data Centre"],
        opportunityIncrease: "+78% opportunity",
        category: "investment",
      },
      {
        id: "tcs2",
        title: "New CTO Mandate: Zero-Trust Network Architecture",
        body: "Incoming CTO Krishnan Ramanujam issued a mandate for zero-trust network architecture across all 200+ TCS delivery centres globally. RFP for SASE and identity platforms expected in Q3 FY26.",
        timeAgo: "2 weeks ago",
        tags: ["Leadership Change", "Zero Trust", "SASE"],
        opportunityIncrease: "+62% opportunity",
        category: "leadership",
      },
      {
        id: "tcs3",
        title: "ISO 27001 & SOC 2 Recertification Deadline",
        body: "TCS global recertification across 40 delivery centres requires security posture validation by September 2026. Current network segmentation gaps flagged by external auditors.",
        timeAgo: "1 week ago",
        tags: ["Compliance", "Security", "Audit"],
        opportunityIncrease: "+45% opportunity",
        category: "compliance",
      },
    ],
    painPoints: [
      {
        id: "tcp1",
        title: "Fragmented Campus Network Across 200+ Sites",
        body: "TCS operates 200+ delivery centres across India, US, UK, and APAC on inconsistent network stacks — mix of legacy Cisco, Juniper, and no-name switches. Centralised management and SD-WAN standardisation is a stated FY26 priority.",
        severity: "critical",
      },
      {
        id: "tcp2",
        title: "Perimeter Security Gaps in AI Delivery Centres",
        body: "New AI labs in Pune, Chennai, and Hyderabad lack unified threat detection. Current NGFW coverage is incomplete and lacks XDR correlation across endpoints and network.",
        severity: "critical",
      },
      {
        id: "tcp3",
        title: "Collaboration Tool Fragmentation",
        body: "TCS uses 3 different video conferencing and unified communications platforms across business units, creating security blind spots and high licensing overhead.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Krishnan Ramanujam", title: "President & CTO", email: "krishnan.ramanujam@tcs.com", linkedin: true, decisionMaker: true },
      { name: "Saurabh Agarwal", title: "CFO", email: "saurabh.agarwal@tcs.com", linkedin: true, decisionMaker: true },
      { name: "Anupam Singhal", title: "VP – Global Infrastructure", email: "anupam.singhal@tcs.com", linkedin: true, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco Catalyst Centre + SD-WAN", oem: "Cisco", value: "$580K", rationale: "Unified campus network management and SD-WAN across 200+ delivery centres. Catalyst Centre provides AI-driven assurance and replaces fragmented network management tools." },
      { product: "Cisco Secure Firewall + XDR", oem: "Cisco", value: "$390K", rationale: "Unified threat detection across AI delivery centres and global campus estate. XDR correlates endpoint, network, and cloud signals into a single incident view." },
      { product: "Cisco Webex Suite", oem: "Cisco", value: "$230K", rationale: "Consolidate 3 fragmented UC platforms into Webex. Reduces licensing costs, unifies collaboration security, and provides Webex Contact Centre for TCS BPS operations." },
    ],
    whitespaces: [
      { id: "tcsws1", title: "Catalyst Centre + SD-WAN — 200-Site Network Standardisation", summary: "Standardise TCS's fragmented global delivery centre network on Cisco Catalyst Centre with SD-WAN overlay. AI-driven assurance reduces network incidents by 40% while cutting WAN costs through MPLS displacement.", status: "Act Now", tags: ["Networking", "SD-WAN", "Campus"], activeSignals: 5, committeeMembers: 8, initiatives: 4, products: 2 },
      { id: "tcsws2", title: "Cisco XDR + Secure Firewall — AI Lab Security", summary: "Deploy unified XDR and NGFW across TCS AI delivery centres in Pune, Chennai, and Hyderabad. Closes security gaps identified in ISO 27001 audit and provides single-pane threat management.", status: "Act Now", tags: ["Security", "XDR", "AI"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "tcsws3", title: "Cisco Duo + ISE — Zero-Trust Identity Rollout", summary: "Enforce zero-trust MFA and dynamic network segmentation across 614,000 employees globally. ISE + Duo addresses the CTO zero-trust mandate and closes SOC 2 audit findings.", status: "Act Now", tags: ["Zero Trust", "IAM", "MFA"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 2 },
      { id: "tcsws4", title: "Cisco Webex — Unified Communications Consolidation", summary: "Replace 3 fragmented UC platforms with Cisco Webex Suite. Webex Contact Centre modernises TCS BPS operations while Webex Calling standardises voice across delivery centres.", status: "Nurture", tags: ["Collaboration", "UCaaS", "Contact Centre"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 2 },
      { id: "tcsws5", title: "ThousandEyes — Global WAN & Cloud Path Intelligence", summary: "End-to-end internet and cloud visibility for TCS's global delivery centres. Proactively detects performance degradation affecting client SLAs across 150 countries.", status: "Nurture", tags: ["Observability", "WAN", "Cloud"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Palo Alto Networks", position: "Strong", products: ["Cortex XDR", "Prisma SASE", "NGFW"], threat: "High", winRate: 51, notes: "TCS has Palo Alto NGFW deployed in some delivery centres. Cisco's XDR breadth and Catalyst integration give a strong co-exist-to-displace story." },
      { name: "Juniper Networks", position: "Moderate", products: ["Mist AI", "EX Series", "SRX"], threat: "Medium", winRate: 66, notes: "Juniper Mist present in some campus deployments. Cisco Catalyst Centre's deeper AI assurance and existing relationship with TCS infrastructure teams are key advantages." },
      { name: "Fortinet", position: "Moderate", products: ["FortiGate", "FortiSASE", "FortiClient"], threat: "Medium", winRate: 63, notes: "Fortinet is competitive on price in branch security. Cisco wins on enterprise management scale, XDR integration, and the existing Cisco installed base at TCS." },
    ],
    lastUpdated: "3 min ago",
  },

  /* ─── 2. State Bank of India ────────────────────────────────── */
  {
    id: "sbi",
    company: "State Bank of India",
    industry: "Financial Services",
    country: "India",
    city: "Mumbai",
    description: "India's largest public sector bank with over 500 million account holders, 22,000+ branches, and a global footprint across 30 countries. Managed by the Government of India.",
    employees: "235,000+",
    revenue: "₹3,32,239 Cr Annual Revenue",
    stockTicker: "NSE: SBIN",
    operatesIn: "30 Countries",
    website: "sbi.co.in",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 95,
    engagementLevel: "Critical",
    estDealValue: "$1.5M",
    estDealValueRaw: 1500000,
    closeProbability: 85,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q2 FY26",
    buyingSignals: [
      {
        id: "sbi1",
        title: "RBI Cyber Security Framework Directive — Dec 2026 Deadline",
        body: "Reserve Bank of India's updated Cyber Security Framework mandates enhanced network segmentation, continuous monitoring, and incident response capabilities for all scheduled commercial banks by December 2026. SBI's current stack has gaps across branch and data centre layers.",
        timeAgo: "3 days ago",
        tags: ["Compliance", "RBI Directive", "Critical Priority"],
        opportunityIncrease: "+81% opportunity",
        category: "compliance",
      },
      {
        id: "sbi2",
        title: "Core Banking Modernisation — ₹8,000 Cr Programme",
        body: "SBI approved ₹8,000 Cr for its YONO 2.0 and core banking modernisation programme. Network and security infrastructure refresh is a key dependency for cloud-native core banking deployment.",
        timeAgo: "1 week ago",
        tags: ["Investment", "Digital Banking", "Infrastructure"],
        opportunityIncrease: "+70% opportunity",
        category: "investment",
      },
      {
        id: "sbi3",
        title: "22,000-Branch MPLS Contract Renewal",
        body: "SBI's MPLS contracts covering 22,000+ branches are up for renewal in Q3 FY26. SD-WAN evaluation is underway — Cisco Meraki and SD-WAN shortlisted.",
        timeAgo: "2 weeks ago",
        tags: ["Contract Renewal", "SD-WAN", "Networking"],
        opportunityIncrease: "+66% opportunity",
        category: "contract",
      },
    ],
    painPoints: [
      {
        id: "sbip1",
        title: "22,000 Branch MPLS — Cost & Agility Crisis",
        body: "SBI's MPLS spend across 22,000+ branches exceeds ₹1,200 Cr annually. Cisco SD-WAN can reduce WAN costs by 35–45% while providing application-aware routing and cloud breakout for YONO 2.0.",
        severity: "critical",
      },
      {
        id: "sbip2",
        title: "Fragmented Security Across Branch Estate",
        body: "No unified threat detection across the branch estate. Legacy firewalls at branches lack XDR correlation. RBI audit identified 14 critical security control gaps requiring remediation.",
        severity: "critical",
      },
      {
        id: "sbip3",
        title: "Data Centre Capacity for Digital Banking Workloads",
        body: "YONO 2.0 and AI-driven credit scoring require 3x compute capacity at SBI's Mumbai and Chennai data centres. Current on-prem infrastructure is at 91% utilisation.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Challa Sreenivasulu Setty", title: "Chairman & MD", email: "chairman@sbi.co.in", linkedin: true, decisionMaker: true },
      { name: "Vinay M. Tonse", title: "MD – IT & Retail Banking", email: "md.retail@sbi.co.in", linkedin: true, decisionMaker: true },
      { name: "Ashwini Kumar Tewari", title: "MD – Corporate Banking", email: "md.corporate@sbi.co.in", linkedin: false, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco SD-WAN + Umbrella SASE", oem: "Cisco", value: "$720K", rationale: "Replace MPLS across 22,000 branches with SD-WAN. Umbrella adds cloud-delivered DNS security and zero-trust access — directly addresses RBI Cyber Security Framework mandate." },
      { product: "Cisco Secure Firewall + XDR", oem: "Cisco", value: "$480K", rationale: "Unified NGFW and XDR across branch and data centre. Closes 14 RBI audit findings with a single-vendor consolidated security stack." },
      { product: "Cisco HyperFlex HCI", oem: "Cisco", value: "$310K", rationale: "Hyper-converged infrastructure to triple data centre capacity for YONO 2.0. Intersight provides cloud-based management without capex-intensive greenfield build." },
    ],
    whitespaces: [
      { id: "sbiws1", title: "Cisco SD-WAN + Umbrella — 22,000 Branch MPLS Replacement", summary: "Displace SBI's ₹1,200 Cr/year MPLS spend with Cisco SD-WAN. Umbrella SASE adds cloud-delivered zero-trust security, addressing RBI Cyber Framework requirements while reducing WAN costs by 40%.", status: "Act Now", tags: ["SD-WAN", "SASE", "MPLS Replacement"], activeSignals: 5, committeeMembers: 9, initiatives: 4, products: 2 },
      { id: "sbiws2", title: "Cisco XDR + Secure Firewall — RBI Security Compliance", summary: "Respond to 14 critical RBI Cyber Security Framework gaps with Cisco XDR and Secure Firewall. Provides unified threat detection across branch, data centre, and cloud with single-pane incident management.", status: "Act Now", tags: ["Security", "RBI Compliance", "XDR"], activeSignals: 4, committeeMembers: 7, initiatives: 3, products: 2 },
      { id: "sbiws3", title: "Cisco HyperFlex HCI — YONO 2.0 Compute Expansion", summary: "Cisco HyperFlex addresses 91% DC utilisation ahead of YONO 2.0 launch. Intersight-managed hybrid cloud enables elastic compute for AI credit scoring without new greenfield data centres.", status: "Act Now", tags: ["HCI", "Data Centre", "Digital Banking"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 1 },
      { id: "sbiws4", title: "Cisco Duo + ISE — Branch Zero-Trust Access", summary: "MFA and dynamic network segmentation for 235,000 SBI employees across 22,000 branches. ISE enforces role-based access to YONO 2.0 and core banking systems, closing RBI identity control gaps.", status: "Nurture", tags: ["Zero Trust", "IAM", "Branch Security"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 2 },
      { id: "sbiws5", title: "Cisco AppDynamics — YONO 2.0 Performance Monitoring", summary: "Full-stack observability for YONO 2.0 digital banking platform with 500M+ account holders. AppDynamics correlates user experience degradation to application and infrastructure root cause in real time.", status: "Nurture", tags: ["APM", "Digital Banking", "Observability"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Palo Alto Networks", position: "Strong", products: ["Prisma SASE", "Cortex XDR", "NGFW"], threat: "High", winRate: 49, notes: "Palo Alto is in active evaluation for SBI's security refresh. Cisco's SD-WAN + security convergence story and RBI compliance track record are key differentiators." },
      { name: "Fortinet", position: "Strong", products: ["FortiGate", "FortiSASE", "FortiSwitch"], threat: "High", winRate: 55, notes: "Fortinet is competitive on branch cost. Cisco wins on enterprise management at 22,000-branch scale, XDR depth, and existing government sector relationships." },
      { name: "Juniper Networks", position: "Moderate", products: ["Mist AI", "SRX Firewalls", "EX Series"], threat: "Low", winRate: 74, notes: "Juniper has limited presence in SBI. Cisco's branch SD-WAN, security, and data centre depth make this a strong competitive position for Redington." },
    ],
    lastUpdated: "1 min ago",
  },

  /* ─── 3. Reliance Jio Infocomm ──────────────────────────────── */
  {
    id: "jio",
    company: "Reliance Jio Infocomm",
    industry: "Telecommunications",
    country: "India",
    city: "Mumbai",
    description: "India's largest telecom operator with 475 million subscribers, operating the nation's most extensive 5G network and a growing enterprise B2B cloud and connectivity business.",
    employees: "68,000+",
    revenue: "₹1,09,234 Cr Annual Revenue",
    stockTicker: "BSE: RIL (Parent)",
    operatesIn: "India (Nationwide)",
    website: "jio.com",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 93,
    engagementLevel: "Critical",
    estDealValue: "$980K",
    estDealValueRaw: 980000,
    closeProbability: 82,
    decisionTimelineMin: 30,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 FY26",
    buyingSignals: [
      {
        id: "jio1",
        title: "JioCloud Enterprise B2B Expansion — ₹10,000 Cr Investment",
        body: "Reliance approved ₹10,000 Cr for JioCloud enterprise infrastructure targeting 10,000 corporate clients by FY27. Network orchestration, security, and edge compute are priority procurement items.",
        timeAgo: "5 days ago",
        tags: ["Critical Impact", "Enterprise Cloud", "Investment"],
        opportunityIncrease: "+74% opportunity",
        category: "investment",
      },
      {
        id: "jio2",
        title: "5G SA Core Upgrade — Edge Compute Rollout",
        body: "Jio's 5G Standalone core upgrade requires distributed edge compute at 1,000+ tower locations for low-latency enterprise applications. Cisco's edge portfolio is in active evaluation.",
        timeAgo: "1 week ago",
        tags: ["5G", "Edge Compute", "Networking"],
        opportunityIncrease: "+68% opportunity",
        category: "expansion",
      },
      {
        id: "jio3",
        title: "DoT Network Security Compliance Directive",
        body: "Department of Telecommunications mandated enhanced network security for all licensed operators by March 2027. Jio's current OSS/BSS security gaps identified in internal audit.",
        timeAgo: "3 weeks ago",
        tags: ["Compliance", "DoT", "Security"],
        opportunityIncrease: "+44% opportunity",
        category: "compliance",
      },
    ],
    painPoints: [
      {
        id: "jiop1",
        title: "5G SA Core — Edge Compute at Scale",
        body: "Jio's 5G SA deployment requires edge compute at 1,200+ tower locations for enterprise slicing and low-latency applications. No current production edge cloud platform.",
        severity: "critical",
      },
      {
        id: "jiop2",
        title: "JioCloud Orchestration & Automation Gap",
        body: "JioCloud B2B requires network service orchestration for multi-tenant enterprise connectivity. Current OSS tooling cannot support automated L3 VPN and SD-WAN-as-a-Service delivery.",
        severity: "critical",
      },
      {
        id: "jiop3",
        title: "OT Security for Tower Infrastructure",
        body: "Jio's 185,000 tower sites have limited OT security visibility. Passive threat detection and industrial network monitoring are required to meet DoT security compliance.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Mathew Oommen", title: "President – Jio Platforms", email: "mathew.oommen@jio.com", linkedin: true, decisionMaker: true },
      { name: "Kiran Thomas", title: "CEO – Reliance Jio", email: "kiran.thomas@jio.com", linkedin: true, decisionMaker: true },
      { name: "Rangu Salgame", title: "Chairman – Jio Platforms USA & Enterprise", email: "rangu.salgame@jio.com", linkedin: false, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco Ultra Packet Core + Private 5G", oem: "Cisco", value: "$520K", rationale: "Cloud-native 5G SA core and distributed edge compute at 1,200+ tower locations. Cisco's telco cloud expertise enables JioCloud enterprise slicing from day one." },
      { product: "Cisco Network Services Orchestrator (NSO)", oem: "Cisco", value: "$310K", rationale: "Multi-vendor network orchestration for JioCloud B2B. Automates L3 VPN and SD-WAN-as-a-Service provisioning across Jio's enterprise customer base." },
      { product: "Cisco IE Series + CyberVision", oem: "Cisco", value: "$150K", rationale: "Industrial networking and passive OT threat detection for 185,000 tower sites. Meets DoT security compliance without disrupting live network operations." },
    ],
    whitespaces: [
      { id: "jiows1", title: "Cisco Private 5G Core — SA Edge Compute Rollout", summary: "Cloud-native 5G SA core with Cisco Packet Core at 1,200+ tower sites. Enables enterprise network slicing and low-latency edge applications for JioCloud B2B — critical path for FY27 revenue target.", status: "Act Now", tags: ["5G", "Edge Compute", "Telco Cloud"], activeSignals: 5, committeeMembers: 7, initiatives: 4, products: 2 },
      { id: "jiows2", title: "Cisco NSO — JioCloud B2B Service Orchestration", summary: "Network Services Orchestrator automates multi-tenant L3 VPN and SD-WAN service delivery for JioCloud enterprise customers. Replaces manual OSS tooling and enables zero-touch enterprise provisioning.", status: "Act Now", tags: ["Orchestration", "Automation", "B2B Cloud"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 1 },
      { id: "jiows3", title: "Cisco CyberVision + IE Series — Tower OT Security", summary: "Passive OT threat detection and industrial networking across 185,000 Jio tower sites. Meets DoT security mandate without service disruption — deployed agentlessly on existing infrastructure.", status: "Nurture", tags: ["OT Security", "Tower", "DoT Compliance"], activeSignals: 3, committeeMembers: 4, initiatives: 2, products: 2 },
      { id: "jiows4", title: "ThousandEyes — 5G & Cloud Network Visibility", summary: "End-to-end internet and cloud path visibility for JioCloud enterprise SLAs. Proactively detects degradation in 5G and cloud connectivity before enterprise customers are impacted.", status: "Nurture", tags: ["Observability", "5G", "Cloud"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "jiows5", title: "Cisco Webex — JioCloud Collaboration Offering", summary: "White-label Cisco Webex as a managed collaboration service for JioCloud enterprise customers. Positions Jio as a full-stack UCaaS provider with Cisco's enterprise-grade reliability.", status: "Monitor", tags: ["Collaboration", "UCaaS", "Managed Services"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Nokia", position: "Strong", products: ["AirScale 5G", "DAC", "NetAct"], threat: "High", winRate: 47, notes: "Nokia has existing RAN and core relationships with Jio. Cisco differentiates on the enterprise cloud, orchestration, and OT security layers where Nokia is weaker." },
      { name: "Ericsson", position: "Strong", products: ["5G Core", "NSMF", "Cloud Infrastructure"], threat: "High", winRate: 50, notes: "Ericsson is a strong 5G core competitor. Cisco's NSO and enterprise-side portfolio create a strong co-exist story on RAN vs. winning on orchestration and edge." },
      { name: "Huawei", position: "Weak", products: ["CloudEngine", "5G Core"], threat: "Low", winRate: 78, notes: "Huawei is being actively displaced from Jio's network post-2020 security review. Cisco is the strategic preferred vendor for core infrastructure replacement." },
    ],
    lastUpdated: "7 min ago",
  },

  /* ─── 4. HDFC Bank ──────────────────────────────────────────── */
  {
    id: "hdfc-bank",
    company: "HDFC Bank",
    industry: "Financial Services",
    country: "India",
    city: "Mumbai",
    description: "India's largest private sector bank by assets, serving 93 million customers through 8,000+ branches and 20,000+ ATMs. A Fortune 500 company and India's most valuable financial institution.",
    employees: "213,000+",
    revenue: "₹2,07,565 Cr Annual Revenue",
    stockTicker: "NSE: HDFCBANK",
    operatesIn: "India + 5 Countries",
    website: "hdfcbank.com",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 91,
    engagementLevel: "High",
    estDealValue: "$870K",
    estDealValueRaw: 870000,
    closeProbability: 81,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 FY26",
    buyingSignals: [
      {
        id: "hdfc1",
        title: "HDFC-HDFC Bank Merger Integration — IT Consolidation",
        body: "Post-merger IT infrastructure consolidation underway with 8,000+ branch networks from HDFC Ltd requiring integration into HDFC Bank's infrastructure. Network standardisation and security upgrade are active procurement workstreams.",
        timeAgo: "6 days ago",
        tags: ["Critical Impact", "M&A Integration", "Network"],
        opportunityIncrease: "+76% opportunity",
        category: "expansion",
      },
      {
        id: "hdfc2",
        title: "RBI Cyber Security Framework — Q4 FY26 Deadline",
        body: "HDFC Bank's Q4 FY26 RBI audit cycle requires enhanced threat detection, network segmentation, and incident response capabilities. Gaps identified in branch NGFW and zero-trust access controls.",
        timeAgo: "2 weeks ago",
        tags: ["RBI Compliance", "Security", "Deadline"],
        opportunityIncrease: "+58% opportunity",
        category: "compliance",
      },
      {
        id: "hdfc3",
        title: "Digital Banking Infrastructure Investment — ₹6,500 Cr",
        body: "HDFC Bank approved ₹6,500 Cr for digital banking infrastructure, including AI-powered credit underwriting and next-generation mobile banking. Network and security infrastructure is on the critical path.",
        timeAgo: "3 weeks ago",
        tags: ["Investment", "Digital Banking", "AI"],
        opportunityIncrease: "+51% opportunity",
        category: "investment",
      },
    ],
    painPoints: [
      {
        id: "hdfcp1",
        title: "Post-Merger Branch Network Fragmentation",
        body: "HDFC Ltd's 500+ branches run on different network vendors than HDFC Bank's 7,500+ branches. Harmonising to a single SD-WAN platform is a stated Q2 FY26 priority with a 12-month window.",
        severity: "critical",
      },
      {
        id: "hdfcp2",
        title: "Inconsistent Security Posture Across Acquired Branches",
        body: "HDFC Ltd branches have different security tooling — some with no NGFW. RBI expects unified security posture across the combined 8,000-branch estate post-merger.",
        severity: "critical",
      },
      {
        id: "hdfcp3",
        title: "Application Performance Visibility Gap",
        body: "HDFC Bank's mobile banking and internet banking platforms lack full-stack observability. Incident response time averages 4.2 hours — far above the 30-minute internal SLA.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Sashidhar Jagdishan", title: "MD & CEO", email: "sashidhar.jagdishan@hdfcbank.com", linkedin: true, decisionMaker: true },
      { name: "Rahul Shukla", title: "Group Head – Technology", email: "rahul.shukla@hdfcbank.com", linkedin: true, decisionMaker: true },
      { name: "Jimmy Tata", title: "Chief Risk Officer", email: "jimmy.tata@hdfcbank.com", linkedin: false, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco Meraki SD-WAN + Umbrella", oem: "Cisco", value: "$440K", rationale: "Zero-touch branch standardisation across 8,000+ branches post-merger. Meraki's cloud-managed simplicity reduces provisioning from weeks to hours. Umbrella adds cloud-delivered security." },
      { product: "Cisco Secure Firewall + Duo MFA", oem: "Cisco", value: "$290K", rationale: "Unified NGFW across all HDFC Bank and HDFC Ltd branches, with Duo MFA for zero-trust employee access. Directly addresses RBI audit gaps." },
      { product: "Cisco AppDynamics", oem: "Cisco", value: "$140K", rationale: "Full-stack observability for HDFC Bank's digital banking platforms. Reduces incident response time from 4.2 hours to under 30 minutes through real-time root cause correlation." },
    ],
    whitespaces: [
      { id: "hdfcws1", title: "Cisco Meraki SD-WAN — 8,000-Branch Post-Merger Standardisation", summary: "Standardise HDFC Bank and HDFC Ltd branch networks on Cisco Meraki SD-WAN. Zero-touch provisioning and cloud-managed simplicity accelerate merger integration timeline from 18 months to 9 months.", status: "Act Now", tags: ["SD-WAN", "Meraki", "Merger Integration"], activeSignals: 5, committeeMembers: 8, initiatives: 4, products: 2 },
      { id: "hdfcws2", title: "Cisco Secure Firewall + Duo — RBI Compliance Stack", summary: "Deploy unified NGFW and zero-trust MFA across all 8,000+ branches. Closes RBI Cyber Security Framework gaps and provides single-pane security management for the combined estate.", status: "Act Now", tags: ["Security", "RBI", "Zero Trust"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "hdfcws3", title: "Cisco AppDynamics — Digital Banking Observability", summary: "Full-stack APM for HDFC Bank's mobile and internet banking platforms. Reduces MTTD from hours to minutes, meeting internal 30-minute SLA and preventing RBI IT incident reporting triggers.", status: "Act Now", tags: ["APM", "Digital Banking", "SLA"], activeSignals: 3, committeeMembers: 4, initiatives: 2, products: 1 },
      { id: "hdfcws4", title: "Cisco Catalyst Centre — Campus Switching Refresh", summary: "Replace aging campus switching at HDFC Bank's corporate offices and data centres with Cisco Catalyst 9000 series. Catalyst Centre provides AI-driven network assurance across the corporate estate.", status: "Nurture", tags: ["Campus", "Catalyst", "Switching"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "hdfcws5", title: "Cisco ISE — Network Access Control", summary: "Dynamic network segmentation across HDFC Bank's corporate and branch estate. ISE enforces least-privilege access for 213,000 employees and reduces lateral movement risk in merged network environment.", status: "Nurture", tags: ["NAC", "Segmentation", "Zero Trust"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Palo Alto Networks", position: "Strong", products: ["Prisma SASE", "Cortex XDR", "NGFW"], threat: "High", winRate: 53, notes: "Palo Alto is the primary security competitor at HDFC Bank. Cisco's SD-WAN + security convergence and existing Meraki presence in some branches are key advantages." },
      { name: "Fortinet", position: "Strong", products: ["FortiGate SD-WAN", "FortiSASE", "FortiClient"], threat: "High", winRate: 57, notes: "Fortinet is actively pitching the branch SD-WAN + security consolidation story. Cisco differentiates on enterprise scale, merger integration experience, and AppDynamics observability." },
      { name: "Check Point", position: "Moderate", products: ["Harmony", "CloudGuard", "Quantum"], threat: "Medium", winRate: 67, notes: "Check Point present in some HDFC Bank perimeter security. Limited SD-WAN capability means Cisco wins on networking while competing on security in the existing footprint." },
    ],
    lastUpdated: "2 min ago",
  },

  /* ─── 5. Infosys ────────────────────────────────────────────── */
  {
    id: "infosys",
    company: "Infosys",
    industry: "IT Services",
    country: "India",
    city: "Bengaluru",
    description: "A global leader in next-generation digital services and consulting with 300,000+ employees across 56 countries, helping clients navigate digital transformation across financial services, manufacturing, and retail.",
    employees: "317,000+",
    revenue: "₹1,53,670 Cr Annual Revenue",
    stockTicker: "NSE: INFY",
    operatesIn: "56 Countries",
    website: "infosys.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 87,
    engagementLevel: "High",
    estDealValue: "$740K",
    estDealValueRaw: 740000,
    closeProbability: 78,
    decisionTimelineMin: 45,
    decisionTimelineMax: 75,
    decisionQuarter: "Q4 FY26",
    buyingSignals: [
      {
        id: "inf1",
        title: "Infosys Topaz AI Platform — Infrastructure Scale-Out",
        body: "Infosys Topaz AI cloud platform requires 5x GPU compute and network capacity expansion across its Bengaluru, Pune, and Hyderabad AI delivery centres.",
        timeAgo: "1 week ago",
        tags: ["AI Infrastructure", "Investment", "Network"],
        opportunityIncrease: "+63% opportunity",
        category: "investment",
      },
      {
        id: "inf2",
        title: "New CISO Appointed — Security Architecture Review",
        body: "Infosys appointed a new CISO in March 2026 with a mandate to consolidate the security vendor landscape from 11 vendors to 3–4 strategic partners. Cisco is on the preferred shortlist.",
        timeAgo: "5 weeks ago",
        tags: ["Leadership Change", "Security Consolidation"],
        opportunityIncrease: "+55% opportunity",
        category: "leadership",
      },
      {
        id: "inf3",
        title: "Global SOC Expansion — India Tier-2 Cities",
        body: "Infosys expanding Security Operations Centres to Coimbatore, Jaipur, and Chandigarh. Network connectivity and security tooling procurement underway.",
        timeAgo: "2 weeks ago",
        tags: ["Expansion", "SOC", "Security"],
        opportunityIncrease: "+39% opportunity",
        category: "expansion",
      },
    ],
    painPoints: [
      {
        id: "infp1",
        title: "11-Vendor Security Sprawl",
        body: "Infosys operates 11 security point tools with no unified visibility. CISO mandate is to consolidate to 3–4 strategic vendors by FY27. Cisco is positioned as the preferred network security anchor.",
        severity: "critical",
      },
      {
        id: "infp2",
        title: "AI Campus Network Not Ready",
        body: "Existing campus switching and Wi-Fi at AI delivery centres cannot support GPU cluster traffic patterns at 400G. Network refresh required before Topaz AI scale-out.",
        severity: "high",
      },
      {
        id: "infp3",
        title: "SOC Connectivity to Tier-2 Locations",
        body: "New SOC sites in Coimbatore, Jaipur, and Chandigarh require low-latency, high-availability SD-WAN connectivity back to Infosys Security Operations hubs.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Salil Parekh", title: "CEO & MD", email: "salil.parekh@infosys.com", linkedin: true, decisionMaker: true },
      { name: "Jayesh Sanghrajka", title: "CFO", email: "jayesh.sanghrajka@infosys.com", linkedin: true, decisionMaker: false },
      { name: "Vishal Salvi", title: "CISO", email: "vishal.salvi@infosys.com", linkedin: true, decisionMaker: true },
    ],
    recommendations: [
      { product: "Cisco Catalyst 9000 + Catalyst Centre", oem: "Cisco", value: "$340K", rationale: "AI-ready campus network refresh for Infosys Topaz delivery centres. 400G-capable access switching with AI-driven assurance via Catalyst Centre." },
      { product: "Cisco Secure Firewall + XDR", oem: "Cisco", value: "$280K", rationale: "Anchor vendor in Infosys security consolidation. XDR reduces 11-vendor sprawl to a unified detection and response platform with network and endpoint correlation." },
      { product: "Cisco SD-WAN", oem: "Cisco", value: "$120K", rationale: "High-availability SD-WAN connectivity for new SOC sites in tier-2 cities. Application-aware routing ensures low-latency SIEM and SOC tool traffic." },
    ],
    whitespaces: [
      { id: "infws1", title: "Cisco XDR + Secure Firewall — Security Vendor Consolidation", summary: "Position Cisco as the anchor security platform in Infosys's 11-to-3 vendor consolidation. XDR provides unified threat detection across network and endpoint, replacing 4–5 point tools in a single platform.", status: "Act Now", tags: ["XDR", "Security Consolidation", "CISO"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "infws2", title: "Cisco Catalyst 9000 — AI Campus Network Refresh", summary: "400G-capable campus switching for Infosys Topaz AI delivery centres. Catalyst Centre's AI-driven assurance proactively prevents network incidents affecting GPU cluster workloads.", status: "Act Now", tags: ["Campus", "AI Ready", "Catalyst"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 2 },
      { id: "infws3", title: "Cisco SD-WAN — SOC Tier-2 Connectivity", summary: "High-availability SD-WAN for Infosys SOC expansion to Coimbatore, Jaipur, and Chandigarh. Application-aware routing ensures SIEM and SOC platform traffic prioritisation.", status: "Nurture", tags: ["SD-WAN", "SOC", "Connectivity"], activeSignals: 2, committeeMembers: 3, initiatives: 2, products: 1 },
      { id: "infws4", title: "Cisco Duo + ISE — Zero-Trust Delivery Centre Access", summary: "MFA and dynamic network access control for Infosys AI delivery centres. Protects Topaz AI IP and client data with least-privilege access and continuous authentication.", status: "Nurture", tags: ["Zero Trust", "IAM", "AI Security"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 2 },
      { id: "infws5", title: "Cisco Webex — Collaboration Platform Standardisation", summary: "Consolidate Infosys's fragmented collaboration tools on Cisco Webex. Webex Contact Centre modernises Infosys BPO operations with AI-powered customer engagement.", status: "Monitor", tags: ["Collaboration", "Webex", "BPO"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Palo Alto Networks", position: "Strong", products: ["Cortex XDR", "Prisma SASE", "NGFW"], threat: "High", winRate: 53, notes: "Palo Alto is on the CISO's security consolidation shortlist. Cisco's network security heritage, XDR breadth, and campus networking integration give a stronger platform story." },
      { name: "Microsoft Sentinel", position: "Moderate", products: ["Sentinel", "Defender XDR", "Entra ID"], threat: "Medium", winRate: 61, notes: "Microsoft is being evaluated for SIEM consolidation. Cisco XDR's network telemetry is a differentiator — Microsoft lacks the depth of network-layer threat detection Cisco provides." },
      { name: "Juniper Networks", position: "Weak", products: ["Mist AI", "SRX", "QFX"], threat: "Low", winRate: 76, notes: "Juniper has limited presence at Infosys. Cisco's Catalyst AI-ready switching and deeper Infosys account relationship are decisive advantages for the campus refresh." },
    ],
    lastUpdated: "14 min ago",
  },

  /* ─── 6. Bharti Airtel ──────────────────────────────────────── */
  {
    id: "airtel",
    company: "Bharti Airtel",
    industry: "Telecommunications",
    country: "India",
    city: "New Delhi",
    description: "India's second-largest telecom operator with 370 million subscribers, a rapidly growing enterprise B2B business, and operations across 14 African countries under the Airtel Africa brand.",
    employees: "32,000+",
    revenue: "₹1,46,961 Cr Annual Revenue",
    stockTicker: "NSE: BHARTIARTL",
    operatesIn: "18 Countries",
    website: "airtel.in",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 89,
    engagementLevel: "Critical",
    estDealValue: "$820K",
    estDealValueRaw: 820000,
    closeProbability: 80,
    decisionTimelineMin: 30,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 FY26",
    buyingSignals: [
      {
        id: "airt1",
        title: "Airtel Business — Managed SD-WAN Service Launch",
        body: "Airtel Business launching SD-WAN-as-a-Service for 5,000 enterprise customers in FY26. Cisco SD-WAN is being evaluated as the underlying technology platform for the managed service.",
        timeAgo: "3 days ago",
        tags: ["Critical Impact", "Managed Services", "SD-WAN"],
        opportunityIncrease: "+72% opportunity",
        category: "expansion",
      },
      {
        id: "airt2",
        title: "5G Network Rollout — 1,000 Enterprise Sites",
        body: "Airtel's 5G enterprise rollout targeting 1,000 private 5G sites by Q4 FY26. Cisco Private 5G and edge compute are in active vendor evaluation.",
        timeAgo: "1 week ago",
        tags: ["5G", "Enterprise", "Edge Compute"],
        opportunityIncrease: "+61% opportunity",
        category: "expansion",
      },
      {
        id: "airt3",
        title: "Airtel Africa Cloud Expansion",
        body: "Airtel Africa expanding cloud and connectivity services across 14 countries. Infrastructure investment including network orchestration and security is in FY26 capex plan.",
        timeAgo: "2 weeks ago",
        tags: ["Africa Expansion", "Cloud", "Investment"],
        opportunityIncrease: "+43% opportunity",
        category: "investment",
      },
    ],
    painPoints: [
      {
        id: "airtp1",
        title: "SD-WAN Platform for Managed Enterprise Services",
        body: "Airtel Business requires a carrier-grade SD-WAN platform to underpin its managed SD-WAN service for 5,000 enterprise customers. Must support multi-tenant management and white-labelling.",
        severity: "critical",
      },
      {
        id: "airtp2",
        title: "5G Private Network Orchestration Gap",
        body: "Airtel lacks a production-ready private 5G platform for enterprise sites. IoT, manufacturing, and campus use cases require dedicated orchestration and security that current telco tools cannot provide.",
        severity: "critical",
      },
      {
        id: "airtp3",
        title: "Africa Network Security Fragmentation",
        body: "Airtel Africa's 14-country network has inconsistent security tooling across regional operations. Unified threat management and network visibility are required for expansion.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Gopal Vittal", title: "MD & CEO – India & South Asia", email: "gopal.vittal@airtel.com", linkedin: true, decisionMaker: true },
      { name: "Ajay Chitkara", title: "CEO – Airtel Business", email: "ajay.chitkara@airtel.com", linkedin: true, decisionMaker: true },
      { name: "Harmeen Mehta", title: "Global CIO & Head of Cloud", email: "harmeen.mehta@airtel.com", linkedin: true, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco SD-WAN (Managed Service Platform)", oem: "Cisco", value: "$420K", rationale: "Carrier-grade multi-tenant SD-WAN platform for Airtel Business managed services. Supports 5,000+ enterprise customers with white-labelled vManage and automated provisioning." },
      { product: "Cisco Private 5G (Enterprise Edition)", oem: "Cisco", value: "$280K", rationale: "Turnkey private 5G for Airtel's 1,000 enterprise site rollout. Cisco's enterprise 5G stack includes orchestration, security, and IoT integration from day one." },
      { product: "Cisco Umbrella + ThousandEyes", oem: "Cisco", value: "$120K", rationale: "Cloud-delivered security and network intelligence for Airtel Africa operations. Umbrella provides DNS security; ThousandEyes gives cloud path visibility across 14 countries." },
    ],
    whitespaces: [
      { id: "airtws1", title: "Cisco SD-WAN — Airtel Business Managed Service Platform", summary: "Cisco SD-WAN as the technology layer for Airtel Business's SD-WAN-as-a-Service offering. Multi-tenant vManage supports 5,000 enterprise customers with automated zero-touch provisioning and SLA assurance.", status: "Act Now", tags: ["SD-WAN", "Managed Services", "Multi-Tenant"], activeSignals: 5, committeeMembers: 7, initiatives: 3, products: 2 },
      { id: "airtws2", title: "Cisco Private 5G — 1,000 Enterprise Site Rollout", summary: "Cisco Private 5G stack for Airtel's enterprise 5G rollout across manufacturing, logistics, and campus use cases. Includes orchestration, network slicing, and IoT security out of the box.", status: "Act Now", tags: ["Private 5G", "Enterprise", "IoT"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "airtws3", title: "Cisco Umbrella + ThousandEyes — Africa Security & Visibility", summary: "Cloud-delivered DNS security and internet path intelligence for Airtel Africa's 14-country expansion. Umbrella blocks threats at the DNS layer; ThousandEyes provides SLA visibility across cloud and internet.", status: "Nurture", tags: ["Africa", "Security", "Observability"], activeSignals: 2, committeeMembers: 4, initiatives: 2, products: 2 },
      { id: "airtws4", title: "Cisco NSO — Network Automation for Managed Services", summary: "Network Services Orchestrator automates service delivery across Airtel Business's managed SD-WAN and cloud connectivity portfolio. Reduces provisioning time from days to hours.", status: "Nurture", tags: ["Orchestration", "Automation", "Managed Services"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "airtws5", title: "Cisco Webex Contact Centre — Airtel B2B Customer Service", summary: "AI-powered cloud contact centre for Airtel Business's enterprise customer support operations. Webex CC's AI-driven agent assist reduces handle time and improves enterprise NPS.", status: "Monitor", tags: ["Contact Centre", "AI", "B2B"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "VMware (Broadcom)", position: "Strong", products: ["VeloCloud SD-WAN", "NSX", "SASE"], threat: "High", winRate: 52, notes: "VeloCloud is Airtel's current SD-WAN platform for some enterprise customers. Cisco's multi-tenant carrier SD-WAN capabilities and private 5G integration are key differentiators." },
      { name: "Ericsson", position: "Strong", products: ["5G Core", "NSMF", "Radio System"], threat: "High", winRate: 48, notes: "Ericsson has existing RAN relationships with Airtel. Cisco wins on enterprise 5G orchestration, security, and the managed services platform layers." },
      { name: "Nokia", position: "Moderate", products: ["DAC", "AirScale", "NetAct"], threat: "Medium", winRate: 63, notes: "Nokia present in Airtel Africa RAN. Cisco's private 5G enterprise stack and SD-WAN managed services platform are differentiated from Nokia's telco-focused portfolio." },
    ],
    lastUpdated: "9 min ago",
  },

  /* ─── 7. HCL Technologies ───────────────────────────────────── */
  {
    id: "hcl",
    company: "HCL Technologies",
    industry: "IT Services",
    country: "India",
    city: "Noida",
    description: "A global technology company operating across 60 countries, specialising in IT services, digital transformation, engineering, and cloud services with a strong infrastructure managed services practice.",
    employees: "227,000+",
    revenue: "₹1,09,913 Cr Annual Revenue",
    stockTicker: "NSE: HCLTECH",
    operatesIn: "60 Countries",
    website: "hcltech.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 84,
    engagementLevel: "High",
    estDealValue: "$620K",
    estDealValueRaw: 620000,
    closeProbability: 76,
    decisionTimelineMin: 45,
    decisionTimelineMax: 90,
    decisionQuarter: "Q4 FY26",
    buyingSignals: [
      {
        id: "hcl1",
        title: "HCL Infrastructure Services Expansion — Hybrid Cloud Practice",
        body: "HCL's Infrastructure Services division expanding hybrid cloud management practice to serve 500 new enterprise clients. Network and security tooling procurement for managed services delivery infrastructure.",
        timeAgo: "2 weeks ago",
        tags: ["Expansion", "Hybrid Cloud", "Managed Services"],
        opportunityIncrease: "+54% opportunity",
        category: "expansion",
      },
      {
        id: "hcl2",
        title: "Data Centre Refresh — Noida & Chennai",
        body: "HCL Technologies' Noida and Chennai delivery centre data centres are undergoing a major compute and networking refresh with ₹1,800 Cr capex approved for FY26.",
        timeAgo: "3 weeks ago",
        tags: ["Data Centre", "Investment", "Infrastructure"],
        opportunityIncrease: "+47% opportunity",
        category: "investment",
      },
      {
        id: "hcl3",
        title: "Manufacturing 4.0 Practice — OT Security Mandate",
        body: "HCL's Manufacturing 4.0 consulting practice requires certified OT security tooling for client delivery. Cisco CyberVision identified as the preferred platform for secured IoT/OT client deployments.",
        timeAgo: "1 month ago",
        tags: ["OT Security", "Manufacturing", "IoT"],
        opportunityIncrease: "+38% opportunity",
        category: "contract",
      },
    ],
    painPoints: [
      {
        id: "hclp1",
        title: "Data Centre Networking at Capacity",
        body: "HCL's Noida and Chennai DC switching infrastructure is operating at 95% capacity. 400G spine-leaf architecture refresh required to support hybrid cloud managed services workloads.",
        severity: "critical",
      },
      {
        id: "hclp2",
        title: "OT Security Tool Gap for Manufacturing Clients",
        body: "HCL Manufacturing 4.0 practice lacks certified OT security tools for client delivery. Without this, HCL cannot compete for OT security managed service contracts worth ₹400+ Cr annually.",
        severity: "high",
      },
      {
        id: "hclp3",
        title: "Campus WAN Standardisation Across India Delivery Centres",
        body: "HCL's 18 India delivery centres use 3 different WAN vendors. SD-WAN standardisation will reduce WAN costs by an estimated 30% and simplify network operations.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "C. Vijayakumar", title: "MD & CEO", email: "cvijayakumar@hcltech.com", linkedin: true, decisionMaker: true },
      { name: "Ramachandran Sundararajan", title: "President – Infrastructure Services", email: "rsundararajan@hcltech.com", linkedin: true, decisionMaker: true },
      { name: "Prateek Aggarwal", title: "CFO", email: "prateek.aggarwal@hcltech.com", linkedin: false, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco Nexus 9000 + ACI", oem: "Cisco", value: "$310K", rationale: "400G spine-leaf data centre fabric for HCL's Noida and Chennai DCs. ACI policy automation enables rapid provisioning for hybrid cloud managed service clients." },
      { product: "Cisco CyberVision + IE Series", oem: "Cisco", value: "$180K", rationale: "Certified OT security tooling for HCL Manufacturing 4.0 client delivery. CyberVision's passive asset discovery and threat detection is the leading platform for industrial cybersecurity." },
      { product: "Cisco SD-WAN", oem: "Cisco", value: "$130K", rationale: "WAN standardisation across 18 HCL India delivery centres. Replaces 3 WAN vendors with a single SD-WAN platform, reducing costs 30% and simplifying network operations." },
    ],
    whitespaces: [
      { id: "hclws1", title: "Cisco Nexus 9000 + ACI — Data Centre Fabric Refresh", summary: "400G spine-leaf architecture for HCL's Noida and Chennai data centres. ACI policy automation reduces manual provisioning for hybrid cloud managed service delivery by 70%.", status: "Act Now", tags: ["Data Centre", "Nexus", "ACI"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "hclws2", title: "Cisco CyberVision — Manufacturing 4.0 OT Security Practice", summary: "Certify HCL's Manufacturing 4.0 practice on Cisco CyberVision for client OT security delivery. Opens ₹400+ Cr annual OT managed security services pipeline that HCL currently cannot bid on.", status: "Act Now", tags: ["OT Security", "Manufacturing", "Managed Services"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 2 },
      { id: "hclws3", title: "Cisco SD-WAN — 18-Site India Delivery Centre Standardisation", summary: "Consolidate 3 WAN vendors into Cisco SD-WAN across HCL's 18 India delivery centres. 30% WAN cost reduction with application-aware routing for managed services traffic.", status: "Nurture", tags: ["SD-WAN", "WAN Consolidation", "Cost Reduction"], activeSignals: 2, committeeMembers: 4, initiatives: 2, products: 1 },
      { id: "hclws4", title: "Cisco ThousandEyes — Managed Services SLA Visibility", summary: "Internet and cloud path intelligence for HCL's managed services clients. ThousandEyes enables proactive SLA management across 500+ enterprise client environments.", status: "Nurture", tags: ["Observability", "SLA", "Managed Services"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "hclws5", title: "Cisco Duo + ISE — Delivery Centre Zero-Trust", summary: "Zero-trust MFA and network access control for HCL's 227,000-employee delivery network. Protects client data environments with dynamic segmentation and continuous endpoint assessment.", status: "Monitor", tags: ["Zero Trust", "IAM", "Delivery Centre"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 2 },
    ],
    competitors: [
      { name: "Juniper Networks", position: "Strong", products: ["QFX Series", "Apstra", "Mist AI"], threat: "High", winRate: 55, notes: "Juniper Apstra is being evaluated for HCL's DC fabric. Cisco ACI's deeper automation, policy model, and existing Cisco relationship at HCL give a strong competitive position." },
      { name: "Claroty", position: "Moderate", products: ["Platform", "Edge", "Medigate"], threat: "Medium", winRate: 64, notes: "Claroty competing on OT security practice platform. Cisco CyberVision's integration with Cisco networking and broader Cisco ecosystem is a decisive advantage for managed service delivery." },
      { name: "Aruba (HPE)", position: "Moderate", products: ["CX Switches", "SD-WAN", "Central"], threat: "Medium", winRate: 62, notes: "Aruba competing on campus SD-WAN consolidation. Cisco's deeper DC networking integration and Catalyst Centre management are differentiators for HCL's combined campus + DC refresh." },
    ],
    lastUpdated: "18 min ago",
  },

  /* ─── 8. ICICI Bank ─────────────────────────────────────────── */
  {
    id: "icici-bank",
    company: "ICICI Bank",
    industry: "Financial Services",
    country: "India",
    city: "Mumbai",
    description: "India's second-largest private sector bank with 6,500+ branches, serving 80 million customers with retail, corporate, and international banking services across 15 countries.",
    employees: "145,000+",
    revenue: "₹1,77,258 Cr Annual Revenue",
    stockTicker: "NSE: ICICIBANK",
    operatesIn: "15 Countries",
    website: "icicibank.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 82,
    engagementLevel: "High",
    estDealValue: "$590K",
    estDealValueRaw: 590000,
    closeProbability: 74,
    decisionTimelineMin: 60,
    decisionTimelineMax: 90,
    decisionQuarter: "Q1 FY27",
    buyingSignals: [
      {
        id: "icici1",
        title: "ICICI Bank iMobile Pay — Security Infrastructure Upgrade",
        body: "iMobile Pay reached 20 million users. ICICI Bank approving security infrastructure upgrades to protect the platform against API abuse, fraud, and zero-day threats — ₹1,100 Cr security budget.",
        timeAgo: "1 week ago",
        tags: ["Digital Banking", "Security", "Investment"],
        opportunityIncrease: "+58% opportunity",
        category: "investment",
      },
      {
        id: "icici2",
        title: "Branch Network Refresh — 1,500 New Branches by 2027",
        body: "ICICI Bank planning 1,500 new branches targeting semi-urban and rural India by FY27. Network infrastructure tender for SD-WAN and branch security expected in Q2 FY26.",
        timeAgo: "2 weeks ago",
        tags: ["Branch Expansion", "SD-WAN", "Network"],
        opportunityIncrease: "+47% opportunity",
        category: "expansion",
      },
      {
        id: "icici3",
        title: "RBI IT Risk Framework — Cyber Resilience Assessment",
        body: "ICICI Bank undergoing RBI IT Risk Framework assessment in Q3 FY26. Resilience gaps in network segmentation and endpoint visibility identified in pre-assessment review.",
        timeAgo: "3 weeks ago",
        tags: ["RBI", "Compliance", "Cyber Resilience"],
        opportunityIncrease: "+40% opportunity",
        category: "compliance",
      },
    ],
    painPoints: [
      {
        id: "icicip1",
        title: "iMobile Pay API Security Exposure",
        body: "iMobile Pay's 20M user base is exposed to API abuse and layer-7 attacks. Current WAF coverage is incomplete and lacks ML-based fraud detection at the network layer.",
        severity: "critical",
      },
      {
        id: "icicip2",
        title: "Branch Provisioning Speed — 1,500 New Sites",
        body: "ICICI Bank's current branch provisioning process takes 4–6 weeks per site. To meet the 1,500-branch target by FY27, zero-touch provisioning with SD-WAN is essential.",
        severity: "high",
      },
      {
        id: "icicip3",
        title: "Endpoint Visibility Gap Across 145,000 Employees",
        body: "ICICI Bank lacks unified endpoint visibility across its 145,000-employee base. RBI pre-assessment identified blind spots in endpoint detection across legacy branch PCs.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Sandeep Bakhshi", title: "MD & CEO", email: "sandeep.bakhshi@icicibank.com", linkedin: true, decisionMaker: true },
      { name: "Anup Bagchi", title: "Executive Director", email: "anup.bagchi@icicibank.com", linkedin: true, decisionMaker: false },
      { name: "Abhijit Sinha", title: "Group CTO", email: "abhijit.sinha@icicibank.com", linkedin: true, decisionMaker: true },
    ],
    recommendations: [
      { product: "Cisco Secure Firewall + XDR", oem: "Cisco", value: "$290K", rationale: "API protection and unified XDR for iMobile Pay. Cisco's NGFW with encrypted traffic analytics detects layer-7 threats without decryption overhead." },
      { product: "Cisco Meraki SD-WAN", oem: "Cisco", value: "$210K", rationale: "Zero-touch provisioning for 1,500 new branches. Meraki's cloud-managed simplicity reduces branch deployment from 6 weeks to 2 days at scale." },
      { product: "Cisco Secure Endpoint + Duo MFA", oem: "Cisco", value: "$90K", rationale: "Unified endpoint detection and MFA for 145,000 employees. Closes RBI audit findings on endpoint visibility and access control gaps." },
    ],
    whitespaces: [
      { id: "iciciws1", title: "Cisco Secure Firewall + XDR — iMobile Pay Protection", summary: "API security and XDR for ICICI Bank's 20M-user iMobile Pay platform. Cisco NGFW's encrypted traffic analytics detects threats without performance impact on the mobile banking API layer.", status: "Act Now", tags: ["API Security", "Digital Banking", "XDR"], activeSignals: 4, committeeMembers: 5, initiatives: 3, products: 2 },
      { id: "iciciws2", title: "Cisco Meraki SD-WAN — 1,500-Branch Zero-Touch Rollout", summary: "Zero-touch branch provisioning for ICICI Bank's 1,500-site expansion. Meraki cloud dashboard enables single-engineer deployment at scale — branch live in 48 hours from shipment.", status: "Act Now", tags: ["SD-WAN", "Meraki", "Branch Expansion"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 1 },
      { id: "iciciws3", title: "Cisco Secure Endpoint + Duo — RBI Endpoint Compliance", summary: "Unified endpoint detection and MFA across 145,000 ICICI Bank employees. Closes 6 RBI IT Risk Framework endpoint visibility findings and enforces zero-trust access to core banking.", status: "Nurture", tags: ["Endpoint Security", "MFA", "RBI Compliance"], activeSignals: 2, committeeMembers: 4, initiatives: 2, products: 2 },
      { id: "iciciws4", title: "Cisco AppDynamics — iMobile Pay & Internet Banking APM", summary: "Application performance monitoring for ICICI Bank's digital banking platforms. Real-time root cause correlation reduces MTTD and prevents SLA breaches across iMobile Pay's 20M user base.", status: "Nurture", tags: ["APM", "Digital Banking", "Observability"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "iciciws5", title: "Cisco Umbrella — Branch Cloud Security", summary: "Cloud-delivered DNS security for 6,500+ ICICI Bank branches. Blocks phishing and malware at the DNS layer — lightweight, no additional branch hardware required.", status: "Monitor", tags: ["DNS Security", "Branch", "Cloud"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Palo Alto Networks", position: "Strong", products: ["Cortex XDR", "Prisma SASE", "NGFW"], threat: "High", winRate: 55, notes: "Palo Alto has existing NGFW deployments at ICICI Bank's data centre perimeter. Cisco's encrypted traffic analytics and Meraki branch simplicity are key differentiators." },
      { name: "Fortinet", position: "Moderate", products: ["FortiGate SD-WAN", "FortiClient", "FortiSASE"], threat: "Medium", winRate: 61, notes: "Fortinet competing on branch SD-WAN cost. Cisco Meraki's cloud simplicity and zero-touch provisioning are superior for ICICI Bank's 1,500-branch rollout pace." },
      { name: "SonicWall", position: "Weak", products: ["NSsp", "SonicOS", "Analytics"], threat: "Low", winRate: 79, notes: "SonicWall present in some legacy ICICI branch firewalls. Cisco Meraki represents a complete step-change in management capability and security posture." },
    ],
    lastUpdated: "22 min ago",
  },

  /* ─── 9. Oil and Natural Gas Corporation (ONGC) ─────────────── */
  {
    id: "ongc",
    company: "Oil and Natural Gas Corporation",
    industry: "Energy & Utilities",
    country: "India",
    city: "New Delhi",
    description: "India's largest oil and gas producer, accounting for 70% of domestic hydrocarbon production, operating across upstream exploration, offshore platforms, pipelines, and refineries.",
    employees: "33,000+",
    revenue: "₹6,66,668 Cr Annual Revenue",
    stockTicker: "NSE: ONGC",
    operatesIn: "17 Countries",
    website: "ongcindia.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 81,
    engagementLevel: "Medium",
    estDealValue: "$530K",
    estDealValueRaw: 530000,
    closeProbability: 71,
    decisionTimelineMin: 60,
    decisionTimelineMax: 90,
    decisionQuarter: "Q1 FY27",
    buyingSignals: [
      {
        id: "ongc1",
        title: "ONGC Digitisation Programme — ₹2,100 Cr IT Investment",
        body: "ONGC's five-year digitisation programme includes network modernisation across 300+ onshore and offshore sites. SD-WAN and OT security are explicitly listed in the procurement plan.",
        timeAgo: "2 weeks ago",
        tags: ["Digitisation", "Investment", "OT Security"],
        opportunityIncrease: "+57% opportunity",
        category: "investment",
      },
      {
        id: "ongc2",
        title: "CERT-In Critical Infrastructure Mandate",
        body: "India's CERT-In mandated enhanced cyber resilience for critical energy infrastructure by December 2026. ONGC's OT security posture has been flagged in a recent government audit.",
        timeAgo: "3 weeks ago",
        tags: ["Compliance", "CERT-In", "Critical Infrastructure"],
        opportunityIncrease: "+52% opportunity",
        category: "compliance",
      },
      {
        id: "ongc3",
        title: "Offshore Platform Connectivity Upgrade",
        body: "ONGC's 26 offshore platforms require VSAT connectivity upgrades and edge compute for real-time IoT monitoring of drilling operations.",
        timeAgo: "1 month ago",
        tags: ["Offshore", "Connectivity", "IoT"],
        opportunityIncrease: "+36% opportunity",
        category: "expansion",
      },
    ],
    painPoints: [
      {
        id: "ongcp1",
        title: "OT Network Completely Unmonitored",
        body: "ONGC's operational technology network across refineries, pipelines, and platforms has no security monitoring. CERT-In audit identified 0% OT visibility — a critical national security gap.",
        severity: "critical",
      },
      {
        id: "ongcp2",
        title: "Legacy MPLS Across 300+ Sites — High Cost, Low Reliability",
        body: "ONGC's 300+ onshore sites are connected via aging MPLS infrastructure with frequent outages at remote locations. Connectivity failures directly impact production operations.",
        severity: "critical",
      },
      {
        id: "ongcp3",
        title: "Offshore Platform Edge Compute Gap",
        body: "ONGC's 26 offshore platforms generate 12 TB/day of IoT sensor data with no edge processing. All data is transmitted to shore for processing, creating latency and bandwidth bottlenecks.",
        severity: "high",
      },
    ],
    contacts: [
      { name: "Arun Kumar Singh", title: "Chairman & MD", email: "cmd@ongc.co.in", linkedin: false, decisionMaker: true },
      { name: "Rajesh Kumar Srivastava", title: "Director – Exploration", email: "director.exp@ongc.co.in", linkedin: false, decisionMaker: false },
      { name: "Subhash Kumar", title: "Director – Finance & CFO", email: "cfo@ongc.co.in", linkedin: true, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco CyberVision + IE Series", oem: "Cisco", value: "$280K", rationale: "OT security and industrial networking for ONGC's refineries, pipelines, and platforms. CyberVision provides passive asset discovery and threat detection without disrupting critical operations." },
      { product: "Cisco SD-WAN + Cellular (LTE/5G Backup)", oem: "Cisco", value: "$180K", rationale: "Replace MPLS at 300+ onshore sites with SD-WAN. Cellular backup ensures connectivity continuity at remote locations — directly prevents production impact from link failures." },
      { product: "Cisco Edge Compute (IR1100 + IOx)", oem: "Cisco", value: "$70K", rationale: "Edge compute at 26 offshore platforms. Cisco IOx processes 12 TB/day IoT sensor data at source, enabling real-time drilling analytics without VSAT bandwidth bottlenecks." },
    ],
    whitespaces: [
      { id: "ongcws1", title: "Cisco CyberVision + IE Series — OT Security Across Operations", summary: "Deploy OT security and industrial networking across ONGC's refineries, pipelines, and onshore sites. CyberVision's passive approach achieves 100% OT visibility without downtime — directly responds to CERT-In mandate.", status: "Act Now", tags: ["OT Security", "CyberVision", "CERT-In Compliance"], activeSignals: 4, committeeMembers: 6, initiatives: 3, products: 2 },
      { id: "ongcws2", title: "Cisco SD-WAN — 300-Site MPLS Replacement", summary: "Displace aging MPLS at 300+ ONGC onshore sites with Cisco SD-WAN. Cellular backup eliminates connectivity-related production outages at remote exploration sites.", status: "Act Now", tags: ["SD-WAN", "MPLS Replacement", "Remote Sites"], activeSignals: 3, committeeMembers: 5, initiatives: 2, products: 2 },
      { id: "ongcws3", title: "Cisco IR1100 + IOx — Offshore Platform Edge Compute", summary: "Rugged edge compute at 26 ONGC offshore platforms. Cisco IOx processes 12 TB/day of drilling IoT data locally — eliminates VSAT bandwidth bottleneck and enables real-time operational analytics.", status: "Nurture", tags: ["Edge Compute", "Offshore", "IoT"], activeSignals: 2, committeeMembers: 4, initiatives: 2, products: 2 },
      { id: "ongcws4", title: "Cisco Umbrella — Remote Worker & Field Access Security", summary: "Cloud-delivered DNS security for ONGC's remote and field workforce. Umbrella protects 33,000 employees accessing corporate applications from remote exploration and production sites.", status: "Nurture", tags: ["Remote Access", "DNS Security", "Cloud"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 1 },
      { id: "ongcws5", title: "Cisco Duo — OT & IT Privileged Access Control", summary: "Zero-trust MFA for ONGC's OT and IT privileged users. Protects SCADA and industrial control system access from credential-based attacks — a key CERT-In control requirement.", status: "Monitor", tags: ["MFA", "OT", "Privileged Access"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Claroty", position: "Moderate", products: ["Platform", "Edge", "Secure Remote Access"], threat: "Medium", winRate: 65, notes: "Claroty being evaluated for OT security. Cisco CyberVision's native integration with Cisco networking and broader IT/OT convergence story is a significant advantage at ONGC." },
      { name: "Dragos", position: "Moderate", products: ["Platform", "WorldView", "Neighbourhood Keeper"], threat: "Medium", winRate: 62, notes: "Dragos specialises in energy OT security but lacks Cisco's networking integration. Cisco's single-vendor IT+OT platform approach resonates with ONGC's procurement simplification goals." },
      { name: "Fortinet", position: "Moderate", products: ["FortiGate NGFW", "FortiSIEM", "FortiSASE"], threat: "Medium", winRate: 60, notes: "Fortinet competing on SD-WAN and OT security. Cisco's OT-specific CyberVision platform and IE Series industrial networking have greater depth for ONGC's upstream and refinery environments." },
    ],
    lastUpdated: "31 min ago",
  },

  /* ─── 10. Tech Mahindra ─────────────────────────────────────── */
  {
    id: "tech-mahindra",
    company: "Tech Mahindra",
    industry: "IT Services",
    country: "India",
    city: "Pune",
    description: "A leading global technology company in 5G, telecom, and enterprise digital transformation, with a strong focus on network engineering services and managed services for global telcos and enterprises.",
    employees: "152,000+",
    revenue: "₹50,973 Cr Annual Revenue",
    stockTicker: "NSE: TECHM",
    operatesIn: "65 Countries",
    website: "techmahindra.com",
    verified: true,
    tier: "Enterprise",
    priority: "B",
    opportunityScore: 74,
    engagementLevel: "Medium",
    estDealValue: "$310K",
    estDealValueRaw: 310000,
    closeProbability: 65,
    decisionTimelineMin: 60,
    decisionTimelineMax: 120,
    decisionQuarter: "Q2 FY27",
    buyingSignals: [
      {
        id: "techm1",
        title: "TechM 5G Practice — Network Engineering Tooling",
        body: "Tech Mahindra's 5G Network Engineering practice requires certified Cisco networking and orchestration tools for delivery to global telco clients. ₹200 Cr tooling procurement in FY26 plan.",
        timeAgo: "3 weeks ago",
        tags: ["5G", "Tooling", "Network Engineering"],
        opportunityIncrease: "+45% opportunity",
        category: "investment",
      },
      {
        id: "techm2",
        title: "TechM Sustainability — Green Campus Initiative",
        body: "Tech Mahindra's Pune and Hyderabad campuses targeting 50% energy reduction by FY28. Smart building network infrastructure and IoT-based energy management are in procurement.",
        timeAgo: "1 month ago",
        tags: ["Sustainability", "Smart Building", "IoT"],
        opportunityIncrease: "+31% opportunity",
        category: "investment",
      },
      {
        id: "techm3",
        title: "New CEO — Network & Security Strategy Review",
        body: "CEO Mohit Joshi initiated a group-wide network and security strategy review in Q1 FY26. Vendor consolidation expected with Cisco among the preferred shortlisted providers.",
        timeAgo: "6 weeks ago",
        tags: ["Leadership", "Strategy Review", "Consolidation"],
        opportunityIncrease: "+36% opportunity",
        category: "leadership",
      },
    ],
    painPoints: [
      {
        id: "techmp1",
        title: "5G Practice Needs Certified Cisco Lab Environment",
        body: "TechM's 5G Network Engineering team requires a dedicated Cisco lab environment for training, testing, and client PoC delivery. Currently using competitor equipment that limits Cisco opportunities.",
        severity: "high",
      },
      {
        id: "techmp2",
        title: "Campus Network Ageing — Pune HQ",
        body: "Tech Mahindra's Pune HQ campus switching infrastructure is 8+ years old. Access layer bandwidth is a bottleneck for AI/ML workloads and video collaboration.",
        severity: "high",
      },
      {
        id: "techmp3",
        title: "Security Vendor Consolidation",
        body: "TechM operates 8 security point tools across delivery centres. CEO review identified consolidation as a priority to reduce complexity and cost.",
        severity: "medium",
      },
    ],
    contacts: [
      { name: "Mohit Joshi", title: "CEO & MD", email: "mohit.joshi@techmahindra.com", linkedin: true, decisionMaker: true },
      { name: "Vivek Agarwal", title: "President – Communications & Media", email: "vivek.agarwal@techmahindra.com", linkedin: true, decisionMaker: false },
      { name: "Rohit Anand", title: "Group CFO", email: "rohit.anand@techmahindra.com", linkedin: false, decisionMaker: false },
    ],
    recommendations: [
      { product: "Cisco DevNet + Catalyst 9000 (Lab Kit)", oem: "Cisco", value: "$140K", rationale: "Dedicated Cisco 5G lab environment for TechM Network Engineering practice. Enables PoC delivery for global telco clients and Cisco certification for TechM engineers." },
      { product: "Cisco Catalyst 9000 (Campus Refresh)", oem: "Cisco", value: "$110K", rationale: "Access-layer refresh for TechM Pune HQ. Catalyst 9000 Wi-Fi 6E and multigigabit switching eliminates bandwidth bottlenecks for AI and video collaboration workloads." },
      { product: "Cisco Umbrella + Duo MFA", oem: "Cisco", value: "$60K", rationale: "Lightweight cloud security consolidation. Umbrella and Duo replace 3 point tools with zero on-prem hardware — reduces vendor complexity as part of the CEO security review." },
    ],
    whitespaces: [
      { id: "techmws1", title: "Cisco 5G Lab Environment — Network Engineering Practice", summary: "Cisco DevNet lab kit for TechM's 5G Network Engineering practice. Enables Cisco-certified PoC delivery for global telco clients, unlocking new revenue from Cisco-aligned 5G network engineering contracts.", status: "Act Now", tags: ["5G", "Lab", "Practice Enablement"], activeSignals: 3, committeeMembers: 4, initiatives: 2, products: 2 },
      { id: "techmws2", title: "Cisco Catalyst 9000 — Pune Campus Switching Refresh", summary: "Replace 8-year-old campus switching at TechM Pune HQ. Catalyst 9000 with Wi-Fi 6E eliminates AI/ML workload bottlenecks and reduces network incident tickets by an estimated 60%.", status: "Nurture", tags: ["Campus", "Catalyst", "Wi-Fi 6E"], activeSignals: 2, committeeMembers: 3, initiatives: 2, products: 1 },
      { id: "techmws3", title: "Cisco Umbrella + Duo — Security Vendor Consolidation", summary: "Replace 3 security point tools with Cisco Umbrella and Duo MFA. Cloud-delivered, zero hardware — simplest path to meeting CEO consolidation mandate with immediate cost savings.", status: "Nurture", tags: ["Security Consolidation", "Cloud Security", "Duo"], activeSignals: 2, committeeMembers: 3, initiatives: 1, products: 2 },
      { id: "techmws4", title: "Cisco Meraki — Smart Campus Energy Monitoring", summary: "Cisco Meraki's smart building capabilities and IoT integration for TechM's green campus initiative. Meraki MV cameras and MT sensors enable AI-driven energy monitoring across Pune and Hyderabad campuses.", status: "Monitor", tags: ["Smart Building", "Meraki", "Sustainability"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
      { id: "techmws5", title: "Cisco ThousandEyes — Global Delivery Network Visibility", summary: "Internet and cloud path intelligence for TechM's global delivery network across 65 countries. Proactively identifies performance degradation affecting client delivery SLAs.", status: "Monitor", tags: ["Observability", "Global", "SLA"], activeSignals: 1, committeeMembers: 2, initiatives: 1, products: 1 },
    ],
    competitors: [
      { name: "Juniper Networks", position: "Moderate", products: ["Mist AI", "EX Series", "SRX"], threat: "Medium", winRate: 62, notes: "Juniper Mist present in some TechM campuses. Cisco Catalyst Centre's deeper AI assurance and wider product integration are advantages for the group-wide refresh." },
      { name: "Aruba (HPE)", position: "Moderate", products: ["CX Switches", "Central", "EdgeConnect"], threat: "Medium", winRate: 65, notes: "Aruba competing on campus Wi-Fi. Cisco's Catalyst 9000 + DNA Center integration and existing TechM account relationship favour Cisco for the Pune HQ refresh." },
      { name: "Zscaler", position: "Weak", products: ["ZIA", "ZPA", "ZDX"], threat: "Low", winRate: 74, notes: "Zscaler is being evaluated for some cloud security use cases. Cisco Umbrella's DNS security simplicity and Duo's MFA breadth provide a more complete consolidation story for TechM." },
    ],
    lastUpdated: "45 min ago",
  },
];

export default ACCOUNTS;

export function findAccount(companyName: string): AccountIntelligence | undefined {
  return ACCOUNTS.find(a => a.company.toLowerCase() === decodeURIComponent(companyName).toLowerCase());
}
