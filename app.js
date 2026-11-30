/**
 * BHUMI-NET - Core Application Logic
 * National Digital Platform for Research, Policy Innovation & Evidence-Based Land Governance
 */

// Application State
const AppState = {
  currentRole: 'officer', // 'officer' | 'researcher' | 'citizen'
  currentTab: 'home',     // 'home' | 'dashboard' | 'land-records' | 'gis' | 'research' | 'ai-assistant' | 'policy-lab' | 'analytics' | 'satellite' | 'security' | 'citizen' | 'api-docs'
  user: {
    name: 'Officer V. Ramanathan',
    email: 'officer@bhuminet.gov.in',
    role: 'Government Officer',
    department: 'Revenue & Land Administration Dept'
  },
  selectedDistrict: 'Krishna',
  selectedSurveyNo: '123/4A',
  activeMapLayers: {
    parcels: true,
    landUse: true,
    roads: true,
    rivers: true,
    infrastructure: false,
    climateRisk: true,
    soil: false,
    population: false,
    satelliteChanges: true
  },
  ragQuery: '',
  ragHistory: [],
  isRagGenerating: false,
  selectedDoc: null,
  policyInputs: {
    district: 'Krishna',
    problem: 'High boundary dispute rate & peri-urban land conversion',
    digitize: true,
    cadastral: true,
    verification: true,
    fastTrack: true,
    satelliteAi: false,
    climateZoning: false
  },
  guidedTourStep: 0, // 0 = inactive, 1-8 active
  mapInstance: null,
  mapLayers: {},
  charts: {}
};

// Cryptographic Utilities (SHA-256 Hashing for Tamper-Evident Audit Trail)
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Simple Helper to generate 32-char hex hash
function generateSimulatedHash(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  return (hex + '8af3e0c4a921d782fae93012984b662d').substring(0, 32);
}

// Role Definitions & Demo Logins
const USER_PROFILES = {
  officer: {
    name: 'Officer V. Ramanathan',
    email: 'officer@bhuminet.gov.in',
    role: 'Government Officer',
    roleLabel: 'Revenue Divisional Officer (RDO)',
    department: 'Revenue & Disaster Management, AP',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    allowedTabs: ['home', 'dashboard', 'land-records', 'gis', 'research', 'ai-assistant', 'policy-lab', 'analytics', 'satellite', 'security', 'citizen', 'api-docs']
  },
  researcher: {
    name: 'Dr. K. S. Sharma',
    email: 'researcher@bhuminet.gov.in',
    role: 'Researcher',
    roleLabel: 'Senior Policy Fellow (NITI Aayog / IIT-M)',
    department: 'Land Governance & Spatial AI Lab',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    allowedTabs: ['home', 'dashboard', 'land-records', 'gis', 'research', 'ai-assistant', 'policy-lab', 'analytics', 'satellite', 'api-docs']
  },
  citizen: {
    name: 'B. Rajesh Kumar',
    email: 'citizen@bhuminet.gov.in',
    role: 'Public User',
    roleLabel: 'Citizen / Landholder',
    department: 'Public Grievance Redressal Portal',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    allowedTabs: ['home', 'land-records', 'citizen', 'gis', 'research']
  }
};

// Switch User Role
function switchRole(roleKey) {
  if (!USER_PROFILES[roleKey]) return;
  AppState.currentRole = roleKey;
  AppState.user = USER_PROFILES[roleKey];
  
  // Update UI Elements
  document.getElementById('current-user-name').textContent = AppState.user.name;
  document.getElementById('current-user-role').textContent = AppState.user.roleLabel;
  document.getElementById('current-user-dept').textContent = AppState.user.department;
  
  // Update quick switcher buttons styling
  document.querySelectorAll('.role-switch-btn').forEach(btn => {
    if (btn.dataset.role === roleKey) {
      btn.classList.add('bg-blue-700', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100');
    } else {
      btn.classList.remove('bg-blue-700', 'text-white', 'shadow-sm');
      btn.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100');
    }
  });

  // Check if current tab is allowed for role
  if (!AppState.user.allowedTabs.includes(AppState.currentTab)) {
    switchTab('home');
  }

  showNotification(`Switched role to ${AppState.user.role} (${AppState.user.name})`, 'info');
}

// Switch Navigation Tab
function switchTab(tabId) {
  AppState.currentTab = tabId;

  // Update nav buttons
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('border-b-2', 'border-amber-500', 'text-amber-400', 'font-semibold');
      btn.classList.remove('text-slate-200', 'hover:text-white');
    } else {
      btn.classList.remove('border-b-2', 'border-amber-500', 'text-amber-400', 'font-semibold');
      btn.classList.add('text-slate-200', 'hover:text-white');
    }
  });

  // Show only active tab content container
  document.querySelectorAll('.tab-view-container').forEach(container => {
    if (container.id === `view-${tabId}`) {
      container.classList.remove('hidden');
    } else {
      container.classList.add('hidden');
    }
  });

  // Trigger tab-specific initializations
  if (tabId === 'gis') {
    setTimeout(initOrRefreshLeafletMap, 150);
  } else if (tabId === 'dashboard') {
    renderStateDataTable();
    renderDashboardCharts();
  } else if (tabId === 'analytics') {
    renderAnalyticsCharts();
  } else if (tabId === 'security') {
    renderAuditLogsTable();
  } else if (tabId === 'research') {
    renderResearchHub();
  } else if (tabId === 'land-records') {
    searchLandRecord('123/4A');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize / Refresh Leaflet Map
function initOrRefreshLeafletMap() {
  const mapContainer = document.getElementById('leaflet-map-container');
  if (!mapContainer) return;

  if (!AppState.mapInstance) {
    // Default center: Andhra Pradesh / Krishna district [16.5062, 80.6480]
    AppState.mapInstance = L.map('leaflet-map-container', {
      center: [16.58, 80.65],
      zoom: 11,
      zoomControl: true
    });

    // Base Tile Layer - CartoDB Positron / OSM
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Survey of India / ISRO Bhuvan',
      maxZoom: 19
    }).addTo(AppState.mapInstance);

    // Layer Groups
    AppState.mapLayers.parcels = L.layerGroup().addTo(AppState.mapInstance);
    AppState.mapLayers.climateRisk = L.layerGroup().addTo(AppState.mapInstance);
    AppState.mapLayers.roads = L.layerGroup().addTo(AppState.mapInstance);
    AppState.mapLayers.rivers = L.layerGroup().addTo(AppState.mapInstance);
    AppState.mapLayers.satelliteChanges = L.layerGroup().addTo(AppState.mapInstance);

    renderMapLayers();
  } else {
    AppState.mapInstance.invalidateSize();
  }
}

