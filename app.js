// ==========================================
// 1. DESTINATIONS DATABASE (30+ Places)
// ==========================================
const destinationsData = [
  // --- FAMOUS DESTINATIONS (Blue Markers) ---
  {
    id: "hampi",
    name: "Hampi Ruins & Monuments",
    category: "famous",
    type: "heritage",
    district: "Vijayanagara",
    lat: 15.335,
    lng: 76.462,
    description: "A UNESCO World Heritage Site featuring the ruins of the medieval Vijayanagara Empire. Spread over a spectacular boulder-strewn landscape, it houses the Virupaksha Temple, Stone Chariot, and royal enclosures. Extremely popular and can get very crowded during winters.",
    crowd: "high",
    sustainability: 48,
    bestTime: "October to March",
    image: "https://images.unsplash.com/photo-1600100397608-f010e40288bf?auto=format&fit=crop&w=600&q=80",
    panorama: "hampi",
    similar: ["anegundi", "mirjan-fort"]
  },
  {
    id: "coorg",
    name: "Madikeri (Coorg)",
    category: "famous",
    type: "nature",
    district: "Kodagu",
    lat: 12.424,
    lng: 75.738,
    description: "Known as the Scotland of India, famous for its lush coffee plantations, misty hills, and rich Kodava culture. Features Abbey Falls, Raja's Seat, and Talakaveri. Heavy weekend tourist crowds from Bangalore stress the local water resources and roads.",
    crowd: "high",
    sustainability: 42,
    bestTime: "October to May",
    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["kavaledurga", "br-hills"]
  },
  {
    id: "gokarna",
    name: "Gokarna Beaches",
    category: "famous",
    type: "beach",
    district: "Uttara Kannada",
    lat: 14.548,
    lng: 74.318,
    description: "A sacred temple town that has evolved into a famous beach destination. Om Beach, Half Moon Beach, and Kudle Beach attract global backpackers. Over-commercialization and waste management are growing issues due to massive tourist footfall.",
    crowd: "high",
    sustainability: 51,
    bestTime: "November to February",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["apsarakonda", "mirjan-fort"]
  },
  {
    id: "mysore-palace",
    name: "Mysuru Palace",
    category: "famous",
    type: "heritage",
    district: "Mysuru",
    lat: 12.305,
    lng: 76.655,
    description: "The historical palace of the Kingdom of Mysore, serving as the official residence of the Wadiyar dynasty. It is an Indo-Saracenic masterpiece, illuminated by 97,000 bulbs on Sundays. Attracts millions of visitors, creating high traffic concentration in the city center.",
    crowd: "high",
    sustainability: 55,
    bestTime: "September to March",
    image: "https://images.unsplash.com/photo-1588523315998-0c6d66e74b3d?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["melukote", "karkala"]
  },
  {
    id: "jog-falls",
    name: "Jog Falls",
    category: "famous",
    type: "waterfall",
    district: "Shivamogga",
    lat: 14.228,
    lng: 74.811,
    description: "The second-highest plunge waterfall in India, created by the Sharavathi River falling from a height of 253 meters. Stunning during monsoon season, but commercialized viewing decks get extremely congested, reducing the peaceful experience.",
    crowd: "high",
    sustainability: 46,
    bestTime: "July to October (Monsoon)",
    image: "https://images.unsplash.com/photo-1596120158402-d961e05d0458?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["gokak-falls", "barkana-falls"]
  },
  {
    id: "chikmagalur",
    name: "Chikkamagaluru Hills",
    category: "famous",
    type: "nature",
    district: "Chikkamagaluru",
    lat: 13.315,
    lng: 75.775,
    description: "Nestled in the foothills of the Mullayanagiri range, it is the birthplace of coffee in India. Offers dense forests, coffee estate homestays, and trekking trails. Mullayanagiri Peak gets massive vehicular jams on weekends.",
    crowd: "high",
    sustainability: 40,
    bestTime: "September to March",
    image: "https://images.unsplash.com/photo-1582236894372-9119c8f001c9?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["kundadri", "kavaledurga"]
  },
  
  // --- UNDERRATED DESTINATIONS (Green Markers) ---
  {
    id: "anegundi",
    name: "Anegundi Ancient Town",
    category: "underrated",
    type: "heritage",
    district: "Koppal",
    lat: 15.348,
    lng: 76.486,
    description: "Located across the Tungabhadra River, Anegundi is older than Hampi and believed to be Kishkindha, the mythical monkey kingdom from Ramayana. Features quiet stone temples, historical aqueducts, and local crafts workshops. A peaceful, eco-friendly alternative to the crowded ruins of Hampi.",
    crowd: "low",
    sustainability: 91,
    bestTime: "October to March",
    image: "https://images.unsplash.com/photo-1608976451642-127e997f6c38?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["hampi", "melukote"]
  },
  {
    id: "sanapur-lake",
    name: "Sanapur Reservoir",
    category: "underrated",
    type: "nature",
    district: "Koppal",
    lat: 15.362,
    lng: 76.452,
    description: "A tranquil reservoir surrounded by massive granite boulder hills. Ideal for a relaxing afternoon, coracle boat rides, and cliff jumping in designated safe areas. A gorgeous spot to escape the noise and crowd of Hampi's main bazaar.",
    crowd: "low",
    sustainability: 86,
    bestTime: "October to April",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["hampi", "anegundi"]
  },
  {
    id: "yana-caves",
    name: "Yana Rocks & Caves",
    category: "underrated",
    type: "nature",
    district: "Uttara Kannada",
    lat: 14.591,
    lng: 74.564,
    description: "Famous for two massive crystalline karst rock formations (Bhairaveshwara and Mohini peaks) towering out of the Sahyadri forest. A scenic 2km walk through dense rainforest leads to the base of the rocks, which contain a self-manifested Shiva lingam.",
    crowd: "medium",
    sustainability: 81,
    bestTime: "September to February",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["gokarna", "mirjan-fort"]
  },
  {
    id: "gokak-falls",
    name: "Gokak Falls",
    category: "underrated",
    type: "waterfall",
    district: "Belagavi",
    lat: 16.195,
    lng: 74.796,
    description: "Often called Karnataka's Niagara, the Ghataprabha River takes a 52-meter leap over a horseshoe-shaped sandstone cliff. Features a 177-meter-long historic hanging cable bridge built in the British era. Visited mostly by locals, offering a very raw experience.",
    crowd: "medium",
    sustainability: 78,
    bestTime: "July to October",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["jog-falls", "barkana-falls"]
  },
  {
    id: "barkana-falls",
    name: "Barkana Falls (Agumbe)",
    category: "underrated",
    type: "waterfall",
    district: "Shivamogga",
    lat: 13.518,
    lng: 75.122,
    description: "One of the highest waterfalls in India, located deep inside the dense, biodiversity-rich Agumbe rainforest. The Seetha River plunges 259 meters down a steep valley. Requires a small forest trek, keeping casual tourist crowds away.",
    crowd: "low",
    sustainability: 93,
    bestTime: "September to January",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["jog-falls", "gokak-falls"]
  },
  {
    id: "kavaledurga",
    name: "Kavaledurga Fort Trek",
    category: "underrated",
    type: "trekking",
    district: "Shivamogga",
    lat: 13.718,
    lng: 75.126,
    description: "A 9th-century hill fortress hidden within the Western Ghats rainforest near Thirthahalli. The trek passes through multiple layers of ancient mossy stone walls, stone ponds, and leads to a ruined temple at the peak with stunning panoramic reservoir views. Highly pristine.",
    crowd: "low",
    sustainability: 95,
    bestTime: "July to December (Monsoon/Post-Monsoon)",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80",
    panorama: "cavaledurga",
    similar: ["coorg", "kundadri"]
  },
  {
    id: "br-hills",
    name: "Biligirirangana (BR) Hills",
    category: "underrated",
    type: "nature",
    district: "Chamarajanagar",
    lat: 11.996,
    lng: 77.241,
    description: "A unique mountain range that connects the Western Ghats with the Eastern Ghats, serving as a wildlife corridor. Home to the BRT Wildlife Sanctuary. Offers high forest cover, wildlife spotting (elephants, tigers, birds), and a sacred temple on a white cliff. Much quieter than Bandipur or Coorg.",
    crowd: "low",
    sustainability: 89,
    bestTime: "October to May",
    image: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["coorg", "chikmagalur"]
  },
  {
    id: "melukote",
    name: "Melukote Temple Town",
    category: "underrated",
    type: "heritage",
    district: "Mandya",
    lat: 12.664,
    lng: 76.728,
    description: "A beautiful, peaceful temple town built on rocky hills. Houses the Cheluvanarayana Swamy Temple and the Yoga Narasimha Temple overlooking the plains. Famous for its massive historic stepwells (Kalyanis) where many movies are filmed. Highly rich in cultural heritage.",
    crowd: "medium",
    sustainability: 84,
    bestTime: "September to February",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["mysore-palace", "karkala"]
  },
  {
    id: "mirjan-fort",
    name: "Mirjan Fort",
    category: "underrated",
    type: "heritage",
    district: "Uttara Kannada",
    lat: 14.488,
    lng: 74.413,
    description: "A beautifully preserved double-walled stone fortress built in the 16th century, historically famous for exporting pepper (ruled by the Pepper Queen, Chennabhairadevi). During the monsoons, the entire fort gets covered in a lush velvet carpet of green moss, making it a photographer's paradise.",
    crowd: "low",
    sustainability: 88,
    bestTime: "August to December",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
    panorama: "mirjan",
    similar: ["gokarna", "hampi"]
  },
  {
    id: "kundadri",
    name: "Kundadri Hill Peak",
    category: "underrated",
    type: "nature",
    district: "Shivamogga",
    lat: 13.558,
    lng: 75.168,
    description: "A monolithic rock hill rising 3,200 feet, hosting a 17th-century Jain temple at the edge of the cliff. Offers 360-degree views of the Western Ghats and Tunga River valleys. Famous for sunrise views where the entire valley is covered in a sea of clouds. Extremely peaceful.",
    crowd: "low",
    sustainability: 94,
    bestTime: "October to March",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["chikmagalur", "kavaledurga"]
  },
  {
    id: "gudavi-sanctuary",
    name: "Gudavi Bird Sanctuary",
    category: "underrated",
    type: "nature",
    district: "Shivamogga",
    lat: 14.436,
    lng: 75.011,
    description: "A natural lake sanctuary nestled amidst dense moist forests. During breeding season (June to November), over 190 species of migratory birds nest here. Visitors can observe birds from quiet hideouts along the lake bund without disturbing the habitat.",
    crowd: "low",
    sustainability: 90,
    bestTime: "June to November",
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["br-hills", "sanapur-lake"]
  },
  
  // --- COMMUNITY ADDED / HIDDEN PLACES (Purple Markers) ---
  {
    id: "apsarakonda",
    name: "Apsarakonda Falls & Beach",
    category: "hidden",
    type: "beach",
    district: "Uttara Kannada",
    lat: 14.341,
    lng: 74.455,
    description: "A hidden, small waterfall that flows directly into a natural pond surrounded by a cave-like rock garden. Located right next to a pristine beach. Local legends say it was the bathing place of celestial nymphs (Apsaras). Fully managed by local community committees.",
    crowd: "low",
    sustainability: 92,
    bestTime: "August to January",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    panorama: "apsarakonda",
    similar: ["gokarna", "mirjan-fort"]
  },
  {
    id: "ganalu-falls",
    name: "Ganalu Hidden Falls",
    category: "hidden",
    type: "waterfall",
    district: "Mandya",
    lat: 12.378,
    lng: 77.291,
    description: "A completely off-the-radar rocky waterfall on the Shimsha River, hidden behind farm fields near Halagur. Water rushes through multiple channels in black basaltic rocks, creating beautiful small cascades. No commercial tourist facilities; visited mostly by local village youth.",
    crowd: "low",
    sustainability: 97,
    bestTime: "September to November",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["jog-falls", "gokak-falls"]
  },
  {
    id: "banavasi",
    name: "Banavasi Temple Town",
    category: "hidden",
    type: "heritage",
    district: "Uttara Kannada",
    lat: 14.533,
    lng: 75.018,
    description: "The oldest town in Karnataka, Banavasi was the capital of the Kadamba Dynasty, the first native Kannada empire (founded in 345 AD). Features the stunning Madhukeshwara Temple with a single-stone carved cot, carved stone monoliths, and ancient inscriptions. Surrounded by paddy fields.",
    crowd: "low",
    sustainability: 89,
    bestTime: "October to February",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["hampi", "anegundi"]
  },
  {
    id: "karkala",
    name: "Karkala Gommateshwara",
    category: "hidden",
    type: "heritage",
    district: "Udupi",
    lat: 13.216,
    lng: 74.996,
    description: "Features a massive 42-foot-tall single-stone monolithic statue of Lord Bahubali (Gommateshwara) erected in 1432 AD, located on a rocky hill. Offers a serene, spiritual atmosphere without the heavy tourist congestion found in Shravanabelagola. Very peaceful.",
    crowd: "low",
    sustainability: 90,
    bestTime: "October to March",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["mysore-palace", "melukote"]
  },
  {
    id: "devarayanadurga",
    name: "Devarayanadurga Hills",
    category: "hidden",
    type: "trekking",
    district: "Tumakuru",
    lat: 13.374,
    lng: 77.212,
    description: "A fortified hill town surrounded by forest reserves. A short trek/drive leads to the Yoga Narasimha temple at the peak. Excellent forest views, rocky cliffs, and fresh air just 70km from Bangalore, making it a great alternative to Nandi Hills.",
    crowd: "medium",
    sustainability: 82,
    bestTime: "July to February",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    panorama: null,
    similar: ["kundadri", "chikmagalur"]
  }
];

