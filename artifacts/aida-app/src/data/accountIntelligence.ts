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
  {
    id: "nedbank",
    company: "Nedbank",
    industry: "Financial Services",
    country: "South Africa",
    city: "Johannesburg",
    description: "One of South Africa's largest banking groups, offering a full range of wholesale and retail banking services to corporate, retail and small-to-medium business clients.",
    employees: "31,000+",
    revenue: "R68.1B Annual Revenue",
    stockTicker: "JSE: NED",
    operatesIn: "10 Countries",
    website: "nedbank.co.za",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 94,
    engagementLevel: "Critical",
    estDealValue: "$650K",
    estDealValueRaw: 650000,
    closeProbability: 87,
    decisionTimelineMin: 30,
    decisionTimelineMax: 45,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"n1", title:"Digital Banking Transformation Initiative", body:"Nedbank announced R1.2bn investment in digital infrastructure modernisation, targeting cloud-native core banking and AI-driven risk management by Q2 2027.", timeAgo:"5 days ago", tags:["Critical Impact","Cloud","Infrastructure"], opportunityIncrease:"+72% opportunity", category:"investment" },
      { id:"n2", title:"New CTO Appointment", body:"Terence Ngubane appointed as Group CTO in Q1 2026 with a mandate to accelerate network modernisation and reduce legacy infrastructure debt.", timeAgo:"3 weeks ago", tags:["Leadership Change","Network"], opportunityIncrease:"+55% opportunity", category:"leadership" },
      { id:"n3", title:"SARB Compliance Deadline", body:"South African Reserve Bank mandates enhanced cyber resilience framework by Dec 2026. Nedbank's current security stack gaps identified in Q4 audit.", timeAgo:"2 weeks ago", tags:["Compliance","Security","Critical Priority"], opportunityIncrease:"+48% opportunity", category:"compliance" },
    ],
    painPoints: [
      { id:"np1", title:"Legacy WAN Architecture", body:"Branch WAN infrastructure across 900+ branches is on MPLS contracts expiring Q3 2026. Upgrading to SD-WAN would reduce costs by an estimated 35%.", severity:"critical" },
      { id:"np2", title:"Fragmented Security Posture", body:"Current security tools span 4 vendors with no unified visibility. Post-SARB audit, a consolidated XDR platform is required by Dec 2026.", severity:"critical" },
      { id:"np3", title:"On-Prem Compute at Capacity", body:"Primary data centres running at 89% utilisation. Hybrid cloud expansion needed to support digital banking workloads without capital-intensive builds.", severity:"high" },
    ],
    contacts: [
      { name:"Terence Ngubane", title:"Group CTO", email:"t.ngubane@nedbank.co.za", linkedin:true, decisionMaker:true },
      { name:"Priya Reddy", title:"VP Infrastructure", email:"p.reddy@nedbank.co.za", linkedin:true, decisionMaker:false },
      { name:"Mark Smit", title:"Head of Procurement", email:"m.smit@nedbank.co.za", linkedin:false, decisionMaker:false },
    ],
    recommendations: [
      { product:"Cisco SD-WAN + Umbrella SASE", oem:"Cisco", value:"$340K", rationale:"Replace MPLS across 900+ branches. Umbrella adds cloud-delivered DNS security aligned with SARB requirements." },
      { product:"Cisco AppDynamics Full Stack Observability", oem:"Cisco", value:"$210K", rationale:"End-to-end application visibility across digital banking workloads. Links business impact directly to network and app performance." },
      { product:"Cisco HyperFlex HCI", oem:"Cisco", value:"$110K", rationale:"Hyper-converged infrastructure to expand data centre capacity without capex. Intersight cloud management for unified visibility." },
    ],
    whitespaces: [
      { id:"nws1", title:"SD-WAN + Umbrella SASE — 900 Branch MPLS Replacement", summary:"Position Cisco SD-WAN + Umbrella as the MPLS successor across Nedbank's 900+ branch estate, reducing WAN costs ~35% while adding cloud-delivered zero-trust security and SARB compliance posture.", status:"Act Now", tags:["Networking","SD-WAN","SASE"], activeSignals:4, committeeMembers:7, initiatives:3, products:2 },
      { id:"nws2", title:"XDR + Secure Firewall — SARB Security Consolidation", summary:"Replace 4-vendor security stack with Cisco XDR + Secure Firewall. Unified threat detection and response across branch and cloud meets Dec 2026 SARB cyber resilience mandate.", status:"Act Now", tags:["Security","XDR","Compliance"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"nws3", title:"HyperFlex HCI — Data Centre Capacity Expansion", summary:"Cisco HyperFlex addresses 89% DC utilisation with hyper-converged infrastructure. Intersight enables hybrid cloud without greenfield capex.", status:"Act Now", tags:["Infrastructure","HCI","Data Centre"], activeSignals:2, committeeMembers:4, initiatives:2, products:1 },
      { id:"nws4", title:"AppDynamics — Digital Banking Full Stack Observability", summary:"End-to-end application performance monitoring for digital banking workloads. Correlates business KPIs directly to network and infrastructure performance for faster triage.", status:"Nurture", tags:["Observability","APM","Digital"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"nws5", title:"Duo MFA + Identity Services Engine — Zero-Trust Identity", summary:"Zero-trust MFA and network access control to enforce SARB zero-trust mandate by Dec 2026. ISE provides dynamic network segmentation across all branch endpoints.", status:"Act Now", tags:["Security","Zero Trust","IAM"], activeSignals:2, committeeMembers:4, initiatives:1, products:2 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Strong", products:["Cortex XDR","Prisma Cloud","NGFW"], threat:"High", winRate:48, notes:"Strong security competitor. Cortex XDR directly competes with Cisco XDR. Cisco's SARB compliance track record and local support are key differentiators." },
      { name:"Fortinet", position:"Strong", products:["FortiGate","FortiSASE","FortiManager"], threat:"High", winRate:55, notes:"Cost-competitive in branch security. Weaker enterprise integration and management scale vs Cisco. SD-WAN performance gap is exploitable." },
      { name:"Juniper Networks", position:"Moderate", products:["Mist AI","EX Series","SRX Firewalls"], threat:"Medium", winRate:68, notes:"Present in campus switching but limited SD-WAN presence. Cisco's branch solution depth and existing relationship give clear advantage." },
    ],
    lastUpdated: "2 min ago",
  },
  {
    id: "vodacom",
    company: "Vodacom",
    industry: "Telecommunications",
    country: "South Africa",
    city: "Midrand",
    description: "Africa's leading mobile communications company, serving over 120 million customers across 8 countries with mobile, broadband, and enterprise services.",
    employees: "8,500+",
    revenue: "R101.2B Annual Revenue",
    stockTicker: "JSE: VOD",
    operatesIn: "8 Countries",
    website: "vodacom.com",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 91,
    engagementLevel: "Critical",
    estDealValue: "$720K",
    estDealValueRaw: 720000,
    closeProbability: 83,
    decisionTimelineMin: 30,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"v1", title:"5G Network Infrastructure Rollout", body:"Vodacom accelerating 5G deployment across South Africa, Tanzania, and Mozambique — requiring edge compute and network virtualisation at scale.", timeAgo:"3 days ago", tags:["Critical Impact","5G","Edge Compute"], opportunityIncrease:"+68% opportunity", category:"expansion" },
      { id:"v2", title:"Enterprise Cloud Division Launch", body:"Vodacom Business launched dedicated enterprise cloud division targeting R500M revenue in FY27. Reddington positioned as preferred implementation partner.", timeAgo:"1 week ago", tags:["Cloud","Partnership"], opportunityIncrease:"+44% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"vp1", title:"Edge Compute Gap for 5G", body:"5G rollout requires distributed edge compute at 200+ tower locations. No current edge cloud solution in production.", severity:"critical" },
      { id:"vp2", title:"Legacy OSS/BSS Systems", body:"Operational support systems running on 15-year-old architecture, causing provisioning delays and customer churn.", severity:"high" },
    ],
    contacts: [
      { name:"Sitho Mdlalose", title:"CEO", email:"s.mdlalose@vodacom.com", linkedin:true, decisionMaker:true },
      { name:"Jorge Graça", title:"Chief Technology Officer", email:"j.graca@vodacom.com", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco Ultra Packet Core + Private 5G", oem:"Cisco", value:"$420K", rationale:"Cloud-native 5G core and distributed edge compute at 200+ tower locations. Cisco's telco architecture team available for greenfield deployment." },
      { product:"Cisco Network Services Orchestrator (NSO)", oem:"Cisco", value:"$300K", rationale:"Network virtualisation and automation for 5G core. Replaces legacy OSS tooling and eliminates provisioning delays." },
    ],
    whitespaces: [
      { id:"vws1", title:"Cisco Private 5G Core + Edge Compute — 200+ Tower Rollout", summary:"Cloud-native 5G core (Cisco Packet Core) with distributed edge compute at 200+ tower locations across SA, Tanzania, and Mozambique. Critical path for 5G commercial launch.", status:"Act Now", tags:["5G","Edge Compute","Telco Cloud"], activeSignals:4, committeeMembers:6, initiatives:3, products:2 },
      { id:"vws2", title:"Network Services Orchestrator — Legacy OSS/BSS Replacement", summary:"Cisco NSO automates multi-vendor network configuration and replaces 15-year-old OSS systems. Eliminates provisioning delays and reduces customer churn from activation failures.", status:"Act Now", tags:["Automation","OSS","Network"], activeSignals:3, committeeMembers:5, initiatives:2, products:1 },
      { id:"vws3", title:"ThousandEyes — 5G and Cloud Network Intelligence", summary:"End-to-end network visibility across 5G infrastructure and cloud services. Proactively detects degradation before customer impact across all 8 countries.", status:"Nurture", tags:["Observability","Cloud","5G"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"vws4", title:"Cisco Webex + Meraki MDM — Enterprise Collaboration", summary:"Replace fragmented collaboration tools across 8-country enterprise customer base. Webex Contact Centre for enterprise UCaaS with Meraki MDM for device management.", status:"Monitor", tags:["Collaboration","UCaaS","MDM"], activeSignals:1, committeeMembers:2, initiatives:1, products:2 },
      { id:"vws5", title:"Cisco IE Series + CyberVision — OT Network Security", summary:"Industrial networking and cyber visibility for Vodacom's data centre OT environments. CyberVision provides passive threat detection without disrupting network operations.", status:"Monitor", tags:["OT Security","Industrial","Visibility"], activeSignals:1, committeeMembers:2, initiatives:1, products:2 },
    ],
    competitors: [
      { name:"Nokia", position:"Strong", products:["AirScale 5G","DAC","CloudBand"], threat:"High", winRate:45, notes:"Nokia has existing 5G RAN relationship with Vodacom. Cisco's packet core and edge compute differentiate on the infrastructure layer." },
      { name:"Ericsson", position:"Strong", products:["Radio System","Cloud Infrastructure"], threat:"High", winRate:50, notes:"Ericsson strong on RAN. Cisco wins on the core network, orchestration, and enterprise-side solutions. Co-sell possible on NSO vs direct competition." },
      { name:"Juniper Networks", position:"Moderate", products:["Apstra","Paragon","MX Series"], threat:"Medium", winRate:62, notes:"Juniper Paragon competes on network automation. Cisco NSO has deeper telco integration and a stronger SA partner ecosystem." },
    ],
    lastUpdated: "5 min ago",
  },
  {
    id: "capitec",
    company: "Capitec",
    industry: "Financial Services",
    country: "South Africa",
    city: "Stellenbosch",
    description: "South Africa's largest retail bank by client numbers with 22 million active clients, known for disruptive digital-first banking and simplicity.",
    employees: "15,000+",
    revenue: "R42.7B Annual Revenue",
    stockTicker: "JSE: CPI",
    operatesIn: "1 Country",
    website: "capitecbank.co.za",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 88,
    engagementLevel: "High",
    estDealValue: "$480K",
    estDealValueRaw: 480000,
    closeProbability: 79,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"c1", title:"Cyber Security Investment Post-Incident", body:"Following a ransomware near-miss in Q1 2026, Capitec board approved R200M cyber security uplift programme.", timeAgo:"2 weeks ago", tags:["Security","Critical Priority","Investment"], opportunityIncrease:"+61% opportunity", category:"investment" },
      { id:"c2", title:"Branch Network Expansion to 1,000", body:"Capitec planning 100+ new branches in underserved markets by 2027, requiring scalable network and compute infrastructure.", timeAgo:"1 week ago", tags:["Expansion","Network","Infrastructure"], opportunityIncrease:"+38% opportunity", category:"expansion" },
    ],
    painPoints: [
      { id:"cp1", title:"Security Stack Obsolescence", body:"Current endpoint and network security tools are end-of-life. Cisco XDR + Secure Firewall addresses the full hybrid threat surface.", severity:"critical" },
      { id:"cp2", title:"Branch Network Scalability", body:"Adding 100 branches requires rapid, zero-touch provisioning. Current MPLS-based approach takes 6–8 weeks per site.", severity:"high" },
    ],
    contacts: [
      { name:"Gerrie Fourie", title:"CEO", email:"g.fourie@capitecbank.co.za", linkedin:true, decisionMaker:true },
      { name:"Anthea Baker", title:"CTO", email:"a.baker@capitecbank.co.za", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco Secure Firewall + XDR", oem:"Cisco", value:"$280K", rationale:"Unified threat detection across branch and cloud. Addresses board-level cyber mandate." },
      { product:"Cisco Meraki SD-WAN", oem:"Cisco", value:"$200K", rationale:"Zero-touch branch provisioning. 100 new sites in days, not months." },
    ],
    whitespaces: [
      { id:"cws1", title:"Cisco Secure Firewall + XDR — R200M Security Uplift", summary:"Respond to board-mandated R200M cyber security programme. Cisco XDR + Secure Firewall provides unified threat detection across branch, data centre, and cloud environments.", status:"Act Now", tags:["Security","XDR","Compliance"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"cws2", title:"Cisco Meraki SD-WAN — 100-Branch Zero-Touch Rollout", summary:"Replace slow MPLS-based provisioning (6–8 weeks/site) with Meraki zero-touch deployment. 100 new branches provision in days with centralised cloud dashboard.", status:"Act Now", tags:["SD-WAN","Branch","Meraki"], activeSignals:3, committeeMembers:4, initiatives:2, products:1 },
      { id:"cws3", title:"Duo MFA + ISE — Zero-Trust Identity Programme", summary:"Enforce multi-factor authentication and dynamic network segmentation across 15,000 employees and 1,000 branches. Addresses ransomware attack vector from the near-miss.", status:"Nurture", tags:["Zero Trust","IAM","MFA"], activeSignals:2, committeeMembers:3, initiatives:1, products:2 },
      { id:"cws4", title:"AppDynamics — Capitec App Performance Monitoring", summary:"Capitalise on 22M client digital banking app. AppDynamics correlates end-user experience to infrastructure performance in real time, reducing incident response time by 60%.", status:"Nurture", tags:["APM","Digital","Observability"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
      { id:"cws5", title:"Cisco Umbrella — Cloud DNS Security", summary:"Cloud-delivered DNS security layer for all 1,000 branches. Blocks malware at the DNS layer before it reaches endpoints — lightweight, no hardware required.", status:"Monitor", tags:["DNS Security","SASE","Cloud"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Strong", products:["Cortex XDR","Prisma SASE","NGFW"], threat:"High", winRate:52, notes:"Primary security competitor. Capitec evaluating Prisma SASE for cloud security. Cisco's firewall heritage and local SA support team are key differentiators." },
      { name:"Fortinet", position:"Strong", products:["FortiGate","FortiClient","FortiSASE"], threat:"High", winRate:58, notes:"Strong branch security competitor. Fortinet's cost-per-branch is lower but management complexity at 1,000+ branches is a vulnerability Cisco can exploit." },
      { name:"Check Point", position:"Moderate", products:["Harmony","CloudGuard","Infinity"], threat:"Medium", winRate:65, notes:"Check Point is present in some Capitec workloads. Limited SD-WAN capability means Cisco wins on branch networking while securing existing security foothold." },
    ],
    lastUpdated: "8 min ago",
  },
  {
    id: "safaricom",
    company: "Safaricom",
    industry: "Telecommunications",
    country: "Kenya",
    city: "Nairobi",
    description: "East Africa's leading telecommunications company and the home of M-Pesa, Africa's most successful mobile money platform with 51 million customers.",
    employees: "6,500+",
    revenue: "KES 340B Annual Revenue",
    stockTicker: "NSE: SCOM",
    operatesIn: "2 Countries",
    website: "safaricom.co.ke",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 90,
    engagementLevel: "Critical",
    estDealValue: "$550K",
    estDealValueRaw: 550000,
    closeProbability: 85,
    decisionTimelineMin: 30,
    decisionTimelineMax: 45,
    decisionQuarter: "Q2 2026",
    buyingSignals: [
      { id:"s1", title:"Ethiopia Market Expansion", body:"Safaricom Ethiopia now operational with 4M subscribers — data centre and network infrastructure investment required for aggressive growth targets.", timeAgo:"1 week ago", tags:["Expansion","Infrastructure","Critical Impact"], opportunityIncrease:"+65% opportunity", category:"expansion" },
      { id:"s2", title:"M-Pesa Global Platform Upgrade", body:"M-Pesa 2.0 requires upgraded API gateway infrastructure and enhanced cloud resilience for 51M active users.", timeAgo:"3 days ago", tags:["Cloud","Fintech","Investment"], opportunityIncrease:"+52% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"sp1", title:"Ethiopia Network Infrastructure", body:"New market requires greenfield network stack. Cisco enterprise networking and HPE compute are natural choices given Safaricom's existing procurement frameworks.", severity:"critical" },
      { id:"sp2", title:"M-Pesa Availability Requirements", body:"99.999% uptime required for financial services platform. Current DR architecture does not meet this SLA.", severity:"critical" },
    ],
    contacts: [
      { name:"Peter Ndegwa", title:"CEO", email:"p.ndegwa@safaricom.co.ke", linkedin:true, decisionMaker:true },
      { name:"Dilnoza Yusupova", title:"CTO", email:"d.yusupova@safaricom.co.ke", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco Catalyst + SD-WAN (Ethiopia Greenfield)", oem:"Cisco", value:"$320K", rationale:"Full network stack for Ethiopia market. Cisco's preferred vendor status with Safaricom accelerates procurement." },
      { product:"Cisco HyperFlex HCI (DR Cluster)", oem:"Cisco", value:"$230K", rationale:"Hyper-converged DR for M-Pesa platform. Synchronous replication meets 99.999% uptime SLA with Intersight cloud management." },
    ],
    whitespaces: [
      { id:"sws1", title:"Cisco Catalyst + SD-WAN — Ethiopia Greenfield Network", summary:"Full Cisco network stack for Safaricom Ethiopia greenfield. Catalyst access/distribution, SD-WAN for regional connectivity, leveraging existing Safaricom procurement frameworks for accelerated deployment.", status:"Act Now", tags:["Networking","Greenfield","SD-WAN"], activeSignals:4, committeeMembers:6, initiatives:3, products:2 },
      { id:"sws2", title:"HyperFlex HCI — M-Pesa 99.999% DR Cluster", summary:"Cisco HyperFlex hyper-converged infrastructure for M-Pesa disaster recovery. Synchronous replication meets 99.999% uptime SLA for 51M active financial services users.", status:"Act Now", tags:["HCI","DR","Infrastructure"], activeSignals:3, committeeMembers:5, initiatives:2, products:1 },
      { id:"sws3", title:"ThousandEyes — M-Pesa Cloud Path Intelligence", summary:"Internet and cloud path visibility for M-Pesa API gateway and global payment infrastructure. Detects performance degradation before it affects 51M users or triggers SLA breaches.", status:"Act Now", tags:["Observability","Cloud","Fintech"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"sws4", title:"Duo MFA + ISE — M-Pesa Zero-Trust Security", summary:"Zero-trust identity and network access control for M-Pesa platform engineers and operations staff. ISE provides dynamic segmentation protecting the payment core from lateral movement.", status:"Nurture", tags:["Zero Trust","Security","MFA"], activeSignals:2, committeeMembers:3, initiatives:1, products:2 },
      { id:"sws5", title:"Cisco Webex — Enterprise Communications Platform", summary:"Replace fragmented collaboration tools with Cisco Webex for Safaricom's Kenya and Ethiopia operations. Webex Contact Centre for enterprise customer service teams.", status:"Monitor", tags:["Collaboration","UCaaS","Contact Centre"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Ericsson", position:"Strong", products:["Radio System","Core Network","OSS/BSS"], threat:"High", winRate:48, notes:"Ericsson has an existing RAN relationship with Safaricom Kenya. Cisco wins on enterprise infrastructure, data centre, and security layers." },
      { name:"Nokia", position:"Strong", products:["AirScale","CloudBand","NetAct"], threat:"High", winRate:50, notes:"Nokia is competing on Ethiopia network buildout. Cisco's SD-WAN and greenfield deployment expertise is a strong counter-position." },
      { name:"Huawei", position:"Moderate", products:["CloudEngine","iMaster","5G Core"], threat:"Medium", winRate:60, notes:"Huawei historically active in East Africa. Geopolitical procurement restrictions and Ethiopian market dynamics limit Huawei's competitive position vs Cisco." },
    ],
    lastUpdated: "12 min ago",
  },
  {
    id: "standard-bank",
    company: "Standard Bank",
    industry: "Financial Services",
    country: "South Africa",
    city: "Johannesburg",
    description: "Africa's largest bank by assets, present in 20 African countries and beyond, serving 18 million retail clients and major corporate groups across the continent.",
    employees: "50,000+",
    revenue: "R172B Annual Revenue",
    stockTicker: "JSE: SBK",
    operatesIn: "20 Countries",
    website: "standardbank.com",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 95,
    engagementLevel: "Critical",
    estDealValue: "$890K",
    estDealValueRaw: 890000,
    closeProbability: 88,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"sb1", title:"R2.1bn Cloud Transformation Programme", body:"Standard Bank announced R2.1bn cloud transformation programme in May 2026 results. AWS FSI-optimised landing zone shortlisted.", timeAgo:"3 weeks ago", tags:["Critical Impact","Cloud","Investment"], opportunityIncrease:"+78% opportunity", category:"investment" },
      { id:"sb2", title:"Pan-African Network Modernisation", body:"Legacy WAN across 20 countries scheduled for refresh. Pan-African SD-WAN deployment RFP expected Q3 2026.", timeAgo:"1 week ago", tags:["Network","Expansion","Infrastructure"], opportunityIncrease:"+55% opportunity", category:"contract" },
    ],
    painPoints: [
      { id:"sbp1", title:"Multi-Country Legacy WAN", body:"MPLS contracts across 20 countries are expensive and inflexible. SD-WAN migration would save an estimated R180M annually.", severity:"critical" },
      { id:"sbp2", title:"Cloud Migration Complexity", body:"Application estate of 3,000+ apps needs structured migration factory approach. Current cloud adoption is ad-hoc and ungoverned.", severity:"critical" },
    ],
    contacts: [
      { name:"Lerato Khumalo", title:"CTO", email:"l.khumalo@standardbank.com", linkedin:true, decisionMaker:true },
      { name:"Ben Kruger", title:"Head of IT Procurement", email:"b.kruger@standardbank.com", linkedin:true, decisionMaker:false },
    ],
    recommendations: [
      { product:"Cisco AppDynamics + Intersight (3,000 App Migration)", oem:"Cisco", value:"$560K", rationale:"Application performance monitoring and workload orchestration for 3,000-app cloud migration programme. Governance and visibility across the full hybrid estate." },
      { product:"Cisco SD-WAN (Pan-African Rollout)", oem:"Cisco", value:"$330K", rationale:"WAN modernisation across 20 countries. Cisco's pan-African partner network and SD-WAN expertise accelerates deployment at scale." },
    ],
    whitespaces: [
      { id:"sbws1", title:"AppDynamics + Intersight — 3,000-App Cloud Migration Factory", summary:"Application performance monitoring and cloud workload orchestration for Standard Bank's 3,000-app migration programme. Correlates business KPIs to infrastructure across the full hybrid estate.", status:"Act Now", tags:["APM","Cloud Migration","Observability"], activeSignals:5, committeeMembers:8, initiatives:4, products:2 },
      { id:"sbws2", title:"Cisco SD-WAN — Pan-African 20-Country WAN Modernisation", summary:"Replace MPLS across 20 African countries with Cisco SD-WAN. Estimated R180M annual saving. RFP expected Q3 2026 — Cisco/Reddington must be shortlisted now.", status:"Act Now", tags:["SD-WAN","Pan-African","Networking"], activeSignals:4, committeeMembers:7, initiatives:3, products:1 },
      { id:"sbws3", title:"Cisco XDR + Secure Firewall — Enterprise Security Platform", summary:"Consolidated enterprise security across 20 countries. XDR unifies detection and response across endpoint, network, cloud, and email — replacing fragmented point tools.", status:"Act Now", tags:["Security","XDR","Enterprise"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"sbws4", title:"HyperFlex HCI — Multi-Country Data Centre Refresh", summary:"Hyper-converged infrastructure refresh for Standard Bank's regional data centres across Africa. Intersight provides single-pane management across all 20-country infrastructure.", status:"Nurture", tags:["HCI","Data Centre","Infrastructure"], activeSignals:2, committeeMembers:4, initiatives:2, products:1 },
      { id:"sbws5", title:"Cisco Umbrella SASE — Cloud Access Security Broker", summary:"Zero-trust cloud access security across 20 countries. Umbrella secures direct internet access from branches without backhauling traffic, reducing latency and eliminating MPLS dependency.", status:"Nurture", tags:["SASE","Cloud Security","Zero Trust"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Strong", products:["Prisma Cloud","Cortex XSIAM","NGFW"], threat:"High", winRate:45, notes:"Strong cloud security competitor. Prisma Cloud competing for the R2.1bn cloud transformation workload. Cisco's breadth across network + security + observability is the differentiation." },
      { name:"Juniper Networks", position:"Moderate", products:["Apstra","EX Series","Paragon"], threat:"Medium", winRate:65, notes:"Juniper has some campus switching presence. SD-WAN is weak. Cisco wins on pan-African deployment experience and Reddington's multi-country support model." },
      { name:"IBM", position:"Moderate", products:["QRadar SIEM","Cloud Pak","Watson AIOps"], threat:"Medium", winRate:60, notes:"IBM competing on the cloud migration programme with consulting services. Cisco wins on infrastructure and operational tooling; IBM threat is on systems integration contract." },
    ],
    lastUpdated: "4 min ago",
  },
  {
    id: "mtn-group",
    company: "MTN Group",
    industry: "Telecommunications",
    country: "South Africa",
    city: "Johannesburg",
    description: "Africa's largest mobile network operator serving 279 million subscribers across 17 countries in Africa and the Middle East.",
    employees: "17,000+",
    revenue: "$11.4B Annual Revenue",
    stockTicker: "JSE: MTN",
    operatesIn: "17 Countries",
    website: "mtn.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 82,
    engagementLevel: "High",
    estDealValue: "$490K",
    estDealValueRaw: 490000,
    closeProbability: 74,
    decisionTimelineMin: 45,
    decisionTimelineMax: 75,
    decisionQuarter: "Q4 2026",
    buyingSignals: [
      { id:"m1", title:"Unified Communications Contract Expiry", body:"MTN's pan-African UCaaS contract with legacy vendor expires Aug 2026. Cisco Webex positioned as replacement with integrated Meraki MDM.", timeAgo:"2 weeks ago", tags:["Contract","Collaboration","Opportunity"], opportunityIncrease:"+48% opportunity", category:"contract" },
      { id:"m2", title:"MoMo Fintech Infrastructure Expansion", body:"MTN MoMo reaching 70M users requires cloud infrastructure scale-up. AWS FinTech specialisation relevant.", timeAgo:"1 week ago", tags:["Cloud","Fintech","Expansion"], opportunityIncrease:"+35% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"mp1", title:"Fragmented Collaboration Tools", body:"MTN operates 17 separate country collaboration stacks. Cisco Webex consolidation would save ~$4M annually in licensing.", severity:"high" },
      { id:"mp2", title:"MoMo Platform Scalability", body:"Mobile money platform needs elastic cloud infrastructure to handle 10× transaction spikes on payday cycles.", severity:"high" },
    ],
    contacts: [
      { name:"Ralph Mupita", title:"President & CEO", email:"r.mupita@mtn.com", linkedin:true, decisionMaker:true },
      { name:"Amara Diallo", title:"VP IT", email:"a.diallo@mtn.com", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco Webex + Meraki MDM", oem:"Cisco", value:"$185K", rationale:"Pan-African UCaaS replacement. Single contract, single vendor, 17-country deployment via Reddington." },
      { product:"Cisco Full Stack Observability (FSO)", oem:"Cisco", value:"$305K", rationale:"End-to-end MoMo platform monitoring across 17 markets. Correlates business impact directly to infrastructure performance for real-time incident response." },
    ],
    whitespaces: [
      { id:"mws1", title:"Cisco Webex + Meraki MDM — Pan-African UCaaS Contract Replacement", summary:"Replace expiring legacy UCaaS contract with Cisco Webex across 17 countries. Single vendor, single contract through Reddington. Saves ~$4M annually vs current fragmented stack.", status:"Act Now", tags:["UCaaS","Webex","Collaboration"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"mws2", title:"Cisco FSO — MoMo Platform End-to-End Observability", summary:"Full Stack Observability for MTN MoMo across 17 markets. Correlates transaction performance to cloud and network infrastructure — essential for 10× payday spike management.", status:"Act Now", tags:["Observability","Fintech","FSO"], activeSignals:3, committeeMembers:4, initiatives:2, products:1 },
      { id:"mws3", title:"Cisco SD-WAN — 17-Country Network Consolidation", summary:"Replace fragmented country WAN contracts with unified Cisco SD-WAN. Centralised management, cloud-delivered security, and unified SLA across the entire MTN footprint.", status:"Nurture", tags:["SD-WAN","Pan-African","Networking"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"mws4", title:"Cisco Private 5G — MoMo Edge Infrastructure", summary:"Private 5G edge compute for MoMo payment processing at tower sites. Reduces latency for mobile payments and enables offline resilience for payday spike demand.", status:"Monitor", tags:["Private 5G","Edge","Fintech"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"mws5", title:"ThousandEyes — Cloud and Network Performance Intelligence", summary:"Internet intelligence across 17-country cloud footprint. ThousandEyes identifies third-party network degradation affecting MoMo availability before customers are impacted.", status:"Monitor", tags:["Observability","Cloud","Intelligence"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Microsoft Teams", position:"Strong", products:["Teams","Teams Phone","Copilot"], threat:"High", winRate:50, notes:"Microsoft Teams is the primary Webex competitor. Cisco wins on UCaaS enterprise depth, contact centre integration, and Reddington's pan-African deployment capability." },
      { name:"Zoom", position:"Moderate", products:["Zoom Phone","Zoom Rooms","Contact Centre"], threat:"High", winRate:55, notes:"Zoom competing on collaboration. Cisco differentiates on enterprise networking integration, security, and a single-vendor pan-African support model through Reddington." },
      { name:"Nokia", position:"Moderate", products:["CloudBand","NetAct","Cloud RAN"], threat:"Medium", winRate:62, notes:"Nokia competing on network infrastructure. Cisco wins on the enterprise IT and observability layers. Co-sell possible on 5G infrastructure vs competition on core network." },
    ],
    lastUpdated: "15 min ago",
  },
  {
    id: "telstra",
    company: "Telstra",
    industry: "Telecommunications",
    country: "Australia",
    city: "Melbourne",
    description: "Australia's largest telecommunications and technology company, serving 22 million consumer and enterprise customers with mobile, internet, and cloud services.",
    employees: "29,000+",
    revenue: "A$23.5B Annual Revenue",
    stockTicker: "ASX: TLS",
    operatesIn: "20+ Countries",
    website: "telstra.com.au",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 87,
    engagementLevel: "High",
    estDealValue: "$815K",
    estDealValueRaw: 815000,
    closeProbability: 82,
    decisionTimelineMin: 30,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"tel1", title:"Cloud-First Initiative Announced", body:"Telstra Q2 2026 earnings call confirmed cloud-first strategy, targeting 80% workload migration to public cloud by 2028.", timeAgo:"3 weeks ago", tags:["Cloud","Strategic","Critical Impact"], opportunityIncrease:"+65% opportunity", category:"investment" },
      { id:"tel2", title:"Legacy On-Prem Workload Audit", body:"Internal audit identified 2,400+ on-prem workloads ready for migration. AWS MAP program via Reddington shortlisted.", timeAgo:"2 weeks ago", tags:["Migration","AWS","Opportunity"], opportunityIncrease:"+52% opportunity", category:"compliance" },
    ],
    painPoints: [
      { id:"telp1", title:"Legacy On-Prem Workloads", body:"2,400+ workloads still on-prem post-cloud strategy announcement. Migration factory approach needed to hit 2028 target.", severity:"critical" },
      { id:"telp2", title:"Branch Edge Routing (60+ sites)", body:"60+ branch offices still on legacy routers. Catalyst core is modern but edge is outdated — Meraki refresh overdue.", severity:"high" },
    ],
    contacts: [
      { name:"Vicki Brady", title:"CEO", email:"v.brady@team.telstra.com", linkedin:true, decisionMaker:true },
      { name:"Priya Nair", title:"IT Director", email:"p.nair@team.telstra.com", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco AppDynamics + ThousandEyes (Cloud Migration)", oem:"Cisco", value:"$620K", rationale:"Application observability and cloud network intelligence for 2,400 workload migrations. Ensures performance is maintained and business risk is visible throughout." },
      { product:"Cisco Meraki SD-WAN (Branch Refresh)", oem:"Cisco", value:"$195K", rationale:"Zero-touch provisioning for 60+ branch offices. Meraki completes the Catalyst 9000 core investment with centralised visibility." },
    ],
    whitespaces: [
      { id:"tws1", title:"AppDynamics + ThousandEyes — 2,400-App Cloud Migration", summary:"Application observability and cloud network intelligence for Telstra's 2,400-workload migration to hit the 2028 cloud-first target. Correlates app performance to cloud path quality throughout migration.", status:"Act Now", tags:["APM","Cloud Migration","Observability"], activeSignals:4, committeeMembers:6, initiatives:3, products:2 },
      { id:"tws2", title:"Cisco Meraki SD-WAN — 60-Branch Edge Refresh", summary:"Zero-touch provisioning for 60+ branch offices. Meraki MX completes the Catalyst 9000 core investment with cloud-managed edge routing and centralised visibility.", status:"Act Now", tags:["SD-WAN","Branch","Meraki"], activeSignals:3, committeeMembers:4, initiatives:2, products:1 },
      { id:"tws3", title:"Cisco XDR + Secure Firewall — Hybrid Cloud Security", summary:"Unified threat detection across on-prem and cloud environments during the migration programme. XDR correlates alerts across endpoint, network, and cloud for Telstra's hybrid estate.", status:"Nurture", tags:["Security","XDR","Cloud"], activeSignals:2, committeeMembers:3, initiatives:1, products:2 },
      { id:"tws4", title:"Cisco Private 5G — Enterprise Wireless for Telstra Campuses", summary:"Private 5G for Telstra enterprise campuses using their own spectrum. High-bandwidth, ultra-low-latency wireless for dense office environments and engineering facilities.", status:"Monitor", tags:["Private 5G","Wireless","Enterprise"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"tws5", title:"Cisco Webex — Internal Contact Centre Modernisation", summary:"Replace legacy contact centre platform with Cisco Webex CC for internal IT helpdesk and enterprise operations. AI-powered agent assist reduces handle time by 30%.", status:"Monitor", tags:["Contact Centre","Webex","Collaboration"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Juniper Networks", position:"Moderate", products:["Mist AI","EX Series","Apstra"], threat:"Medium", winRate:65, notes:"Juniper Mist AI competing on branch networking. Cisco Meraki wins on zero-touch provisioning simplicity and Telstra's existing Catalyst investment protecting the stack." },
      { name:"HPE Aruba", position:"Moderate", products:["ClearPass","Aruba SD-WAN","Instant On"], threat:"Medium", winRate:63, notes:"Aruba competing for branch SD-WAN. Cisco's AppDynamics integration across network and application layers is a strong differentiator on the cloud migration programme." },
      { name:"Fortinet", position:"Strong", products:["FortiGate","FortiSASE","FortiXDR"], threat:"High", winRate:55, notes:"Fortinet competing on security. Cost-competitive but weaker on enterprise integration with Cisco's observability and cloud migration toolchain." },
    ],
    lastUpdated: "6 min ago",
  },
  {
    id: "fnb",
    company: "FNB",
    industry: "Financial Services",
    country: "South Africa",
    city: "Johannesburg",
    description: "FirstRand Group's retail and commercial banking brand, one of South Africa's oldest and most innovative banks with 10 million active digital customers.",
    employees: "42,000+",
    revenue: "R89B Annual Revenue",
    stockTicker: "JSE: FSR",
    operatesIn: "9 Countries",
    website: "fnb.co.za",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 82,
    engagementLevel: "High",
    estDealValue: "$365K",
    estDealValueRaw: 365000,
    closeProbability: 76,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q4 2026",
    buyingSignals: [
      { id:"fnb1", title:"FSCA Compliance Deadline Q4 2026", body:"Financial Sector Conduct Authority mandates enhanced threat detection for hybrid cloud environments. FNB's current stack has critical gaps.", timeAgo:"2 weeks ago", tags:["Compliance","Security","Critical Priority"], opportunityIncrease:"+58% opportunity", category:"compliance" },
      { id:"fnb2", title:"Digital Banking Platform Scale", body:"FNB app reaching 10M digital users — infrastructure support contract renewal creates expansion opportunity.", timeAgo:"1 week ago", tags:["Digital","Infrastructure","Expansion"], opportunityIncrease:"+32% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"fnbp1", title:"Hybrid Cloud Security Gaps", body:"AWS workloads and on-prem systems have no unified visibility. Cisco XDR + Secure Firewall closes the gap for FSCA compliance.", severity:"critical" },
      { id:"fnbp2", title:"Developer Support Tier Too Low", body:"FNB on AWS Developer Support — insufficient for business-critical banking apps. Enterprise Support upgrade is overdue.", severity:"medium" },
    ],
    contacts: [
      { name:"James Okonkwo", title:"CISO", email:"j.okonkwo@fnb.co.za", linkedin:true, decisionMaker:true },
      { name:"Mary-Anne Jacobsen", title:"Head of IT", email:"m.jacobsen@fnb.co.za", linkedin:false, decisionMaker:false },
    ],
    recommendations: [
      { product:"Cisco XDR + Secure Firewall", oem:"Cisco", value:"$275K", rationale:"Unified threat detection across hybrid cloud and on-prem. Closes FSCA compliance gaps by Q4 2026." },
      { product:"Cisco Duo MFA + Identity Services Engine (ISE)", oem:"Cisco", value:"$90K", rationale:"Zero-trust MFA and network access control. Completes the Cisco security stack and meets FSCA zero-trust mandate." },
    ],
    whitespaces: [
      { id:"fws1", title:"Cisco XDR + Secure Firewall — FSCA Q4 2026 Compliance", summary:"Unified threat detection and response across hybrid cloud and on-prem to close FSCA compliance gaps before Q4 2026 deadline. XDR correlates alerts from endpoint, network, and cloud layers.", status:"Act Now", tags:["Security","XDR","Compliance"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"fws2", title:"Cisco Duo MFA + ISE — Zero-Trust Identity", summary:"Zero-trust MFA and dynamic network segmentation for 42,000 employees. Meets FSCA zero-trust mandate and blocks the lateral movement attack vectors most common in banking breaches.", status:"Act Now", tags:["Zero Trust","MFA","Identity"], activeSignals:2, committeeMembers:4, initiatives:1, products:2 },
      { id:"fws3", title:"AppDynamics — 10M-User FNB App Performance", summary:"Application performance monitoring for FNB's banking app serving 10M digital users. Correlates user experience to infrastructure health — prevents customer churn from app performance incidents.", status:"Nurture", tags:["APM","Digital Banking","Observability"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"fws4", title:"Cisco Umbrella — Cloud DNS Security Layer", summary:"Cloud-delivered DNS security for FNB's hybrid cloud workloads across 9 countries. Blocks malware at the DNS layer before endpoints are reached — no hardware, immediate deployment.", status:"Nurture", tags:["DNS Security","SASE","Cloud"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
      { id:"fws5", title:"Cisco Meraki — Branch Network Refresh", summary:"Refresh FNB's ageing branch network switches and access points with Cisco Meraki. Zero-touch provisioning and cloud management reduces IT overhead across 700+ branches in 9 countries.", status:"Monitor", tags:["Meraki","Branch","Networking"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Strong", products:["Cortex XDR","Prisma Cloud","NGFW"], threat:"High", winRate:54, notes:"Palo Alto competing on the FSCA compliance programme. Cortex XDR is the primary Cisco XDR alternative. Cisco's firewall heritage and local SA partner network are key counters." },
      { name:"Fortinet", position:"Strong", products:["FortiGate","FortiAnalyzer","FortiSIEM"], threat:"High", winRate:60, notes:"Fortinet cost-competitive for branch security. Weaker on cloud-native integration and FNB's hybrid AWS + on-prem estate. ISE depth advantage is exploitable." },
      { name:"CrowdStrike", position:"Moderate", products:["Falcon XDR","Identity Protection","Humio"], threat:"Medium", winRate:62, notes:"CrowdStrike Falcon competing on endpoint XDR. Cisco wins on network-layer detection, firewall integration, and the full security stack breadth needed for FSCA compliance." },
    ],
    lastUpdated: "20 min ago",
  },
  {
    id: "optus",
    company: "Optus",
    industry: "Telecommunications",
    country: "Australia",
    city: "Sydney",
    description: "Australia's second-largest telecommunications provider, serving 11 million customers with mobile, broadband, and enterprise connectivity solutions.",
    employees: "7,500+",
    revenue: "A$9.1B Annual Revenue",
    operatesIn: "Australia",
    website: "optus.com.au",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 89,
    engagementLevel: "Critical",
    estDealValue: "$780K",
    estDealValueRaw: 780000,
    closeProbability: 84,
    decisionTimelineMin: 30,
    decisionTimelineMax: 45,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"op1", title:"ISR 4000 Series End-of-Life Oct 2026", body:"Cisco ISR 4000 series reaches EoL in Oct 2026. Proactive Catalyst 8000 refresh conversation needed now — hardware lead times are 16 weeks.", timeAgo:"1 week ago", tags:["EoL","Network","Urgent"], opportunityIncrease:"+70% opportunity", category:"contract" },
      { id:"op2", title:"5G Rollout Edge Compute Requirement", body:"Optus 5G requires distributed edge compute at 150+ locations. AWS Outposts for telco is the recommended architecture.", timeAgo:"3 days ago", tags:["5G","Edge Compute","Strategic"], opportunityIncrease:"+58% opportunity", category:"expansion" },
    ],
    painPoints: [
      { id:"opp1", title:"ISR 4000 End-of-Life Risk", body:"1,200+ ISR 4000 devices reaching EoL Oct 2026 with no successor plan. Risk of unsupported production network.", severity:"critical" },
      { id:"opp2", title:"5G Edge Compute Gap", body:"5G rollout timeline requires edge compute at 150 tower locations within 18 months — no current solution in production.", severity:"high" },
    ],
    contacts: [
      { name:"Sally Osei-Bonsu", title:"CEO", email:"s.osei-bonsu@optus.com.au", linkedin:true, decisionMaker:true },
      { name:"David Park", title:"Network Architect", email:"d.park@optus.com.au", linkedin:true, decisionMaker:false },
    ],
    recommendations: [
      { product:"Cisco Catalyst 8000 Edge (ISR Refresh)", oem:"Cisco", value:"$260K", rationale:"EoL forcing function with Oct 2026 deadline. David Park briefed — executive sign-off needed now given 16-week lead times." },
      { product:"Cisco Private 5G + Catalyst Edge Compute", oem:"Cisco", value:"$520K", rationale:"Distributed edge compute at 150 5G tower locations. Cisco Private 5G integrates natively with existing Catalyst infrastructure for a unified network fabric." },
    ],
    whitespaces: [
      { id:"ows1", title:"Cisco Catalyst 8000 Edge — 1,200+ ISR 4000 EoL Replacement", summary:"Urgent EoL forcing function — 1,200+ ISR 4000 devices unsupported from Oct 2026. Catalyst 8000 refresh requires executive sign-off now given 16-week hardware lead times.", status:"Act Now", tags:["EoL","Networking","Catalyst"], activeSignals:4, committeeMembers:6, initiatives:3, products:1 },
      { id:"ows2", title:"Cisco XDR + Umbrella SASE — Post-Breach Security Uplift", summary:"Following Optus data breach, board-mandated security uplift programme underway. Cisco XDR + Umbrella provides unified threat detection and cloud-delivered zero-trust access.", status:"Act Now", tags:["Security","XDR","SASE"], activeSignals:3, committeeMembers:5, initiatives:2, products:2 },
      { id:"ows3", title:"Cisco Private 5G + Edge Compute — 150 Tower Locations", summary:"Distributed edge compute at 150 5G tower locations. Cisco Private 5G integrates natively with Catalyst infrastructure for a unified 5G+enterprise network fabric.", status:"Act Now", tags:["Private 5G","Edge","Infrastructure"], activeSignals:3, committeeMembers:4, initiatives:2, products:2 },
      { id:"ows4", title:"AppDynamics — Enterprise Application Performance", summary:"Application performance monitoring for Optus enterprise platform serving 11M customers. Correlates network performance from Catalyst infrastructure to end-user experience outcomes.", status:"Nurture", tags:["APM","Observability","Enterprise"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"ows5", title:"Webex Contact Centre — Customer Experience Transformation", summary:"Replace legacy Optus contact centre infrastructure with Cisco Webex CC. AI-powered agent assist and analytics for 11M customer service interactions annually.", status:"Nurture", tags:["Contact Centre","Webex","CX"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Juniper Networks", position:"Strong", products:["Mist AI","Session Smart Router","SRX"], threat:"High", winRate:52, notes:"Juniper Session Smart Router is a direct ISR alternative. Cisco Catalyst 8000 wins on IOS-XE feature parity, existing Optus familiarity, and 16-week lead time urgency." },
      { name:"Fortinet", position:"Strong", products:["FortiGate SD-WAN","FortiSASE","FortiXDR"], threat:"High", winRate:58, notes:"Fortinet competing on security post-breach. Cisco's existing infrastructure footprint and XDR integration depth across network+endpoint give a clear advantage." },
      { name:"HPE Aruba", position:"Moderate", products:["Aruba SD-WAN","ClearPass","EdgeConnect"], threat:"Medium", winRate:65, notes:"Aruba EdgeConnect competing on SD-WAN. Cisco wins on 5G integration, Catalyst compatibility, and Reddington's deployment experience across large Australian telcos." },
    ],
    lastUpdated: "10 min ago",
  },
  {
    id: "nab",
    company: "NAB Banking Group",
    industry: "Financial Services",
    country: "Australia",
    city: "Melbourne",
    description: "National Australia Bank, one of the four largest financial institutions in Australia, serving 9 million customers with retail, business, and institutional banking.",
    employees: "38,000+",
    revenue: "A$20.9B Annual Revenue",
    stockTicker: "ASX: NAB",
    operatesIn: "5 Countries",
    website: "nab.com.au",
    verified: true,
    tier: "Enterprise",
    priority: "A+",
    opportunityScore: 92,
    engagementLevel: "Critical",
    estDealValue: "$890K",
    estDealValueRaw: 890000,
    closeProbability: 86,
    decisionTimelineMin: 30,
    decisionTimelineMax: 45,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"nab1", title:"WAN Contract Renewal Window", body:"NAB's national WAN MPLS contract expires Sep 2026. SD-WAN RFP expected Q2 — Reddington/Cisco shortlisted.", timeAgo:"2 weeks ago", tags:["Contract","Network","Critical Impact"], opportunityIncrease:"+72% opportunity", category:"contract" },
      { id:"nab2", title:"GreenLake Compute at 87% Utilisation", body:"Existing HPE GreenLake deployment running at 87% capacity. 600-core expansion proposal already submitted Jun 2026.", timeAgo:"1 week ago", tags:["Capacity","HPE","Proposal Active"], opportunityIncrease:"+45% opportunity", category:"expansion" },
    ],
    painPoints: [
      { id:"nabp1", title:"MPLS Cost and Inflexibility", body:"National MPLS WAN costing NAB ~A$12M annually. SD-WAN migration projected to save 42% with superior application performance.", severity:"critical" },
      { id:"nabp2", title:"GreenLake Compute Capacity", body:"87% utilisation triggers performance degradation during peak banking hours. 600-core expansion needed immediately.", severity:"critical" },
    ],
    contacts: [
      { name:"Andrew Irvine", title:"CEO", email:"a.irvine@nab.com.au", linkedin:true, decisionMaker:true },
      { name:"Michael Chen", title:"CTO", email:"m.chen@nab.com.au", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco SD-WAN + Umbrella (National Rollout)", oem:"Cisco", value:"$480K", rationale:"Replace MPLS across NAB's national network. Zero-trust SD-WAN with Umbrella cloud security saves 42% vs current WAN cost." },
      { product:"Cisco UCS X-Series Compute Expansion", oem:"Cisco", value:"$310K", rationale:"600-core compute expansion via Cisco UCS X-Series modular architecture. Intersight provides unified management across NAB's entire compute estate." },
      { product:"Cisco AppDynamics Business iQ", oem:"Cisco", value:"$100K", rationale:"Application performance monitoring during peak banking loads. Correlates business impact to infrastructure for rapid triage." },
    ],
    whitespaces: [
      { id:"nabs1", title:"Cisco SD-WAN + Umbrella — National MPLS Replacement", summary:"Replace NAB's A$12M annual MPLS WAN contract with Cisco SD-WAN + Umbrella. 42% cost saving projected. RFP expected Q2 — must be shortlisted immediately.", status:"Act Now", tags:["SD-WAN","SASE","Networking"], activeSignals:4, committeeMembers:6, initiatives:3, products:2 },
      { id:"nabs2", title:"Cisco UCS X-Series — 600-Core Compute Expansion", summary:"Expand NAB's compute capacity from 87% utilisation with Cisco UCS X-Series. Intersight provides unified cloud management alongside existing GreenLake. Proposal already submitted.", status:"Act Now", tags:["Compute","UCS","Data Centre"], activeSignals:3, committeeMembers:5, initiatives:2, products:1 },
      { id:"nabs3", title:"AppDynamics — Peak Banking App Performance", summary:"Application observability for NAB's retail banking platform during peak hours. Correlates 9M customer transaction performance to infrastructure — reduces incident response from hours to minutes.", status:"Act Now", tags:["APM","Digital Banking","Observability"], activeSignals:2, committeeMembers:4, initiatives:2, products:1 },
      { id:"nabs4", title:"Cisco XDR + Secure Firewall — APRA Compliance", summary:"APRA CPS 234 compliance programme requires unified threat detection across hybrid cloud. Cisco XDR closes the gap between NAB's on-prem and AWS workloads.", status:"Nurture", tags:["Security","Compliance","XDR"], activeSignals:2, committeeMembers:3, initiatives:1, products:2 },
      { id:"nabs5", title:"Duo + ISE — Zero-Trust Identity for 38,000 Employees", summary:"Zero-trust MFA and network segmentation for 38,000 NAB employees across 5 countries. ISE provides dynamic policy enforcement aligned with APRA zero-trust requirements.", status:"Nurture", tags:["Zero Trust","MFA","Identity"], activeSignals:1, committeeMembers:2, initiatives:1, products:2 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Strong", products:["Prisma SASE","Cortex XDR","NGFW"], threat:"High", winRate:50, notes:"Palo Alto competing on Prisma SASE for the WAN renewal. Cisco's SD-WAN maturity, Umbrella DNS integration, and NAB's existing Cisco footprint give a strong counter-position." },
      { name:"Juniper Networks", position:"Moderate", products:["Session Smart WAN","Mist AI","Apstra"], threat:"Medium", winRate:65, notes:"Juniper Session Smart WAN competing on the MPLS replacement. Cisco wins on scale, Australian partner depth, and AppDynamics integration differentiating the overall programme." },
      { name:"Fortinet", position:"Moderate", products:["FortiGate SD-WAN","FortiSASE","FortiManager"], threat:"Medium", winRate:67, notes:"Fortinet is cost-competitive on SD-WAN. NAB's scale (38K employees, national) favours Cisco's enterprise management capability and Reddington's deployment experience." },
    ],
    lastUpdated: "1 min ago",
  },
  {
    id: "equity-bank",
    company: "Equity Bank",
    industry: "Financial Services",
    country: "Kenya",
    city: "Nairobi",
    description: "East and Central Africa's largest bank by customer numbers, serving over 19 million customers across 7 countries with innovative fintech-forward banking.",
    employees: "9,500+",
    revenue: "KES 125B Annual Revenue",
    stockTicker: "NSE: EQTY",
    operatesIn: "7 Countries",
    website: "equitybankgroup.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 79,
    engagementLevel: "High",
    estDealValue: "$320K",
    estDealValueRaw: 320000,
    closeProbability: 72,
    decisionTimelineMin: 60,
    decisionTimelineMax: 90,
    decisionQuarter: "Q4 2026",
    buyingSignals: [
      { id:"eq1", title:"EazzyBanking 3.0 Platform Launch", body:"Equity's new digital platform requires cloud-native infrastructure across 7 countries. AWS migration initiative underway.", timeAgo:"1 week ago", tags:["Digital","Cloud","Expansion"], opportunityIncrease:"+42% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"eqp1", title:"Multi-Country Network Fragmentation", body:"7 country operations on separate network contracts. SD-WAN consolidation would simplify management and reduce costs by 30%.", severity:"high" },
      { id:"eqp2", title:"Cloud Migration Without Partner", body:"AWS migration started without a structured partner. Risk of architectural debt without Reddington migration factory guidance.", severity:"high" },
    ],
    contacts: [
      { name:"James Mwangi", title:"CEO", email:"j.mwangi@equitybank.co.ke", linkedin:true, decisionMaker:true },
      { name:"Grace Wachira", title:"CTO", email:"g.wachira@equitybank.co.ke", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco Umbrella SASE", oem:"Cisco", value:"$200K", rationale:"Secure Access Service Edge across 7 countries. Zero-trust security posture for EazzyBanking 3.0 without the complexity of a multi-vendor stack." },
      { product:"Cisco Meraki SD-WAN (Pan-African)", oem:"Cisco", value:"$120K", rationale:"Network simplification and zero-touch provisioning across 7 country operations. Centralised dashboard reduces IT overhead significantly." },
    ],
    whitespaces: [
      { id:"eqws1", title:"Cisco Umbrella SASE — EazzyBanking 3.0 Zero-Trust Security", summary:"Cloud-delivered zero-trust security for EazzyBanking 3.0 across 7 countries. Umbrella secures cloud and internet access without the complexity of on-prem firewall sprawl.", status:"Act Now", tags:["SASE","Zero Trust","Cloud"], activeSignals:3, committeeMembers:4, initiatives:2, products:1 },
      { id:"eqws2", title:"Cisco Meraki SD-WAN — 7-Country Network Consolidation", summary:"Replace 7 separate country WAN contracts with Cisco Meraki SD-WAN. Centralised cloud management, zero-touch provisioning, and 30% cost reduction across the East African footprint.", status:"Act Now", tags:["SD-WAN","Meraki","Pan-African"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"eqws3", title:"Duo + ISE — EazzyBanking Zero-Trust Identity", summary:"Zero-trust MFA and network access control for EazzyBanking 3.0 platform engineers and 9,500 employees. ISE segments the network protecting the banking core from internal threats.", status:"Nurture", tags:["Zero Trust","MFA","Identity"], activeSignals:2, committeeMembers:3, initiatives:1, products:2 },
      { id:"eqws4", title:"AppDynamics — EazzyBanking 3.0 Performance Monitoring", summary:"Application performance monitoring for EazzyBanking 3.0 serving 19M customers. Correlates cloud workload performance on AWS to end-user banking experience in real time.", status:"Nurture", tags:["APM","Digital","Observability"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
      { id:"eqws5", title:"ThousandEyes — AWS Cloud Path Intelligence", summary:"Internet and cloud path visibility for EazzyBanking 3.0 AWS workloads across East Africa. Identifies ISP degradation and AWS region issues before 19M customers are affected.", status:"Monitor", tags:["Observability","Cloud","Intelligence"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Palo Alto Networks", position:"Moderate", products:["Prisma SASE","Cortex XDR"], threat:"Medium", winRate:63, notes:"Palo Alto competing on cloud security. Cisco Umbrella wins on ease of deployment and Reddington's East African presence and pricing advantage." },
      { name:"Fortinet", position:"Moderate", products:["FortiGate","FortiSASE"], threat:"Medium", winRate:67, notes:"Fortinet cost-competitive in East Africa. Cisco wins on management simplicity (Meraki dashboard) and cloud-native SASE architecture for EazzyBanking 3.0." },
      { name:"Huawei", position:"Weak", products:["CloudEngine","HiSecEngine"], threat:"Low", winRate:78, notes:"Huawei historically present in East Africa on telco. Limited enterprise banking credentials and geopolitical considerations limit their threat in this specific account." },
    ],
    lastUpdated: "25 min ago",
  },
  {
    id: "mtn-nigeria",
    company: "MTN Nigeria",
    industry: "Telecommunications",
    country: "Nigeria",
    city: "Lagos",
    description: "Nigeria's largest mobile network operator with 86 million subscribers, providing voice, data, digital, and fintech services across Nigeria.",
    employees: "3,800+",
    revenue: "NGN 2.8T Annual Revenue",
    stockTicker: "NGX: MTNN",
    operatesIn: "Nigeria",
    website: "mtnonline.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 83,
    engagementLevel: "High",
    estDealValue: "$490K",
    estDealValueRaw: 490000,
    closeProbability: 77,
    decisionTimelineMin: 45,
    decisionTimelineMax: 60,
    decisionQuarter: "Q3 2026",
    buyingSignals: [
      { id:"mn1", title:"5G Licence Awarded — Infrastructure Buildout", body:"MTN Nigeria awarded 5G licence — greenfield network buildout planned across 6 cities by Q4 2026.", timeAgo:"3 days ago", tags:["5G","Infrastructure","Critical Impact"], opportunityIncrease:"+66% opportunity", category:"expansion" },
      { id:"mn2", title:"MoMo PSB Expansion", body:"MTN's mobile payment service MoMo PSB targeting 20M users. Cloud infrastructure investment required.", timeAgo:"1 week ago", tags:["Fintech","Cloud","Investment"], opportunityIncrease:"+40% opportunity", category:"investment" },
    ],
    painPoints: [
      { id:"mnp1", title:"5G Core Network Architecture", body:"5G buildout requires cloud-native core network (5GC). Cisco Packet Core and AWS cloud infra is the recommended stack.", severity:"critical" },
      { id:"mnp2", title:"MoMo Scalability", body:"20M user target requires 5× current cloud infrastructure capacity with sub-100ms latency for payments.", severity:"high" },
    ],
    contacts: [
      { name:"Karl Toriola", title:"CEO", email:"k.toriola@mtnonline.com", linkedin:true, decisionMaker:true },
      { name:"Adeola Oluwole", title:"CTO", email:"a.oluwole@mtnonline.com", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco 5G Core + SD-WAN (Greenfield)", oem:"Cisco", value:"$320K", rationale:"Cloud-native 5G core for 6-city buildout by Q4 2026. Cisco's telco architecture team dedicated to Nigerian market." },
      { product:"Cisco AppDynamics + Catalyst 5G RAN", oem:"Cisco", value:"$170K", rationale:"Application performance for MoMo PSB and unified RAN management for the 5G rollout across Lagos and Abuja." },
    ],
    whitespaces: [
      { id:"mnws1", title:"Cisco 5G Core + SD-WAN — 6-City Greenfield Buildout", summary:"Cloud-native 5G core (Cisco Packet Core) for greenfield buildout across Lagos, Abuja, and 4 other cities by Q4 2026. Cisco's telco team dedicated to Nigerian 5G market.", status:"Act Now", tags:["5G","Greenfield","Telco Cloud"], activeSignals:4, committeeMembers:5, initiatives:3, products:2 },
      { id:"mnws2", title:"AppDynamics + Catalyst — MoMo PSB Platform", summary:"Application performance monitoring for MoMo PSB targeting 20M users. AppDynamics correlates payment transaction performance to cloud and RAN infrastructure for sub-100ms latency.", status:"Act Now", tags:["APM","Fintech","MoMo"], activeSignals:3, committeeMembers:4, initiatives:2, products:2 },
      { id:"mnws3", title:"ThousandEyes — MoMo Cloud Path Intelligence", summary:"End-to-end internet and cloud visibility for MoMo PSB across Nigeria. ThousandEyes identifies ISP and cloud path degradation before they affect payment availability for 20M users.", status:"Nurture", tags:["Observability","Cloud","Fintech"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"mnws4", title:"Cisco Webex — Enterprise Collaboration", summary:"Enterprise collaboration platform for MTN Nigeria's 3,800+ employees and enterprise business division. Webex Contact Centre for B2B customer service operations.", status:"Monitor", tags:["Collaboration","Webex","UCaaS"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
      { id:"mnws5", title:"Cisco XDR + Secure Firewall — 5G Infrastructure Security", summary:"Security for the 5G core network and MoMo PSB infrastructure. XDR + Secure Firewall provides unified threat detection across cloud, network, and payment infrastructure.", status:"Monitor", tags:["Security","XDR","5G"], activeSignals:1, committeeMembers:2, initiatives:1, products:2 },
    ],
    competitors: [
      { name:"Ericsson", position:"Strong", products:["Radio System","Packet Core","Cloud Manager"], threat:"High", winRate:47, notes:"Ericsson strong on RAN. Cisco wins on packet core innovation, 5G edge compute, and the MoMo platform's observability requirements which Ericsson cannot address." },
      { name:"Nokia", position:"Strong", products:["AirScale","Cloud Packet Core","NetAct"], threat:"High", winRate:48, notes:"Nokia competing on 5G core for Nigerian greenfield. Cisco's cloud-native architecture and enterprise-side integration (AppDynamics for MoMo) is a key differentiator." },
      { name:"Huawei", position:"Moderate", products:["5G Core","CloudEngine","iMaster"], threat:"Medium", winRate:58, notes:"Huawei historically active in Nigeria telecoms. Regulatory concerns around critical national infrastructure and Cisco's enterprise ecosystem give competitive advantage." },
    ],
    lastUpdated: "18 min ago",
  },
  {
    id: "siemens-sa",
    company: "Siemens SA",
    industry: "Manufacturing",
    country: "South Africa",
    city: "Midrand",
    description: "South African subsidiary of Siemens AG, providing technology and engineering solutions across energy, smart infrastructure, digital industries, and mobility.",
    employees: "2,800+",
    revenue: "R8.2B Annual Revenue",
    operatesIn: "Southern Africa",
    website: "siemens.co.za",
    verified: true,
    tier: "Enterprise",
    priority: "B",
    opportunityScore: 69,
    engagementLevel: "Medium",
    estDealValue: "$340K",
    estDealValueRaw: 340000,
    closeProbability: 63,
    decisionTimelineMin: 60,
    decisionTimelineMax: 90,
    decisionQuarter: "Q1 2027",
    buyingSignals: [
      { id:"si1", title:"OT/IT Convergence Programme", body:"Siemens SA manufacturing floor upgrading OT/IT convergence. Legacy industrial switches need replacing across 8 facilities.", timeAgo:"3 weeks ago", tags:["OT/IT","Manufacturing","Infrastructure"], opportunityIncrease:"+45% opportunity", category:"expansion" },
    ],
    painPoints: [
      { id:"sip1", title:"Legacy Industrial Network", body:"OT network across manufacturing floor uses 12-year-old switches. Cisco IE Series (industrial) is the natural replacement with cyber visibility.", severity:"high" },
      { id:"sip2", title:"OT Cyber Visibility Gap", body:"No visibility into operational technology network. Manufacturing downtime from cyber incidents costing R2M+ per incident.", severity:"high" },
    ],
    contacts: [
      { name:"Sarah Müller", title:"Infrastructure Lead", email:"s.muller@siemens.com", linkedin:true, decisionMaker:true },
      { name:"Andre van der Berg", title:"IT Director", email:"a.vandenberg@siemens.com", linkedin:false, decisionMaker:false },
    ],
    recommendations: [
      { product:"Cisco IE Series + Cyber Vision", oem:"Cisco", value:"$340K", rationale:"Industrial networking across 8 facilities + OT cyber visibility. Pairs with existing HPE compute." },
    ],
    whitespaces: [
      { id:"siws1", title:"Cisco IE Series + CyberVision — 8-Facility OT Network", summary:"Replace 12-year-old industrial switches across 8 Siemens SA manufacturing facilities with Cisco IE Series. CyberVision provides passive OT cyber visibility without disrupting operations.", status:"Act Now", tags:["OT/IT","Industrial","Manufacturing"], activeSignals:2, committeeMembers:3, initiatives:2, products:2 },
      { id:"siws2", title:"Cisco XDR + Secure Firewall — Manufacturing Cyber Security", summary:"Extend XDR threat detection from the IT network to the OT environment. Addresses R2M+ per-incident downtime costs from cyber incidents on the manufacturing floor.", status:"Nurture", tags:["Security","XDR","OT"], activeSignals:1, committeeMembers:2, initiatives:1, products:2 },
      { id:"siws3", title:"Cisco Meraki — Office and Warehouse Network Refresh", summary:"Cisco Meraki switching and wireless for Siemens SA offices and warehouse facilities. Cloud management reduces IT overhead for a lean 2,800-person operation.", status:"Monitor", tags:["Meraki","Wireless","Branch"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
      { id:"siws4", title:"ThousandEyes — Application Performance Monitoring", summary:"Monitor performance of Siemens global engineering applications (Teamcenter, NX, MindSphere) across South African facilities. Identifies WAN or cloud path degradation affecting engineers.", status:"Monitor", tags:["APM","Observability","Engineering"], activeSignals:1, committeeMembers:1, initiatives:1, products:1 },
      { id:"siws5", title:"Cisco Webex — Engineering Collaboration Platform", summary:"Cisco Webex for Siemens SA engineering teams collaborating with global Siemens AG. Video conferencing, file sharing, and secure messaging aligned with Siemens global standards.", status:"Monitor", tags:["Collaboration","Webex","Engineering"], activeSignals:1, committeeMembers:1, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Fortinet", position:"Moderate", products:["FortiGate","FortiNAC","FortiOT"], threat:"Medium", winRate:62, notes:"Fortinet has OT security capabilities. Cisco CyberVision's passive monitoring (no agent, no disruption) is a key differentiator for Siemens SA's operational environments." },
      { name:"Palo Alto Networks", position:"Weak", products:["Cortex XDR","Industrial OT Security"], threat:"Low", winRate:74, notes:"Palo Alto limited in industrial networking hardware. Cisco IE Series is purpose-built for harsh manufacturing environments — no realistic Palo Alto competition on networking." },
      { name:"HPE Aruba", position:"Moderate", products:["ClearPass","Aruba Switches","EdgeConnect"], threat:"Medium", winRate:65, notes:"Aruba has enterprise switching presence. Cisco IE Series' industrial certifications (ATEX, IP67) and CyberVision integration are not matched by Aruba's enterprise portfolio." },
    ],
    lastUpdated: "30 min ago",
  },
  {
    id: "anglo-american",
    company: "Anglo American",
    industry: "Mining",
    country: "South Africa",
    city: "Johannesburg",
    description: "One of the world's largest mining companies with operations in diamonds, copper, platinum, iron ore, and nickel across 5 continents.",
    employees: "60,000+",
    revenue: "$28.9B Annual Revenue",
    stockTicker: "LSE: AAL",
    operatesIn: "30+ Countries",
    website: "angloamerican.com",
    verified: true,
    tier: "Enterprise",
    priority: "A",
    opportunityScore: 76,
    engagementLevel: "Medium",
    estDealValue: "$680K",
    estDealValueRaw: 680000,
    closeProbability: 68,
    decisionTimelineMin: 60,
    decisionTimelineMax: 90,
    decisionQuarter: "Q4 2026",
    buyingSignals: [
      { id:"aa1", title:"Digital Mining Initiative", body:"Anglo American's FutureSmart Mining™ programme requires IoT, edge compute, and private 5G at remote mine sites.", timeAgo:"2 weeks ago", tags:["Digital","Edge","IoT","Strategic"], opportunityIncrease:"+52% opportunity", category:"investment" },
      { id:"aa2", title:"OT Security Regulatory Pressure", body:"Mining sector OT security requirements tightening post-2025 incidents in Australia. Anglo American proactively reviewing posture.", timeAgo:"1 month ago", tags:["Security","Compliance","OT"], opportunityIncrease:"+38% opportunity", category:"compliance" },
    ],
    painPoints: [
      { id:"aap1", title:"Remote Mine Site Connectivity", body:"30+ remote mine sites with poor connectivity and no edge compute. Operations depend on satellite with high latency.", severity:"high" },
      { id:"aap2", title:"OT/IT Security Convergence", body:"Separate OT and IT security teams with no unified visibility. Cisco Cyber Vision + XDR addresses both networks.", severity:"high" },
    ],
    contacts: [
      { name:"Duncan Wanblad", title:"CEO", email:"d.wanblad@angloamerican.com", linkedin:true, decisionMaker:true },
      { name:"Thabo Molekoa", title:"CTO", email:"t.molekoa@angloamerican.com", linkedin:true, decisionMaker:true },
    ],
    recommendations: [
      { product:"Cisco IE Series + Cyber Vision (Remote Sites)", oem:"Cisco", value:"$380K", rationale:"Industrial networking and OT cyber visibility across 30 mine sites. Cisco Cyber Vision surfaces threats across OT/IT without agents." },
      { product:"Cisco ThousandEyes + Private 5G (Mine Site Connectivity)", oem:"Cisco", value:"$300K", rationale:"Network intelligence and private 5G connectivity for FutureSmart Mining IoT analytics at remote sites — eliminating satellite latency." },
    ],
    whitespaces: [
      { id:"aaws1", title:"Cisco IE Series + CyberVision — 30+ Remote Mine Site OT Network", summary:"Industrial networking and passive OT cyber visibility across 30+ Anglo American mine sites globally. CyberVision surfaces threats across OT/IT without agents or operational disruption.", status:"Act Now", tags:["OT/IT","Mining","Industrial"], activeSignals:3, committeeMembers:5, initiatives:3, products:2 },
      { id:"aaws2", title:"ThousandEyes + Cisco Private 5G — Mine Site Connectivity", summary:"Replace satellite latency with Cisco Private 5G at remote mine sites. ThousandEyes provides network intelligence for FutureSmart Mining IoT analytics — eliminating high-latency satellite dependency.", status:"Act Now", tags:["Private 5G","Edge","Connectivity"], activeSignals:2, committeeMembers:4, initiatives:2, products:2 },
      { id:"aaws3", title:"Cisco XDR — OT/IT Security Convergence", summary:"Unify separate OT and IT security operations with Cisco XDR. Correlates threats across both networks and provides joint incident response for 60,000-person global operations.", status:"Nurture", tags:["XDR","Security","OT/IT"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"aaws4", title:"Cisco Meraki SD-WAN — Remote Mine Site WAN", summary:"Replace satellite-dependent WAN at mine sites with Cisco Meraki SD-WAN. Centralised cloud management across 30+ locations in 5 continents. Reduces WAN cost 40% vs satellite.", status:"Nurture", tags:["SD-WAN","Meraki","Remote Sites"], activeSignals:2, committeeMembers:3, initiatives:1, products:1 },
      { id:"aaws5", title:"AppDynamics — FutureSmart Mining Application Performance", summary:"Application performance monitoring for Anglo American's FutureSmart Mining™ IoT and analytics workloads. Correlates mine sensor data pipeline performance to operational efficiency KPIs.", status:"Monitor", tags:["APM","Mining","IoT"], activeSignals:1, committeeMembers:2, initiatives:1, products:1 },
    ],
    competitors: [
      { name:"Fortinet", position:"Moderate", products:["FortiGate OT","FortiNAC","FortiSIEM"], threat:"Medium", winRate:65, notes:"Fortinet has OT security capabilities and mining sector references. Cisco IE Series' industrial hardware certifications and CyberVision's passive monitoring win on operational environments." },
      { name:"Palo Alto Networks", position:"Weak", products:["Cortex XDR","Industrial Security"], threat:"Low", winRate:72, notes:"Palo Alto limited on industrial networking hardware. Cisco IE Series + CyberVision is purpose-built for remote harsh environments — no realistic Palo Alto alternative on the hardware layer." },
      { name:"Ericsson", position:"Moderate", products:["Industry Connect","Private 5G","LPWA"], threat:"Medium", winRate:60, notes:"Ericsson Industry Connect competing on private 5G for mining. Cisco Private 5G wins on enterprise network integration with existing Catalyst infrastructure and Intersight management." },
    ],
    lastUpdated: "35 min ago",
  },
];

export const ACCOUNT_MAP = new Map<string, AccountIntelligence>(
  ACCOUNTS.map(a => [a.company.toLowerCase(), a])
);

export function findAccount(name: string): AccountIntelligence | undefined {
  return ACCOUNT_MAP.get(name.toLowerCase()) ??
    ACCOUNTS.find(a => a.company.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(a.company.toLowerCase()));
}

export default ACCOUNTS;