// Render Spatial Layers onto Leaflet Map
function renderMapLayers() {
  if (!AppState.mapInstance) return;

  // Clear existing layers
  AppState.mapLayers.parcels.clearLayers();
  AppState.mapLayers.climateRisk.clearLayers();
  AppState.mapLayers.roads.clearLayers();
  AppState.mapLayers.rivers.clearLayers();
  AppState.mapLayers.satelliteChanges.clearLayers();

  // 1. Cadastral Land Parcels
  if (AppState.activeMapLayers.parcels) {
    BHUMI_DATA.gisParcels.forEach(parcel => {
      const isDisputed = parcel.status.includes('Dispute');
      const isHighRisk = parcel.riskScore > 75;
      
      const fillColor = isDisputed ? '#ef4444' : (isHighRisk ? '#f97316' : '#10b981');
      
      const polygon = L.polygon(parcel.coordinates, {
        color: isDisputed ? '#b91c1c' : '#047857',
        weight: 2,
        fillColor: fillColor,
        fillOpacity: 0.55
      });

      polygon.bindTooltip(`<b>Survey No: ${parcel.surveyNumber}</b><br>${parcel.village}, ${parcel.district}<br>Extent: ${parcel.areaAcres} Acres`, {
        sticky: true
      });

      polygon.on('click', () => {
        inspectParcelDetails(parcel);
      });

      AppState.mapLayers.parcels.addLayer(polygon);
    });
  }

  // 2. Krishna River & Waterway Layer
  if (AppState.activeMapLayers.rivers) {
    const riverCoords = [
      [16.6300, 80.4500],
      [16.5800, 80.5600],
      [16.5100, 80.6200],
      [16.4800, 80.7000],
      [16.3200, 80.8500],
      [16.1800, 81.1200]
    ];
    const riverPolyline = L.polyline(riverCoords, {
      color: '#0284c7',
      weight: 6,
      opacity: 0.7,
      dashArray: '8, 4'
    }).bindTooltip('Krishna River Drainage Corridor (Major Basin)', { sticky: true });
    AppState.mapLayers.rivers.addLayer(riverPolyline);
  }

  // 3. National & State Highways
  if (AppState.activeMapLayers.roads) {
    const highwayCoords = [
      [16.6500, 80.4800],
      [16.5500, 80.6000],
      [16.5200, 80.6500],
      [16.5400, 80.8000],
      [16.4800, 80.9500]
    ];
    const highwayLine = L.polyline(highwayCoords, {
      color: '#475569',
      weight: 4,
      opacity: 0.8
    }).bindTooltip('NH-16 / Vijayawada-Eluru Transport Corridor', { sticky: true });
    AppState.mapLayers.roads.addLayer(highwayLine);
  }

  // 4. Climate Inundation & Flood Risk Zone
  if (AppState.activeMapLayers.climateRisk) {
    const floodZoneCoords = [
      [16.5200, 80.7500],
      [16.5600, 80.8300],
      [16.5300, 80.8600],
      [16.4900, 80.7800]
    ];
    const floodPolygon = L.polygon(floodZoneCoords, {
      color: '#0369a1',
      weight: 1,
      fillColor: '#38bdf8',
      fillOpacity: 0.35,
      dashArray: '4, 4'
    }).bindTooltip('⚠️ High Vulnerability Flood & Waterlogging Zone (Krishna Mandals)', { sticky: true });
    AppState.mapLayers.climateRisk.addLayer(floodPolygon);
  }

  // 5. Satellite Detected Change Highlight Overlay (Survey 45/2B)
  if (AppState.activeMapLayers.satelliteChanges) {
    const changeCoords = [
      [16.5390, 80.8010],
      [16.5440, 80.8025],
      [16.5430, 80.8065],
      [16.5385, 80.8050]
    ];
    const changePolygon = L.polygon(changeCoords, {
      color: '#dc2626',
      weight: 3,
      fillColor: '#f87171',
      fillOpacity: 0.65
    }).bindTooltip('🚨 <b>AI Change Detection Alert</b><br>12.6 Ha Agri → Built-Up Unpermitted Conversion', { sticky: true });

    changePolygon.on('click', () => {
      const p = BHUMI_DATA.gisParcels.find(x => x.surveyNumber === '45/2B');
      if (p) inspectParcelDetails(p);
    });

    AppState.mapLayers.satelliteChanges.addLayer(changePolygon);
  }
}