// ==========================================
// 2. STATE MANAGER & INITIALIZATION
// ==========================================
let state = {
  places: [...destinationsData],
  filteredPlaces: [...destinationsData],
  activeTab: "discover",
  selectedPlaceId: null,
  currentItinerary: [],
  map: null,
  markers: {},
  routeLine: null,
  routeStepMarkers: [],
  panoViewer: null,
  contributeMarker: null // Temporary pin for contributor
};

// Map Pin Styling - custom divIcon markers
const createMarkerIcon = (category, isSelected = false) => {
  let color = "var(--accent-blue)";
  if (category === "underrated") color = "var(--accent-green)";
  if (category === "hidden") color = "var(--accent-purple)";
  
  const selectedStyle = isSelected ? "box-shadow: 0 0 0 3px #fff, 0 0 10px " + color + "; scale: 1.3;" : "";
  
  return L.divIcon({
    className: 'custom-map-marker',
    html: `<div style="width: 14px; height: 14px; background-color: ${color}; border-radius: 50%; border: 2px solid white; ${selectedStyle} transition: all 0.2s ease;"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
};

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initMap();
  initTabs();
  initPlacesList();
  initFilters();
  initSearch();
  initChatBot();
  init3DSelector();
  initContributorForm();
});

// ==========================================
// 3. MAP CONTROLLER
// ==========================================
const initMap = () => {
  // Center of Karnataka
  state.map = L.map('map', {
    zoomControl: true,
    attributionControl: false
  }).setView([14.2, 75.8], 7);
  
  // CartoDB Dark Matter tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19
  }).addTo(state.map);
  
  // Render Place Markers
  renderMapMarkers();
  
  // Clicking on map in Contribute tab places a pin
  state.map.on('click', (e) => {
    if (state.activeTab === 'contribute') {
      const { lat, lng } = e.latlng;
      setContributorPin(lat, lng);
    }
  });
};

const renderMapMarkers = () => {
  // Clear existing markers
  for (let key in state.markers) {
    state.map.removeLayer(state.markers[key]);
  }
  state.markers = {};
  
  // Add new markers
  state.filteredPlaces.forEach(place => {
    const icon = createMarkerIcon(place.category);
    const marker = L.marker([place.lat, place.lng], { icon: icon }).addTo(state.map);
    
    // Popup Layout
    const popupContent = `
      <div>
        <h4 style="margin: 0; color: white;">${place.name}</h4>
        <p style="margin: 4px 0 0 0; color: var(--text-secondary); font-size: 11px;">
          <i class="fa-solid fa-location-dot"></i> ${place.district}
        </p>
        <p style="margin: 4px 0 0 0; color: ${place.category === 'famous' ? 'var(--accent-blue)' : (place.category === 'underrated' ? 'var(--accent-green)' : 'var(--accent-purple)')}; font-weight: 600; text-transform: uppercase; font-size: 9px;">
          ${place.category} · Score: ${place.sustainability}/100
        </p>
        <button class="popup-btn" onclick="openPlaceDetails('${place.id}')">View Details</button>
      </div>
    `;
    
    marker.bindPopup(popupContent);
    state.markers[place.id] = marker;
  });
};

const setContributorPin = (lat, lng) => {
  if (state.contributeMarker) {
    state.map.removeLayer(state.contributeMarker);
  }
  
  const purpleIcon = L.divIcon({
    className: 'custom-map-marker',
    html: `<div style="width: 16px; height: 16px; background-color: var(--accent-purple); border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px var(--accent-purple-glow); animation: pulse 1.5s infinite;"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
  
  state.contributeMarker = L.marker([lat, lng], { icon: purpleIcon }).addTo(state.map);
  
  // Fill inputs
  document.getElementById('submit-lat').value = lat.toFixed(5);
  document.getElementById('submit-lng').value = lng.toFixed(5);
  document.getElementById('submit-coord-text').innerHTML = `Pinned: <strong>${lat.toFixed(4)}, ${lng.toFixed(4)}</strong>`;
};

// Draw Itinerary Route
const drawItineraryRoute = (placesList) => {
  // Clear previous route
  if (state.routeLine) {
    state.map.removeLayer(state.routeLine);
  }
  state.routeStepMarkers.forEach(m => state.map.removeLayer(m));
  state.routeStepMarkers = [];
  
  if (!placesList || placesList.length === 0) return;
  
  const latlngs = placesList.map(p => [p.lat, p.lng]);
  
  // Draw polyline
  state.routeLine = L.polyline(latlngs, {
    color: 'var(--accent-green)',
    weight: 3,
    opacity: 0.8,
    dashArray: '8, 8',
    lineJoin: 'round'
  }).addTo(state.map);
  
  // Draw sequential step markers
  placesList.forEach((place, index) => {
    let pinColor = "var(--accent-blue)";
    if (place.category === "underrated") pinColor = "var(--accent-green)";
    if (place.category === "hidden") pinColor = "var(--accent-purple)";
    
    const stepIcon = L.divIcon({
      className: 'route-step-pin',
      html: `<div style="width: 22px; height: 22px; background-color: #0c111c; border: 2px solid ${pinColor}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: ${pinColor}; font-size: 11px; font-weight: 700; box-shadow: 0 4px 10px rgba(0,0,0,0.4);">${index + 1}</div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
    
    const marker = L.marker([place.lat, place.lng], { icon: stepIcon }).addTo(state.map);
    state.routeStepMarkers.push(marker);
  });
  
  // Zoom map to fit the route bounds
  const bounds = L.latLngBounds(latlngs);
  state.map.fitBounds(bounds, { padding: [50, 50] });
};

// ==========================================
// 4. TAB NAVIGATION CONTROLLER
// ==========================================
const initTabs = () => {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Toggle nav button classes
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      // Toggle sidebar panel active state
      const targetPanelId = tab.getAttribute("data-target");
      document.querySelectorAll(".sidebar-panel").forEach(p => p.classList.remove("active"));
      document.getElementById(targetPanelId).classList.add("active");
      
      // Update state activeTab
      const tabId = tab.id.replace("tab-", "");
      state.activeTab = tabId;
      
      // Toggle viewers (3D viewport vs. Map viewport)
      const mapViewer = document.getElementById("viewer-map");
      const virtualViewer = document.getElementById("viewer-3d");
      
      if (tabId === "3d") {
        mapViewer.classList.remove("active");
        virtualViewer.classList.add("active");
        
        // Load default panorama if not loaded
        if (!state.panoViewer) {
          loadPanorama("hampi");
        }
      } else {
        virtualViewer.classList.remove("active");
        mapViewer.classList.add("active");
        
        // Force Leaflet map redraw to prevent grey boxes
        setTimeout(() => {
          state.map.invalidateSize();
        }, 100);
      }
      
      // Clear temporary contributor pins if not in contribute
      if (tabId !== 'contribute' && state.contributeMarker) {
        state.map.removeLayer(state.contributeMarker);
        state.contributeMarker = null;
        document.getElementById('submit-coord-text').innerHTML = "Click on the map to pin location";
      }
    });
  });
};

// ==========================================
// 5. DISCOVER SIDEBAR CONTROLLER
// ==========================================
const initPlacesList = () => {
  const container = document.getElementById("places-list-container");
  container.innerHTML = "";
  
  if (state.filteredPlaces.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
        <i class="fa-solid fa-face-frown" style="font-size: 32px; margin-bottom: 12px; display: block;"></i>
        No destinations found matching your filters.
      </div>
    `;
    return;
  }
  
  state.filteredPlaces.forEach(place => {
    const card = document.createElement("article");
    card.className = `place-card ${state.selectedPlaceId === place.id ? 'active active-' + place.category : ''}`;
    card.setAttribute("role", "listitem");
    card.setAttribute("tabindex", "0");
    
    // Set card HTML content
    card.innerHTML = `
      <div class="card-header-row">
        <h3>${place.name}</h3>
        <span class="badge-tag ${place.category}">${place.category}</span>
      </div>
      <p class="description">${place.description}</p>
      <div class="card-meta-row">
        <span><i class="fa-solid fa-location-dot"></i> ${place.district}</span>
        <span><i class="fa-solid fa-users"></i> Crowd: ${place.crowd.toUpperCase()}</span>
        <span><i class="fa-solid fa-leaf"></i> Eco: ${place.sustainability}/100</span>
      </div>
    `;
    
    // Bind click
    card.addEventListener("click", () => {
      selectPlace(place.id);
      openPlaceDetails(place.id);
    });
    
    container.appendChild(card);
  });
};

const selectPlace = (placeId) => {
  state.selectedPlaceId = placeId;
  
  // Re-style map icons
  state.places.forEach(place => {
    const marker = state.markers[place.id];
    if (marker) {
      const isSelected = place.id === placeId;
      marker.setIcon(createMarkerIcon(place.category, isSelected));
    }
  });
  
  // Focus place card in list
  initPlacesList();
  
  // Pan map to marker
  const selectedPlace = state.places.find(p => p.id === placeId);
  if (selectedPlace) {
    state.map.setView([selectedPlace.lat, selectedPlace.lng], 9);
    state.markers[placeId].openPopup();
  }
};

// Filter Controls Handler
const initFilters = () => {
  // Category tags
  const tags = document.querySelectorAll(".filter-tag");
  tags.forEach(tag => {
    tag.addEventListener("click", () => {
      tags.forEach(t => t.classList.remove("active"));
      tag.classList.add("active");
      applyFilters();
    });
  });
  
  // Dropdowns
  document.getElementById("filter-type").addEventListener("change", applyFilters);
  document.getElementById("filter-crowd").addEventListener("change", applyFilters);
};

// Search Box Handler
const initSearch = () => {
  document.getElementById("place-search").addEventListener("input", applyFilters);
};

const applyFilters = () => {
  const searchQuery = document.getElementById("place-search").value.toLowerCase();
  
  // Get active category filter
  const activeTag = document.querySelector(".filter-tag.active");
  const categoryFilter = activeTag ? activeTag.getAttribute("data-category") : "all";
  
  const typeFilter = document.getElementById("filter-type").value;
  const crowdFilter = document.getElementById("filter-crowd").value;
  
  state.filteredPlaces = state.places.filter(place => {
    // 1. Search Query
    const matchesSearch = place.name.toLowerCase().includes(searchQuery) || 
                          place.description.toLowerCase().includes(searchQuery) ||
                          place.district.toLowerCase().includes(searchQuery);
                          
    // 2. Category tag
    const matchesCategory = categoryFilter === "all" || place.category === categoryFilter;
    
    // 3. Dropdown Type
    const matchesType = typeFilter === "all" || place.type === typeFilter;
    
    // 4. Dropdown Crowd
    const matchesCrowd = crowdFilter === "all" || place.crowd === crowdFilter;
    
    return matchesSearch && matchesCategory && matchesType && matchesCrowd;
  });
  
  initPlacesList();
  renderMapMarkers();
};

// ==========================================
// 6. PLACE DETAILS DIALOG (Modal Overlay)
// ==========================================
const openPlaceDetails = (placeId) => {
  const place = state.places.find(p => p.id === placeId);
  if (!place) return;
  
  const dialog = document.getElementById("place-details-dialog");
  const contentBox = document.getElementById("dialog-content-box");
  
  // Get alternate offbeat suggestions (similar)
  let alternativesHtml = "";
  if (place.similar && place.similar.length > 0) {
    alternativesHtml = `
      <div class="alternatives-section">
        <h3>🌱 Quieter Alternatives</h3>
        <div class="alternatives-grid">
    `;
    
    place.similar.forEach(simId => {
      const simPlace = state.places.find(p => p.id === simId);
      if (simPlace) {
        alternativesHtml += `
          <div class="alternative-card" onclick="switchDialogPlace('${simPlace.id}')">
            <h4>${simPlace.name}</h4>
            <p>${simPlace.district}</p>
            <div class="alternative-meta">
              <span><i class="fa-solid fa-users"></i> ${simPlace.crowd.toUpperCase()}</span>
              <span><i class="fa-solid fa-leaf"></i> Eco: ${simPlace.sustainability}/100</span>
            </div>
          </div>
        `;
      }
    });
    
    alternativesHtml += `
        </div>
      </div>
    `;
  }
  
  // Set dialog content
  contentBox.innerHTML = `
    <!-- Close Button -->
    <button class="btn-close-dialog" onclick="closePlaceDetails()" aria-label="Close dialog">
      <i class="fa-solid fa-xmark"></i>
    </button>
    
    <!-- Hero Header -->
    <div class="dialog-hero" style="background-image: url('${place.image}')">
      <div class="dialog-hero-overlay"></div>
      <div class="dialog-hero-title">
        <span class="district-label">${place.district} District</span>
        <h2>${place.name}</h2>
      </div>
    </div>
    
    <!-- Body Scrollable Info -->
    <div class="dialog-body">
      <!-- Metrics row -->
      <div class="metrics-row">
        <div class="metric-card sustain">
          <span class="m-label">Sustainability Score</span>
          <span class="m-val"><i class="fa-solid fa-leaf"></i> ${place.sustainability}/100</span>
        </div>
        <div class="metric-card">
          <span class="m-label">Crowd Concentration</span>
          <span class="m-val" style="color: ${place.crowd === 'low' ? 'var(--accent-green)' : (place.crowd === 'medium' ? 'var(--accent-warning)' : 'var(--accent-danger)')}">
            <i class="fa-solid fa-users"></i> ${place.crowd.toUpperCase()}
          </span>
        </div>
        <div class="metric-card">
          <span class="m-label">Best Season</span>
          <span class="m-val" style="font-size: 11px; white-space: nowrap;"><i class="fa-solid fa-calendar"></i> ${place.bestTime}</span>
        </div>
      </div>
      
      <!-- Description -->
      <div class="dialog-description">
        <h3>About the Destination</h3>
        <p>${place.description}</p>
      </div>
      
      <!-- Alternatives -->
      ${alternativesHtml}
    </div>
    
    <!-- Action buttons -->
    <div class="dialog-footer">
      <button class="btn-dialog-action primary" onclick="addPlaceToItineraryFromDetails('${place.id}')">
        <i class="fa-solid fa-plus"></i> Add to My Trip
      </button>
      
      ${place.panorama ? `
        <button class="btn-dialog-action secondary" onclick="launch3DTourFromDetails('${place.panorama}')">
          <i class="fa-solid fa-vr-cardboard"></i> Explore in 3D
        </button>
      ` : ''}
      
      <button class="btn-dialog-action secondary" onclick="askAIChatAboutPlace('${place.name}')">
        <i class="fa-solid fa-comments"></i> Ask AI
      </button>
    </div>
  `;
  
  // Open native dialog as modal
  dialog.showModal();
  selectPlace(placeId);
};

const closePlaceDetails = () => {
  document.getElementById("place-details-dialog").close();
};

const switchDialogPlace = (placeId) => {
  closePlaceDetails();
  // Brief delay to allow dialog close transition to complete
  setTimeout(() => {
    openPlaceDetails(placeId);
  }, 200);
};

const addPlaceToItineraryFromDetails = (placeId) => {
  const place = state.places.find(p => p.id === placeId);
  if (!place) return;
  
  closePlaceDetails();
  
  // Push to itinerary if not present
  if (!state.currentItinerary.some(p => p.id === placeId)) {
    state.currentItinerary.push(place);
    drawItineraryRoute(state.currentItinerary);
    updateItineraryOverlayUI();
    
    // Notify chatbot to respond contextually
    appendSystemMessageToChat(`Added <strong>${place.name}</strong> to your active route on the map!`);
  }
};

const launch3DTourFromDetails = (panoKey) => {
  closePlaceDetails();
  
  // Click 3D tab
  document.getElementById("tab-3d").click();
  
  // Trigger 3D selector
  const btn = document.querySelector(`.tour-option-btn[data-panorama="${panoKey}"]`);
  if (btn) btn.click();
};

const askAIChatAboutPlace = (placeName) => {
  closePlaceDetails();
  
  // Click AI tab
  document.getElementById("tab-planner").click();
  
  // Set chat input and focus
  const input = document.getElementById("chat-user-input");
  input.value = `Tell me more about ${placeName} and list 2 underrated places near it.`;
  input.focus();
};

// ==========================================
// 7. AI PLANNING ENGINE & TRAVEL CHATBOT
// ==========================================
const initChatBot = () => {
  const form = document.getElementById("chat-input-form");
  const chips = document.querySelectorAll(".prompt-chip");
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submitUserMessage();
  });
  
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const prompt = chip.getAttribute("data-prompt");
      document.getElementById("chat-user-input").value = prompt;
      submitUserMessage();
    });
  });
  
  // Close itinerary route overlay on map
  document.getElementById("btn-close-itinerary-overlay").addEventListener("click", () => {
    document.getElementById("itinerary-map-overlay").style.display = "none";
  });
  
  // Print Itinerary / Download PDF
  document.getElementById("btn-print-itinerary").addEventListener("click", () => {
    window.print();
  });
};

