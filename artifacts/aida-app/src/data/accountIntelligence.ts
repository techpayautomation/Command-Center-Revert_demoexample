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
      { product:"Cisco SD-WAN + Umbrella", oem:"Cisco", value:"$340K", rationale:"Replace MPLS across 900+ branches. Umbrella adds cloud-delivered security aligned with SARB requirements." },
      { product:"AWS Migration Accelerator", oem:"AWS", value:"$210K", rationale:"Hybrid cloud foundation for digital banking workloads. AWS MAP program available through Reddington." },
      { product:"HPE GreenLake Flex", oem:"HPE", value:"$100K", rationale:"On-demand compute expansion without capex. Addresses immediate data centre capacity constraints." },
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
      { product:"AWS Outposts (Telco Edge)", oem:"AWS", value:"$420K", rationale:"Edge compute for 5G at tower locations. AWS Outposts on Rack with Vodacom's existing AWS relationship." },
      { product:"Cisco Network Services Orchestrator", oem:"Cisco", value:"$300K", rationale:"Network virtualisation and automation for 5G core. Replaces legacy OSS tooling." },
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
      { product:"HPE SimpliVity HCI", oem:"HPE", value:"$230K", rationale:"Hyper-converged for M-Pesa DR. Meets 99.999% SLA with synchronous replication." },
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
      { product:"AWS FSI Cloud Stack + Migration Factory", oem:"AWS", value:"$560K", rationale:"Pan-African cloud foundation. Reddington migration factory + AWS MAP program delivers speed and cost certainty." },
      { product:"Cisco SD-WAN (Pan-African)", oem:"Cisco", value:"$330K", rationale:"WAN modernisation across 20 countries. Cisco's existing presence in EMEA accelerates deployment." },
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
      { product:"Cisco Webex + Meraki MDM", oem:"Cisco", value:"$185K", rationale:"Pan-African UCaaS replacement. Single contract, single vendor, 17-country deployment." },
      { product:"AWS FinTech Cloud Stack", oem:"AWS", value:"$305K", rationale:"Elastic infrastructure for MoMo platform. AWS Pay-per-use eliminates over-provisioning." },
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
      { product:"AWS Migration Accelerator + MAP", oem:"AWS", value:"$620K", rationale:"Structured migration factory for 2,400 workloads. AWS MAP funding available through Reddington." },
      { product:"Cisco Meraki SD-WAN (Branch)", oem:"Cisco", value:"$195K", rationale:"Zero-touch branch refresh. Meraki completes the Catalyst core investment." },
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
      { product:"Cisco XDR + Secure Firewall", oem:"Cisco", value:"$275K", rationale:"Unified threat detection across AWS and on-prem. FSCA compliance by Q4 2026." },
      { product:"AWS Enterprise Support + Well-Architected", oem:"AWS", value:"$90K", rationale:"Support tier upgrade + Well-Architected Review. Low-friction upsell bundled with Reddington expertise." },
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
      { product:"Cisco Catalyst 8000 Edge (ISR Refresh)", oem:"Cisco", value:"$260K", rationale:"EoL forcing function with Q3 deadline. David Park has been briefed — executive sign-off needed." },
      { product:"AWS Outposts (Telco Edge)", oem:"AWS", value:"$520K", rationale:"5G edge compute across 150 locations. Strategic multi-year programme opportunity." },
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
      { product:"Cisco SD-WAN + Security", oem:"Cisco", value:"$480K", rationale:"Replace MPLS across NAB's national network. Zero-trust SD-WAN with Umbrella for branch security." },
      { product:"HPE GreenLake 600-Core Expansion", oem:"HPE", value:"$310K", rationale:"Proposal already submitted. Deal Reg active — accelerate executive sign-off." },
      { product:"AWS Cloud Burst", oem:"AWS", value:"$100K", rationale:"Cloud bursting for peak banking loads. Complements GreenLake expansion." },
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
      { product:"AWS Migration Factory", oem:"AWS", value:"$200K", rationale:"Structured migration for EazzyBanking 3.0. Reddington factory approach + AWS MAP funding." },
      { product:"Cisco Meraki SD-WAN", oem:"Cisco", value:"$120K", rationale:"Pan-African network simplification across 7 countries." },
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
      { product:"Cisco 5G Core + SD-WAN", oem:"Cisco", value:"$320K", rationale:"5G network core for greenfield buildout. Cisco's telco-focused architecture team available." },
      { product:"AWS Telco Cloud Stack", oem:"AWS", value:"$170K", rationale:"Cloud-native 5G functions and MoMo PSB infrastructure." },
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
      { product:"Cisco IE + Cyber Vision (Remote Sites)", oem:"Cisco", value:"$380K", rationale:"OT networking + visibility at 30 mine sites. Private LTE/5G integration available." },
      { product:"AWS Outposts (Edge Compute)", oem:"AWS", value:"$300K", rationale:"Edge compute at remote sites for FutureSmart Mining IoT analytics." },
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