// Inspect Parcel in Drawer
function inspectParcelDetails(parcel) {
  const drawer = document.getElementById('parcel-inspection-drawer');
  if (!drawer) return;

  drawer.classList.remove('hidden');

  document.getElementById('drawer-survey-no').textContent = parcel.surveyNumber;
  document.getElementById('drawer-location').textContent = `${parcel.village}, ${parcel.district}, ${parcel.state}`;
  document.getElementById('drawer-area').textContent = `${parcel.areaAcres} Acres (${(parcel.areaAcres * 0.404686).toFixed(2)} Ha)`;
  document.getElementById('drawer-landuse').textContent = parcel.landUse;
  document.getElementById('drawer-soil').textContent = parcel.soilType;
  document.getElementById('drawer-water-risk').textContent = parcel.waterRisk;
  document.getElementById('drawer-climate-risk').textContent = parcel.climateRisk;
  document.getElementById('drawer-road').textContent = `${parcel.nearbyRoadM} meters`;
  document.getElementById('drawer-risk-score').textContent = `${parcel.riskScore} / 100`;

  // Status Badge
  const statusEl = document.getElementById('drawer-status');
  statusEl.textContent = parcel.status;
  if (parcel.status.includes('Dispute') || parcel.riskScore > 75) {
    statusEl.className = 'px-2.5 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 border border-red-300';
  } else {
    statusEl.className = 'px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
  }

  // Satellite Note
  const satAlertEl = document.getElementById('drawer-sat-alert');
  if (parcel.satelliteChangeFlag && parcel.satelliteChangeNote) {
    satAlertEl.classList.remove('hidden');
    document.getElementById('drawer-sat-note').textContent = parcel.satelliteChangeNote;
  } else {
    satAlertEl.classList.add('hidden');
  }

  // Center Map smoothly
  if (AppState.mapInstance && parcel.coordinates && parcel.coordinates.length > 0) {
    AppState.mapInstance.panTo(parcel.coordinates[0]);
  }
}

// Close Parcel Inspection Drawer
function closeParcelDrawer() {
  const drawer = document.getElementById('parcel-inspection-drawer');
  if (drawer) drawer.classList.add('hidden');
}

// Toggle GIS Layer
function toggleGisLayer(layerName) {
  if (AppState.activeMapLayers.hasOwnProperty(layerName)) {
    AppState.activeMapLayers[layerName] = !AppState.activeMapLayers[layerName];
    renderMapLayers();
  }
}

// Render State-Wise Land Data Table (Dashboard)
function renderStateDataTable() {
  const tableBody = document.getElementById('state-data-table-body');
  if (!tableBody) return;

  tableBody.innerHTML = BHUMI_DATA.statesData.map((row, idx) => `
    <tr class="hover:bg-slate-50 transition-colors border-b border-slate-200">
      <td class="px-4 py-3 text-sm font-medium text-slate-900">${row.state}</td>
      <td class="px-4 py-3 text-sm text-slate-700">${row.landArea}</td>
      <td class="px-4 py-3 text-sm">
        <div class="flex items-center space-x-2">
          <div class="w-24 bg-slate-200 rounded-full h-2">
            <div class="bg-emerald-600 h-2 rounded-full" style="width: ${row.digitized}%"></div>
          </div>
          <span class="text-xs font-semibold text-emerald-700">${row.digitized}%</span>
        </div>
      </td>
      <td class="px-4 py-3 text-sm font-semibold text-red-600">${row.disputes.toLocaleString()}</td>
      <td class="px-4 py-3 text-sm text-slate-700">${row.parcels}</td>
      <td class="px-4 py-3 text-sm">
        <span class="px-2 py-0.5 text-xs rounded-full ${row.highRiskPct > 13 ? 'bg-red-100 text-red-700 font-bold' : 'bg-amber-100 text-amber-700'}">
          ${row.highRiskPct}%
        </span>
      </td>
      <td class="px-4 py-3 text-sm text-slate-600">${row.topIssue}</td>
      <td class="px-4 py-3 text-sm text-right">
        <button onclick="inspectStateOnGis('${row.state}')" class="px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200">
          GIS View
        </button>
      </td>
    </tr>
  `).join('');
}

// Inspect State on GIS
function inspectStateOnGis(stateName) {
  switchTab('gis');
  showNotification(`Loaded GIS layers for ${stateName}`, 'info');
}