const submitUserMessage = () => {
  const input = document.getElementById("chat-user-input");
  const text = input.value.trim();
  if (!text) return;
  
  // Append User message to UI
  appendChatMessage("user", text);
  input.value = "";
  
  // Show Typing Indicator
  const typingId = appendTypingIndicator();
  
  // Process with Mock AI
  setTimeout(() => {
    removeTypingIndicator(typingId);
    generateAIResponse(text);
  }, 1200);
};

const appendChatMessage = (sender, content) => {
  const box = document.getElementById("chat-messages-box");
  const msg = document.createElement("div");
  msg.className = `chat-msg ${sender}`;
  
  const icon = sender === "user" ? "fa-user" : "fa-robot";
  
  msg.innerHTML = `
    <div class="avatar"><i class="fa-solid ${icon}"></i></div>
    <div class="msg-content">${content}</div>
  `;
  
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
};

const appendSystemMessageToChat = (text) => {
  appendChatMessage("assistant", `<p style="color: var(--accent-green); font-weight: 500;"><i class="fa-solid fa-circle-check"></i> ${text}</p>`);
};

const appendTypingIndicator = () => {
  const box = document.getElementById("chat-messages-box");
  const indicator = document.createElement("div");
  const id = "typing-" + Date.now();
  indicator.id = id;
  indicator.className = "chat-msg assistant";
  indicator.innerHTML = `
    <div class="avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-content" style="padding: 10px 16px;">
      <span style="font-size: 11px; color: var(--text-muted);"><i class="fa-solid fa-ellipsis fa-bounce"></i> Unseen AI is planning...</span>
    </div>
  `;
  box.appendChild(indicator);
  box.scrollTop = box.scrollHeight;
  return id;
};

