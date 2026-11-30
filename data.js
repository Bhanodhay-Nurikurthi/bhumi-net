/**
 * BHUMI-NET Prototype Synthetic Dataset
 * Authentic Indian Land Governance Data (Simulated for Hackathon Demonstrations)
 */

const BHUMI_DATA = {
  // National Summary KPIs
  nationalStats: {
    totalLandHa: "3.28 Cr Ha",
    totalLandHaNum: 32800000,
    digitizedPct: 94.2,
    totalDisputes: 18245,
    vulnerableLandPct: 12.4,
    cadastralAccuracyPct: 98.6,
    activePolicies: 42,
    svamitvaDronesCompleted: 3120,
    totalParcelsRegistered: "14.8 Cr",
    revenueOfficesLinked: 734
  },

  // State-wise Land Records & Statistics
  statesData: [
    { state: "Andhra Pradesh", landArea: "162,968 km²", digitized: 96, disputes: 2431, parcels: "1.42 Cr", highRiskPct: 11.2, topIssue: "Boundary Mismatch" },
    { state: "Telangana", landArea: "112,077 km²", digitized: 94, disputes: 1842, parcels: "98.5 L", highRiskPct: 9.8, topIssue: "Inheritance / Succession" },
    { state: "Karnataka", landArea: "191,791 km²", digitized: 92, disputes: 3221, parcels: "1.65 Cr", highRiskPct: 14.5, topIssue: "Cadastral Map Overlap" },
    { state: "Tamil Nadu", landArea: "130,058 km²", digitized: 97, disputes: 2110, parcels: "1.38 Cr", highRiskPct: 8.6, topIssue: "Encroachment on Waterbodies" },
    { state: "Maharashtra", landArea: "307,713 km²", digitized: 95, disputes: 4105, parcels: "2.85 Cr", highRiskPct: 13.1, topIssue: "Ownership Title Ambiguity" },
    { state: "Uttar Pradesh", landArea: "240,928 km²", digitized: 91, disputes: 5620, parcels: "3.10 Cr", highRiskPct: 16.8, topIssue: "Unsurveyed Abadi Land" },
    { state: "Rajasthan", landArea: "342,239 km²", digitized: 89, disputes: 2980, parcels: "1.52 Cr", highRiskPct: 15.2, topIssue: "Common Grazing Land Disputes" },
    { state: "Gujarat", landArea: "196,024 km²", digitized: 96, disputes: 1930, parcels: "1.44 Cr", highRiskPct: 10.4, topIssue: "Industrial Corridor Zoning" }
  ],

  // Detailed Land Records (Realistic Synthetic Records)
  landRecords: [
    {
      surveyNumber: "123/4A",
      village: "Kondapalli",
      subDistrict: "Ibrahimpatnam",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 2.45,
      areaSqMtr: 9914.8,
      landType: "Agricultural",
      soilType: "Black Cotton Soil",
      irrigation: "Canal Irrigated (Krishna Delta)",
      ownerNameMasked: "V. R███████ R██",
      aadhaarLinked: true,
      recordStatus: "Digitized & Verified",
      statusColor: "emerald",
      disputeFlag: false,
      lastUpdated: "2026-08-12",
      mutationId: "MUT-AP-2026-88912",
      khataNumber: "KH-4021",
      marketValuePerAcre: "₹ 38,50,000",
      totalValuation: "₹ 94,32,500",
      climateRisk: "Medium",
      waterRisk: "Low",
      encroachmentAlert: false,
      roadProximityMeters: 350,
      coordinates: [16.6186, 80.5365]
    },
    {
      surveyNumber: "45/2B",
      village: "Gannavaram",
      subDistrict: "Gannavaram",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 1.80,
      areaSqMtr: 7284.3,
      landType: "Agricultural (Peri-Urban)",
      soilType: "Alluvial Soil",
      irrigation: "Borewell",
      ownerNameMasked: "K. S██████ N████",
      aadhaarLinked: true,
      recordStatus: "Dispute Flagged (Boundary)",
      statusColor: "amber",
      disputeFlag: true,
      lastUpdated: "2026-07-24",
      mutationId: "MUT-AP-2025-10442",
      khataNumber: "KH-1189",
      marketValuePerAcre: "₹ 82,00,000",
      totalValuation: "₹ 1,47,60,000",
      climateRisk: "High (Flood Zone)",
      waterRisk: "High",
      encroachmentAlert: true,
      roadProximityMeters: 120,
      coordinates: [16.5412, 80.8035]
    },
    {
      surveyNumber: "89/1C",
      village: "Narsingi",
      subDistrict: "Gandipet",
      district: "Rangareddy",
      state: "Telangana",
      areaAcres: 4.12,
      areaSqMtr: 16673.2,
      landType: "Commercial / Mixed Use",
      soilType: "Red Gravelly",
      irrigation: "Rainfed",
      ownerNameMasked: "M. A████ K███",
      aadhaarLinked: true,
      recordStatus: "Digitized & Verified",
      statusColor: "emerald",
      disputeFlag: false,
      lastUpdated: "2026-08-01",
      mutationId: "MUT-TS-2026-55109",
      khataNumber: "KH-9042",
      marketValuePerAcre: "₹ 2,10,00,000",
      totalValuation: "₹ 8,65,20,000",
      climateRisk: "Low",
      waterRisk: "Low",
      encroachmentAlert: false,
      roadProximityMeters: 45,
      coordinates: [17.3826, 78.3541]
    },
    {
      surveyNumber: "210/3",
      village: "Devanahalli",
      subDistrict: "Devanahalli",
      district: "Bengaluru Rural",
      state: "Karnataka",
      areaAcres: 5.60,
      areaSqMtr: 22662.4,
      landType: "Industrial Corridor Zone",
      soilType: "Red Loamy",
      irrigation: "Treated Recycled",
      ownerNameMasked: "B. G█████ G████",
      aadhaarLinked: true,
      recordStatus: "Pending Cadastral Re-survey",
      statusColor: "blue",
      disputeFlag: false,
      lastUpdated: "2026-06-15",
      mutationId: "MUT-KA-2026-31902",
      khataNumber: "KH-3310",
      marketValuePerAcre: "₹ 1,75,00,000",
      totalValuation: "₹ 9,80,00,000",
      climateRisk: "Low",
      waterRisk: "Medium",
      encroachmentAlert: false,
      roadProximityMeters: 80,
      coordinates: [13.2483, 77.7126]
    },
    {
      surveyNumber: "78/5D",
      village: "Sriperumbudur",
      subDistrict: "Sriperumbudur",
      district: "Kanchipuram",
      state: "Tamil Nadu",
      areaAcres: 3.25,
      areaSqMtr: 13152.3,
      landType: "Industrial / Commercial",
      soilType: "Clayey Loam",
      irrigation: "Borewell",
      ownerNameMasked: "S. T████████ S████",
      aadhaarLinked: true,
      recordStatus: "Digitized & Verified",
      statusColor: "emerald",
      disputeFlag: false,
      lastUpdated: "2026-07-30",
      mutationId: "MUT-TN-2026-77341",
      khataNumber: "KH-6120",
      marketValuePerAcre: "₹ 1,40,00,000",
      totalValuation: "₹ 4,55,00,000",
      climateRisk: "Medium (Waterlogging)",
      waterRisk: "Medium",
      encroachmentAlert: false,
      roadProximityMeters: 190,
      coordinates: [12.9675, 79.9441]
    },
    {
      surveyNumber: "112/1A",
      village: "Hinjawadi",
      subDistrict: "Mulshi",
      district: "Pune",
      state: "Maharashtra",
      areaAcres: 2.10,
      areaSqMtr: 8498.4,
      landType: "Commercial IT Park Zone",
      soilType: "Black Deccan Basalt",
      irrigation: "Municipal Supply",
      ownerNameMasked: "P. V█████ P████",
      aadhaarLinked: true,
      recordStatus: "Digitized & Verified",
      statusColor: "emerald",
      disputeFlag: false,
      lastUpdated: "2026-08-18",
      mutationId: "MUT-MH-2026-90412",
      khataNumber: "KH-8841",
      marketValuePerAcre: "₹ 3,50,00,000",
      totalValuation: "₹ 7,35,00,000",
      climateRisk: "Low",
      waterRisk: "Low",
      encroachmentAlert: false,
      roadProximityMeters: 30,
      coordinates: [18.5913, 73.7389]
    },
    {
      surveyNumber: "304/6",
      village: "Bari Brahmana",
      subDistrict: "Samba",
      district: "Samba",
      state: "Jammu and Kashmir",
      areaAcres: 1.40,
      areaSqMtr: 5665.6,
      landType: "Agricultural",
      soilType: "Alluvial Sandy",
      irrigation: "Canal",
      ownerNameMasked: "R. S████ S████",
      aadhaarLinked: true,
      recordStatus: "Digitized & Verified",
      statusColor: "emerald",
      disputeFlag: false,
      lastUpdated: "2026-05-10",
      mutationId: "MUT-JK-2026-11002",
      khataNumber: "KH-2091",
      marketValuePerAcre: "₹ 25,00,000",
      totalValuation: "₹ 35,00,000",
      climateRisk: "High (Erosion Risk)",
      waterRisk: "Medium",
      encroachmentAlert: false,
      roadProximityMeters: 520,
      coordinates: [32.6456, 74.9213]
    },
    {
      surveyNumber: "155/3B",
      village: "Machilipatnam",
      subDistrict: "Machilipatnam",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 6.70,
      areaSqMtr: 27114.1,
      landType: "Wetland / Aquaculture",
      soilType: "Coastal Saline Clay",
      irrigation: "Coastal Estuarine",
      ownerNameMasked: "B. N███████ R██",
      aadhaarLinked: true,
      recordStatus: "Vulnerable Coastal Zone",
      statusColor: "red",
      disputeFlag: true,
      lastUpdated: "2026-08-05",
      mutationId: "MUT-AP-2026-44018",
      khataNumber: "KH-7193",
      marketValuePerAcre: "₹ 22,00,000",
      totalValuation: "₹ 1,47,40,000",
      climateRisk: "Critical (Cyclone & Inundation)",
      waterRisk: "High",
      encroachmentAlert: true,
      roadProximityMeters: 780,
      coordinates: [16.1875, 81.1389]
    }
  ],

  // GIS Parcel Geometries (GeoJSON polygons for interactive Leaflet Map)
  gisParcels: [
    {
      id: "parcel-123-4a",
      surveyNumber: "123/4A",
      village: "Kondapalli",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 2.45,
      landUse: "Agriculture",
      soilType: "Black Cotton Soil",
      waterRisk: "Medium",
      climateRisk: "High",
      nearbyRoadM: 350,
      riskScore: 68,
      status: "Verified",
      satelliteChangeFlag: false,
      coordinates: [
        [16.6180, 80.5350],
        [16.6210, 80.5360],
        [16.6200, 80.5400],
        [16.6170, 80.5380],
        [16.6180, 80.5350]
      ]
    },
    {
      id: "parcel-45-2b",
      surveyNumber: "45/2B",
      village: "Gannavaram",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 1.80,
      landUse: "Agriculture (Peri-Urban)",
      soilType: "Alluvial Soil",
      waterRisk: "High",
      climateRisk: "High",
      nearbyRoadM: 120,
      riskScore: 82,
      status: "Disputed Boundary",
      satelliteChangeFlag: true,
      satelliteChangeNote: "12.6 ha agricultural converted to unauthorized warehouse/built-up (2022-2026)",
      coordinates: [
        [16.5400, 80.8010],
        [16.5435, 80.8020],
        [16.5425, 80.8060],
        [16.5390, 80.8045],
        [16.5400, 80.8010]
      ]
    },
    {
      id: "parcel-89-1c",
      surveyNumber: "89/1C",
      village: "Narsingi",
      district: "Rangareddy",
      state: "Telangana",
      areaAcres: 4.12,
      landUse: "Commercial",
      soilType: "Red Gravelly",
      waterRisk: "Low",
      climateRisk: "Low",
      nearbyRoadM: 45,
      riskScore: 24,
      status: "Verified",
      satelliteChangeFlag: false,
      coordinates: [
        [17.3810, 78.3520],
        [17.3845, 78.3535],
        [17.3838, 78.3570],
        [17.3800, 78.3555],
        [17.3810, 78.3520]
      ]
    },
    {
      id: "parcel-210-3",
      surveyNumber: "210/3",
      village: "Devanahalli",
      district: "Bengaluru Rural",
      state: "Karnataka",
      areaAcres: 5.60,
      landUse: "Industrial",
      soilType: "Red Loamy",
      waterRisk: "Medium",
      climateRisk: "Low",
      nearbyRoadM: 80,
      riskScore: 35,
      status: "Pending Re-survey",
      satelliteChangeFlag: false,
      coordinates: [
        [13.2460, 77.7100],
        [13.2510, 77.7120],
        [13.2495, 77.7160],
        [13.2450, 77.7140],
        [13.2460, 77.7100]
      ]
    },
    {
      id: "parcel-78-5d",
      surveyNumber: "78/5D",
      village: "Sriperumbudur",
      district: "Kanchipuram",
      state: "Tamil Nadu",
      areaAcres: 3.25,
      landUse: "Industrial",
      soilType: "Clayey Loam",
      waterRisk: "Medium",
      climateRisk: "Medium",
      nearbyRoadM: 190,
      riskScore: 42,
      status: "Verified",
      satelliteChangeFlag: false,
      coordinates: [
        [12.9650, 79.9420],
        [12.9690, 79.9435],
        [12.9680, 79.9470],
        [12.9640, 79.9455],
        [12.9650, 79.9420]
      ]
    },
    {
      id: "parcel-155-3b",
      surveyNumber: "155/3B",
      village: "Machilipatnam",
      district: "Krishna",
      state: "Andhra Pradesh",
      areaAcres: 6.70,
      landUse: "Wetland / Coastal",
      soilType: "Saline Coastal Clay",
      waterRisk: "High",
      climateRisk: "Critical",
      nearbyRoadM: 780,
      riskScore: 89,
      status: "Coastal Vulnerability Zone",
      satelliteChangeFlag: true,
      satelliteChangeNote: "Mangrove buffer encroachment detected via Sentinel-2 time series",
      coordinates: [
        [16.1850, 81.1360],
        [16.1900, 81.1375],
        [16.1890, 81.1420],
        [16.1840, 81.1405],
        [16.1850, 81.1360]
      ]
    }
  ],

  // Research Papers & Government Policy Documents Repository
  researchDocuments: [
    {
      id: "DOC-2025-01",
      title: "Impact of Digitized Land Records on Agricultural Credit Access & Title Security in India",
      author: "Dr. K. S. Sharma, NITI Aayog Governance Research",
      year: 2025,
      source: "Policy Whitepaper",
      topic: "Digitization & Agricultural Credit",
      state: "National / Andhra Pradesh",
      landType: "Agricultural",
      researchType: "Government Report",
      relevanceScore: 0.98,
      url: "#",
      abstract: "Comprehensive empirical study analyzing 4.2 million digitized land parcels across Andhra Pradesh and Telangana. Demonstrates that spatial RoR synchronization reduced loan processing duration by 64% while increasing formal institutional credit penetration among smallholder farmers by 28.4%.",
      keyFindings: [
        "Record digitization reduces mortgage encumbrance verification time from 21 days to under 4 hours.",
        "Boundary ambiguity remains the leading trigger for 35% of lingering litigation cases despite digital RoRs.",
        "Drone-based cadastral mapping under SVAMITVA yields 99.1% parcel boundary agreement with ground revenue records."
      ],
      policyTakeaways: "Mandate integration between land registration sub-registrar offices, cadastral GIS portals, and state judicial dispute tracking databases."
    },
    {
      id: "DOC-2024-02",
      title: "Land Dispute Resolution & Cadastral Mapping in India: Institutional Mechanisms & Technological Interventions",
      author: "Prof. Arvind Narain & Ministry of Rural Development Committee",
      year: 2024,
      source: "Government Committee Report",
      topic: "Land Disputes & Resolution",
      state: "Andhra Pradesh / Telangana / Karnataka",
      landType: "All Land Types",
      researchType: "Government Report",
      relevanceScore: 0.96,
      url: "#",
      abstract: "Analyzes root causes behind 1.8+ crore pending land dispute litigations across Indian civil courts. Identifies legacy colonial survey errors, unrecorded oral partitions, and disparate departmental registries as the primary drivers.",
      keyFindings: [
        "Boundary conflicts constitute 35% of total district revenue court backlogs.",
        "Ownership title ambiguities account for 29% of cases, often stemming from delayed succession mutations.",
        "Implementing GIS-enabled pre-litigation conciliation tribunals reduces formal court filings by 42%."
      ],
      policyTakeaways: "Establish village-level digital cadastral review clinics prior to final notification of resurvey boundaries."
    },
    {
      id: "DOC-2023-03",
      title: "High-Resolution Satellite Remote Sensing for Cadastral Verification & Encroachment Monitoring",
      author: "Indian Institute of Remote Sensing (IIRS) & ISRO Collaborators",
      year: 2023,
      source: "Academic Journal of Photogrammetry & Geoinformation",
      topic: "GIS & Satellite Remote Sensing",
      state: "Karnataka / Maharashtra",
      landType: "Peri-Urban & Forest",
      researchType: "Academic Paper",
      relevanceScore: 0.93,
      url: "#",
      abstract: "Presents an automated deep learning framework utilizing Sentinel-2 and high-resolution Cartosat imagery to detect unauthorized land-use conversions and boundary shifts across 12 rapidly urbanizing tehsils.",
      keyFindings: [
        "Convolutional neural networks achieved 94.7% accuracy in distinguishing agricultural conversions to commercial built-up structures.",
        "Early automated change detection prevented an estimated ₹140 Cr worth of illegal encroachment on public tank-bed lands.",
        "Monthly temporal differential analysis enabled revenue inspectors to issue notices within 14 days of initial foundation works."
      ],
      policyTakeaways: "Deploy automated satellite delta-detection pipelines integrated directly into District Collector dashboard workflows."
    },
    {
      id: "DOC-2025-04",
      title: "Climate Vulnerability & Soil Resilience in Smallholder Agricultural Holdings",
      author: "National Institute of Disaster Management (NIDM)",
      year: 2025,
      source: "Policy Brief",
      topic: "Climate Risk & Land Use",
      state: "Andhra Pradesh / Odisha / Tamil Nadu",
      landType: "Agricultural & Coastal",
      researchType: "Policy Brief",
      relevanceScore: 0.91,
      url: "#",
      abstract: "Assesses coastal inundation, soil salinization, and cyclone vulnerability risks across 85 coastal mandals, proposing land-zoning reforms that align cadastral data with climate risk matrices.",
      keyFindings: [
        "12.4% of total cultivated parcels in Krishna and Godavari deltas face severe salinity ingress.",
        "Integrating soil health GIS layers with land revenue registries enables targeted crop insurance subsidy distribution.",
        "Buffer zoning around mangrove eco-corridors prevented severe tidal surges during recent tropical cyclones."
      ],
      policyTakeaways: "Classify coastal cadastral parcels with dynamic climate-risk indices to prevent inappropriate agricultural land diversion."
    },
    {
      id: "DOC-2024-05",
      title: "Women's Land Ownership & Joint Patta Policies: Socio-Economic Impact Assessment",
      author: "Landesa India & Center for Land Governance",
      year: 2024,
      source: "Academic Evaluation Study",
      topic: "Tenancy & Social Equity",
      state: "National",
      landType: "Agricultural & Homestead",
      researchType: "Academic Paper",
      relevanceScore: 0.88,
      url: "#",
      abstract: "Evaluation of 15 states implementing mandatory joint-title (joint patta) registration for government land distribution and housing schemes.",
      keyFindings: [
        "Parcels with verified joint female titling showed 38% lower secondary sale vulnerability under distress.",
        "Household nutrition expenditure increased by 22% when women held legal land title deeds."
      ],
      policyTakeaways: "Provide 50% stamp duty exemptions for registrations where female ownership or joint ownership is recorded."
    },
    {
      id: "DOC-2026-06",
      title: "Blockchain-Anchored Tamper-Evident Audit Trails for Land Mutation Workflows",
      author: "IIT Madras & National Informatics Centre (NIC)",
      year: 2026,
      source: "Technical Whitepaper",
      topic: "Security & Cryptographic Audit",
      state: "National",
      landType: "All Land Types",
      researchType: "Technical Report",
      relevanceScore: 0.95,
      url: "#",
      abstract: "Demonstrates an enterprise cryptographic SHA-256 hash chaining architecture that immutably anchors land record mutation transactions without requiring resource-heavy public proof-of-work blockchains.",
      keyFindings: [
        "Cryptographic state hashing prevents unauthorized back-dating of revenue records by corrupt actors.",
        "Transaction verification takes < 10ms per record lookup with zero storage overhead on existing PostgreSQL databases.",
        "Audit trail transparency boosted citizen trust scores by 81% in pilot district revenue trials."
      ],
      policyTakeaways: "Standardize state-level land record management systems on cryptographic audit hashing with daily anchor publishing."
    }
  ],

  // AI Knowledge Base & RAG FAQ Index for Semantic Matching
  ragKnowledgeBase: [
    {
      queryKeywords: ["causes", "dispute", "andhra", "pradesh", "why", "litigation"],
      question: "What are the major causes of land disputes in Andhra Pradesh?",
      answer: "Based on synthesized state revenue data and NITI Aayog / MoRD research papers (DOC-2025-01, DOC-2024-02), the primary drivers of land disputes in Andhra Pradesh are:\n\n1. **Boundary Ambiguity & Cadastral Overlaps (35%)**: Legacy colonial-era revenue maps often diverge from current ground cultivation boundaries by 1.5 to 4 meters.\n2. **Outdated Record of Rights (RoR) & Title Ambiguity (29%)**: Delays in updating mutation records following inheritance, oral partitions, or unregistered family agreements.\n3. **Peri-Urban Urban Sprawl & Encroachment (18%)**: High land valuation appreciation in Krishna, Guntur, and Visakhapatnam corridors creating incentives for speculative encroachment.\n4. **Data Mismatch Across Departments (12%)**: Desynchronization between Revenue (Webland), Registration (CARD), and Forest/Waqf/Endowments boundaries.\n5. **Coastal & Inundation Vulnerability (6%)**: Disputed shrimp farming vs. agricultural zoning along coastal mandals.\n\n### Recommended Policy Interventions:\n• **High-Precision Drone Resurvey (YSR Jagananna / SVAMITVA)**: Establish geo-referenced digital boundary stone markers.\n• **Automated Inter-Departmental Sync**: Instant webhook synchronization between Sub-Registrar deed registrations and Revenue RoR.\n• **Pre-Litigation Fast-Track Conciliation Tribunals**: Village-level digital cadastral review clinics reducing civil court backlogs by up to 42%.\n• **Automated Satellite Delta Detection**: Monthly Sentinel-2 temporal scans to detect unauthorized built-up conversions.",
      citedSources: ["DOC-2025-01", "DOC-2024-02", "DOC-2023-03"]
    },
    {
      queryKeywords: ["reduce", "boundary", "drone", "survey", "svamitva", "policies"],
      question: "What policies can reduce boundary disputes?",
      answer: "According to research findings in DOC-2024-02 and DOC-2023-03, drone-based large-scale cadastral mapping (LSM) at 1:500 scale with 5cm ground resolution delivers substantial governance improvements:\n\n1. **99.1% Ground Agreement**: Eliminates reliance on error-prone traditional physical chain surveys.\n2. **Definitive Ground Truth with Feature Coding**: Every parcel corner is anchored with Differential Global Positioning System (DGPS) control points.\n3. **Public Gram Sabha Validation**: Orthorectified images are exhibited in the village community hall for transparent stakeholder consensus prior to legal notification.\n4. **32% Accelerated Resolution**: Resolves lingering boundary conflicts by presenting indisputable high-resolution imagery.",
      citedSources: ["DOC-2024-02", "DOC-2023-03", "DOC-2025-01"]
    },
    {
      queryKeywords: ["krishna", "climate", "risk", "soil", "vulnerability", "salinity"],
      question: "Recommend policy interventions for Krishna district climate-vulnerable parcels",
      answer: "Analysis of GIS climate risk layers and NIDM Report DOC-2025-04 indicates that Krishna District has 11.2% high-risk land parcels vulnerable to storm surges, flood inundation, and soil salinization:\n\n1. **Mandatory Climate Vulnerability Tagging**: Integrate flood zone and soil salinity indices directly into the digital Patta passbook.\n2. **Mangrove & Drainage Buffer Zone Enforcement**: Restrict non-agricultural commercial conversion within 500m of tidal drainage canals.\n3. **Crop Diversification Incentive Engine**: Offer subsidised saline-tolerant seeds (CSR-36, CSR-43) for parcels flagged with high soil EC values.\n4. **Automated Satellite Change Monitoring**: Flag unauthorized conversion of agricultural land to aquaculture ponds.",
      citedSources: ["DOC-2025-04", "DOC-2023-03"]
    },
    {
      queryKeywords: ["blockchain", "tamper", "audit", "security", "integrity", "hash"],
      question: "How does the cryptographic audit trail ensure land record integrity?",
      answer: "As detailed in Technical Whitepaper DOC-2026-06, BHUMI-NET employs an SHA-256 cryptographic hash chain architecture:\n\n1. **Deterministic State Hashing**: Every mutation, survey update, or ownership modification hashes the current record state alongside the previous transaction's hash (`PrevHash` + `CurrentData` → `CurrentHash`).\n2. **Tamper-Evident Detection**: If any malicious insider alters a historical record in the database, the cryptographic hash chain breaks instantly across all subsequent records.\n3. **Zero Overhead & Full Transparency**: Provides complete immutability and instant auditability without requiring costly blockchain cryptocurrency gas fees.",
      citedSources: ["DOC-2026-06", "DOC-2025-01"]
    }
  ],

  // Policy Innovation Lab Scenarios & Dynamic Predictor Engine
  policyScenarios: [
    {
      id: "SCN-001",
      district: "Krishna",
      state: "Andhra Pradesh",
      problem: "High boundary dispute rate and peri-urban land conversion in Krishna District",
      selectedInterventions: ["digitize_remaining", "update_cadastral", "increase_verification", "fast_track_tribunal"],
      impact: {
        disputeReductionPct: 24,
        processingTimeDropPct: 38,
        recordErrorsDropPct: 31,
        estimatedCostCr: 14.8,
        timelineMonths: 16,
        beneficiaryFamilies: "1.85 Lakh Farmers",
        priority: "HIGH",
        roiScore: "4.8 / 5.0"
      }
    },
    {
      id: "SCN-002",
      district: "Rangareddy",
      state: "Telangana",
      problem: "Urban corridor boundary overlap and commercial encroachment along Outer Ring Road",
      selectedInterventions: ["update_cadastral", "satellite_anomaly_ai", "inter_dept_sync"],
      impact: {
        disputeReductionPct: 19,
        processingTimeDropPct: 42,
        recordErrorsDropPct: 28,
        estimatedCostCr: 9.5,
        timelineMonths: 12,
        beneficiaryFamilies: "82,000 Property Owners",
        priority: "HIGH",
        roiScore: "4.6 / 5.0"
      }
    },
    {
      id: "SCN-003",
      district: "Bengaluru Rural",
      state: "Karnataka",
      problem: "Industrial corridor expansion conflicting with traditional agricultural holdings",
      selectedInterventions: ["digitize_remaining", "update_cadastral", "climate_zoning"],
      impact: {
        disputeReductionPct: 16,
        processingTimeDropPct: 28,
        recordErrorsDropPct: 22,
        estimatedCostCr: 11.2,
        timelineMonths: 14,
        beneficiaryFamilies: "64,000 Landholders",
        priority: "MEDIUM",
        roiScore: "4.2 / 5.0"
      }
    }
  ],

  // Land Dispute Analytics Data
  disputeAnalytics: {
    categories: [
      { name: "Boundary Mismatch & Overlap", percentage: 35, count: 6385, color: "#ef4444" },
      { name: "Ownership & Title Ambiguity", percentage: 29, count: 5291, color: "#f97316" },
      { name: "Inheritance & Unrecorded Succession", percentage: 18, count: 3284, color: "#eab308" },
      { name: "Registration & Valuation Errors", percentage: 12, count: 2189, color: "#3b82f6" },
      { name: "Public Land & Encroachment", percentage: 6, count: 1096, color: "#8b5cf6" }
    ],
    yearlyTrend: [
      { year: "2022", disputes: 18500, resolved: 8200 },
      { year: "2023", disputes: 17900, resolved: 10400 },
      { year: "2024", disputes: 16400, resolved: 12800 },
      { year: "2025", disputes: 15100, resolved: 14600 },
      { year: "2026 (YTD)", disputes: 13800, resolved: 16100 }
    ],
    districtRiskMatrix: {
      district: "Krishna",
      state: "Andhra Pradesh",
      ownershipRiskPct: 72,
      boundaryRiskPct: 51,
      climateRiskPct: 81,
      encroachmentRiskPct: 63,
      overallStatus: "High Risk",
      overallColor: "red",
      recommendedActions: [
        "Conduct urgent drone cadastral verification across 18 high-conflict mandals",
        "Update legacy colonial survey maps with RTK-DGPS coordinates",
        "Prioritize field survey for 42 disputed parcels in Gannavaram tehsil",
        "Cross-check high-resolution satellite imagery against Webland RoR registry"
      ]
    }
  },

  // Satellite Remote Sensing & Land Use Change Detection
  satelliteAnalysis: {
    location: "Gannavaram - Vijayawada Urban Growth Fringe",
    district: "Krishna, Andhra Pradesh",
    timeframe: "2022 vs 2026",
    detectedChangeHectares: 12.6,
    changeType: "Agricultural Land → Commercial Built-Up & Warehousing",
    surveyNumbersImpacted: ["45/2B", "45/2C", "46/1A", "46/1B"],
    legalStatus: "Unpermitted Non-Agricultural Conversion (Under Section 3 NALA Act)",
    confidenceScore: 96.4,
    satelliteSensor: "Sentinel-2 Multi-Spectral + Cartosat-3 Optical (0.28m)",
    metrics: {
      year2022: { agricultureHa: 84.2, builtUpHa: 8.6, waterBodiesHa: 4.2, barrenHa: 3.0 },
      year2026: { agricultureHa: 71.6, builtUpHa: 21.2, waterBodiesHa: 3.8, barrenHa: 3.4 }
    }
  },

  // Cryptographic Tamper-Evident Audit Trail (SHA-256 Chained Transactions)
  auditLogs: [
    {
      id: "LOG-1008",
      txId: "TX-2026-001238",
      timestamp: "2026-08-28 16:45:12",
      user: "Officer V. Ramanathan (Revenue Divisional Officer)",
      role: "Government Officer",
      action: "Committed Policy Directive SCN-001: Krishna District Cadastral Resurvey",
      recordId: "DIST-KRISHNA-POL-2026",
      previousHash: "8af3e0c4a921d782fae93012984b662d",
      currentHash: "b82de7fa1094cd918342ea7890bc1298",
      status: "Integrity Verified",
      verified: true
    },
    {
      id: "LOG-1007",
      txId: "TX-2026-001237",
      timestamp: "2026-08-28 14:12:05",
      user: "Officer S. Meenakshi (Tahsildar)",
      role: "Government Officer",
      action: "Updated Cadastral Survey Boundary for Survey No 123/4A",
      recordId: "123/4A",
      previousHash: "4c71a938fe20183bda491029c78201ea",
      currentHash: "8af3e0c4a921d782fae93012984b662d",
      status: "Integrity Verified",
      verified: true
    },
    {
      id: "LOG-1006",
      txId: "TX-2026-001236",
      timestamp: "2026-08-27 11:30:40",
      user: "Officer B. Chandrasekhar (Sub-Registrar)",
      role: "Government Officer",
      action: "Verified & Approved Succession Mutation MUT-AP-2026-88912",
      recordId: "123/4A",
      previousHash: "11e92d80bc94716a839201fecda91048",
      currentHash: "4c71a938fe20183bda491029c78201ea",
      status: "Integrity Verified",
      verified: true
    },
    {
      id: "LOG-1005",
      txId: "TX-2026-001235",
      timestamp: "2026-08-26 15:20:18",
      user: "System Automated Sentinel AI",
      role: "Automated Service",
      action: "Detected GIS Anomaly: 12.6 ha unauthorized built-up expansion on Survey 45/2B",
      recordId: "45/2B",
      previousHash: "099a41bd730248c8e192047812bc6910",
      currentHash: "11e92d80bc94716a839201fecda91048",
      status: "Integrity Verified",
      verified: true
    },
    {
      id: "LOG-1004",
      txId: "TX-2026-001234",
      timestamp: "2026-08-25 09:14:55",
      user: "Researcher Dr. K. S. Sharma",
      role: "Researcher",
      action: "Executed RAG Policy Query on Krishna District Agricultural Dispute Causes",
      recordId: "QUERY-RAG-2026-904",
      previousHash: "f7281048bcda8192037194601837bc90",
      currentHash: "099a41bd730248c8e192047812bc6910",
      status: "Integrity Verified",
      verified: true
    }
  ],

  // Citizen Grievances Sample Dataset
  citizenGrievances: [
    {
      token: "GRV-2026-9901",
      surveyNumber: "45/2B",
      district: "Krishna",
      state: "Andhra Pradesh",
      issueType: "Boundary Mismatch",
      description: "Adjacent warehouse construction encroaching 15 feet over legal boundary stone line established during 2021 survey.",
      submittedDate: "2026-08-20",
      status: "Under Field Inspection by Tahsildar",
      statusColor: "amber"
    },
    {
      token: "GRV-2026-9844",
      surveyNumber: "123/4A",
      district: "Krishna",
      state: "Andhra Pradesh",
      issueType: "Record Error in Patta",
      description: "Correction of surname spelling in digital Record of Rights from legacy manual pahani.",
      submittedDate: "2026-08-10",
      status: "Resolved & Digitally Updated",
      statusColor: "emerald"
    }
  ]
};

// Export to window for browser context
if (typeof window !== 'undefined') {
  window.BHUMI_DATA = BHUMI_DATA;
}