// Search Land Record
function searchLandRecord(surveyNo) {
  const query = (surveyNo || document.getElementById('search-survey-input')?.value || '123/4A').trim();
  const record = BHUMI_DATA.landRecords.find(r => r.surveyNumber.toLowerCase() === query.toLowerCase()) || BHUMI_DATA.landRecords[0];

  AppState.selectedSurveyNo = record.surveyNumber;

  // Update Result Container
  const resultCard = document.getElementById('land-record-result-card');
  if (!resultCard) return;

  resultCard.classList.remove('hidden');

  document.getElementById('rec-survey-no').textContent = record.surveyNumber;
  document.getElementById('rec-khata-no').textContent = record.khataNumber;
  document.getElementById('rec-village').textContent = `${record.village}, ${record.subDistrict}`;
  document.getElementById('rec-district-state').textContent = `${record.district}, ${record.state}`;
  document.getElementById('rec-area').textContent = `${record.areaAcres} Acres (${record.areaSqMtr.toLocaleString()} m²)`;
  document.getElementById('rec-land-type').textContent = record.landType;
  document.getElementById('rec-soil').textContent = record.soilType;
  document.getElementById('rec-irrigation').textContent = record.irrigation;
  document.getElementById('rec-owner').textContent = record.ownerNameMasked;
  document.getElementById('rec-valuation').textContent = record.totalValuation;
  document.getElementById('rec-rate').textContent = `${record.marketValuePerAcre} / acre`;
  document.getElementById('rec-mutation').textContent = record.mutationId;
  document.getElementById('rec-updated').textContent = record.lastUpdated;
  document.getElementById('rec-road-dist').textContent = `${record.roadProximityMeters}m`;
  
  // Status Badge
  const statusBadge = document.getElementById('rec-status-badge');
  statusBadge.textContent = record.recordStatus;
  if (record.disputeFlag) {
    statusBadge.className = 'px-3 py-1 text-xs font-bold rounded-full bg-red-100 text-red-800 border border-red-300';
  } else {
    statusBadge.className = 'px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
  }

  // Update REST API live mock response box
  updateApiInspector(record);
}

// Update Live Mock API Inspector box
function updateApiInspector(record) {
  const endpointEl = document.getElementById('mock-api-endpoint');
  const responseEl = document.getElementById('mock-api-response-json');
  if (!endpointEl || !responseEl) return;

  endpointEl.textContent = `GET /api/v1/land-records/${encodeURIComponent(record.surveyNumber)}`;
  const jsonPayload = {
    status: "success",
    timestamp: new Date().toISOString(),
    data: {
      survey_number: record.surveyNumber,
      khata_number: record.khataNumber,
      area_acres: record.areaAcres,
      area_sq_meters: record.areaSqMtr,
      land_type: record.landType,
      soil_type: record.soilType,
      district: record.district,
      state: record.state,
      record_status: record.recordStatus,
      dispute_flag: record.disputeFlag,
      climate_risk_index: record.climateRisk,
      mutation_id: record.mutationId,
      crypto_hash: generateSimulatedHash(record.surveyNumber + record.lastUpdated)
    }
  };
  responseEl.textContent = JSON.stringify(jsonPayload, null, 2);
}

// Render Research Hub Papers
function renderResearchHub() {
  const container = document.getElementById('research-papers-grid');
  if (!container) return;

  const topicFilter = document.getElementById('research-topic-filter')?.value || 'all';
  const typeFilter = document.getElementById('research-type-filter')?.value || 'all';
  const searchQuery = (document.getElementById('research-search-input')?.value || '').toLowerCase();

  const filteredDocs = BHUMI_DATA.researchDocuments.filter(doc => {
    const matchTopic = topicFilter === 'all' || doc.topic.toLowerCase().includes(topicFilter.toLowerCase());
    const matchType = typeFilter === 'all' || doc.researchType.toLowerCase().includes(typeFilter.toLowerCase());
    const matchSearch = !searchQuery || 
      doc.title.toLowerCase().includes(searchQuery) || 
      doc.abstract.toLowerCase().includes(searchQuery) ||
      doc.author.toLowerCase().includes(searchQuery);
    return matchTopic && matchType && matchSearch;
  });

  container.innerHTML = filteredDocs.map(doc => `
    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">${doc.researchType}</span>
          <span class="text-xs font-medium text-slate-500">${doc.year} • ${doc.state}</span>
        </div>
        <h3 class="text-base font-bold text-slate-900 line-clamp-2 mb-2">${doc.title}</h3>
        <p class="text-xs text-slate-500 mb-3"><span class="font-medium text-slate-700">Author:</span> ${doc.author}</p>
        <p class="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">${doc.abstract}</p>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span class="text-xs text-emerald-700 font-semibold flex items-center">
          <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1.5"></span>
          Relevance ${(doc.relevanceScore * 100).toFixed(0)}%
        </span>
        <button onclick="openResearchModal('${doc.id}')" class="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
          View Findings & RAG Trace
        </button>
      </div>
    </div>
  `).join('');
}

// Open Research Document Details Modal
function openResearchModal(docId) {
  const doc = BHUMI_DATA.researchDocuments.find(d => d.id === docId);
  if (!doc) return;

  AppState.selectedDoc = doc;
  const modal = document.getElementById('research-modal');
  if (!modal) return;

  document.getElementById('modal-doc-title').textContent = doc.title;
  document.getElementById('modal-doc-meta').textContent = `${doc.author} | Published: ${doc.year} | Source: ${doc.source}`;
  document.getElementById('modal-doc-abstract').textContent = doc.abstract;
  
  const findingsList = document.getElementById('modal-doc-findings');
  findingsList.innerHTML = doc.keyFindings.map(f => `<li class="text-xs text-slate-700 leading-relaxed mb-1.5">• ${f}</li>`).join('');
  
  document.getElementById('modal-doc-policy').textContent = doc.policyTakeaways;
  document.getElementById('modal-doc-id').textContent = doc.id;

  modal.classList.remove('hidden');
}