const removeTypingIndicator = (id) => {
  const element = document.getElementById(id);
  if (element) element.remove();
};

// Generates simulated rich responses matching the places database!
const generateAIResponse = (promptText) => {
  const query = promptText.toLowerCase();
  let responseHtml = "";
  let placesToRoute = [];
  let sustainabilityScore = 75;
  let scoreText = "Balanced (75/100)";
  
  // SCENARIO 1: Waterfalls & Photography (3 Days)
  if (query.includes("waterfalls") || query.includes("photo") || query.includes("pristine")) {
    placesToRoute = [
      state.places.find(p => p.id === "jog-falls"),      // Famous Waterfall
      state.places.find(p => p.id === "barkana-falls"),  // Underrated Waterfall
      state.places.find(p => p.id === "kundadri"),       // Underrated Sunset/Cloud View
      state.places.find(p => p.id === "kavaledurga"),     // Underrated Fort Trek
      state.places.find(p => p.id === "apsarakonda")      // Hidden Beach Waterfall
    ];
    sustainabilityScore = 88;
    scoreText = "Eco-Friendly (88/100)";
    
    responseHtml = `
      <p>🌿 <strong>I've built your 3-Day Waterfalls & Photography Itinerary!</strong></p>
      <p>This trip avoids typical overcrowding by routing you through the pristine rainforests of Shimoga and the Uttara Kannada coast. Sustainability Score: <strong>88/100</strong>.</p>
      
      <div class="itinerary-details" style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
        <div class="day-box" style="border-left:2px solid var(--accent-blue); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-blue); font-size:11px;">DAY 1: THE MAJESTY & THE RAINFOREST</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Jog Falls (Famous)</strong> - Witness the grand 253m cascade.</p>
          <p style="margin:2px 0; font-size:12px;"><strong>Barkana Falls (Offbeat)</strong> - Drive deep into Agumbe jungle for a pristine, crowd-free view.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-green); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-green); font-size:11px;">DAY 2: ABOVE THE CLOUDS</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Kundadri Hill Peak (Offbeat)</strong> - Majestic sunrise above a sea of clouds.</p>
          <p style="margin:2px 0; font-size:12px;"><strong>Kavaledurga Fort (Offbeat)</strong> - Trek through mossy stone walls inside the rainforest.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-purple); padding-left:10px;">
          <strong style="color:var(--accent-purple); font-size:11px;">DAY 3: WHERE WATERFALL MEETS OCEAN</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Apsarakonda Falls & Beach (Hidden)</strong> - Relax next to a natural cave waterfall opening to the Arabian Sea.</p>
        </div>
      </div>
      <p style="margin-top:10px; font-size:11px; color:var(--text-secondary);">
        <i>The route connecting these 5 locations has been plotted on the map. Total estimated budget: ₹5,800.</i>
      </p>
    `;
  }
  // SCENARIO 2: Heritage Trip (4 Days - Hampi)
  else if (query.includes("heritage") || query.includes("hampi") || query.includes("history")) {
    placesToRoute = [
      state.places.find(p => p.id === "hampi"),
      state.places.find(p => p.id === "anegundi"),
      state.places.find(p => p.id === "sanapur-lake"),
      state.places.find(p => p.id === "mirjan-fort"),
      state.places.find(p => p.id === "banavasi")
    ];
    sustainabilityScore = 84;
    scoreText = "Balanced (84/100)";
    
    responseHtml = `
      <p>🏛️ <strong>I've built your 4-Day Hampi & Ancient Heritage Route!</strong></p>
      <p>This trip combines the legendary Hampi ruins with the older heritage town of Anegundi and Uttara Kannada's oldest capitals. Sustainability Score: <strong>84/100</strong>.</p>
      
      <div class="itinerary-details" style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
        <div class="day-box" style="border-left:2px solid var(--accent-blue); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-blue); font-size:11px;">DAY 1: THE EMPIRE RUINS</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Hampi Monuments (Famous)</strong> - Explore Virupaksha Temple, Stone Chariot, and the Royal Enclosure.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-green); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-green); font-size:11px;">DAY 2: THE MYTHICAL KINGDOM</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Anegundi Town (Offbeat)</strong> - Visit older temples, local crafts, and Ramayana history.</p>
          <p style="margin:2px 0; font-size:12px;"><strong>Sanapur Lake (Offbeat)</strong> - Coracle boat ride amongst granite boulders.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-green); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-green); font-size:11px;">DAY 3: THE PEPPER QUEEN FORTRESS</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Mirjan Fort (Offbeat)</strong> - Walk inside a moss-covered medieval double-walled fort near Kumta.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-purple); padding-left:10px;">
          <strong style="color:var(--accent-purple); font-size:11px;">DAY 4: THE ANCIENT CAPITAL</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Banavasi Town (Hidden)</strong> - Visit the 1,500-year-old Madhukeshwara Temple in Karnataka's oldest town.</p>
        </div>
      </div>
      <p style="margin-top:10px; font-size:11px; color:var(--text-secondary);">
        <i>Route maps drawn. Alternate offbeat recommendations added to mitigate crowd bottlenecks.</i>
      </p>
    `;
  }
  // SCENARIO 3: Monsoon / Rainforest (2 Days)
  else if (query.includes("monsoon") || query.includes("rainforest") || query.includes("forest")) {
    placesToRoute = [
      state.places.find(p => p.id === "kavaledurga"),
      state.places.find(p => p.id === "barkana-falls"),
      state.places.find(p => p.id === "kundadri"),
      state.places.find(p => p.id === "gudavi-sanctuary")
    ];
    sustainabilityScore = 93;
    scoreText = "Highly Sustainable (93/100)";
    
    responseHtml = `
      <p>🌲 <strong>I've built your 2-Day Western Ghats Monsoon Explorer!</strong></p>
      <p>Perfect for rain lovers and nature treks, based around Thirthahalli and Agumbe. Sustainability Score: <strong>93/100</strong>.</p>
      
      <div class="itinerary-details" style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
        <div class="day-box" style="border-left:2px solid var(--accent-green); padding-left:10px; margin-bottom:4px;">
          <strong style="color:var(--accent-green); font-size:11px;">DAY 1: FOREST FORTRESS & WATERFALLS</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Kavaledurga Fort (Offbeat)</strong> - Jungle fortress trek in monsoon rain.</p>
          <p style="margin:2px 0; font-size:12px;"><strong>Barkana Falls (Offbeat)</strong> - Breathtaking waterfall peak inside rainforest canopy.</p>
        </div>
        <div class="day-box" style="border-left:2px solid var(--accent-green); padding-left:10px;">
          <strong style="color:var(--accent-green); font-size:11px;">DAY 2: HILLS & BIRD MIGRATION</strong>
          <p style="margin:2px 0; font-size:12px;"><strong>Kundadri Hills (Offbeat)</strong> - Jain temple on a cliff surrounded by fog.</p>
          <p style="margin:2px 0; font-size:12px;"><strong>Gudavi Sanctuary (Offbeat)</strong> - Quiet lakeside bird watching shelter.</p>
        </div>
      </div>
    `;
  }
  // SCENARIO 4: Dynamic Conversation - Chat Modifications
  else if (query.includes("remove") || query.includes("trek") || query.includes("no trek")) {
    // Modify itinerary
    placesToRoute = [
      state.places.find(p => p.id === "jog-falls"),
      state.places.find(p => p.id === "barkana-falls"),
      state.places.find(p => p.id === "gudavi-sanctuary"),
      state.places.find(p => p.id === "apsarakonda")
    ];
    sustainabilityScore = 90;
    scoreText = "Eco-Friendly (90/100)";
    
    responseHtml = `
      <p>👌 <strong>No problem. I've updated the plan!</strong></p>
      <p>I have removed the <strong>Kavaledurga Fort trek</strong> due to steep wet paths, and replaced it with the serene <strong>Gudavi Bird Sanctuary</strong> lake stroll, which requires no climbing. Sustainability Score: <strong>90/100</strong>.</p>
      <p>Map route updated dynamically.</p>
    `;
  }
  else if (query.includes("waterfall") || query.includes("add waterfall")) {
    // Add Ganalu Falls
    placesToRoute = [
      state.places.find(p => p.id === "mysore-palace"),
      state.places.find(p => p.id === "melukote"),
      state.places.find(p => p.id === "ganalu-falls")
    ];
    sustainabilityScore = 89;
    scoreText = "Balanced (89/100)";
    
    responseHtml = `
      <p>🌊 <strong>Got it! Adding a hidden waterfall nearby.</strong></p>
      <p>I've added the offbeat <strong>Ganalu Hidden Falls</strong> on the Shimsha River to your route. It is relatively crowd-free compared to Shivanasamudra Falls and offers a dramatic rocky environment. Sustainability Score: <strong>89/100</strong>.</p>
      <p>Updated route connecting Mysuru Palace → Melukote → Ganalu Falls has been drawn.</p>
    `;
  }
  // DEFAULT MOCK RESPONSE
  else {
    placesToRoute = [
      state.places.find(p => p.id === "hampi"),
      state.places.find(p => p.id === "anegundi"),
      state.places.find(p => p.id === "sanapur-lake")
    ];
    sustainabilityScore = 80;
    scoreText = "Balanced (80/100)";
    
    responseHtml = `
      <p>👋 <strong>Plan created matching your interests!</strong></p>
      <p>I have set up a balanced route starting from Hampi and exploring its quiet surrounding villages (Anegundi & Sanapur). Sustainability index: <strong>80/100</strong>.</p>
      <p>Click "View Details" on the map or ask me to modify it! (e.g. "add a waterfall", "remove trekking").</p>
    `;
  }
  
  // Set state itinerary & draw route
  state.currentItinerary = placesToRoute.filter(Boolean);
  drawItineraryRoute(state.currentItinerary);
  
  // Render Assistant Message
  appendChatMessage("assistant", responseHtml);
  
  // Update Map Overlay & Header Widget
  updateItineraryOverlayUI();
  updateSustainabilityWidget(sustainabilityScore, scoreText);
};

const updateItineraryOverlayUI = () => {
  const overlay = document.getElementById("itinerary-map-overlay");
  const routeList = document.getElementById("itinerary-overlay-route-list");
  
  if (state.currentItinerary.length === 0) {
    overlay.style.display = "none";
    return;
  }
  
  overlay.style.display = "flex";
  routeList.innerHTML = `<div class="itinerary-route-steps"></div>`;
  const container = routeList.querySelector(".itinerary-route-steps");
  
  state.currentItinerary.forEach((place, index) => {
    const step = document.createElement("div");
    step.className = `itinerary-route-step ${place.category}`;
    step.innerHTML = `
      <div class="step-dot">${index + 1}</div>
      <div class="step-info">
        <span class="day-label">Point ${index + 1}</span>
        <span class="place-name">${place.name}</span>
        <span class="type-label" style="text-transform: capitalize;">${place.type} · ${place.district}</span>
      </div>
    `;
    container.appendChild(step);
  });
};

const updateSustainabilityWidget = (score, text) => {
  const valText = document.getElementById("tourism-index-val");
  const widget = document.querySelector(".sustainability-badge-header");
  
  valText.textContent = text;
  
  // Update styling
  if (score >= 85) {
    widget.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
    widget.style.borderColor = "rgba(16, 185, 129, 0.3)";
    widget.querySelector(".badge-icon").style.color = "var(--accent-green)";
  } else if (score >= 65) {
    widget.style.backgroundColor = "rgba(245, 158, 11, 0.1)";
    widget.style.borderColor = "rgba(245, 158, 11, 0.3)";
    widget.querySelector(".badge-icon").style.color = "var(--accent-warning)";
  } else {
    widget.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
    widget.style.borderColor = "rgba(239, 68, 68, 0.3)";
    widget.querySelector(".badge-icon").style.color = "var(--accent-danger)";
  }
};