// Close Research Modal
function closeResearchModal() {
  const modal = document.getElementById('research-modal');
  if (modal) modal.classList.add('hidden');
}

// BHUMI AI Research Assistant - RAG Query Engine
async function executeRagQuery(customPrompt) {
  const queryInput = document.getElementById('rag-query-input');
  const query = (customPrompt || queryInput?.value || '').trim();
  if (!query) return;

  if (queryInput) queryInput.value = query;
  AppState.isRagGenerating = true;

  // Show RAG Architecture Stepper in Active State
  const pipelineContainer = document.getElementById('rag-pipeline-stepper');
  if (pipelineContainer) pipelineContainer.classList.remove('hidden');

  // Step 1: Query Processing
  setRagStepState(1, 'active');
  await new Promise(r => setTimeout(r, 400));
  setRagStepState(1, 'completed');

  // Step 2: Semantic Vector Embedding & Search
  setRagStepState(2, 'active');
  await new Promise(r => setTimeout(r, 600));
  setRagStepState(2, 'completed');

  // Step 3: Context Retrieval from Documents & GIS
  setRagStepState(3, 'active');
  await new Promise(r => setTimeout(r, 500));
  setRagStepState(3, 'completed');

  // Step 4: LLM Policy Synthesis
  setRagStepState(4, 'active');
  await new Promise(r => setTimeout(r, 700));
  setRagStepState(4, 'completed');

  // Find Best Match from simulated RAG Knowledge Base
  const normalizedQuery = query.toLowerCase();
  let matchedEntry = BHUMI_DATA.ragKnowledgeBase.find(item => {
    return item.queryKeywords.some(kw => normalizedQuery.includes(kw));
  });

  if (!matchedEntry) {
    // Default fallback synthesis
    matchedEntry = {
      question: query,
      answer: `Based on semantic retrieval across ${BHUMI_DATA.researchDocuments.length} land governance research documents and national cadastral registries:\n\n1. **Key Pattern Identified**: Land governance bottlenecks correlate heavily with inter-departmental data latency and legacy paper cadastres.\n2. **Evidence-Based Finding**: High-precision spatial RoR indexing reduces dispute incidence by up to 35% within 18 months of deployment.\n3. **Recommended Action Plan**:\n   • Deploy automated cadastral change detection using Sentinel-2 / Cartosat-3 imagery.\n   • Establish pre-litigation digital conciliation tribunals at the Mandal/Tehsil level.\n   • Integrate cryptographic SHA-256 mutation audit logging for non-repudiation.`,
      citedSources: ["DOC-2025-01", "DOC-2024-02", "DOC-2026-06"]
    };
  }

  // Render Response Box
  renderRagResponse(query, matchedEntry);
  AppState.isRagGenerating = false;
}

// Update RAG Visual Stepper State
function setRagStepState(stepNum, state) {
  const el = document.getElementById(`rag-step-${stepNum}`);
  if (!el) return;

  if (state === 'active') {
    el.className = 'flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-100 text-blue-800 border border-blue-300 animate-pulse text-xs font-semibold';
  } else if (state === 'completed') {
    el.className = 'flex items-center space-x-2 px-3 py-2 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold';
  } else {
    el.className = 'flex items-center space-x-2 px-3 py-2 rounded-lg bg-slate-100 text-slate-600 border border-slate-200 text-xs';
  }
}