// ==========================================
// 8. 3D PANORAMA VIRTUAL EXPLORER
// ==========================================
const init3DSelector = () => {
  const btns = document.querySelectorAll(".tour-option-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const panoKey = btn.getAttribute("data-panorama");
      loadPanorama(panoKey);
    });
  });
};

const loadPanorama = (panoKey) => {
  const viewerContainer = document.getElementById("panorama-viewer");
  viewerContainer.innerHTML = ""; // Clear existing viewer
  
  // Titles mapping
  const panoTitles = {
    hampi: { title: "Stone Chariot, Hampi", desc: "Monolithic sculpture ruins of the Vijayanagara Empire", path: "assets/hampi_360.jpg" },
    cavaledurga: { title: "Kavaledurga Fort", desc: "Ruins of 9th-century fortress in Western Ghats rainforest", path: "assets/cavaledurga_360.jpg" },
    mirjan: { title: "Mirjan Fort Ruins", desc: "Moss-carpeted 16th-century fortress bastions", path: "assets/mirjan_360.jpg" },
    apsarakonda: { title: "Apsarakonda Falls & Caves", desc: "Hidden waterfall pond opening to Honnavar beach", path: "assets/apsarakonda_360.jpg" }
  };
  
  const currentTour = panoTitles[panoKey] || panoTitles["hampi"];
  
  // Update Title Overlay
  document.getElementById("pano-title").textContent = currentTour.title;
  document.getElementById("pano-desc").textContent = currentTour.desc;
  
  // Load Pannellum
  state.panoViewer = pannellum.viewer('panorama-viewer', {
    type: 'equirectangular',
    panorama: currentTour.path,
    autoLoad: true,
    compass: false,
    showZoomCtrl: true,
    showFullscreenCtrl: true
  });
};