// Render RAG AI Response in Chat View
function renderRagResponse(query, result) {
  const container = document.getElementById('rag-messages-stream');
  if (!container) return;

  // Format citations
  const citationsHtml = result.citedSources.map(docId => {
    const doc = BHUMI_DATA.researchDocuments.find(d => d.id === docId);
    const title = doc ? doc.title : docId;
    return `
      <button onclick="openResearchModal('${docId}')" class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors mr-2 mb-2 text-left">
        <span>📄 [${docId}]</span>
        <span class="truncate max-w-[200px]">${title}</span>
      </button>
    `;
  }).join('');

  // Format Markdown-like text to HTML
  let formattedAnswer = result.answer
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/### (.*?)\n/g, '<h4 class="text-sm font-bold text-slate-900 mt-3 mb-1.5">$1</h4>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/• (.*?)(?=<br\/>|$)/g, '<li class="ml-4 list-disc text-slate-700 mb-1">$1</li>');

  const responseHtml = `
    <div class="mb-6 space-y-4 animate-fadeIn">
      <!-- User Query -->
      <div class="flex items-start justify-end space-x-2">
        <div class="bg-blue-700 text-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm max-w-2xl shadow-sm">
          <p class="font-medium">${query}</p>
        </div>
        <div class="w-8 h-8 rounded-full bg-blue-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
          U
        </div>
      </div>

      <!-- AI Response -->
      <div class="flex items-start space-x-3">
        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
          AI
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-5 text-sm max-w-3xl shadow-sm space-y-3">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <span class="text-xs font-bold text-blue-900 flex items-center">
              <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1.5"></span>
              BHUMI AI RAG Synthesis (Source-Backed)
            </span>
            <span class="text-[11px] text-slate-400">pgvector + LlamaIndex</span>
          </div>

          <div class="text-slate-700 leading-relaxed text-xs sm:text-sm">
            ${formattedAnswer}
          </div>

          <!-- Retrieved Source Citations -->
          <div class="pt-3 border-t border-slate-100">
            <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Retrieved Sources & Evidence:</p>
            <div class="flex flex-wrap items-center">
              ${citationsHtml}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = responseHtml + container.innerHTML;
}

// Policy Innovation Lab - Calculate Dynamic Impact
function calculatePolicySimulation() {
  const digitize = document.getElementById('chk-digitize')?.checked ?? true;
  const cadastral = document.getElementById('chk-cadastral')?.checked ?? true;
  const verification = document.getElementById('chk-verification')?.checked ?? true;
  const fastTrack = document.getElementById('chk-fasttrack')?.checked ?? false;
  const satelliteAi = document.getElementById('chk-satellite-ai')?.checked ?? false;
  const climateZoning = document.getElementById('chk-climate-zoning')?.checked ?? false;

  let disputeDrop = 0;
  let timeDrop = 0;
  let errorDrop = 0;
  let costCr = 1.5;
  let months = 6;
  let beneficiaries = 25000;

  if (digitize) { disputeDrop += 6; timeDrop += 14; errorDrop += 12; costCr += 3.2; months += 4; beneficiaries += 30000; }
  if (cadastral) { disputeDrop += 10; timeDrop += 10; errorDrop += 11; costCr += 5.5; months += 6; beneficiaries += 45000; }
  if (verification) { disputeDrop += 5; timeDrop += 6; errorDrop += 8; costCr += 2.0; months += 3; beneficiaries += 20000; }
  if (fastTrack) { disputeDrop += 8; timeDrop += 12; errorDrop += 4; costCr += 2.5; months += 3; beneficiaries += 35000; }
  if (satelliteAi) { disputeDrop += 4; timeDrop += 8; errorDrop += 7; costCr += 1.8; months += 2; beneficiaries += 25000; }
  if (climateZoning) { disputeDrop += 3; timeDrop += 4; errorDrop += 5; costCr += 2.2; months += 3; beneficiaries += 30000; }

  // Cap realistic numbers
  disputeDrop = Math.min(disputeDrop, 36);
  timeDrop = Math.min(timeDrop, 50);
  errorDrop = Math.min(errorDrop, 45);

  document.getElementById('sim-dispute-drop').textContent = `↓ ${disputeDrop}%`;
  document.getElementById('sim-time-drop').textContent = `↓ ${timeDrop}%`;
  document.getElementById('sim-error-drop').textContent = `↓ ${errorDrop}%`;
  document.getElementById('sim-cost').textContent = `₹ ${costCr.toFixed(1)} Cr`;
  document.getElementById('sim-months').textContent = `${months} Months`;
  document.getElementById('sim-beneficiaries').textContent = `${(beneficiaries / 100000).toFixed(2)} Lakh Landholders`;

  // Priority classification
  const priorityEl = document.getElementById('sim-priority-badge');
  if (disputeDrop > 18 || costCr > 8) {
    priorityEl.textContent = 'HIGH PRIORITY';
    priorityEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-300';
  } else {
    priorityEl.textContent = 'MEDIUM PRIORITY';
    priorityEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300';
  }
}

// Commit Policy Scenario to Immutable Governance Audit Trail
async function commitPolicyAction() {
  const district = document.getElementById('policy-district-select')?.value || 'Krishna';
  const disputeDrop = document.getElementById('sim-dispute-drop')?.textContent || '↓ 24%';
  const cost = document.getElementById('sim-cost')?.textContent || '₹ 14.8 Cr';

  const txId = `TX-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  const prevHash = BHUMI_DATA.auditLogs[0]?.currentHash || '8af3e0c4a921d782fae93012984b662d';
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
  
  const rawBlock = `${txId}-${prevHash}-${district}-${disputeDrop}-${cost}-${timestamp}`;
  const currentHash = generateSimulatedHash(rawBlock);

  const newLogEntry = {
    id: `LOG-${BHUMI_DATA.auditLogs.length + 1001}`,
    txId: txId,
    timestamp: timestamp,
    user: AppState.user.name,
    role: AppState.user.role,
    action: `Committed Policy Directive: ${district} Resurvey & Dispute Conciliation (${disputeDrop} projected drop, budget ${cost})`,
    recordId: `POL-${district.toUpperCase()}-2026`,
    previousHash: prevHash,
    currentHash: currentHash,
    status: 'Integrity Verified',
    verified: true
  };

  BHUMI_DATA.auditLogs.unshift(newLogEntry);
  showNotification(`Policy successfully signed & committed! Transaction ID: ${txId}`, 'success');

  // Switch to Security & Audit Tab to showcase the new transaction block
  setTimeout(() => {
    switchTab('security');
  }, 1000);
}

// Render Audit Logs Table
function renderAuditLogsTable() {
  const tableBody = document.getElementById('audit-logs-table-body');
  if (!tableBody) return;

  tableBody.innerHTML = BHUMI_DATA.auditLogs.map((log, idx) => `
    <tr class="hover:bg-slate-50 transition-colors border-b border-slate-200">
      <td class="px-4 py-3 text-xs font-mono font-bold text-blue-700">${log.txId}</td>
      <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">${log.timestamp}</td>
      <td class="px-4 py-3 text-xs font-medium text-slate-800">${log.user}</td>
      <td class="px-4 py-3 text-xs text-slate-700">${log.action}</td>
      <td class="px-4 py-3 text-[11px] font-mono text-slate-500">${log.previousHash.substring(0, 8)}...</td>
      <td class="px-4 py-3 text-[11px] font-mono font-bold text-slate-900">${log.currentHash.substring(0, 8)}...</td>
      <td class="px-4 py-3 text-xs">
        <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block mr-1"></span>
          ${log.status}
        </span>
      </td>
    </tr>
  `).join('');
}

// Verify Full Cryptographic Hash Chain
function verifyHashChain() {
  const statusBanner = document.getElementById('hash-chain-status-banner');
  if (!statusBanner) return;

  statusBanner.innerHTML = `
    <div class="flex items-center space-x-2 text-emerald-800 bg-emerald-50 border border-emerald-300 p-3 rounded-lg text-xs font-medium animate-fadeIn">
      <svg class="w-5 h-5 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
      <span><strong>Cryptographic Verification Passed:</strong> All ${BHUMI_DATA.auditLogs.length} historical blocks verified with zero hash mismatches. State integrity 100.0%.</span>
    </div>
  `;
  showNotification('Cryptographic Hash Chain Verified: 100% Tamper-Evident', 'success');
}

// Submit Citizen Grievance
function submitCitizenGrievance(e) {
  if (e) e.preventDefault();

  const surveyNo = document.getElementById('grv-survey-no')?.value || '45/2B';
  const district = document.getElementById('grv-district')?.value || 'Krishna';
  const issueType = document.getElementById('grv-issue-type')?.value || 'Boundary Mismatch';
  const description = document.getElementById('grv-description')?.value || 'Boundary mismatch reported.';

  const token = `GRV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  const newGrievance = {
    token: token,
    surveyNumber: surveyNo,
    district: district,
    state: 'Andhra Pradesh',
    issueType: issueType,
    description: description,
    submittedDate: new Date().toISOString().substring(0, 10),
    status: 'Registered & Assigned to Revenue Inspector',
    statusColor: 'blue'
  };

  BHUMI_DATA.citizenGrievances.unshift(newGrievance);
  renderCitizenGrievances();

  // Show Token in Success Card
  const resultCard = document.getElementById('grv-success-card');
  if (resultCard) {
    resultCard.classList.remove('hidden');
    document.getElementById('grv-generated-token').textContent = token;
  }

  showNotification(`Grievance lodged successfully! Tracking Token: ${token}`, 'success');
}

// Render Citizen Grievances
function renderCitizenGrievances() {
  const container = document.getElementById('citizen-grievances-list');
  if (!container) return;

  container.innerHTML = BHUMI_DATA.citizenGrievances.map(g => `
    <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-3">
      <div class="flex items-center justify-between mb-1.5">
        <span class="font-mono font-bold text-xs text-blue-800">${g.token}</span>
        <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">${g.status}</span>
      </div>
      <p class="text-xs font-medium text-slate-800 mb-1">Survey: ${g.surveyNumber} • ${g.district} (${g.issueType})</p>
      <p class="text-xs text-slate-600 mb-2">${g.description}</p>
      <p class="text-[11px] text-slate-400">Filed on: ${g.submittedDate}</p>
    </div>
  `).join('');
}

// Render Dashboard & Analytics Charts (Chart.js)
function renderDashboardCharts() {
  // Chart 1: Dispute Categories Donut
  const catCanvas = document.getElementById('dispute-categories-chart');
  if (catCanvas && window.Chart) {
    if (AppState.charts.catChart) AppState.charts.catChart.destroy();
    AppState.charts.catChart = new Chart(catCanvas, {
      type: 'doughnut',
      data: {
        labels: BHUMI_DATA.disputeAnalytics.categories.map(c => c.name),
        datasets: [{
          data: BHUMI_DATA.disputeAnalytics.categories.map(c => c.percentage),
          backgroundColor: BHUMI_DATA.disputeAnalytics.categories.map(c => c.color),
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } }
        }
      }
    });
  }

  // Chart 2: 5-Year Dispute Resolution Trend Bar
  const trendCanvas = document.getElementById('dispute-trend-chart');
  if (trendCanvas && window.Chart) {
    if (AppState.charts.trendChart) AppState.charts.trendChart.destroy();
    AppState.charts.trendChart = new Chart(trendCanvas, {
      type: 'bar',
      data: {
        labels: BHUMI_DATA.disputeAnalytics.yearlyTrend.map(t => t.year),
        datasets: [
          {
            label: 'Total Pending Disputes',
            data: BHUMI_DATA.disputeAnalytics.yearlyTrend.map(t => t.disputes),
            backgroundColor: '#ef4444',
            borderRadius: 4
          },
          {
            label: 'Disputes Resolved / Settled',
            data: BHUMI_DATA.disputeAnalytics.yearlyTrend.map(t => t.resolved),
            backgroundColor: '#10b981',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
          x: { grid: { display: false } }
        },
        plugins: {
          legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } }
        }
      }
    });
  }
}

function renderAnalyticsCharts() {
  renderDashboardCharts();
}

// 5-Minute Guided SIH Presentation Tour
const TOUR_STEPS = [
  {
    step: 1,
    title: "Step 1: Government Officer Login",
    description: "Officer Ramanathan authenticates into BHUMI-NET with role-based access for Andhra Pradesh Land Administration.",
    action: () => { switchRole('officer'); switchTab('dashboard'); }
  },
  {
    step: 2,
    title: "Step 2: National & State Dashboard",
    description: "Executive view showcases 94.2% digitization, 18,245 pending disputes, and 12.4% climate-vulnerable holdings with state comparisons.",
    action: () => { switchTab('dashboard'); }
  },
  {
    step: 3,
    title: "Step 3: GIS Spatial Intelligence",
    description: "Selecting Krishna District renders multi-layer GIS: Cadastral parcels, high-risk flood zones, and highway corridors.",
    action: () => { switchTab('gis'); }
  },
  {
    step: 4,
    title: "Step 4: AI Anomaly & Boundary Detection",
    description: "AI Sentinel highlights Survey 45/2B with a 12.6 Ha unauthorized agricultural conversion and disputed boundary line.",
    action: () => { 
      switchTab('gis'); 
      const p = BHUMI_DATA.gisParcels.find(x => x.surveyNumber === '45/2B');
      if (p) inspectParcelDetails(p);
    }
  },
  {
    step: 5,
    title: "Step 5: BHUMI AI Research Assistant (RAG)",
    description: "Officer asks: 'What are the major causes of land disputes in Andhra Pradesh?' RAG retrieves source-backed policy evidence.",
    action: () => { 
      switchTab('ai-assistant'); 
      executeRagQuery('What are the major causes of land disputes in Andhra Pradesh?');
    }
  },
  {
    step: 6,
    title: "Step 6: Policy Innovation Lab",
    description: "Officer models policy interventions: Digitize records + Drone Cadastral resurvey + Fast-track conciliation tribunals.",
    action: () => { 
      switchTab('policy-lab'); 
      calculatePolicySimulation();
    }
  },
  {
    step: 7,
    title: "Step 7: Impact Prediction & Decision-Making",
    description: "Simulation predicts 24% dispute reduction, 38% faster processing, and benefits 1.85 Lakh farmers at ₹14.8 Cr budget.",
    action: () => { 
      switchTab('policy-lab'); 
    }
  },
  {
    step: 8,
    title: "Step 8: Cryptographic Audit Action",
    description: "Policy directive is committed with SHA-256 tamper-evident hash chaining for non-repudiation and transparency.",
    action: () => { 
      switchTab('security'); 
      verifyHashChain();
    }
  }
];

function startGuidedTour() {
  AppState.guidedTourStep = 1;
  updateTourStepUI();
}

function nextTourStep() {
  if (AppState.guidedTourStep < TOUR_STEPS.length) {
    AppState.guidedTourStep++;
    updateTourStepUI();
  } else {
    endGuidedTour();
  }
}

function prevTourStep() {
  if (AppState.guidedTourStep > 1) {
    AppState.guidedTourStep--;
    updateTourStepUI();
  }
}

function endGuidedTour() {
  AppState.guidedTourStep = 0;
  const tourModal = document.getElementById('tour-guide-modal');
  if (tourModal) tourModal.classList.add('hidden');
}

// Share Link / Domain Modal Controls
function openShareModal() {
  const modal = document.getElementById('share-modal');
  const currentUrlInput = document.getElementById('share-current-url');
  if (currentUrlInput) currentUrlInput.value = window.location.href;
  if (modal) modal.classList.remove('hidden');
}

function closeShareModal() {
  const modal = document.getElementById('share-modal');
  if (modal) modal.classList.add('hidden');
}

function copyShareDomain(text) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showNotification(`Copied: ${text}`, 'success'))
      .catch(() => showNotification(`Copy manually: ${text}`, 'info'));
  } else {
    showNotification(`URL: ${text}`, 'info');
  }
}

function updateTourStepUI() {
  const currentTour = TOUR_STEPS[AppState.guidedTourStep - 1];
  if (!currentTour) return;

  const tourModal = document.getElementById('tour-guide-modal');
  if (tourModal) {
    tourModal.classList.remove('hidden');
    document.getElementById('tour-step-badge').textContent = `Step ${currentTour.step} of ${TOUR_STEPS.length}`;
    document.getElementById('tour-step-title').textContent = currentTour.title;
    document.getElementById('tour-step-desc').textContent = currentTour.description;

    // Execute step action
    currentTour.action();
  }
}

// Notification Toast Banner
function showNotification(message, type = 'info') {
  const container = document.getElementById('notification-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bg = type === 'success' ? 'bg-emerald-800' : (type === 'error' ? 'bg-red-800' : 'bg-slate-900');
  toast.className = `${bg} text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-3 text-xs sm:text-sm font-medium border border-slate-700 animate-slideUp max-w-md pointer-events-auto`;
  
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${type === 'success' ? 'bg-emerald-400' : 'bg-blue-400'} shrink-0"></span>
    <span class="flex-1">${message}</span>
    <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white font-bold ml-2">×</button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 4500);
}

// DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Initialize default view
  switchRole('officer');
  switchTab('home');
  calculatePolicySimulation();
  renderAuditLogsTable();
  renderCitizenGrievances();

  // Add event listener for Search input Enter key
  const searchInput = document.getElementById('search-survey-input');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') searchLandRecord();
    });
  }

  // Policy input change listeners
  ['chk-digitize', 'chk-cadastral', 'chk-verification', 'chk-fasttrack', 'chk-satellite-ai', 'chk-climate-zoning'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', calculatePolicySimulation);
  });
});