// ==========================================
// 9. CONTRIBUTOR HUB (Form & Verification Simulation)
// ==========================================
const initContributorForm = () => {
  const form = document.getElementById("submission-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    processContributionSubmission();
  });
};

const processContributionSubmission = () => {
  const latVal = document.getElementById("submit-lat").value;
  const lngVal = document.getElementById("submit-lng").value;
  
  if (!latVal || !lngVal) {
    alert("Please select and pin a location coordinates on the map before submitting.");
    return;
  }
  
  const name = document.getElementById("submit-name").value.trim();
  const type = document.getElementById("submit-type").value;
  const district = document.getElementById("submit-district").value.trim();
  const desc = document.getElementById("submit-desc").value.trim();
  const link = document.getElementById("submit-video").value;
  
  // Show Verification Panel
  const progressBox = document.getElementById("verification-progress");
  progressBox.style.display = "block";
  
  // Reset Step states
  const steps = ["step-user", "step-ai", "step-community", "step-admin"];
  steps.forEach(id => {
    const el = document.getElementById(id);
    el.className = "timeline-step pending";
  });
  
  // Timeline Animation Loop
  // Step 1: Submitted
  setTimeout(() => {
    document.getElementById("step-user").className = "timeline-step completed";
    document.getElementById("step-ai").className = "timeline-step active";
  }, 500);
  
  // Step 2: AI Check
  setTimeout(() => {
    document.getElementById("step-ai").className = "timeline-step completed";
    document.getElementById("step-community").className = "timeline-step active";
  }, 2500);
  
  // Step 3: Community Consensus
  setTimeout(() => {
    document.getElementById("step-community").className = "timeline-step completed";
    document.getElementById("step-admin").className = "timeline-step active";
  }, 4500);
  
  // Step 4: Admin Approved & Added Live!
  setTimeout(() => {
    document.getElementById("step-admin").className = "timeline-step completed";
    
    // Add to Local Places State dynamically
    const newId = "contributed-" + Date.now();
    const newPlaceObj = {
      id: newId,
      name: name,
      category: "hidden",
      type: type,
      district: district,
      lat: parseFloat(latVal),
      lng: parseFloat(lngVal),
      description: desc + " (Community verified contribution by local explorer.)",
      crowd: "low",
      sustainability: 94,
      bestTime: "Post-Monsoon",
      image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80",
      panorama: null,
      similar: ["hampi", "anegundi"]
    };
    
    // Append to local arrays
    state.places.push(newPlaceObj);
    state.filteredPlaces.push(newPlaceObj);
    
    // Clear and redraw map
    applyFilters();
    
    // Switch to Discover tab & show details
    setTimeout(() => {
      document.getElementById("tab-discover").click();
      
      // Select the newly added place
      selectPlace(newId);
      openPlaceDetails(newId);
      
      // Reset form and verification UI
      document.getElementById("submission-form").reset();
      progressBox.style.display = "none";
      if (state.contributeMarker) {
        state.map.removeLayer(state.contributeMarker);
        state.contributeMarker = null;
      }
      document.getElementById('submit-coord-text').innerHTML = "Click on the map to pin location";
    }, 1500);
    
  }, 6500);
};
