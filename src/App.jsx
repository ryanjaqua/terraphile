import React, { useState, useEffect, useMemo } from 'react';
import api, { setAuthToken } from './api.js';

// Complete Species Database with geographic data
const speciesDatabase = {
  Cycadaceae: {
    Cycas: [
      { id: 1, scientific: "Cycas revoluta", common: ["Sago Palm", "Japanese Cycad"], status: "LC", cites: "II", native: "Southern Japan, Ryukyu Islands", countries: ["Japan", "China"], height: "1-3m", trend: "Stable", threats: ["Habitat Loss", "Over-collection"], protected: ["Yakushima NP", "Amami-Oshima NP"], gbifCount: 2847, 
        range: { minLat: 24, maxLat: 35, minLng: 123, maxLng: 142 },
        occurrences: [
          {location: "Kyushu", country: "Japan", lat: 33.5904, lng: 130.4017, year: 2020, collector: "Y. Tanaka", institution: "Tokyo Botanical Garden"},
          {location: "Okinawa", country: "Japan", lat: 26.2124, lng: 127.6792, year: 2019, collector: "K. Yamamoto", institution: "University of Ryukyus"},
        ]
      },
      { id: 2, scientific: "Cycas beddomei", common: ["Beddome's Cycad"], status: "EN", cites: "I", native: "Andhra Pradesh, India", countries: ["India"], height: "2-4m", trend: "Decreasing", threats: ["Habitat Loss", "Bark Harvesting", "Fire"], protected: ["Tirumala Hills Reserve"], gbifCount: 156,
        range: { minLat: 13, maxLat: 17, minLng: 77, maxLng: 81 },
        occurrences: [{location: "Tirumala Hills", country: "India", lat: 13.6833, lng: 79.3500, year: 2018, collector: "R. Singh", institution: "Botanical Survey of India"}]
      },
      { id: 3, scientific: "Cycas wadei", common: ["Palawan Cycad"], status: "CR", cites: "II", native: "Culion Island, Philippines", countries: ["Philippines"], height: "3-6m", trend: "Decreasing", threats: ["Habitat Conversion", "Poaching"], protected: [], gbifCount: 34,
        range: { minLat: 11.5, maxLat: 12.2, minLng: 119.8, maxLng: 120.3 },
        occurrences: [{location: "Culion Island", country: "Philippines", lat: 11.8833, lng: 120.0167, year: 2020, collector: "U. Ferreras", institution: "University of Guam"}]
      },
      { id: 4, scientific: "Cycas micronesica", common: ["Micronesian Cycad"], status: "EN", cites: "II", native: "Guam, Palau, Yap", countries: ["Guam", "Palau", "Micronesia"], height: "5-12m", trend: "Decreasing", threats: ["Asian Cycad Scale", "Habitat Loss"], protected: [], gbifCount: 287,
        range: { minLat: 7, maxLat: 14, minLng: 131, maxLng: 145 },
        occurrences: [{location: "Guam", country: "Guam", lat: 13.4443, lng: 144.7937, year: 2019, collector: "T. Marler", institution: "University of Guam"}]
      },
      { id: 5, scientific: "Cycas debaoensis", common: ["Debao Cycad"], status: "CR", cites: "II", native: "Guangxi, China", countries: ["China", "Vietnam"], height: "1-2m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 23,
        range: { minLat: 22, maxLat: 24, minLng: 105, maxLng: 108 },
        occurrences: [{location: "Guangxi", country: "China", lat: 23.05, lng: 106.75, year: 2018, collector: "L. Zhang", institution: "Fairy Lake BG"}]
      },
      { id: 6, scientific: "Cycas rumphii", common: ["Queen Sago"], status: "NT", cites: "II", native: "Indonesia, Papua New Guinea", countries: ["Indonesia", "Papua New Guinea", "Australia"], height: "8-15m", trend: "Stable", threats: ["Coastal Development"], protected: [], gbifCount: 456,
        range: { minLat: -10, maxLat: 5, minLng: 120, maxLng: 155 },
        occurrences: [{location: "Papua", country: "Indonesia", lat: -2.5489, lng: 140.7037, year: 2018, collector: "C. Ridsdale", institution: "Naturalis Leiden"}]
      },
    ]
  },
  Zamiaceae: {
    Encephalartos: [
      { id: 101, scientific: "Encephalartos altensteinii", common: ["Eastern Cape Giant Cycad"], status: "VU", cites: "I", native: "South Africa", countries: ["South Africa"], height: "2-5m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 365, range: { minLat: -35.3, maxLat: -31.3, minLng: 24.5, maxLng: 28.5 }, occurrences: [{location: "Eastern Cape", country: "South Africa", lat: -33.3, lng: 26.5, year: 2020, collector: "N. Crouch", institution: "KEW"}] },
      { id: 102, scientific: "Encephalartos arenarius", common: ["Alexandria Cycad"], status: "EN", cites: "I", native: "South Africa", countries: ["South Africa"], height: "2-5m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 152, range: { minLat: -35.7, maxLat: -31.7, minLng: 24.4, maxLng: 28.4 }, occurrences: [{location: "Alexandria", country: "South Africa", lat: -33.7, lng: 26.4, year: 2022, collector: "P. Vorster", institution: "INECOL"}] },
      { id: 103, scientific: "Encephalartos barteri", common: ["Barteri's Cycad"], status: "VU", cites: "I", native: "Nigeria", countries: ["Nigeria", "Ghana", "Benin"], height: "2-5m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 269, range: { minLat: 5.5, maxLat: 9.5, minLng: 2.0, maxLng: 6.0 }, occurrences: [{location: "Nigeria", country: "Nigeria", lat: 7.5, lng: 4.0, year: 2023, collector: "R. Osborne", institution: "University of Pretoria"}] },
      { id: 104, scientific: "Encephalartos ferox", common: ["Zululand Cycad"], status: "NT", cites: "I", native: "South Africa", countries: ["South Africa", "Mozambique"], height: "2-5m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 107, range: { minLat: -29.0, maxLat: -25.0, minLng: 30.5, maxLng: 34.5 }, occurrences: [{location: "Maputaland", country: "South Africa", lat: -27.0, lng: 32.5, year: 2020, collector: "Q. Luke", institution: "University of Pretoria"}] },
      { id: 105, scientific: "Encephalartos horridus", common: ["Eastern Cape Blue Cycad"], status: "EN", cites: "I", native: "South Africa", countries: ["South Africa"], height: "1-3m", trend: "Decreasing", threats: ["Collection", "Poaching"], protected: [], gbifCount: 486, range: { minLat: -35.8, maxLat: -31.8, minLng: 23.4, maxLng: 27.4 }, occurrences: [{location: "Uitenhage", country: "South Africa", lat: -33.8, lng: 25.4, year: 2023, collector: "Q. Luke", institution: "MBC"}] },
      { id: 106, scientific: "Encephalartos woodii", common: ["Wood's Cycad"], status: "EW", cites: "I", native: "South Africa", countries: ["South Africa"], height: "2-6m", trend: "Decreasing", threats: ["Extinct in Wild"], protected: [], gbifCount: 52, range: { minLat: -30.5, maxLat: -26.5, minLng: 29.0, maxLng: 33.0 }, occurrences: [{location: "Ngoye Forest", country: "South Africa", lat: -28.5, lng: 31.0, year: 2022, collector: "M. Calonje", institution: "Missouri BG"}] },
      { id: 107, scientific: "Encephalartos latifrons", common: ["Albany Cycad"], status: "CR", cites: "I", native: "South Africa", countries: ["South Africa"], height: "2-4m", trend: "Decreasing", threats: ["Collection", "Poaching"], protected: [], gbifCount: 89, range: { minLat: -34, maxLat: -32, minLng: 25, maxLng: 27 }, occurrences: [{location: "Albany", country: "South Africa", lat: -33.5, lng: 26.5, year: 2021, collector: "J. Donaldson", institution: "SANBI"}] },
      { id: 108, scientific: "Encephalartos transvenosus", common: ["Modjadji Cycad"], status: "CR", cites: "I", native: "South Africa", countries: ["South Africa"], height: "8-13m", trend: "Decreasing", threats: ["Collection", "Fire"], protected: ["Modjadji Nature Reserve"], gbifCount: 272, range: { minLat: -25.6, maxLat: -21.6, minLng: 28.3, maxLng: 32.3 }, occurrences: [{location: "Modjadji", country: "South Africa", lat: -23.6, lng: 30.3, year: 2020, collector: "M. Calonje", institution: "University of Pretoria"}] },
    ],
    Zamia: [
      { id: 197, scientific: "Zamia integrifolia", common: ["Florida Coontie"], status: "NT", cites: "II", native: "United States", countries: ["United States", "Cuba", "Bahamas"], height: "0.5-1m", trend: "Stable", threats: ["Habitat Loss"], protected: [], gbifCount: 218, range: { minLat: 24.0, maxLat: 28.0, minLng: -82.2, maxLng: -78.2 }, occurrences: [{location: "Florida", country: "United States", lat: 26.0, lng: -80.2, year: 2021, collector: "N. Crouch", institution: "Missouri BG"}] },
      { id: 198, scientific: "Zamia furfuracea", common: ["Cardboard Palm"], status: "EN", cites: "II", native: "Mexico", countries: ["Mexico"], height: "1-1.5m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 432, range: { minLat: 17.2, maxLat: 21.2, minLng: -98.1, maxLng: -94.1 }, occurrences: [{location: "Veracruz", country: "Mexico", lat: 19.2, lng: -96.1, year: 2020, collector: "A. Vovides", institution: "Fairchild TG"}] },
      { id: 199, scientific: "Zamia pygmaea", common: ["Pygmy Zamia"], status: "CR", cites: "II", native: "Cuba", countries: ["Cuba"], height: "0.1-0.3m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 355, range: { minLat: 19.5, maxLat: 23.5, minLng: -79.5, maxLng: -75.5 }, occurrences: [{location: "Cuba", country: "Cuba", lat: 21.5, lng: -77.5, year: 2023, collector: "P. Vorster", institution: "East African Herbarium"}] },
      { id: 200, scientific: "Zamia pseudoparasitica", common: ["Monkey Puzzle Zamia"], status: "VU", cites: "II", native: "Panama", countries: ["Panama"], height: "1-2m", trend: "Decreasing", threats: ["Deforestation"], protected: [], gbifCount: 441, range: { minLat: 6.0, maxLat: 10.0, minLng: -79.5, maxLng: -75.5 }, occurrences: [{location: "Darién", country: "Panama", lat: 8.0, lng: -77.5, year: 2022, collector: "J. Bösenberg", institution: "East African Herbarium"}] },
    ],
    Dioon: [
      { id: 163, scientific: "Dioon edule", common: ["Virgin's Palm"], status: "NT", cites: "I", native: "Mexico", countries: ["Mexico"], height: "3-10m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 201, range: { minLat: 21.5, maxLat: 25.5, minLng: -101.5, maxLng: -97.5 }, occurrences: [{location: "Tamaulipas", country: "Mexico", lat: 23.5, lng: -99.5, year: 2019, collector: "N. Crouch", institution: "East African Herbarium"}] },
      { id: 164, scientific: "Dioon spinulosum", common: ["Giant Dioon"], status: "EN", cites: "I", native: "Mexico", countries: ["Mexico"], height: "10-16m", trend: "Decreasing", threats: ["Collection", "Habitat Loss"], protected: [], gbifCount: 131, range: { minLat: 16.0, maxLat: 20.0, minLng: -97.5, maxLng: -93.5 }, occurrences: [{location: "Veracruz", country: "Mexico", lat: 18.0, lng: -95.5, year: 2019, collector: "J. Bösenberg", institution: "Missouri BG"}] },
      { id: 165, scientific: "Dioon mejiae", common: ["Mejía's Dioon"], status: "EN", cites: "I", native: "Honduras", countries: ["Honduras"], height: "3-8m", trend: "Decreasing", threats: ["Collection"], protected: [], gbifCount: 94, range: { minLat: 12.5, maxLat: 16.5, minLng: -89.0, maxLng: -85.0 }, occurrences: [{location: "Honduras", country: "Honduras", lat: 14.5, lng: -87.0, year: 2023, collector: "M. Calonje", institution: "NYBG"}] },
    ],
    Ceratozamia: [
      { id: 178, scientific: "Ceratozamia mexicana", common: ["Mexican Horncone"], status: "VU", cites: "I", native: "Mexico", countries: ["Mexico"], height: "1-3m", trend: "Decreasing", threats: ["Collection", "Deforestation"], protected: [], gbifCount: 47, range: { minLat: 18.5, maxLat: 20.5, minLng: -98.0, maxLng: -96.0 }, occurrences: [{location: "Veracruz", country: "Mexico", lat: 19.5, lng: -97.0, year: 2018, collector: "J. Bösenberg", institution: "SANBI"}] },
      { id: 179, scientific: "Ceratozamia hildae", common: ["Bamboo Cycad"], status: "CR", cites: "I", native: "Mexico", countries: ["Mexico"], height: "1-2m", trend: "Decreasing", threats: ["Collection", "Deforestation"], protected: [], gbifCount: 86, range: { minLat: 20.3, maxLat: 22.3, minLng: -100.2, maxLng: -98.2 }, occurrences: [{location: "Querétaro", country: "Mexico", lat: 21.3, lng: -99.2, year: 2020, collector: "Q. Luke", institution: "KEW"}] },
    ],
    Macrozamia: [
      { id: 30, scientific: "Macrozamia communis", common: ["Burrawang"], status: "LC", cites: "II", native: "New South Wales, Australia", countries: ["Australia"], height: "1-2m", trend: "Stable", threats: ["Fire Regime Changes"], protected: ["Multiple NSW reserves"], gbifCount: 1234, range: { minLat: -37, maxLat: -28, minLng: 149, maxLng: 154 }, occurrences: [{location: "Sydney Region", country: "Australia", lat: -33.87, lng: 151.21, year: 2020, collector: "K. Hill", institution: "Royal Botanic Gardens Sydney"}] },
      { id: 31, scientific: "Macrozamia moorei", common: ["Moore's Cycad"], status: "LC", cites: "II", native: "Queensland, Australia", countries: ["Australia"], height: "4-7m", trend: "Stable", threats: ["Fire", "Drought"], protected: ["Carnarvon NP"], gbifCount: 678, range: { minLat: -26, maxLat: -23, minLng: 147, maxLng: 150 }, occurrences: [{location: "Carnarvon Gorge", country: "Australia", lat: -25.05, lng: 148.22, year: 2020, collector: "K. Hill", institution: "RBGS"}] },
    ],
    Lepidozamia: [
      { id: 70, scientific: "Lepidozamia peroffskyana", common: ["Pineapple Zamia"], status: "LC", cites: "II", native: "NSW, Queensland, Australia", countries: ["Australia"], height: "5-7m", trend: "Stable", threats: ["Fire"], protected: ["Various reserves"], gbifCount: 456, range: { minLat: -34, maxLat: -26, minLng: 150, maxLng: 154 }, occurrences: [{location: "Northern NSW", country: "Australia", lat: -29.50, lng: 152.93, year: 2019, collector: "K. Hill", institution: "RBGS"}] },
      { id: 71, scientific: "Lepidozamia hopei", common: ["Hope's Cycad"], status: "LC", cites: "II", native: "Queensland, Australia", countries: ["Australia"], height: "15-20m", trend: "Stable", threats: ["Cyclones"], protected: ["Daintree NP"], gbifCount: 234, range: { minLat: -20, maxLat: -15, minLng: 144, maxLng: 147 }, occurrences: [{location: "Daintree", country: "Australia", lat: -16.30, lng: 145.42, year: 2020, collector: "P. Forster", institution: "Queensland Herbarium"}] },
    ],
    Microcycas: [
      { id: 85, scientific: "Microcycas calocoma", common: ["Palma Corcho"], status: "CR", cites: "I", native: "Pinar del Río, Cuba", countries: ["Cuba"], height: "8-10m", trend: "Decreasing", threats: ["Habitat Loss", "Fire"], protected: ["Mil Cumbres Reserve"], gbifCount: 23, range: { minLat: 22, maxLat: 23, minLng: -84, maxLng: -83 }, occurrences: [{location: "Pinar del Río", country: "Cuba", lat: 22.42, lng: -83.70, year: 2019, collector: "C. Moya", institution: "Jardín Botánico Nacional"}] },
    ],
    Bowenia: [
      { id: 80, scientific: "Bowenia spectabilis", common: ["Zamia Fern"], status: "LC", cites: "II", native: "Queensland, Australia", countries: ["Australia"], height: "0.5-2m", trend: "Stable", threats: ["Fire"], protected: ["Various QLD reserves"], gbifCount: 345, range: { minLat: -23, maxLat: -15, minLng: 145, maxLng: 151 }, occurrences: [{location: "Byfield NP", country: "Australia", lat: -22.85, lng: 150.65, year: 2020, collector: "K. Hill", institution: "RBGS"}] },
    ],
  },
  Stangeriaceae: {
    Stangeria: [
      { id: 90, scientific: "Stangeria eriopus", common: ["Natal Grass Cycad"], status: "VU", cites: "I", native: "South Africa, Mozambique", countries: ["South Africa", "Mozambique"], height: "0.5-2m", trend: "Decreasing", threats: ["Habitat Loss", "Traditional Medicine"], protected: ["Various KwaZulu-Natal reserves"], gbifCount: 289, range: { minLat: -32, maxLat: -25, minLng: 28, maxLng: 36 }, occurrences: [{location: "KwaZulu-Natal Coast", country: "South Africa", lat: -29.85, lng: 31.02, year: 2020, collector: "J. Donaldson", institution: "SANBI"}] },
    ],
  }
};

// Family geographic ranges for the map
const familyRanges = {
  Cycadaceae: {
    color: "#059669",
    regions: [
      { name: "East Asia", minLat: 20, maxLat: 40, minLng: 100, maxLng: 145 },
      { name: "Southeast Asia", minLat: -10, maxLat: 20, minLng: 95, maxLng: 145 },
      { name: "South Asia", minLat: 5, maxLat: 20, minLng: 70, maxLng: 90 },
    ]
  },
  Zamiaceae: {
    color: "#0d9488",
    regions: [
      { name: "Southern Africa", minLat: -35, maxLat: -20, minLng: 15, maxLng: 40 },
      { name: "Mexico & Central America", minLat: 7, maxLat: 28, minLng: -110, maxLng: -75 },
      { name: "Australia", minLat: -40, maxLat: -10, minLng: 110, maxLng: 155 },
    ]
  },
  Stangeriaceae: {
    color: "#7c3aed",
    regions: [
      { name: "South Africa", minLat: -35, maxLat: -25, minLng: 25, maxLng: 35 },
    ]
  }
};

// Genus summary data
const genusInfo = {
  Cycas: { family: "Cycadaceae", count: 115, distribution: "Asia-Pacific", concern: 62, height: "3-10m" },
  Encephalartos: { family: "Zamiaceae", count: 65, distribution: "Africa", concern: 85, height: "2-15m" },
  Zamia: { family: "Zamiaceae", count: 70, distribution: "Americas", concern: 45, height: "0.3-3m" },
  Macrozamia: { family: "Zamiaceae", count: 40, distribution: "Australia", concern: 25, height: "1-8m" },
  Dioon: { family: "Zamiaceae", count: 18, distribution: "Mexico-C.America", concern: 70, height: "3-15m" },
  Ceratozamia: { family: "Zamiaceae", count: 35, distribution: "Mexico-Guatemala", concern: 80, height: "1-3m" },
  Microcycas: { family: "Zamiaceae", count: 1, distribution: "Cuba", concern: 100, height: "8-10m" },
  Lepidozamia: { family: "Zamiaceae", count: 2, distribution: "E Australia", concern: 0, height: "7-20m" },
  Bowenia: { family: "Stangeriaceae", count: 2, distribution: "NE Australia", concern: 0, height: "0.5-2m" },
  Stangeria: { family: "Stangeriaceae", count: 1, distribution: "South Africa", concern: 100, height: "0.5-2m" },
};

// Flatten species for easy access
const getAllSpecies = () => {
  const all = [];
  Object.entries(speciesDatabase).forEach(([family, genera]) => {
    Object.entries(genera).forEach(([genus, species]) => {
      species.forEach(s => all.push({ ...s, genus, family }));
    });
  });
  return all;
};

// Modern Conservation Status Badge with glass effect
const StatusBadge = ({ status, size = "sm" }) => {
  const config = {
    CR: { bg: "from-red-600 to-red-700", glow: "shadow-red-500/30", label: "Critically Endangered", icon: "🔴" },
    EN: { bg: "from-orange-500 to-orange-600", glow: "shadow-orange-500/30", label: "Endangered", icon: "🟠" },
    VU: { bg: "from-amber-500 to-amber-600", glow: "shadow-amber-500/30", label: "Vulnerable", icon: "🟡" },
    NT: { bg: "from-lime-500 to-lime-600", glow: "shadow-lime-500/30", label: "Near Threatened", icon: "🟢" },
    LC: { bg: "from-emerald-500 to-emerald-600", glow: "shadow-emerald-500/30", label: "Least Concern", icon: "💚" },
    EW: { bg: "from-slate-600 to-slate-700", glow: "shadow-slate-500/30", label: "Extinct in Wild", icon: "⚫" }
  };
  const c = config[status] || config.LC;
  const sizeClass = size === "lg" ? "px-4 py-2 text-sm" : "px-2.5 py-1 text-xs";
  
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${c.bg} text-white font-semibold ${sizeClass} shadow-lg ${c.glow} backdrop-blur-sm`}>
      <span className="text-[0.65em]">{c.icon}</span>
      {status}
      {size === "lg" && <span className="opacity-80 font-normal ml-1">· {c.label}</span>}
    </span>
  );
};

// Glass card component
const GlassCard = ({ children, className = "", hover = true, onClick }) => (
  <div 
    onClick={onClick}
    className={`
      relative overflow-hidden rounded-2xl
      bg-white/70 backdrop-blur-xl
      border border-white/50
      shadow-[0_8px_32px_rgba(0,0,0,0.08)]
      ${hover ? 'hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] hover:bg-white/80 hover:-translate-y-1 transition-all duration-300 cursor-pointer' : ''}
      ${className}
    `}
  >
    {children}
  </div>
);


// Realistic 3D Globe Component with atmosphere and lighting
const RealisticGlobe = ({ selectedFamily, onSelectFamily, allSpecies, userCollection }) => {
  const [rotation, setRotation] = useState({ x: -15, y: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [worldData, setWorldData] = useState(null);
  const [loading, setLoading] = useState(true);

  const statusColors = {
    CR: "#ef4444", EN: "#f97316", VU: "#eab308",
    NT: "#84cc16", LC: "#22c55e", EW: "#64748b"
  };

  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(res => res.json())
      .then(data => { setWorldData(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const project = (lat, lng, rotX, rotY, radius = 180) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + rotY) * (Math.PI / 180);
    const rotXRad = rotX * (Math.PI / 180);
    let x = radius * Math.sin(phi) * Math.cos(theta);
    let y = radius * Math.cos(phi);
    let z = radius * Math.sin(phi) * Math.sin(theta);
    const y2 = y * Math.cos(rotXRad) - z * Math.sin(rotXRad);
    const z2 = y * Math.sin(rotXRad) + z * Math.cos(rotXRad);
    return { x: x + 220, y: -y2 + 220, z: z2, visible: z2 > -5 };
  };

  const decodeArcs = useMemo(() => {
    if (!worldData) return [];
    const { arcs, transform } = worldData;
    const { scale: s, translate: t } = transform;
    return arcs.map(arc => {
      let x = 0, y = 0;
      return arc.map(([dx, dy]) => {
        x += dx; y += dy;
        return [x * s[0] + t[0], y * s[1] + t[1]];
      });
    });
  }, [worldData]);

  const getCountryPaths = React.useCallback((rotX, rotY) => {
    if (!worldData || !decodeArcs.length) return [];
    const decodeArc = (idx) => idx < 0 ? [...decodeArcs[~idx]].reverse() : decodeArcs[idx];
    const decodeRing = (ring) => ring.flatMap(idx => decodeArc(idx));
    const countries = worldData.objects.countries?.geometries || [];
    const paths = [];

    countries.forEach(country => {
      const processArcs = (arcsData) => {
        arcsData.forEach(ring => {
          const coords = decodeRing(ring);
          if (coords.length < 3) return;
          let pathStr = '';
          let visibleCount = 0;
          const projectedCoords = coords.map(([lng, lat]) => {
            const p = project(lat, lng, rotX, rotY);
            if (p.visible) visibleCount++;
            return p;
          });
          if (visibleCount < coords.length * 0.1) return;
          projectedCoords.forEach((p, i) => {
            if (i === 0) pathStr += `M${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            else pathStr += `L${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          });
          pathStr += 'Z';
          paths.push({ path: pathStr, opacity: visibleCount / coords.length });
        });
      };
      if (country.type === 'Polygon') processArcs(country.arcs);
      else if (country.type === 'MultiPolygon') country.arcs.forEach(p => processArcs(p));
    });
    return paths;
  }, [worldData, decodeArcs]);

  const countryPaths = useMemo(() => getCountryPaths(rotation.x, rotation.y), [getCountryPaths, rotation.x, rotation.y]);

  const handleMouseDown = (e) => { setIsDragging(true); setDragStart({ x: e.clientX, y: e.clientY }); };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotation(r => ({ x: Math.max(-85, Math.min(85, r.x + dy * 0.4)), y: r.y + dx * 0.4 }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };
  const handleMouseUp = () => setIsDragging(false);
  const handleWheel = (e) => { e.preventDefault(); setScale(s => Math.max(0.6, Math.min(2.5, s - e.deltaY * 0.002))); };

  useEffect(() => {
    if (isDragging || loading) return;
    const interval = setInterval(() => setRotation(r => ({ ...r, y: r.y + 0.12 })), 50);
    return () => clearInterval(interval);
  }, [isDragging, loading]);

  const speciesPoints = useMemo(() => {
    const points = [];
    const filteredSpecies = selectedFamily ? allSpecies.filter(s => s.family === selectedFamily) : allSpecies;
    filteredSpecies.forEach(species => {
      (species.occurrences || []).forEach(occ => {
        const p = project(occ.lat, occ.lng, rotation.x, rotation.y);
        if (p.visible) {
          const inCollection = userCollection.some(c => c.speciesId === species.id);
          points.push({ ...p, species, occurrence: occ, color: statusColors[species.status], inCollection });
        }
      });
    });
    return points.sort((a, b) => a.z - b.z);
  }, [allSpecies, rotation, selectedFamily, userCollection]);

  const stars = useMemo(() => Array.from({ length: 100 }, () => ({
    x: Math.random() * 500, y: Math.random() * 500, r: Math.random() * 1.2 + 0.3, opacity: Math.random() * 0.6 + 0.2
  })), []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[500px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-400/30 border-t-teal-400 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-teal-300 font-medium">Loading Earth data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 shadow-2xl">
      {/* Ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <svg
        viewBox="0 0 440 440"
        className="w-full h-[500px]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <defs>
          {/* Realistic Earth gradient */}
          <radialGradient id="earthGradient" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="40%" stopColor="#134e4a" />
            <stop offset="80%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
          
          {/* Ocean gradient */}
          <radialGradient id="oceanGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#164e63" />
            <stop offset="50%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>
          
          {/* Atmosphere glow */}
          <radialGradient id="atmosphereGlow" cx="50%" cy="50%">
            <stop offset="85%" stopColor="transparent" />
            <stop offset="92%" stopColor="rgba(45, 212, 191, 0.15)" />
            <stop offset="97%" stopColor="rgba(45, 212, 191, 0.08)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          
          {/* Sun lighting */}
          <radialGradient id="sunLight" cx="25%" cy="25%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          
          {/* Point glow */}
          <filter id="pointGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Stars background */}
        {stars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} fill="white" opacity={star.opacity} />
        ))}

        {/* Globe base with atmosphere */}
        <g transform={`translate(220, 220) scale(${scale}) translate(-220, -220)`}>
          {/* Outer atmosphere glow */}
          <circle cx="220" cy="220" r="200" fill="url(#atmosphereGlow)" />
          
          {/* Ocean sphere */}
          <circle cx="220" cy="220" r="180" fill="url(#oceanGradient)" />
          
          {/* Countries */}
          <g>
            {countryPaths.map((cp, i) => (
              <path
                key={i}
                d={cp.path}
                fill="#2dd4bf"
                fillOpacity={0.35 * cp.opacity}
                stroke="#5eead4"
                strokeWidth="0.4"
                strokeOpacity={0.4 * cp.opacity}
              />
            ))}
          </g>
          
          {/* Sun highlight overlay */}
          <circle cx="220" cy="220" r="180" fill="url(#sunLight)" />
          
          {/* Species occurrence points */}
          {speciesPoints.map((point, i) => (
            <g key={i} filter={hoveredPoint === i ? "url(#pointGlow)" : undefined}>
              {point.inCollection && (
                <circle
                  cx={point.x} cy={point.y} r="8"
                  fill="none" stroke="#fbbf24" strokeWidth="2"
                  opacity="0.8"
                />
              )}
              <circle
                cx={point.x} cy={point.y}
                r={hoveredPoint === i ? 6 : 4}
                fill={point.color}
                stroke="white"
                strokeWidth={hoveredPoint === i ? 2 : 1}
                opacity={0.9}
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                onClick={() => setSelectedPoint(point)}
                style={{ cursor: 'pointer', transition: 'r 0.2s' }}
              />
            </g>
          ))}
          
          {/* Globe edge highlight */}
          <circle
            cx="220" cy="220" r="180"
            fill="none"
            stroke="url(#atmosphereGlow)"
            strokeWidth="3"
          />
        </g>
      </svg>

      {/* Hover tooltip */}
      {hoveredPoint !== null && speciesPoints[hoveredPoint] && (
        <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-xl text-white px-4 py-3 rounded-xl border border-teal-500/30 shadow-xl max-w-xs">
          <p className="font-semibold text-teal-300 italic">{speciesPoints[hoveredPoint].species.scientific}</p>
          <p className="text-sm text-slate-300">{speciesPoints[hoveredPoint].occurrence.location}</p>
          <div className="flex items-center gap-2 mt-1">
            <StatusBadge status={speciesPoints[hoveredPoint].species.status} />
            {speciesPoints[hoveredPoint].inCollection && (
              <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">⭐ Owned</span>
            )}
          </div>
        </div>
      )}

      {/* Selected point detail */}
      {selectedPoint && (
        <div className="absolute top-4 right-4 bg-slate-900/95 backdrop-blur-xl text-white p-5 rounded-2xl border border-teal-500/30 shadow-2xl max-w-sm">
          <button onClick={() => setSelectedPoint(null)} className="absolute top-3 right-3 text-slate-400 hover:text-white text-xl">×</button>
          <h3 className="font-bold text-lg text-teal-300 italic pr-6">{selectedPoint.species.scientific}</h3>
          <p className="text-slate-400 text-sm mb-3">{selectedPoint.species.common[0]}</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="text-white">{selectedPoint.occurrence.location}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Country</span><span className="text-white">{selectedPoint.occurrence.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Year</span><span className="text-white">{selectedPoint.occurrence.year}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Collector</span><span className="text-white">{selectedPoint.occurrence.collector}</span></div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-700">
            <StatusBadge status={selectedPoint.species.status} size="lg" />
          </div>
        </div>
      )}

      {/* Controls hint */}
      <div className="absolute bottom-4 right-4 text-slate-500 text-xs bg-slate-900/60 backdrop-blur px-3 py-2 rounded-lg">
        Drag to rotate · Scroll to zoom
      </div>

      {/* Family filter pills */}
      <div className="absolute top-4 left-4 flex gap-2">
        {Object.entries(familyRanges).map(([family, data]) => (
          <button
            key={family}
            onClick={() => onSelectFamily(selectedFamily === family ? null : family)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              selectedFamily === family 
                ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' 
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
            }`}
          >
            {family}
          </button>
        ))}
      </div>
    </div>
  );
};

// Top Header with User Profile Dropdown
const TopHeader = ({ user, isAdmin, onLogout, setCurrentPage, setSelectedSpecies, onOpenFeedback }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="fixed top-0 left-72 right-0 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 z-40 flex items-center justify-end px-8 gap-4">
      {/* Feedback Button */}
      <button
        onClick={onOpenFeedback}
        className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-xl text-sm font-medium transition-colors"
      >
        <span>💬</span>
        <span className="hidden sm:inline">Feedback</span>
      </button>

      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-slate-700 flex items-center gap-1">
              {user?.displayName || 'User'}
              {isAdmin && <span className="text-violet-500 text-xs">⚡</span>}
            </div>
            <div className="text-xs text-slate-400">{user?.email}</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white font-bold relative">
            {user?.displayName?.charAt(0).toUpperCase() || '?'}
            {isAdmin && (
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-violet-500 rounded-full flex items-center justify-center text-[8px] border-2 border-white">
                ⚡
              </div>
            )}
          </div>
          <span className="text-slate-400 text-sm">{showDropdown ? '▲' : '▼'}</span>
        </button>

        {showDropdown && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
            <div className="p-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                  {user?.displayName?.charAt(0).toUpperCase() || '?'}
                </div>
                <div>
                  <div className="font-semibold flex items-center gap-1">
                    {user?.displayName}
                    {isAdmin && <span className="text-yellow-300 text-xs">⚡ Admin</span>}
                  </div>
                  <div className="text-sm text-white/80">{user?.email}</div>
                </div>
              </div>
            </div>
            
            <div className="p-2">
              <button
                onClick={() => { setCurrentPage('profile'); setSelectedSpecies(null); setShowDropdown(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors text-left"
              >
                <span>👤</span>
                <span>My Profile</span>
              </button>
              <button
                onClick={() => { setCurrentPage('collection'); setSelectedSpecies(null); setShowDropdown(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors text-left"
              >
                <span>🌿</span>
                <span>My Collection</span>
              </button>
              {isAdmin && (
                <>
                  <button
                    onClick={() => { setCurrentPage('admin'); setSelectedSpecies(null); setShowDropdown(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-violet-600 hover:bg-violet-50 rounded-xl transition-colors text-left"
                  >
                    <span>⚙️</span>
                    <span>Admin Panel</span>
                  </button>
                  <button
                    onClick={() => { setCurrentPage('feedback-admin'); setSelectedSpecies(null); setShowDropdown(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-violet-600 hover:bg-violet-50 rounded-xl transition-colors text-left"
                  >
                    <span>📋</span>
                    <span>Manage Feedback</span>
                  </button>
                </>
              )}
            </div>
            
            <div className="p-2 border-t border-slate-100">
              <button
                onClick={() => { onLogout(); setShowDropdown(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left"
              >
                <span>🚪</span>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Modern Navigation with glass effect
const Navigation = ({ currentPage, setCurrentPage, setSelectedSpecies, isAdmin, customSpeciesCount, user, onLogout }) => {
  const navItems = [
    { id: 'home', label: 'Dashboard', icon: '◉' },
    { id: 'species', label: 'Species', icon: '❋' },
    { id: 'collection', label: 'Collection', icon: '◈' },
    { id: 'forum', label: 'Community', icon: '◎' },
  ];

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white z-50 flex flex-col">
      {/* Logo area with gradient accent */}
      <div className="p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-teal-600/20 via-emerald-600/10 to-transparent"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-xl shadow-lg shadow-teal-500/30">
              ❧
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent">
                Terraphile
              </h1>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3 tracking-wide uppercase">Living Fossils Database</p>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 px-4 py-2">
        <div className="space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setCurrentPage(item.id); setSelectedSpecies(null); }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                currentPage === item.id 
                  ? 'bg-gradient-to-r from-teal-600/30 to-emerald-600/20 text-teal-300 shadow-lg shadow-teal-900/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`text-lg transition-transform group-hover:scale-110 ${currentPage === item.id ? 'text-teal-400' : ''}`}>
                {item.icon}
              </span>
              <span className="font-medium">{item.label}</span>
              {currentPage === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-400"></div>
              )}
            </button>
          ))}

          {isAdmin && (
            <button
              onClick={() => { setCurrentPage('admin'); setSelectedSpecies(null); }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                currentPage === 'admin' 
                  ? 'bg-gradient-to-r from-violet-600/30 to-purple-600/20 text-violet-300' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-lg">⚙</span>
              <span className="font-medium">Admin</span>
              {customSpeciesCount > 0 && (
                <span className="ml-auto bg-violet-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                  {customSpeciesCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* User Profile Section */}
      <div className="px-4 pb-6">
        <button
          onClick={() => { setCurrentPage('profile'); setSelectedSpecies(null); }}
          className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
            currentPage === 'profile' 
              ? 'bg-gradient-to-r from-teal-600/30 to-emerald-600/20' 
              : 'bg-slate-800/30 hover:bg-slate-800/50'
          } border border-slate-700/30`}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white font-bold relative">
            {user?.displayName?.charAt(0).toUpperCase() || '?'}
            {isAdmin && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 rounded-full flex items-center justify-center text-[8px]">
                ⚡
              </div>
            )}
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-medium text-white truncate flex items-center gap-1">
              {user?.displayName || 'User'}
              {isAdmin && <span className="text-violet-400 text-xs">(Admin)</span>}
            </div>
            <div className="text-xs text-slate-400 truncate">{user?.email || ''}</div>
          </div>
          <span className="text-slate-500">›</span>
        </button>
      </div>
    </nav>
  );
};

// Modern Home Page
const HomePage = ({ setCurrentPage, allSpecies, userCollection, setGenusFilter }) => {
  const [selectedFamily, setSelectedFamily] = useState(null);

  return (
    <div className="space-y-8">
      {/* Mid-Century Modern Hero */}
      <section className="relative rounded-2xl overflow-hidden bg-teal-700 p-8">
        {/* Decorative circles */}
        <div className="absolute top-4 right-4 w-24 h-24 rounded-full border-4 border-amber-400/30"></div>
        <div className="absolute top-12 right-12 w-16 h-16 rounded-full bg-amber-400/20"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-amber-400/40"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center max-w-2xl mx-auto py-6">
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">
            CAUDEX <span className="font-light text-amber-300">Codex</span>
          </h1>
          <p className="text-teal-200 text-sm mb-8">355 species · 10 genera · The cycad encyclopedia</p>
          
          {/* Long Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search species, genera, or regions..."
              className="w-full px-6 py-4 pl-12 rounded-full bg-white text-slate-800 placeholder-slate-400 text-lg focus:outline-none focus:ring-4 focus:ring-amber-400/50 shadow-lg"
              onFocus={() => { setGenusFilter(''); setCurrentPage('species'); }}
            />
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-teal-600 text-lg">⌕</span>
            <button 
              onClick={() => { setGenusFilter(''); setCurrentPage('species'); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-semibold transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Collection Analytics */}
      {userCollection.length > 0 && (() => {
        const uniqueSpecies = new Set(userCollection.map(p => p.speciesId)).size;
        const totalPlants = userCollection.length;
        const photosCount = userCollection.reduce((sum, p) => sum + (p.photos?.length || 0), 0);
        
        // Get genera breakdown
        const generaCounts = {};
        userCollection.forEach(p => {
          const species = allSpecies.find(s => s.id === p.speciesId);
          if (species) {
            generaCounts[species.genus] = (generaCounts[species.genus] || 0) + 1;
          }
        });
        const topGenus = Object.entries(generaCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
        const generaCount = Object.keys(generaCounts).length;
        
        // Count endangered species
        const endangeredCount = userCollection.filter(p => {
          const species = allSpecies.find(s => s.id === p.speciesId);
          return species && ['CR', 'EN', 'EW'].includes(species.status);
        }).length;
        
        // Generate personality evaluation
        const getPersonality = () => {
          const traits = [];
          let title = "";
          let emoji = "🌿";
          
          // Based on collection size
          if (totalPlants >= 20) {
            title = "Certified Cycad Hoarder";
            emoji = "🏆";
            traits.push("Your neighbors have definitely noticed.");
          } else if (totalPlants >= 10) {
            title = "Serious Collector";
            emoji = "🎯";
            traits.push("You've moved past 'hobby' into 'lifestyle'.");
          } else if (totalPlants >= 5) {
            title = "Enthusiastic Amateur";
            emoji = "🌱";
            traits.push("Your wallet is starting to sweat.");
          } else {
            title = "Curious Beginner";
            emoji = "👀";
            traits.push("One does not simply own 'just one' cycad.");
          }
          
          // Based on diversity
          if (generaCount >= 5) {
            traits.push("A true connoisseur who refuses to specialize.");
          } else if (generaCount === 1 && totalPlants > 2) {
            traits.push(`Clearly has a ${topGenus} obsession. We don't judge.`);
          }
          
          // Based on endangered species
          if (endangeredCount >= 3) {
            traits.push("Conservation hero or just likes flexing rare plants? Yes.");
          } else if (endangeredCount > 0) {
            traits.push("Has expensive taste in extinction prevention.");
          }
          
          // Based on photos
          if (photosCount >= 10) {
            traits.push("Treats plants like influencer content. Respect.");
          } else if (photosCount === 0 && totalPlants > 2) {
            traits.push("Too busy growing plants to photograph them.");
          }
          
          // Based on species per plant ratio
          if (totalPlants > uniqueSpecies * 2) {
            traits.push("Buys backups for backups. Trust issues or just prepared?");
          }
          
          // Genus-specific jokes
          if (topGenus === 'Encephalartos') {
            traits.push("Bank account status: endangered.");
          } else if (topGenus === 'Cycas') {
            traits.push("Started with a 'sago palm' from Home Depot, didn't you?");
          } else if (topGenus === 'Zamia') {
            traits.push("Appreciates the underrated middle child of cycads.");
          } else if (topGenus === 'Dioon') {
            traits.push("Mexican cycad enthusiast. Excellent taste.");
          }
          
          return { title, emoji, traits: traits.slice(0, 3) };
        };
        
        const personality = getPersonality();
        
        return (
          <section className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => setCurrentPage('collection')}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <p className="text-sm text-slate-500 mb-1">Species in Collection</p>
                <p className="text-3xl font-bold text-teal-700">{uniqueSpecies}</p>
              </div>
              <div 
                onClick={() => setCurrentPage('collection')}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <p className="text-sm text-slate-500 mb-1">Total Plants</p>
                <p className="text-3xl font-bold text-teal-700">{totalPlants}</p>
              </div>
            </div>
            
            {/* AI Personality Evaluation */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{personality.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-bold text-slate-800">{personality.title}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-200 text-amber-800">AI Analysis</span>
                  </div>
                  <ul className="space-y-1">
                    {personality.traits.map((trait, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-amber-500">•</span>
                        {trait}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Genera Index */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-slate-800">Browse by Genus</h2>
          <button 
            onClick={() => { setGenusFilter(''); setCurrentPage('species'); }}
            className="text-teal-700 text-sm font-medium hover:text-teal-800"
          >
            View all →
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {Object.entries(genusInfo).map(([genus, info]) => {
            const genusSpecies = allSpecies.filter(s => s.genus === genus);
            const userHas = userCollection.filter(p => genusSpecies.some(s => s.id === p.speciesId)).length;
            
            return (
              <button
                key={genus}
                onClick={() => { setGenusFilter(genus); setCurrentPage('species'); }}
                className="group px-4 py-2 rounded-full bg-white hover:bg-teal-700 border border-slate-200 hover:border-teal-700 shadow-sm hover:shadow-md transition-all flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-amber-300"></span>
                <span className="font-medium text-slate-700 group-hover:text-white italic transition-colors">{genus}</span>
                <span className="text-xs text-slate-400 group-hover:text-teal-200 transition-colors">{info.count}</span>
                {userHas > 0 && (
                  <span className="text-xs font-bold text-amber-500 group-hover:text-amber-300">·{userHas}</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Globe Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800">Global Distribution</h2>
        </div>
        <RealisticGlobe
          selectedFamily={selectedFamily}
          onSelectFamily={setSelectedFamily}
          allSpecies={allSpecies}
          userCollection={userCollection}
        />
      </section>
    </div>
  );
};

// Modern Species Cards with hover effects
const SpeciesCard = ({ species, onClick, userPlants, isCustom }) => {
  const hasPlants = userPlants.length > 0;
  
  return (
    <GlassCard onClick={onClick} className="group overflow-hidden">
      {/* Header gradient based on status */}
      <div className={`h-32 relative overflow-hidden ${
        species.status === 'CR' ? 'bg-gradient-to-br from-red-500 via-red-600 to-rose-700' :
        species.status === 'EN' ? 'bg-gradient-to-br from-orange-400 via-orange-500 to-amber-600' :
        species.status === 'VU' ? 'bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500' :
        species.status === 'EW' ? 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-700' :
        'bg-gradient-to-br from-emerald-400 via-teal-500 to-green-600'
      }`}>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id={`leaf-${species.id}`} patternUnits="userSpaceOnUse" width="20" height="20">
                <path d="M10 0 Q15 10 10 20 Q5 10 10 0" fill="white" fillOpacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#leaf-${species.id})`}/>
          </svg>
        </div>
        
        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl opacity-80 group-hover:scale-110 transition-transform duration-300">🌿</span>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {hasPlants && (
            <span className="bg-amber-400 text-amber-900 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg">
              ⭐ {userPlants.length}
            </span>
          )}
          {isCustom && (
            <span className="bg-violet-500 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-lg">
              ✨ Custom
            </span>
          )}
        </div>
        
        {/* Status badge bottom left */}
        <div className="absolute bottom-3 left-3">
          <StatusBadge status={species.status} />
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-800 italic leading-tight group-hover:text-teal-600 transition-colors">
          {species.scientific}
        </h3>
        <p className="text-sm text-slate-500 mt-1 mb-3">
          {species.common[0] || 'No common name'}
        </p>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-medium">
            CITES {species.cites}
          </span>
          <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs">
            {species.genus}
          </span>
        </div>
        
        {hasPlants && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-2">In your collection:</p>
            {userPlants.slice(0, 2).map((plant, i) => (
              <div key={i} className="text-xs text-teal-600 truncate">
                • {plant.nickname}
              </div>
            ))}
            {userPlants.length > 2 && (
              <div className="text-xs text-slate-400">+{userPlants.length - 2} more</div>
            )}
          </div>
        )}
      </div>
    </GlassCard>
  );
};

// Species List Page
const SpeciesListPage = ({ setSelectedSpecies, userCollection, allSpecies, initialGenusFilter = '' }) => {
  const [search, setSearch] = useState('');
  const [genusFilter, setGenusFilter] = useState(initialGenusFilter);
  const [showOnlyOwned, setShowOnlyOwned] = useState(false);
  
  // Update filter when initialGenusFilter changes (from navigation)
  useEffect(() => {
    setGenusFilter(initialGenusFilter);
  }, [initialGenusFilter]);
  
  const filtered = allSpecies.filter(s => {
    const matchSearch = !search || 
      s.scientific.toLowerCase().includes(search.toLowerCase()) ||
      s.common.some(c => c.toLowerCase().includes(search.toLowerCase()));
    const matchGenus = !genusFilter || s.genus === genusFilter;
    const matchOwned = !showOnlyOwned || userCollection.some(p => p.speciesId === s.id);
    return matchSearch && matchGenus && matchOwned;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Species Database</h1>
          <p className="text-slate-500 mt-1">Explore all {allSpecies.length} documented cycad species</p>
        </div>
        <div className="text-sm text-slate-400">
          Showing <span className="font-semibold text-slate-600">{filtered.length}</span> species
        </div>
      </div>

      {/* Filters */}
      <GlassCard hover={false} className="p-5">
        <div className="flex gap-4 flex-wrap items-center">
          {/* Search */}
          <div className="flex-1 min-w-[280px] relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">◯</span>
            <input
              type="text"
              placeholder="Search species by name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:bg-white focus:outline-none transition-all"
            />
          </div>
          
          {/* Genus filter */}
          <select 
            value={genusFilter} 
            onChange={e => setGenusFilter(e.target.value)}
            className="px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none appearance-none cursor-pointer min-w-[160px]"
          >
            <option value="">All Genera</option>
            {Object.keys(genusInfo).map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          
          {/* Owned toggle */}
          <button
            onClick={() => setShowOnlyOwned(!showOnlyOwned)}
            className={`px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              showOnlyOwned 
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-lg shadow-amber-500/25' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>⭐</span>
            {showOnlyOwned ? 'Showing Owned' : 'My Collection'}
          </button>
        </div>
      </GlassCard>

      {/* Species Grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map(species => (
          <SpeciesCard
            key={species.id}
            species={species}
            onClick={() => setSelectedSpecies(species)}
            userPlants={userCollection.filter(p => p.speciesId === species.id)}
            isCustom={species.isCustom}
          />
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">No species found</h3>
          <p className="text-slate-500">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

// Collection Page
const CollectionPage = ({ userCollection, setUserCollection, allSpecies }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedPlant, setExpandedPlant] = useState(null);
  const [editingPlant, setEditingPlant] = useState(null);
  const [showPhotoForm, setShowPhotoForm] = useState(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPlant, setNewPlant] = useState({
    speciesId: '',
    nickname: '',
    datePurchased: '',
    sizePurchased: '',
    pricePaid: '',
    notes: ''
  });
  const [editForm, setEditForm] = useState({});

  const handleAddPlant = () => {
    if (!newPlant.speciesId) return;
    const species = allSpecies.find(s => s.id === parseInt(newPlant.speciesId));
    const plant = {
      id: Date.now(),
      speciesId: parseInt(newPlant.speciesId),
      speciesName: species?.scientific || 'Unknown',
      nickname: newPlant.nickname,
      datePurchased: newPlant.datePurchased,
      sizePurchased: newPlant.sizePurchased,
      pricePaid: parseFloat(newPlant.pricePaid) || 0,
      notes: newPlant.notes,
      photos: []
    };
    setUserCollection(prev => [...prev, plant]);
    setNewPlant({ speciesId: '', nickname: '', datePurchased: '', sizePurchased: '', pricePaid: '', notes: '' });
    setShowAddForm(false);
  };

  const handleRemovePlant = (plantId) => {
    setUserCollection(prev => prev.filter(p => p.id !== plantId));
    if (editingPlant === plantId) setEditingPlant(null);
  };

  const handleStartEdit = (plant) => {
    setEditingPlant(plant.id);
    setEditForm({
      speciesId: plant.speciesId.toString(),
      nickname: plant.nickname || '',
      datePurchased: plant.datePurchased || '',
      sizePurchased: plant.sizePurchased || '',
      pricePaid: plant.pricePaid?.toString() || '',
      notes: plant.notes || ''
    });
    setExpandedPlant(plant.id);
  };

  const handleSaveEdit = (plantId) => {
    const species = allSpecies.find(s => s.id === parseInt(editForm.speciesId));
    setUserCollection(prev => prev.map(p => {
      if (p.id === plantId) {
        return {
          ...p,
          speciesId: parseInt(editForm.speciesId),
          speciesName: species?.scientific || p.speciesName,
          nickname: editForm.nickname,
          datePurchased: editForm.datePurchased,
          sizePurchased: editForm.sizePurchased,
          pricePaid: parseFloat(editForm.pricePaid) || 0,
          notes: editForm.notes
        };
      }
      return p;
    }));
    setEditingPlant(null);
    setEditForm({});
  };

  const handleCancelEdit = () => {
    setEditingPlant(null);
    setEditForm({});
  };

  const handleAddPhoto = (plantId) => {
    if (!newPhotoUrl) return;
    setUserCollection(prev => prev.map(p => {
      if (p.id === plantId) {
        const photos = p.photos || [];
        return {
          ...p,
          photos: [...photos, {
            id: Date.now(),
            url: newPhotoUrl,
            caption: newPhotoCaption,
            date: new Date().toISOString().split('T')[0]
          }]
        };
      }
      return p;
    }));
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    setShowPhotoForm(null);
  };

  const handleRemovePhoto = (plantId, photoId) => {
    setUserCollection(prev => prev.map(p => {
      if (p.id === plantId) {
        return {
          ...p,
          photos: (p.photos || []).filter(ph => ph.id !== photoId)
        };
      }
      return p;
    }));
  };

  const totalValue = userCollection.reduce((sum, p) => sum + (p.pricePaid || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Collection</h1>
          <p className="text-slate-500 mt-1">{userCollection.length} plants worth ${totalValue.toLocaleString()}</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
        >
          {showAddForm ? 'Cancel' : '+ Add Plant'}
        </button>
      </div>

      {showAddForm && (
        <GlassCard hover={false} className="p-6">
          <h3 className="font-bold text-slate-800 mb-4">Add New Plant</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-600 mb-1">Species *</label>
              <select
                value={newPlant.speciesId}
                onChange={e => setNewPlant(p => ({ ...p, speciesId: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
              >
                <option value="">Select a species...</option>
                {allSpecies.map(s => (
                  <option key={s.id} value={s.id}>{s.scientific}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Nickname</label>
              <input
                type="text"
                value={newPlant.nickname}
                onChange={e => setNewPlant(p => ({ ...p, nickname: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
                placeholder="e.g., Front Yard Sago"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Date Purchased</label>
              <input
                type="date"
                value={newPlant.datePurchased}
                onChange={e => setNewPlant(p => ({ ...p, datePurchased: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Size at Purchase</label>
              <input
                type="text"
                value={newPlant.sizePurchased}
                onChange={e => setNewPlant(p => ({ ...p, sizePurchased: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
                placeholder='e.g., 12"'
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Price Paid ($)</label>
              <input
                type="number"
                value={newPlant.pricePaid}
                onChange={e => setNewPlant(p => ({ ...p, pricePaid: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
                placeholder="0.00"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-600 mb-1">Notes</label>
              <textarea
                value={newPlant.notes}
                onChange={e => setNewPlant(p => ({ ...p, notes: e.target.value }))}
                className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none resize-none h-20"
                placeholder="Any notes about this plant..."
              />
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button
              onClick={handleAddPlant}
              className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-xl"
            >
              Add to Collection
            </button>
          </div>
        </GlassCard>
      )}

      {userCollection.length === 0 ? (
        <GlassCard hover={false} className="p-12 text-center">
          <div className="text-6xl mb-4">🌱</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">Your collection is empty</h3>
          <p className="text-slate-500">Add your first plant to start tracking your cycad collection!</p>
        </GlassCard>
      ) : (
        <div className="grid gap-4">
          {userCollection.map(plant => {
            const isExpanded = expandedPlant === plant.id;
            const isEditing = editingPlant === plant.id;
            const photos = plant.photos || [];
            
            return (
              <GlassCard key={plant.id} hover={false} className="overflow-hidden">
                <div className="p-5">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-slate-800">Edit Plant</h3>
                        <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-600">✕</button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Species</label>
                          <select
                            value={editForm.speciesId}
                            onChange={e => setEditForm(f => ({ ...f, speciesId: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none"
                          >
                            {allSpecies.map(s => (
                              <option key={s.id} value={s.id}>{s.scientific}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Nickname</label>
                          <input
                            type="text"
                            value={editForm.nickname}
                            onChange={e => setEditForm(f => ({ ...f, nickname: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Date Purchased</label>
                          <input
                            type="date"
                            value={editForm.datePurchased}
                            onChange={e => setEditForm(f => ({ ...f, datePurchased: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Size</label>
                          <input
                            type="text"
                            value={editForm.sizePurchased}
                            onChange={e => setEditForm(f => ({ ...f, sizePurchased: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Price ($)</label>
                          <input
                            type="number"
                            value={editForm.pricePaid}
                            onChange={e => setEditForm(f => ({ ...f, pricePaid: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Notes</label>
                          <textarea
                            value={editForm.notes}
                            onChange={e => setEditForm(f => ({ ...f, notes: e.target.value }))}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-teal-400 focus:outline-none resize-none h-16"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={handleCancelEdit}
                          className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(plant.id)}
                          className="px-4 py-2 text-sm bg-teal-500 text-white rounded-lg hover:bg-teal-600"
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-xl cursor-pointer hover:scale-105 transition-transform overflow-hidden"
                            onClick={() => setExpandedPlant(isExpanded ? null : plant.id)}
                          >
                            {photos.length > 0 ? (
                              <img src={photos[0].url} alt="" className="w-full h-full object-cover" />
                            ) : '🌿'}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-800 italic">{plant.speciesName}</h3>
                            {plant.nickname && <p className="text-teal-600 text-sm">"{plant.nickname}"</p>}
                          </div>
                        </div>
                        <div className="flex gap-6 mt-3 text-sm text-slate-500">
                          {plant.datePurchased && <span>📅 {plant.datePurchased}</span>}
                          {plant.sizePurchased && <span>📏 {plant.sizePurchased}</span>}
                          {plant.pricePaid > 0 && <span>💰 ${plant.pricePaid}</span>}
                          <span>📷 {photos.length} photos</span>
                        </div>
                        {plant.notes && <p className="text-slate-600 text-sm mt-2">{plant.notes}</p>}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStartEdit(plant)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => setExpandedPlant(isExpanded ? null : plant.id)}
                          className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                        >
                          {isExpanded ? '▲' : '▼'}
                        </button>
                        <button
                          onClick={() => handleRemovePlant(plant.id)}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                {isExpanded && !isEditing && (
                  <div className="border-t border-slate-200 bg-slate-50/50 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-slate-700">📷 Photos</h4>
                      <button
                        onClick={() => setShowPhotoForm(showPhotoForm === plant.id ? null : plant.id)}
                        className="px-3 py-1.5 text-sm bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                      >
                        {showPhotoForm === plant.id ? 'Cancel' : '+ Add Photo'}
                      </button>
                    </div>
                    
                    {showPhotoForm === plant.id && (
                      <div className="mb-4 p-4 bg-white rounded-xl border border-slate-200">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Upload Photo *</label>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={e => {
                                const file = e.target.files[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    setNewPhotoUrl(reader.result);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:border-teal-400 focus:outline-none text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                            />
                            {newPhotoUrl && (
                              <div className="mt-2">
                                <img src={newPhotoUrl} alt="Preview" className="h-24 w-auto rounded-lg object-cover" />
                              </div>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-600 mb-1">Caption</label>
                            <input
                              type="text"
                              value={newPhotoCaption}
                              onChange={e => setNewPhotoCaption(e.target.value)}
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:border-teal-400 focus:outline-none text-sm"
                              placeholder="e.g., New flush of leaves - March 2024"
                            />
                          </div>
                          <button
                            onClick={() => handleAddPhoto(plant.id)}
                            disabled={!newPhotoUrl}
                            className="w-full py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Add Photo
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {photos.length === 0 ? (
                      <div className="text-center py-8 text-slate-400">
                        <div className="text-3xl mb-2">📷</div>
                        <p className="text-sm">No photos yet. Add some to track your plant's growth!</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {photos.map(photo => (
                          <div key={photo.id} className="group relative">
                            <img
                              src={photo.url}
                              alt={photo.caption || 'Plant photo'}
                              className="w-full h-32 object-cover rounded-xl"
                              onError={e => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e2e8f0" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2394a3b8" font-size="12">No Image</text></svg>'; }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors rounded-xl flex items-center justify-center">
                              <button
                                onClick={() => handleRemovePhoto(plant.id, photo.id)}
                                className="opacity-0 group-hover:opacity-100 p-2 bg-red-500 text-white rounded-lg text-sm transition-opacity"
                              >
                                🗑️
                              </button>
                            </div>
                            {photo.caption && (
                              <p className="text-xs text-slate-500 mt-1 truncate">{photo.caption}</p>
                            )}
                            <p className="text-xs text-slate-400">{photo.date}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
};

// Mini Map for Species Location
const SpeciesLocationMap = ({ species }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  
  // Center on species location
  useEffect(() => {
    if (species.occurrences?.length > 0) {
      const occ = species.occurrences[0];
      setRotation({ x: -occ.lat * 0.5, y: -occ.lng });
    }
  }, [species]);

  const project = (lat, lng, radius = 120) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + rotation.y) * (Math.PI / 180);
    const rotXRad = rotation.x * (Math.PI / 180);
    let x = radius * Math.sin(phi) * Math.cos(theta);
    let y = radius * Math.cos(phi);
    let z = radius * Math.sin(phi) * Math.sin(theta);
    const y2 = y * Math.cos(rotXRad) - z * Math.sin(rotXRad);
    const z2 = y * Math.sin(rotXRad) + z * Math.cos(rotXRad);
    return { x: x + 140, y: -y2 + 140, z: z2, visible: z2 > -5 };
  };

  const statusColors = {
    CR: "#ef4444", EN: "#f97316", VU: "#eab308",
    NT: "#84cc16", LC: "#22c55e", EW: "#64748b"
  };

  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
      <svg viewBox="0 0 280 280" className="w-full h-[280px]">
        <defs>
          <radialGradient id="miniOcean" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#164e63" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>
          <radialGradient id="miniAtmo" cx="50%" cy="50%">
            <stop offset="85%" stopColor="transparent" />
            <stop offset="95%" stopColor="rgba(45, 212, 191, 0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        
        {/* Globe */}
        <circle cx="140" cy="140" r="130" fill="url(#miniAtmo)" />
        <circle cx="140" cy="140" r="120" fill="url(#miniOcean)" />
        
        {/* Simple land indication */}
        <circle cx="140" cy="140" r="120" fill="none" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.3" />
        
        {/* Occurrence points */}
        {(species.occurrences || []).map((occ, i) => {
          const p = project(occ.lat, occ.lng);
          if (!p.visible) return null;
          return (
            <g key={i} filter="url(#glow)">
              <circle cx={p.x} cy={p.y} r="12" fill={statusColors[species.status]} opacity="0.3" />
              <circle cx={p.x} cy={p.y} r="6" fill={statusColors[species.status]} stroke="white" strokeWidth="2" />
            </g>
          );
        })}
        
        {/* Range box if available */}
        {species.range && (
          <ellipse 
            cx="140" cy="140" rx="30" ry="20" 
            fill="none" stroke={statusColors[species.status]} 
            strokeWidth="1" strokeDasharray="4,4" opacity="0.5"
          />
        )}
      </svg>
      
      {/* Location label */}
      <div className="absolute bottom-3 left-3 right-3 bg-slate-900/80 backdrop-blur rounded-lg px-3 py-2">
        <div className="text-teal-300 text-sm font-medium">{species.native || 'Location data unavailable'}</div>
        <div className="text-slate-400 text-xs">{(species.countries || []).join(', ')}</div>
      </div>
    </div>
  );
};

// Photo Gallery Component
const PhotoGallery = ({ species, photos, setPhotos, isAdmin }) => {
  const [showUpload, setShowUpload] = useState(false);
  const [newPhoto, setNewPhoto] = useState({ url: '', caption: '', contributor: '', isOfficial: false });
  
  const handleAddPhoto = () => {
    if (!newPhoto.url) return;
    const photo = {
      id: Date.now(),
      url: newPhoto.url,
      caption: newPhoto.caption,
      contributor: newPhoto.contributor || 'Anonymous',
      isOfficial: isAdmin && newPhoto.isOfficial,
      date: new Date().toISOString().split('T')[0]
    };
    setPhotos(prev => ({ ...prev, [species.id]: [...(prev[species.id] || []), photo] }));
    setNewPhoto({ url: '', caption: '', contributor: '', isOfficial: false });
    setShowUpload(false);
  };

  const handleDeletePhoto = (photoId) => {
    setPhotos(prev => ({
      ...prev,
      [species.id]: (prev[species.id] || []).filter(p => p.id !== photoId)
    }));
  };

  const speciesPhotos = photos[species.id] || [];
  const officialPhotos = speciesPhotos.filter(p => p.isOfficial);
  const communityPhotos = speciesPhotos.filter(p => !p.isOfficial);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800 text-lg">Photo Gallery</h3>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="px-4 py-2 bg-teal-500 text-white rounded-xl text-sm font-medium hover:bg-teal-600 transition-colors"
        >
          {showUpload ? '✕ Cancel' : '+ Add Photo'}
        </button>
      </div>

      {/* Upload Form */}
      {showUpload && (
        <div className="p-4 bg-slate-50 rounded-xl space-y-3">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Upload Photo *</label>
              <input
                type="file"
                accept="image/*"
                onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setNewPhoto(p => ({ ...p, url: reader.result }));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
              />
              {newPhoto.url && (
                <div className="mt-2">
                  <img src={newPhoto.url} alt="Preview" className="h-24 w-auto rounded-lg object-cover" />
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Caption (optional)"
                value={newPhoto.caption}
                onChange={e => setNewPhoto(p => ({ ...p, caption: e.target.value }))}
                className="px-4 py-2.5 bg-white border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Your name"
                value={newPhoto.contributor}
                onChange={e => setNewPhoto(p => ({ ...p, contributor: e.target.value }))}
                className="px-4 py-2.5 bg-white border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm"
              />
            </div>
          </div>
          {isAdmin && (
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={newPhoto.isOfficial}
                onChange={e => setNewPhoto(p => ({ ...p, isOfficial: e.target.checked }))}
                className="w-4 h-4 text-teal-500 rounded"
              />
              Mark as official species photo (Admin only)
            </label>
          )}
          <button
            onClick={handleAddPhoto}
            disabled={!newPhoto.url}
            className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Upload Photo
          </button>
        </div>
      )}

      {/* Official Photos */}
      {officialPhotos.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Official Photos</p>
          <div className="grid grid-cols-3 gap-3">
            {officialPhotos.map(photo => (
              <div key={photo.id} className="relative group rounded-xl overflow-hidden bg-slate-100 aspect-square">
                <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" 
                  onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e2e8f0" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2394a3b8" font-size="12">No Image</text></svg>'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs truncate">{photo.caption || 'Official photo'}</p>
                  </div>
                </div>
                <div className="absolute top-2 left-2 bg-teal-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  Official
                </div>
                {isAdmin && (
                  <button
                    onClick={() => handleDeletePhoto(photo.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Community Photos */}
      {communityPhotos.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Community Photos</p>
          <div className="grid grid-cols-4 gap-3">
            {communityPhotos.map(photo => (
              <div key={photo.id} className="relative group rounded-xl overflow-hidden bg-slate-100 aspect-square">
                <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e2e8f0" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2394a3b8" font-size="12">No Image</text></svg>'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs truncate">{photo.contributor}</p>
                  </div>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => handleDeletePhoto(photo.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {speciesPhotos.length === 0 && !showUpload && (
        <div className="text-center py-8 bg-slate-50 rounded-xl">
          <div className="text-4xl mb-2">📷</div>
          <p className="text-slate-500 text-sm">No photos yet. Be the first to contribute!</p>
        </div>
      )}
    </div>
  );
};

// Species Detail Page
const SpeciesDetailPage = ({ species, onBack, userCollection, isAdmin, photos, setPhotos, heroImages, setHeroImages, onUpdateSpecies }) => {
  const userPlants = userCollection.filter(p => p.speciesId === species.id);
  const [showHeroUpload, setShowHeroUpload] = useState(false);
  const [newHeroImage, setNewHeroImage] = useState({ url: '', caption: '' });
  
  // Inline editing state
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [isEditingCultivation, setIsEditingCultivation] = useState(false);
  const [editDescription, setEditDescription] = useState(species.description || '');
  const [editCultivation, setEditCultivation] = useState({
    difficulty: species.cultivationNotes?.difficulty || 'Intermediate',
    light: species.cultivationNotes?.light || '',
    water: species.cultivationNotes?.water || '',
    temperature: species.cultivationNotes?.temperature || '',
    soil: species.cultivationNotes?.soil || '',
    fertilizer: species.cultivationNotes?.fertilizer || '',
    notes: species.cultivationNotes?.notes || ''
  });

  // Get hero images for this species
  const speciesHeroImages = heroImages[species.id] || [];

  const handleAddHeroImage = () => {
    if (!newHeroImage.url) return;
    const image = {
      id: Date.now(),
      url: newHeroImage.url,
      caption: newHeroImage.caption,
      date: new Date().toISOString().split('T')[0]
    };
    setHeroImages(prev => ({
      ...prev,
      [species.id]: [...(prev[species.id] || []), image]
    }));
    setNewHeroImage({ url: '', caption: '' });
    setShowHeroUpload(false);
  };

  const handleDeleteHeroImage = (imageId) => {
    setHeroImages(prev => ({
      ...prev,
      [species.id]: (prev[species.id] || []).filter(img => img.id !== imageId)
    }));
  };

  // Save about/description changes
  const handleSaveAbout = () => {
    if (onUpdateSpecies) {
      onUpdateSpecies(species.id, { description: editDescription });
    }
    setIsEditingAbout(false);
  };

  // Save cultivation notes changes
  const handleSaveCultivation = () => {
    if (onUpdateSpecies) {
      onUpdateSpecies(species.id, { cultivationNotes: editCultivation });
    }
    setIsEditingCultivation(false);
  };

  // Generate species description based on data
  const getDescription = () => {
    const desc = species.description || `${species.scientific} is a ${species.status === 'CR' ? 'critically endangered' : species.status === 'EN' ? 'endangered' : species.status === 'VU' ? 'vulnerable' : 'notable'} cycad species belonging to the genus ${species.genus} within the family ${species.family}. Native to ${species.native || 'its regional habitat'}, this species typically reaches heights of ${species.height || 'varying sizes'}. ${species.countries?.length > 1 ? `It can be found across ${species.countries.join(', ')}.` : ''} ${species.trend === 'Decreasing' ? 'Population numbers are currently declining, making conservation efforts crucial.' : species.trend === 'Stable' ? 'Current populations appear to be stable.' : ''}`;
    return desc;
  };

  // Generate cultivation notes based on species data
  const getCultivationNotes = () => {
    const notes = species.cultivationNotes || {
      difficulty: species.status === 'CR' || species.status === 'EN' ? 'Advanced' : species.status === 'VU' ? 'Intermediate' : 'Beginner to Intermediate',
      light: 'Bright indirect light to partial shade. Protect from harsh afternoon sun in hot climates.',
      water: 'Allow soil to dry between waterings. Reduce watering in winter. Ensure excellent drainage to prevent root rot.',
      soil: 'Well-draining mix with coarse sand, perlite, and organic matter. Slightly acidic to neutral pH (6.0-7.0).',
      temperature: species.native?.toLowerCase().includes('tropical') ? 'Warm conditions, minimum 15°C (59°F). Protect from frost.' : 'Tolerates a range of temperatures. Some cold hardiness depending on origin.',
      fertilizer: 'Apply balanced slow-release fertilizer in spring and summer. Avoid over-fertilizing.',
      notes: `As a ${species.cites === 'I' ? 'CITES Appendix I' : 'CITES Appendix II'} species, ensure all plants are legally sourced from reputable nurseries with proper documentation.`
    };
    return notes;
  };

  const cultivation = getCultivationNotes();

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button 
        onClick={onBack} 
        className="inline-flex items-center gap-2 text-slate-500 hover:text-teal-600 font-medium transition-colors"
      >
        <span>←</span> Back to Species
      </button>

      {/* Hero Card with Large Background Image */}
      <GlassCard hover={false} className="overflow-hidden">
        <div className={`relative p-8 min-h-[320px] ${
          species.status === 'CR' ? 'bg-gradient-to-br from-red-500 via-red-600 to-rose-700' :
          species.status === 'EN' ? 'bg-gradient-to-br from-orange-400 via-orange-500 to-amber-600' :
          species.status === 'VU' ? 'bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500' :
          species.status === 'EW' ? 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-700' :
          'bg-gradient-to-br from-emerald-400 via-teal-500 to-green-600'
        }`}>
          {/* Hero Background Image */}
          {speciesHeroImages.length > 0 && (
            <>
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${speciesHeroImages[0].url})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </>
          )}
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          {/* Badges */}
          <div className="absolute top-6 right-6 flex gap-2 z-10">
            {userPlants.length > 0 && (
              <span className="bg-amber-400 text-amber-900 px-4 py-2 rounded-xl font-bold shadow-lg">
                ⭐ {userPlants.length} in Collection
              </span>
            )}
            {species.isCustom && (
              <span className="bg-violet-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                ✨ Custom Species
              </span>
            )}
          </div>
          
          {/* Admin: Change Hero Image Button */}
          {isAdmin && (
            <button
              onClick={() => setShowHeroUpload(!showHeroUpload)}
              className="absolute bottom-6 right-6 z-20 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2 border border-white/30"
            >
              📷 {speciesHeroImages.length > 0 ? 'Change Hero Image' : 'Add Hero Image'}
            </button>
          )}
          
          <div className="relative z-10">
            <div className="text-white/60 text-sm mb-2">{species.family} · {species.genus}</div>
            <h1 className="text-4xl font-bold text-white italic mb-2">{species.scientific}</h1>
            <p className="text-xl text-white/80 mb-6">{species.common.join(', ') || 'No common name'}</p>
            
            <div className="flex items-center gap-4 flex-wrap">
              <StatusBadge status={species.status} size="lg" />
              <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl text-white font-medium">
                CITES Appendix {species.cites}
              </span>
              <span className="text-white/80 flex items-center gap-2">
                <span>📍</span> {species.native || 'Native range unknown'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Hero Image Upload Form (Admin only) */}
        {isAdmin && showHeroUpload && (
          <div className="p-5 bg-violet-50 border-t border-violet-100">
            <div className="flex items-start gap-4">
              <div className="flex-1 space-y-3">
                <div>
                  <label className="block text-sm font-bold text-violet-700 mb-2">
                    🖼️ Upload Hero Image
                  </label>
                  <p className="text-xs text-violet-600 mb-3">
                    Choose a high-quality image that showcases this species. Recommended: landscape orientation, at least 1200px wide.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setNewHeroImage(p => ({ ...p, url: reader.result }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full px-3 py-2 bg-white border-2 border-violet-200 rounded-xl focus:border-violet-400 focus:outline-none text-sm file:mr-3 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-violet-500 file:text-white hover:file:bg-violet-600 cursor-pointer"
                  />
                </div>
                {newHeroImage.url && (
                  <div className="relative">
                    <img src={newHeroImage.url} alt="Preview" className="w-full h-40 object-cover rounded-xl border-2 border-violet-200" />
                    <p className="text-xs text-violet-500 mt-1">Preview of hero image</p>
                  </div>
                )}
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Caption / Photo credit (optional)"
                    value={newHeroImage.caption}
                    onChange={e => setNewHeroImage(p => ({ ...p, caption: e.target.value }))}
                    className="flex-1 px-4 py-2.5 bg-white border-2 border-violet-200 rounded-xl focus:border-violet-400 focus:outline-none text-sm"
                  />
                  <button
                    onClick={handleAddHeroImage}
                    disabled={!newHeroImage.url}
                    className="px-5 py-2.5 bg-violet-500 text-white rounded-xl font-medium hover:bg-violet-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {speciesHeroImages.length > 0 ? 'Update Hero' : 'Set Hero Image'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Quick stats */}
        <div className="grid grid-cols-3 divide-x divide-slate-100">
          {[
            { label: 'Countries', value: species.countries?.length || '—' },
            { label: 'Pop. Trend', value: species.trend || '—' },
            { label: 'Height', value: species.height || '—' },
          ].map((stat, i) => (
            <div key={i} className="p-5 text-center">
              <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Image Gallery (Additional images beyond hero) */}
      {(speciesHeroImages.length > 1 || (isAdmin && speciesHeroImages.length > 0)) && (
        <GlassCard hover={false} className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 text-lg">Image Gallery</h3>
            {isAdmin && speciesHeroImages.length > 0 && (
              <p className="text-xs text-slate-500">First image is used as hero. Manage all images here.</p>
            )}
          </div>

          {/* Gallery Grid - show all images with admin delete option */}
          <div className="grid grid-cols-4 gap-3">
            {speciesHeroImages.map((image, index) => (
              <div key={image.id} className="relative group rounded-xl overflow-hidden bg-slate-100 aspect-square">
                <img 
                  src={image.url} 
                  alt={image.caption || species.scientific}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e2e8f0" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2394a3b8" font-size="10">Error</text></svg>'; }}
                />
                {index === 0 && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-violet-500 text-white text-xs font-bold rounded-lg">
                    HERO
                  </div>
                )}
                {image.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <p className="text-white text-xs truncate">{image.caption}</p>
                  </div>
                )}
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteHeroImage(image.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SECTION 1: Species Description (Focal Point) */}
      <GlassCard hover={false} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
            <span className="text-teal-500">📋</span> About This Species
          </h3>
          {isAdmin && !isEditingAbout && (
            <button
              onClick={() => {
                setEditDescription(species.description || getDescription());
                setIsEditingAbout(true);
              }}
              className="px-3 py-1.5 bg-violet-100 text-violet-700 rounded-lg text-sm font-medium hover:bg-violet-200 transition-colors"
            >
              ✏️ Edit
            </button>
          )}
        </div>
        
        {isEditingAbout ? (
          <div className="space-y-3">
            <textarea
              value={editDescription}
              onChange={e => setEditDescription(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-2 border-violet-200 rounded-xl focus:border-violet-400 focus:outline-none text-slate-600 leading-relaxed min-h-[150px]"
              placeholder="Enter species description..."
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setIsEditingAbout(false)}
                className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAbout}
                className="px-4 py-2 bg-violet-500 text-white rounded-lg text-sm font-medium hover:bg-violet-600"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <p className="text-slate-600 leading-relaxed text-lg">{getDescription()}</p>
        )}
        
        {/* Conservation info */}
        <div className="mt-6 pt-6 border-t border-slate-100">
          <h4 className="font-semibold text-slate-700 mb-3">Conservation Status</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Threats</p>
              <div className="flex flex-wrap gap-2">
                {(species.threats || ['Data not available']).map((threat, i) => (
                  <span key={i} className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm">
                    ⚠️ {threat}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">Protected Areas</p>
              <div className="flex flex-wrap gap-2">
                {(species.protected || []).length > 0 ? species.protected.map((area, i) => (
                  <span key={i} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm">
                    🛡️ {area}
                  </span>
                )) : (
                  <span className="text-slate-400 text-sm">No formal protection listed</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* SECTION 2: Cultivation Notes (Right after description) */}
      <GlassCard hover={false} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
            <span className="text-emerald-500">🌱</span> Cultivation Notes
          </h3>
          {isAdmin && !isEditingCultivation && (
            <button
              onClick={() => {
                setEditCultivation({
                  difficulty: cultivation.difficulty || 'Intermediate',
                  light: cultivation.light || '',
                  water: cultivation.water || '',
                  temperature: cultivation.temperature || '',
                  soil: cultivation.soil || '',
                  fertilizer: cultivation.fertilizer || '',
                  notes: cultivation.notes || ''
                });
                setIsEditingCultivation(true);
              }}
              className="px-3 py-1.5 bg-violet-100 text-violet-700 rounded-lg text-sm font-medium hover:bg-violet-200 transition-colors"
            >
              ✏️ Edit
            </button>
          )}
        </div>
        
        {isEditingCultivation ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Difficulty Level</label>
              <select
                value={editCultivation.difficulty}
                onChange={e => setEditCultivation(p => ({ ...p, difficulty: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Beginner to Intermediate">Beginner to Intermediate</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">☀️ Light Requirements</label>
                <textarea
                  value={editCultivation.light}
                  onChange={e => setEditCultivation(p => ({ ...p, light: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">💧 Watering</label>
                <textarea
                  value={editCultivation.water}
                  onChange={e => setEditCultivation(p => ({ ...p, water: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">🌡️ Temperature</label>
                <textarea
                  value={editCultivation.temperature}
                  onChange={e => setEditCultivation(p => ({ ...p, temperature: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">🪴 Soil</label>
                <textarea
                  value={editCultivation.soil}
                  onChange={e => setEditCultivation(p => ({ ...p, soil: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">🧪 Fertilizer</label>
                <textarea
                  value={editCultivation.fertilizer}
                  onChange={e => setEditCultivation(p => ({ ...p, fertilizer: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">📝 Legal Note</label>
                <textarea
                  value={editCultivation.notes}
                  onChange={e => setEditCultivation(p => ({ ...p, notes: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border-2 border-violet-200 rounded-lg focus:border-violet-400 focus:outline-none text-sm min-h-[80px]"
                />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setIsEditingCultivation(false)}
                className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCultivation}
                className="px-4 py-2 bg-violet-500 text-white rounded-lg text-sm font-medium hover:bg-violet-600"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
                cultivation.difficulty === 'Advanced' ? 'bg-red-50 text-red-700' :
                cultivation.difficulty === 'Intermediate' ? 'bg-amber-50 text-amber-700' :
                'bg-emerald-50 text-emerald-700'
              }`}>
                {cultivation.difficulty === 'Advanced' ? '🔴' : cultivation.difficulty === 'Intermediate' ? '🟡' : '🟢'}
                {cultivation.difficulty} Difficulty
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>☀️</span> Light Requirements
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.light}</p>
                </div>
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>💧</span> Watering
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.water}</p>
                </div>
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>🌡️</span> Temperature
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.temperature}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>🪴</span> Soil
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.soil}</p>
                </div>
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>🧪</span> Fertilizer
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.fertilizer}</p>
                </div>
                <div>
                  <h4 className="font-medium text-slate-700 flex items-center gap-2 mb-1">
                    <span>📝</span> Legal Note
                  </h4>
                  <p className="text-slate-600 text-sm">{cultivation.notes}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </GlassCard>

      {/* SECTION 3: Distribution Map */}
      <GlassCard hover={false} className="p-5">
        <h3 className="font-bold text-slate-800 text-lg mb-4">Distribution Map</h3>
        <div className="grid grid-cols-2 gap-6">
          <SpeciesLocationMap species={species} />
          
          {/* Occurrence list */}
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400 mb-3">Recorded Locations</p>
            {(species.occurrences || []).length > 0 ? (
              <div className="space-y-2">
                {species.occurrences.map((occ, i) => (
                  <div key={i} className="flex items-center justify-between text-sm p-3 bg-slate-50 rounded-lg">
                    <div>
                      <span className="text-slate-700 font-medium">{occ.location}</span>
                      <span className="text-slate-400 ml-2">{occ.country}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400">{occ.year}</span>
                      <div className="text-xs text-slate-400">{occ.collector}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-sm">No occurrence records available</p>
            )}
          </div>
        </div>
      </GlassCard>

      {/* SECTION 4: User's plants (if any) */}
      {userPlants.length > 0 && (
        <GlassCard hover={false} className="p-6 border-2 border-amber-200 bg-amber-50/50">
          <h3 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
            <span className="text-xl">⭐</span>
            Your {species.scientific} Collection
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {userPlants.map((plant, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-semibold text-slate-800">{plant.nickname}</div>
                <div className="text-sm text-slate-500 space-y-1 mt-2">
                  <div>📅 {plant.datePurchased}</div>
                  <div>📏 {plant.sizePurchased}</div>
                  <div>💰 ${plant.pricePaid?.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SECTION 5: Photo Gallery (At the bottom) */}
      <GlassCard hover={false} className="p-5">
        <PhotoGallery 
          species={species} 
          photos={photos} 
          setPhotos={setPhotos} 
          isAdmin={isAdmin} 
        />
      </GlassCard>
    </div>
  );
};

// Forum Page with full functionality
const ForumPage = () => {
  const [activeSubForum, setActiveSubForum] = useState('general');
  
  const subForums = {
    general: {
      name: 'General Discussion',
      icon: '💬',
      description: 'Talk about anything cycad-related',
      color: 'teal',
      topics: [
        { id: 1, title: 'Welcome to Terraphile! Introduce yourself here', author: 'Admin', replies: 156, views: 2340, lastPost: '2 hours ago', pinned: true, category: 'Announcements' },
        { id: 2, title: 'Best practices for winter protection in Zone 8b', author: 'CycadLover99', replies: 23, views: 445, lastPost: '4 hours ago', category: 'Care Tips' },
        { id: 3, title: 'ID help needed - is this E. horridus or E. trispinosus?', author: 'NewCollector', replies: 12, views: 189, lastPost: '6 hours ago', category: 'Identification' },
        { id: 4, title: 'My 15-year Encephalartos collection journey', author: 'VeteranGrower', replies: 67, views: 1203, lastPost: '1 day ago', category: 'Show & Tell' },
        { id: 5, title: 'Dealing with scale insects - what actually works?', author: 'PlantDoctor', replies: 45, views: 678, lastPost: '1 day ago', category: 'Pests & Disease' },
        { id: 6, title: 'Cycas revoluta vs Cycas rumphii - growth comparison', author: 'CompareGuy', replies: 19, views: 312, lastPost: '2 days ago', category: 'Species Discussion' },
        { id: 7, title: 'Tips for germinating Zamia seeds', author: 'SeedStarter', replies: 31, views: 567, lastPost: '3 days ago', category: 'Propagation' },
      ]
    },
    sales: {
      name: 'Sales & Trades',
      icon: '💰',
      description: 'Buy, sell, and trade cycads',
      color: 'amber',
      topics: [
        { id: 101, title: '[WTS] Encephalartos horridus 4" caudex - $350', author: 'RarePlants', replies: 8, views: 234, lastPost: '1 hour ago', price: '$350', category: 'For Sale' },
        { id: 102, title: '[WTS] Dioon edule seedlings, 2 years old - $25 each', author: 'SeedlingFarm', replies: 15, views: 445, lastPost: '3 hours ago', price: '$25', category: 'For Sale' },
        { id: 103, title: '[WTB] Looking for Encephalartos woodii offset', author: 'WhaleCollector', replies: 23, views: 890, lastPost: '5 hours ago', category: 'Wanted' },
        { id: 104, title: '[TRADE] Have E. ferox, looking for E. lebomboensis', author: 'TradeKing', replies: 6, views: 156, lastPost: '1 day ago', category: 'Trade' },
        { id: 105, title: '[WTS] Zamia furfuracea large specimen - $200', author: 'GardenClear', replies: 4, views: 123, lastPost: '1 day ago', price: '$200', category: 'For Sale' },
        { id: 106, title: '[WTB] Any Ceratozamia species, prefer hildae', author: 'MexicanCycads', replies: 11, views: 267, lastPost: '2 days ago', category: 'Wanted' },
      ]
    },
    pollination: {
      name: 'Pollination Network',
      icon: '🌸',
      description: 'Coordinate pollination efforts',
      color: 'pink',
      topics: [
        { id: 201, title: '🔴 URGENT: E. latifrons female coning NOW - need pollen!', author: 'ConservationGuy', replies: 34, views: 567, lastPost: '30 min ago', urgent: true, category: 'Pollen Needed' },
        { id: 202, title: 'E. ferox male coning - pollen available (California)', author: 'SoCalGrower', replies: 12, views: 234, lastPost: '2 hours ago', category: 'Pollen Available' },
        { id: 203, title: 'Cycas revoluta pollen storage techniques', author: 'PollenBank', replies: 28, views: 445, lastPost: '1 day ago', pinned: true, category: 'Techniques' },
        { id: 204, title: 'Success! E. horridus pollination results - 45 viable seeds', author: 'BreederPro', replies: 56, views: 1023, lastPost: '2 days ago', category: 'Success Stories' },
        { id: 205, title: 'Dioon spinulosum female expected to cone in 2 months', author: 'MexicoGrower', replies: 8, views: 189, lastPost: '3 days ago', category: 'Upcoming' },
        { id: 206, title: 'Looking for Zamia integrifolia pollen - Florida', author: 'FloridaNative', replies: 5, views: 98, lastPost: '4 days ago', category: 'Pollen Needed' },
      ]
    }
  };

  const currentForum = subForums[activeSubForum];
  
  const categoryColors = {
    'Announcements': 'bg-teal-100 text-teal-700',
    'Care Tips': 'bg-emerald-100 text-emerald-700',
    'Identification': 'bg-blue-100 text-blue-700',
    'Show & Tell': 'bg-purple-100 text-purple-700',
    'Pests & Disease': 'bg-red-100 text-red-700',
    'Species Discussion': 'bg-cyan-100 text-cyan-700',
    'Propagation': 'bg-lime-100 text-lime-700',
    'For Sale': 'bg-amber-100 text-amber-700',
    'Wanted': 'bg-orange-100 text-orange-700',
    'Trade': 'bg-indigo-100 text-indigo-700',
    'Pollen Needed': 'bg-pink-100 text-pink-700',
    'Pollen Available': 'bg-green-100 text-green-700',
    'Techniques': 'bg-violet-100 text-violet-700',
    'Success Stories': 'bg-yellow-100 text-yellow-700',
    'Upcoming': 'bg-sky-100 text-sky-700',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Community Forum</h1>
          <p className="text-slate-500 mt-1">Connect with cycad enthusiasts worldwide</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all">
          + New Topic
        </button>
      </div>

      {/* Sub-forum tabs */}
      <div className="flex gap-3">
        {Object.entries(subForums).map(([key, forum]) => (
          <button
            key={key}
            onClick={() => setActiveSubForum(key)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
              activeSubForum === key
                ? forum.color === 'teal' ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg' :
                  forum.color === 'amber' ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-lg' :
                  'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50 shadow'
            }`}
          >
            <span>{forum.icon}</span>
            {forum.name}
          </button>
        ))}
      </div>

      {/* Forum Stats */}
      <div className="grid grid-cols-4 gap-4">
        <GlassCard hover={false} className="p-4">
          <div className="text-2xl font-bold text-slate-800">1,247</div>
          <div className="text-sm text-slate-500">Total Topics</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4">
          <div className="text-2xl font-bold text-slate-800">8,934</div>
          <div className="text-sm text-slate-500">Total Posts</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4">
          <div className="text-2xl font-bold text-slate-800">2,156</div>
          <div className="text-sm text-slate-500">Members</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4">
          <div className="text-2xl font-bold text-teal-600">47</div>
          <div className="text-sm text-slate-500">Online Now</div>
        </GlassCard>
      </div>

      {/* Topics List */}
      <GlassCard hover={false} className="overflow-hidden">
        <div className={`px-6 py-4 border-b flex items-center justify-between ${
          currentForum.color === 'teal' ? 'bg-teal-50' :
          currentForum.color === 'amber' ? 'bg-amber-50' : 'bg-pink-50'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentForum.icon}</span>
            <div>
              <h3 className="font-bold text-slate-800">{currentForum.name}</h3>
              <p className="text-sm text-slate-500">{currentForum.description}</p>
            </div>
          </div>
          <select className="px-3 py-2 border rounded-lg text-sm bg-white">
            <option>Sort: Latest</option>
            <option>Sort: Most Replies</option>
            <option>Sort: Most Views</option>
          </select>
        </div>

        <div className="divide-y divide-slate-100">
          {currentForum.topics
            .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0))
            .map(topic => (
            <div 
              key={topic.id}
              className={`px-6 py-4 hover:bg-slate-50 transition cursor-pointer ${topic.pinned ? 'bg-slate-50/50' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {topic.pinned && <span className="text-amber-500" title="Pinned">📌</span>}
                    {topic.urgent && (
                      <span className="animate-pulse bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        URGENT
                      </span>
                    )}
                    <h4 className="font-semibold text-slate-800 hover:text-teal-600 transition-colors">
                      {topic.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColors[topic.category] || 'bg-slate-100 text-slate-700'}`}>
                      {topic.category}
                    </span>
                    <span className="text-slate-500">by <span className="font-medium text-slate-700">{topic.author}</span></span>
                    {topic.price && (
                      <span className="bg-emerald-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                        {topic.price}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right text-sm text-slate-500 ml-4">
                  <div className="flex gap-4">
                    <span><strong className="text-slate-700">{topic.replies}</strong> replies</span>
                    <span>{topic.views} views</span>
                  </div>
                  <div className="text-xs mt-1">Last post: {topic.lastPost}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center bg-slate-50">
          <span className="text-sm text-slate-500">
            Showing {currentForum.topics.length} topics
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-teal-500 text-white rounded text-sm font-medium">1</button>
            <button className="px-3 py-1 bg-white border rounded text-sm hover:bg-slate-50">2</button>
            <button className="px-3 py-1 bg-white border rounded text-sm hover:bg-slate-50">3</button>
            <span className="px-2 py-1 text-slate-400">...</span>
            <button className="px-3 py-1 bg-white border rounded text-sm hover:bg-slate-50">12</button>
          </div>
        </div>
      </GlassCard>

      {/* Quick Stats for Sales & Pollination */}
      {activeSubForum === 'sales' && (
        <div className="grid grid-cols-4 gap-4">
          <GlassCard hover={false} className="p-4 border-l-4 border-emerald-500">
            <div className="text-2xl font-bold text-emerald-600">23</div>
            <div className="text-sm text-slate-500">Active Listings</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-amber-500">
            <div className="text-2xl font-bold text-amber-600">$45,230</div>
            <div className="text-sm text-slate-500">Total Listed Value</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-blue-500">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm text-slate-500">Wanted Posts</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-purple-500">
            <div className="text-2xl font-bold text-purple-600">8</div>
            <div className="text-sm text-slate-500">Active Trades</div>
          </GlassCard>
        </div>
      )}

      {activeSubForum === 'pollination' && (
        <div className="grid grid-cols-4 gap-4">
          <GlassCard hover={false} className="p-4 border-l-4 border-green-500">
            <div className="text-2xl font-bold text-green-600">5</div>
            <div className="text-sm text-slate-500">Pollen Available Now</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-pink-500">
            <div className="text-2xl font-bold text-pink-600">8</div>
            <div className="text-sm text-slate-500">Seeking Pollen</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-amber-500">
            <div className="text-2xl font-bold text-amber-600">34</div>
            <div className="text-sm text-slate-500">Successful Pollinations</div>
          </GlassCard>
          <GlassCard hover={false} className="p-4 border-l-4 border-violet-500">
            <div className="text-2xl font-bold text-violet-600">156</div>
            <div className="text-sm text-slate-500">Seeds Produced</div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

// Admin Panel - Full Species and User Management
function AdminPanel(props) {
  const customSpecies = props.customSpecies;
  const setCustomSpecies = props.setCustomSpecies;
  const editedSpecies = props.editedSpecies;
  const setEditedSpecies = props.setEditedSpecies;
  const deletedSpeciesIds = props.deletedSpeciesIds;
  const setDeletedSpeciesIds = props.setDeletedSpeciesIds;
  const allSpecies = props.allSpecies;
  const heroImages = props.heroImages;
  const setHeroImages = props.setHeroImages;
  const allUsers = props.allUsers;
  const setAllUsers = props.setAllUsers;
  const currentUser = props.currentUser;
  
  const [activeTab, setActiveTab] = useState('species');
  const [view, setView] = useState('index');
  const [editingSpecies, setEditingSpecies] = useState(null);
  const [search, setSearch] = useState('');
  const [filterGenus, setFilterGenus] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const genera = {
    Cycadaceae: ['Cycas'],
    Zamiaceae: ['Encephalartos', 'Zamia', 'Ceratozamia', 'Dioon', 'Macrozamia', 'Lepidozamia', 'Microcycas', 'Bowenia'],
    Stangeriaceae: ['Stangeria']
  };

  // Filter species for index view
  const filteredSpecies = allSpecies.filter(s => {
    const matchSearch = !search || 
      s.scientific.toLowerCase().includes(search.toLowerCase()) ||
      (s.common || []).some(c => c.toLowerCase().includes(search.toLowerCase()));
    const matchGenus = !filterGenus || s.genus === filterGenus;
    return matchSearch && matchGenus;
  });

  // Filter users
  const filteredUsers = allUsers.filter(u => {
    return !userSearch || 
      u.displayName.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase());
  });

  // Toggle user admin status
  const handleToggleAdmin = (userId) => {
    // Prevent removing your own admin status
    if (userId === currentUser.id) {
      setMessage({ type: 'error', text: 'You cannot remove your own admin privileges' });
      return;
    }
    
    setAllUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newStatus = !u.isAdmin;
        setMessage({ 
          type: 'success', 
          text: `${u.displayName} is now ${newStatus ? 'an Admin' : 'a regular user'}` 
        });
        return { ...u, isAdmin: newStatus };
      }
      return u;
    }));
  };

  // Delete user (cannot delete self or other admins)
  const handleDeleteUser = (user) => {
    if (user.id === currentUser.id) {
      setMessage({ type: 'error', text: 'You cannot delete your own account' });
      return;
    }
    if (user.isAdmin) {
      setMessage({ type: 'error', text: 'Cannot delete other admin accounts' });
      return;
    }
    if (window.confirm(`Delete user ${user.displayName}? This cannot be undone.`)) {
      setAllUsers(prev => prev.filter(u => u.id !== user.id));
      setMessage({ type: 'success', text: `Deleted user ${user.displayName}` });
    }
  };

  // Start editing a species
  const handleEdit = (species) => {
    setEditingSpecies(species);
    setView('edit');
  };

  // Start creating new species
  const handleCreate = () => {
    setEditingSpecies(null);
    setView('create');
  };

  // Delete a species (works for both custom and built-in)
  const handleDelete = (species) => {
    const speciesType = species.isCustom ? 'custom' : 'built-in';
    if (window.confirm(`Delete ${species.scientific}? This ${species.isCustom ? 'cannot be undone' : 'can be restored by refreshing the page'}.`)) {
      if (species.isCustom) {
        // Remove from custom species
        setCustomSpecies(prev => prev.filter(s => s.id !== species.id));
      } else {
        // Add to deleted IDs list for built-in species
        setDeletedSpeciesIds(prev => [...prev, species.id]);
        // Also remove any edits
        setEditedSpecies(prev => {
          const newEdits = { ...prev };
          delete newEdits[species.id];
          return newEdits;
        });
      }
      // Delete associated hero images
      setHeroImages(prev => {
        const newImages = { ...prev };
        delete newImages[species.id];
        return newImages;
      });
      setMessage({ type: 'success', text: `Deleted ${species.scientific}` });
    }
  };

  // Restore a deleted built-in species
  const handleRestore = (speciesId) => {
    setDeletedSpeciesIds(prev => prev.filter(id => id !== speciesId));
    setMessage({ type: 'success', text: 'Species restored' });
  };

  // Back to index
  const handleBack = () => {
    setView('index');
    setEditingSpecies(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            {activeTab === 'users' ? 'User Management' :
             view === 'index' ? 'Species Management' : 
             view === 'create' ? 'Create Species' : 'Edit Species'}
          </h1>
          <p className="text-slate-500 mt-1">
            {activeTab === 'users' ? `Manage ${allUsers.length} registered users` :
             view === 'index' ? `Manage all ${allSpecies.length} species in the database` : 
             view === 'create' ? 'Add a new species to the database' : 
             `Editing: ${editingSpecies?.scientific}`}
          </p>
        </div>
        {activeTab === 'species' && view === 'index' && (
          <button 
            onClick={handleCreate}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
          >
            + Create New Species
          </button>
        )}
        {activeTab === 'species' && view !== 'index' && (
          <button 
            onClick={handleBack}
            className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-semibold hover:bg-slate-300 transition-all"
          >
            ← Back to Index
          </button>
        )}
      </div>

      {/* Admin Tabs - Only show on index view */}
      {view === 'index' && (
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('species')}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'species'
                ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>🌿</span> Species
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>👥</span> Users
          </button>
        </div>
      )}

      {/* Messages */}
      {message.text && (
        <div className={`p-4 rounded-xl flex justify-between items-center ${
          message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 
          'bg-emerald-50 text-emerald-700 border border-emerald-200'
        }`}>
          <span>{message.text}</span>
          <button onClick={() => setMessage({ type: '', text: '' })} className="font-bold text-xl">×</button>
        </div>
      )}

      {/* User Management Tab */}
      {activeTab === 'users' && view === 'index' && (
        <>
          {/* User Search */}
          <GlassCard hover={false} className="p-4">
            <div className="flex gap-4 items-center">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={userSearch}
                  onChange={e => setUserSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-violet-400 focus:outline-none"
                />
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-semibold text-slate-700">{filteredUsers.length}</span> users
                <span className="mx-2">•</span>
                <span className="font-semibold text-violet-600">{filteredUsers.filter(u => u.isAdmin).length}</span> admins
              </div>
            </div>
          </GlassCard>

          {/* Users Table */}
          <GlassCard hover={false} className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">User</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Email</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Location</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Joined</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Role</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map(user => (
                  <tr key={user.id} className={`hover:bg-slate-50 transition-colors ${user.id === currentUser.id ? 'bg-violet-50/30' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                          user.isAdmin ? 'bg-gradient-to-br from-violet-500 to-purple-600' : 'bg-gradient-to-br from-teal-400 to-emerald-500'
                        }`}>
                          {user.displayName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 flex items-center gap-2">
                            {user.displayName}
                            {user.id === currentUser.id && (
                              <span className="text-xs text-violet-500">(You)</span>
                            )}
                          </div>
                          {user.bio && (
                            <div className="text-xs text-slate-400 truncate max-w-[200px]">{user.bio}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-600">{user.email}</td>
                    <td className="px-4 py-4 text-sm text-slate-500">{user.location || '—'}</td>
                    <td className="px-4 py-4 text-sm text-slate-500">{user.joinDate}</td>
                    <td className="px-4 py-4">
                      {user.isAdmin ? (
                        <span className="px-2.5 py-1 bg-violet-100 text-violet-700 text-xs rounded-full font-medium flex items-center gap-1 w-fit">
                          <span>⚡</span> Admin
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                          User
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => handleToggleAdmin(user.id)}
                          disabled={user.id === currentUser.id}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            user.id === currentUser.id
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              : user.isAdmin
                                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                                : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
                          }`}
                        >
                          {user.isAdmin ? 'Remove Admin' : 'Make Admin'}
                        </button>
                        {!user.isAdmin && user.id !== currentUser.id && (
                          <button 
                            onClick={() => handleDeleteUser(user)}
                            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>

          {/* Admin Info Card */}
          <GlassCard hover={false} className="p-5 border-l-4 border-violet-400">
            <div className="flex items-start gap-4">
              <div className="text-2xl">ℹ️</div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">About Admin Roles</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• <strong>Admins</strong> can manage species, upload featured images, and manage other users</li>
                  <li>• <strong>Regular users</strong> can browse species, manage their collection, and participate in the forum</li>
                  <li>• You cannot remove your own admin privileges or delete admin accounts</li>
                  <li>• Only admins can access this management panel</li>
                </ul>
              </div>
            </div>
          </GlassCard>
        </>
      )}

      {/* Species Index View */}
      {activeTab === 'species' && view === 'index' && (
        <>
          {/* Filters */}
          <GlassCard hover={false} className="p-4">
            <div className="flex gap-4 items-center">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search species..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-violet-400 focus:outline-none"
                />
              </div>
              <select 
                value={filterGenus}
                onChange={e => setFilterGenus(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 rounded-xl min-w-[150px]"
              >
                <option value="">All Genera</option>
                {Object.values(genera).flat().map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <div className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-700">{filteredSpecies.length}</span> species
              </div>
            </div>
          </GlassCard>

          {/* Species Table */}
          <GlassCard hover={false} className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Species</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Genus</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Status</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">CITES</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Images</th>
                  <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600">Type</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSpecies.map(species => (
                  <tr key={species.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-800 italic">{species.scientific}</div>
                      <div className="text-sm text-slate-500">{(species.common || [])[0] || '—'}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-600">{species.genus}</td>
                    <td className="px-4 py-4"><StatusBadge status={species.status} /></td>
                    <td className="px-4 py-4 text-sm text-slate-600">{species.cites}</td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-slate-500">
                        {(heroImages[species.id] || []).length} 📷
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {species.isCustom ? (
                        <span className="px-2 py-1 bg-violet-100 text-violet-700 text-xs rounded-full font-medium">Custom</span>
                      ) : editedSpecies[species.id] ? (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full font-medium">Edited</span>
                      ) : (
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">Built-in</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => handleEdit(species)}
                          className="px-3 py-1.5 bg-violet-100 text-violet-700 rounded-lg text-sm font-medium hover:bg-violet-200 transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(species)}
                          className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </>
      )}

      {/* Create/Edit View */}
      {activeTab === 'species' && (view === 'create' || view === 'edit') && (
        <SpeciesForm 
          species={editingSpecies}
          isEditing={view === 'edit'}
          customSpecies={customSpecies}
          setCustomSpecies={setCustomSpecies}
          editedSpecies={editedSpecies}
          setEditedSpecies={setEditedSpecies}
          allSpecies={allSpecies}
          heroImages={heroImages}
          setHeroImages={setHeroImages}
          onSuccess={(msg) => {
            setMessage({ type: 'success', text: msg });
            setView('index');
            setEditingSpecies(null);
          }}
          onError={(msg) => setMessage({ type: 'error', text: msg })}
          genera={genera}
        />
      )}
    </div>
  );
};

// Species Form Component (Create/Edit)
function SpeciesForm(props) {
  const species = props.species;
  const isEditing = props.isEditing;
  const customSpecies = props.customSpecies;
  const setCustomSpecies = props.setCustomSpecies;
  const editedSpecies = props.editedSpecies;
  const setEditedSpecies = props.setEditedSpecies;
  const allSpecies = props.allSpecies;
  const heroImages = props.heroImages;
  const setHeroImages = props.setHeroImages;
  const onSuccess = props.onSuccess;
  const onError = props.onError;
  const genera = props.genera;

  const emptyForm = {
    scientific: '', commonNames: '', genus: 'Cycas', family: 'Cycadaceae',
    status: 'VU', cites: 'II', native: '', countries: '', height: '',
    trend: 'Stable', threats: '', protected: '', gbifCount: 0,
    description: '', 
    cultivationDifficulty: 'Intermediate',
    cultivationLight: 'Bright indirect light to partial shade.',
    cultivationWater: 'Allow soil to dry between waterings.',
    cultivationSoil: 'Well-draining mix with coarse sand and perlite.',
    cultivationTemperature: 'Tolerates a range of temperatures.',
    cultivationFertilizer: 'Balanced slow-release fertilizer in spring/summer.',
    minLat: 0, maxLat: 0, minLng: 0, maxLng: 0,
  };

  const [formData, setFormData] = useState(emptyForm);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (isEditing && species) {
      setFormData({
        scientific: species.scientific || '',
        commonNames: (species.common || []).join(', '),
        genus: species.genus || 'Cycas',
        family: species.family || 'Cycadaceae',
        status: species.status || 'VU',
        cites: species.cites || 'II',
        native: species.native || '',
        countries: (species.countries || []).join(', '),
        height: species.height || '',
        trend: species.trend || 'Stable',
        threats: (species.threats || []).join(', '),
        protected: (species.protected || []).join(', '),
        gbifCount: species.gbifCount || 0,
        description: species.description || '',
        cultivationDifficulty: species.cultivationNotes?.difficulty || 'Intermediate',
        cultivationLight: species.cultivationNotes?.light || 'Bright indirect light to partial shade.',
        cultivationWater: species.cultivationNotes?.water || 'Allow soil to dry between waterings.',
        cultivationSoil: species.cultivationNotes?.soil || 'Well-draining mix with coarse sand and perlite.',
        cultivationTemperature: species.cultivationNotes?.temperature || 'Tolerates a range of temperatures.',
        cultivationFertilizer: species.cultivationNotes?.fertilizer || 'Balanced slow-release fertilizer in spring/summer.',
        minLat: species.range?.minLat || 0,
        maxLat: species.range?.maxLat || 0,
        minLng: species.range?.minLng || 0,
        maxLng: species.range?.maxLng || 0,
      });
    }
  }, [isEditing, species]);

  // Get hero images for this species
  const speciesHeroImages = species ? (heroImages[species.id] || []) : [];

  const handleAddImage = () => {
    if (!newImageUrl || !species) return;
    const image = {
      id: Date.now(),
      url: newImageUrl,
      caption: newImageCaption,
      date: new Date().toISOString().split('T')[0]
    };
    setHeroImages(prev => ({
      ...prev,
      [species.id]: [...(prev[species.id] || []), image]
    }));
    setNewImageUrl('');
    setNewImageCaption('');
  };

  const handleDeleteImage = (imageId) => {
    if (!species) return;
    setHeroImages(prev => ({
      ...prev,
      [species.id]: (prev[species.id] || []).filter(img => img.id !== imageId)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.scientific.trim()) {
      onError('Scientific name is required');
      return;
    }

    // Check for duplicates (but not against itself when editing)
    const isDuplicate = allSpecies.some(s => 
      s.scientific.toLowerCase() === formData.scientific.toLowerCase() &&
      (!isEditing || s.id !== species.id)
    );
    
    if (isDuplicate) {
      onError('A species with this name already exists');
      return;
    }

    const speciesData = {
      scientific: formData.scientific.trim(),
      common: formData.commonNames.split(',').map(n => n.trim()).filter(n => n),
      genus: formData.genus,
      family: formData.family,
      status: formData.status,
      cites: formData.cites,
      native: formData.native,
      countries: formData.countries.split(',').map(c => c.trim()).filter(c => c),
      height: formData.height,
      trend: formData.trend,
      threats: formData.threats.split(',').map(t => t.trim()).filter(t => t),
      protected: formData.protected.split(',').map(p => p.trim()).filter(p => p),
      gbifCount: parseInt(formData.gbifCount) || 0,
      description: formData.description,
      cultivationNotes: {
        difficulty: formData.cultivationDifficulty,
        light: formData.cultivationLight,
        water: formData.cultivationWater,
        soil: formData.cultivationSoil,
        temperature: formData.cultivationTemperature,
        fertilizer: formData.cultivationFertilizer,
      },
      range: {
        minLat: parseFloat(formData.minLat) || 0,
        maxLat: parseFloat(formData.maxLat) || 0,
        minLng: parseFloat(formData.minLng) || 0,
        maxLng: parseFloat(formData.maxLng) || 0,
      },
      occurrences: isEditing ? (species.occurrences || []) : [],
    };

    if (isEditing) {
      if (species.isCustom) {
        // Update custom species directly
        setCustomSpecies(prev => prev.map(s => s.id === species.id ? { ...speciesData, id: species.id, isCustom: true } : s));
      } else {
        // Store edits for built-in species as overrides
        setEditedSpecies(prev => ({
          ...prev,
          [species.id]: speciesData
        }));
      }
      onSuccess(`Updated ${formData.scientific}`);
    } else {
      // Create new custom species
      setCustomSpecies(prev => [...prev, { ...speciesData, id: 1000 + Date.now(), isCustom: true }]);
      onSuccess(`Created ${formData.scientific}`);
    }
  };

  const inputClass = "w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-violet-400 focus:outline-none text-sm";
  const labelClass = "block text-sm font-medium text-slate-600 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <GlassCard hover={false} className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-violet-500">📋</span> Basic Information
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>Scientific Name *</label>
            <input 
              type="text" 
              value={formData.scientific}
              onChange={e => setFormData(p => ({ ...p, scientific: e.target.value }))}
              className={`${inputClass} italic`}
              placeholder="e.g., Encephalartos woodii"
              disabled={isEditing && !species?.isCustom}
            />
            {isEditing && !species?.isCustom && (
              <p className="text-xs text-amber-600 mt-1">Cannot edit name of built-in species</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Common Names</label>
            <input 
              type="text" 
              value={formData.commonNames}
              onChange={e => setFormData(p => ({ ...p, commonNames: e.target.value }))}
              className={inputClass}
              placeholder="Comma-separated, e.g., Wood's Cycad, Zululand Cycad"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <label className={labelClass}>Family</label>
            <select 
              value={formData.family}
              onChange={e => setFormData(p => ({ ...p, family: e.target.value, genus: genera[e.target.value][0] }))}
              className={inputClass}
            >
              {Object.keys(genera).map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Genus</label>
            <select 
              value={formData.genus}
              onChange={e => setFormData(p => ({ ...p, genus: e.target.value }))}
              className={inputClass}
            >
              {genera[formData.family].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>IUCN Status</label>
            <select 
              value={formData.status}
              onChange={e => setFormData(p => ({ ...p, status: e.target.value }))}
              className={inputClass}
            >
              <option value="LC">LC - Least Concern</option>
              <option value="NT">NT - Near Threatened</option>
              <option value="VU">VU - Vulnerable</option>
              <option value="EN">EN - Endangered</option>
              <option value="CR">CR - Critically Endangered</option>
              <option value="EW">EW - Extinct in Wild</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>CITES Appendix</label>
            <select 
              value={formData.cites}
              onChange={e => setFormData(p => ({ ...p, cites: e.target.value }))}
              className={inputClass}
            >
              <option value="I">Appendix I</option>
              <option value="II">Appendix II</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Height Range</label>
            <input 
              type="text" 
              value={formData.height}
              onChange={e => setFormData(p => ({ ...p, height: e.target.value }))}
              className={inputClass}
              placeholder="e.g., 2-6m"
            />
          </div>
          <div>
            <label className={labelClass}>Population Trend</label>
            <select 
              value={formData.trend}
              onChange={e => setFormData(p => ({ ...p, trend: e.target.value }))}
              className={inputClass}
            >
              <option value="Stable">Stable</option>
              <option value="Increasing">Increasing</option>
              <option value="Decreasing">Decreasing</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>GBIF Record Count</label>
            <input 
              type="number" 
              value={formData.gbifCount}
              onChange={e => setFormData(p => ({ ...p, gbifCount: e.target.value }))}
              className={inputClass}
              placeholder="e.g., 150"
            />
          </div>
        </div>
      </GlassCard>

      {/* Distribution */}
      <GlassCard hover={false} className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-teal-500">🌍</span> Distribution
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>Native Range Description</label>
            <input 
              type="text" 
              value={formData.native}
              onChange={e => setFormData(p => ({ ...p, native: e.target.value }))}
              className={inputClass}
              placeholder="e.g., Eastern Cape Province, South Africa"
            />
          </div>
          <div>
            <label className={labelClass}>Countries</label>
            <input 
              type="text" 
              value={formData.countries}
              onChange={e => setFormData(p => ({ ...p, countries: e.target.value }))}
              className={inputClass}
              placeholder="Comma-separated, e.g., South Africa, Mozambique"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className={labelClass}>Min Latitude</label>
            <input 
              type="number" 
              step="0.1"
              value={formData.minLat}
              onChange={e => setFormData(p => ({ ...p, minLat: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Max Latitude</label>
            <input 
              type="number" 
              step="0.1"
              value={formData.maxLat}
              onChange={e => setFormData(p => ({ ...p, maxLat: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Min Longitude</label>
            <input 
              type="number" 
              step="0.1"
              value={formData.minLng}
              onChange={e => setFormData(p => ({ ...p, minLng: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Max Longitude</label>
            <input 
              type="number" 
              step="0.1"
              value={formData.maxLng}
              onChange={e => setFormData(p => ({ ...p, maxLng: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>
      </GlassCard>

      {/* Conservation */}
      <GlassCard hover={false} className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-red-500">⚠️</span> Conservation
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Threats</label>
            <input 
              type="text" 
              value={formData.threats}
              onChange={e => setFormData(p => ({ ...p, threats: e.target.value }))}
              className={inputClass}
              placeholder="Comma-separated, e.g., Habitat Loss, Poaching, Fire"
            />
          </div>
          <div>
            <label className={labelClass}>Protected Areas</label>
            <input 
              type="text" 
              value={formData.protected}
              onChange={e => setFormData(p => ({ ...p, protected: e.target.value }))}
              className={inputClass}
              placeholder="Comma-separated, e.g., Kruger NP, iSimangaliso"
            />
          </div>
        </div>
      </GlassCard>

      {/* Description */}
      <GlassCard hover={false} className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-blue-500">📝</span> Species Description
        </h2>
        
        <div>
          <label className={labelClass}>Description (leave blank for auto-generated)</label>
          <textarea 
            value={formData.description}
            onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
            className={`${inputClass} h-32 resize-none`}
            placeholder="Enter a detailed description of the species, or leave blank to auto-generate from other fields..."
          />
        </div>
      </GlassCard>

      {/* Cultivation Notes */}
      <GlassCard hover={false} className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-emerald-500">🌱</span> Cultivation Notes
        </h2>
        
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className={labelClass}>Difficulty Level</label>
            <select 
              value={formData.cultivationDifficulty}
              onChange={e => setFormData(p => ({ ...p, cultivationDifficulty: e.target.value }))}
              className={inputClass}
            >
              <option value="Beginner to Intermediate">Beginner to Intermediate</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>Light Requirements</label>
            <input 
              type="text" 
              value={formData.cultivationLight}
              onChange={e => setFormData(p => ({ ...p, cultivationLight: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Watering</label>
            <input 
              type="text" 
              value={formData.cultivationWater}
              onChange={e => setFormData(p => ({ ...p, cultivationWater: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>Soil Requirements</label>
            <input 
              type="text" 
              value={formData.cultivationSoil}
              onChange={e => setFormData(p => ({ ...p, cultivationSoil: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Temperature</label>
            <input 
              type="text" 
              value={formData.cultivationTemperature}
              onChange={e => setFormData(p => ({ ...p, cultivationTemperature: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Fertilizer</label>
          <input 
            type="text" 
            value={formData.cultivationFertilizer}
            onChange={e => setFormData(p => ({ ...p, cultivationFertilizer: e.target.value }))}
            className={inputClass}
          />
        </div>
      </GlassCard>

      {/* Featured Images (only when editing) */}
      {isEditing && species && (
        <GlassCard hover={false} className="p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-amber-500">🖼️</span> Featured Images
          </h2>
          
          {/* Add Image Form */}
          <div className="space-y-3 mb-4">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-600 mb-1">Upload Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={e => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setNewImageUrl(reader.result);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-600 mb-1">Caption (optional)</label>
                <input 
                  type="text" 
                  value={newImageCaption}
                  onChange={e => setNewImageCaption(e.target.value)}
                  className={inputClass}
                  placeholder="e.g., Habitat photo"
                />
              </div>
              <button 
                type="button"
                onClick={handleAddImage}
                disabled={!newImageUrl}
                className="px-4 py-2.5 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Image
              </button>
            </div>
            {newImageUrl && (
              <div className="flex items-center gap-3">
                <img src={newImageUrl} alt="Preview" className="h-16 w-auto rounded-lg object-cover" />
                <span className="text-sm text-slate-500">Preview</span>
              </div>
            )}
          </div>

          {/* Image Grid */}
          {speciesHeroImages.length > 0 ? (
            <div className="grid grid-cols-4 gap-4">
              {speciesHeroImages.map(image => (
                <div key={image.id} className="relative group rounded-xl overflow-hidden bg-slate-100 aspect-video">
                  <img 
                    src={image.url} 
                    alt={image.caption || species.scientific}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e2e8f0" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2394a3b8" font-size="10">Error</text></svg>'; }}
                  />
                  {image.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2">
                      <p className="text-white text-xs truncate">{image.caption}</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(image.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-slate-50 rounded-xl">
              <div className="text-3xl mb-2">📷</div>
              <p className="text-slate-500 text-sm">No featured images yet</p>
            </div>
          )}
        </GlassCard>
      )}

      {/* Submit Button */}
      <div className="flex justify-end gap-3">
        <button 
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
        >
          {isEditing ? 'Save Changes' : 'Create Species'}
        </button>
      </div>
    </form>
  );
};

// User Profile/Auth Components
const AuthScreen = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
    location: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    try {
      if (mode === 'register') {
        if (!formData.email || !formData.password || !formData.displayName) {
          setError('Please fill in all required fields');
          setLoading(false);
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }
        await onRegister({
          email: formData.email,
          password: formData.password,
          displayName: formData.displayName,
          location: formData.location,
          bio: formData.bio,
        });
      } else {
        if (!formData.email || !formData.password) {
          setError('Please enter email and password');
          setLoading(false);
          return;
        }
        await onLogin(formData.email, formData.password);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-8">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-teal-500/20 via-emerald-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/10 via-teal-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 shadow-lg shadow-teal-500/30 mb-4">
            <span className="text-4xl">❧</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Terraphile</h1>
          <p className="text-slate-400 mt-2">The Cycad Database</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-2.5 rounded-xl font-medium transition-all ${
                mode === 'login' 
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-2.5 rounded-xl font-medium transition-all ${
                mode === 'register' 
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <div className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Display Name *</label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={e => setFormData(p => ({ ...p, displayName: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                  placeholder="How should we call you?"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password *</label>
              <input
                type="password"
                value={formData.password}
                onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={e => setFormData(p => ({ ...p, confirmPassword: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Location (optional)</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                    placeholder="e.g., California, USA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Bio (optional)</label>
                  <textarea
                    value={formData.bio}
                    onChange={e => setFormData(p => ({ ...p, bio: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none resize-none h-20"
                    placeholder="Tell us about your interest in cycads..."
                  />
                </div>
              </>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </div>

          {mode === 'login' && (
            <p className="text-center text-slate-400 text-sm mt-4">
              Don't have an account?{' '}
              <button onClick={() => setMode('register')} className="text-teal-400 hover:text-teal-300">
                Create one
              </button>
            </p>
          )}
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="text-slate-400">
            <div className="text-2xl mb-1">🌿</div>
            <div className="text-xs">355+ Species</div>
          </div>
          <div className="text-slate-400">
            <div className="text-2xl mb-1">📊</div>
            <div className="text-xs">Track Collection</div>
          </div>
          <div className="text-slate-400">
            <div className="text-2xl mb-1">💬</div>
            <div className="text-xs">Community</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Feedback Modal Component
const FeedbackModal = ({ isOpen, onClose, user, onSubmit }) => {
  const [feedbackType, setFeedbackType] = useState('suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!message.trim()) return;
    
    onSubmit({
      id: Date.now(),
      type: feedbackType,
      message: message.trim(),
      user: {
        id: user?.id,
        displayName: user?.displayName || 'Anonymous',
        email: user?.email || ''
      },
      status: 'new',
      createdAt: new Date().toISOString()
    });
    
    setSubmitted(true);
    setTimeout(() => {
      setMessage('');
      setFeedbackType('suggestion');
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Share Your Feedback</h2>
              <p className="text-white/80 text-sm mt-1">Help us improve CAUDEX Codex</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-xl transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Thank You!</h3>
            <p className="text-slate-600">Your feedback has been submitted. We appreciate your input!</p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {/* Feedback Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Feedback Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'suggestion', label: '💡 Suggestion', color: 'amber' },
                  { value: 'bug', label: '🐛 Bug Report', color: 'red' },
                  { value: 'praise', label: '❤️ Praise', color: 'pink' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => setFeedbackType(type.value)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      feedbackType === type.value
                        ? type.color === 'amber' ? 'bg-amber-100 text-amber-700 ring-2 ring-amber-400' :
                          type.color === 'red' ? 'bg-red-100 text-red-700 ring-2 ring-red-400' :
                          'bg-pink-100 text-pink-700 ring-2 ring-pink-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Your Message</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={
                  feedbackType === 'suggestion' ? "What feature or improvement would you like to see?" :
                  feedbackType === 'bug' ? "Please describe the issue you encountered..." :
                  "Tell us what you love about CAUDEX Codex!"
                }
                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-amber-400 focus:outline-none resize-none h-32"
              />
            </div>

            {/* User Info (if logged in) */}
            {user && (
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white font-bold">
                  {user.displayName?.charAt(0).toUpperCase() || '?'}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700">{user.displayName}</div>
                  <div className="text-xs text-slate-500">Submitting as logged-in user</div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!message.trim()}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Feedback
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Feedback Management Page (Admin Only)
const FeedbackManagementPage = ({ feedback, setFeedback }) => {
  const [filter, setFilter] = useState('all');
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  const filteredFeedback = feedback.filter(f => {
    if (filter === 'all') return true;
    if (filter === 'new') return f.status === 'new';
    if (filter === 'reviewed') return f.status === 'reviewed';
    if (filter === 'resolved') return f.status === 'resolved';
    return f.type === filter;
  });

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.feedback.updateStatus(id, newStatus);
    } catch (error) {
      console.error('Failed to update status:', error);
    }
    setFeedback(prev => prev.map(f => 
      (f._id || f.id) === id ? { ...f, status: newStatus } : f
    ));
    if (selectedFeedback && (selectedFeedback._id || selectedFeedback.id) === id) {
      setSelectedFeedback(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.feedback.delete(id);
    } catch (error) {
      console.error('Failed to delete feedback:', error);
    }
    setFeedback(prev => prev.filter(f => (f._id || f.id) !== id));
    setSelectedFeedback(null);
  };

  const statusColors = {
    new: 'bg-blue-100 text-blue-700',
    reviewed: 'bg-amber-100 text-amber-700',
    resolved: 'bg-green-100 text-green-700'
  };

  const typeIcons = {
    suggestion: '💡',
    bug: '🐛',
    praise: '❤️'
  };

  const stats = {
    total: feedback.length,
    new: feedback.filter(f => f.status === 'new').length,
    suggestions: feedback.filter(f => f.type === 'suggestion').length,
    bugs: feedback.filter(f => f.type === 'bug').length,
    praise: feedback.filter(f => f.type === 'praise').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Feedback Management</h1>
          <p className="text-slate-500 mt-1">Review and manage user feedback</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            {stats.new} new
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-5 gap-4">
        <GlassCard hover={false} className="p-4 text-center">
          <div className="text-3xl font-bold text-slate-800">{stats.total}</div>
          <div className="text-sm text-slate-500">Total</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4 text-center border-2 border-blue-200">
          <div className="text-3xl font-bold text-blue-600">{stats.new}</div>
          <div className="text-sm text-slate-500">New</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4 text-center">
          <div className="text-3xl font-bold text-amber-600">{stats.suggestions}</div>
          <div className="text-sm text-slate-500">💡 Suggestions</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4 text-center">
          <div className="text-3xl font-bold text-red-600">{stats.bugs}</div>
          <div className="text-sm text-slate-500">🐛 Bugs</div>
        </GlassCard>
        <GlassCard hover={false} className="p-4 text-center">
          <div className="text-3xl font-bold text-pink-600">{stats.praise}</div>
          <div className="text-sm text-slate-500">❤️ Praise</div>
        </GlassCard>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { value: 'all', label: 'All' },
          { value: 'new', label: '🔵 New' },
          { value: 'reviewed', label: '🟡 Reviewed' },
          { value: 'resolved', label: '🟢 Resolved' },
          { value: 'suggestion', label: '💡 Suggestions' },
          { value: 'bug', label: '🐛 Bugs' },
          { value: 'praise', label: '❤️ Praise' }
        ].map(tab => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === tab.value
                ? 'bg-violet-500 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Feedback List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* List */}
        <div className="space-y-3">
          {filteredFeedback.length === 0 ? (
            <GlassCard hover={false} className="p-8 text-center">
              <div className="text-4xl mb-2">📭</div>
              <p className="text-slate-500">No feedback found</p>
            </GlassCard>
          ) : (
            filteredFeedback.map(item => (
              <GlassCard
                key={item._id || item.id}
                className={`p-4 cursor-pointer transition-all ${
                  (selectedFeedback?._id || selectedFeedback?.id) === (item._id || item.id) ? 'ring-2 ring-violet-400' : ''
                }`}
                onClick={() => setSelectedFeedback(item)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{typeIcons[item.type]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[item.status]}`}>
                        {item.status}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-slate-700 text-sm line-clamp-2">{item.message}</p>
                    <p className="text-xs text-slate-400 mt-1">— {item.user.displayName}</p>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>

        {/* Detail Panel */}
        <div className="lg:sticky lg:top-24">
          {selectedFeedback ? (
            <GlassCard hover={false} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{typeIcons[selectedFeedback.type]}</span>
                <button
                  onClick={() => setSelectedFeedback(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-400">Type</label>
                  <p className="text-slate-700 capitalize">{selectedFeedback.type}</p>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-400">Message</label>
                  <p className="text-slate-700 whitespace-pre-wrap">{selectedFeedback.message}</p>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-400">From</label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                      {selectedFeedback.user.displayName?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{selectedFeedback.user.displayName}</p>
                      <p className="text-xs text-slate-400">{selectedFeedback.user.email}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-400">Submitted</label>
                  <p className="text-slate-700">
                    {new Date(selectedFeedback.createdAt).toLocaleString()}
                  </p>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-slate-400 mb-2 block">Status</label>
                  <div className="flex gap-2">
                    {['new', 'reviewed', 'resolved'].map(status => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(selectedFeedback._id || selectedFeedback.id, status)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          selectedFeedback.status === status
                            ? statusColors[status] + ' ring-2 ring-offset-1'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <button
                    onClick={() => handleDelete(selectedFeedback._id || selectedFeedback.id)}
                    className="w-full py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors"
                  >
                    🗑️ Delete Feedback
                  </button>
                </div>
              </div>
            </GlassCard>
          ) : (
            <GlassCard hover={false} className="p-8 text-center">
              <div className="text-4xl mb-2">👈</div>
              <p className="text-slate-500">Select feedback to view details</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

// Profile Page Component
const ProfilePage = ({ user, setUser, onLogout, userCollection }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSave = () => {
    if (!formData.displayName.trim()) {
      setMessage({ type: 'error', text: 'Display name is required' });
      return;
    }
    setUser({ ...user, ...formData });
    setIsEditing(false);
    setMessage({ type: 'success', text: 'Profile updated successfully!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleCancel = () => {
    setFormData({ ...user });
    setIsEditing(false);
  };

  // Calculate collection stats
  const collectionValue = userCollection.reduce((sum, p) => sum + (p.pricePaid || 0), 0);
  const uniqueSpecies = new Set(userCollection.map(p => p.speciesId)).size;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Profile</h1>
          <p className="text-slate-500 mt-1">Manage your account settings</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-semibold hover:bg-slate-300 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Message */}
      {message.text && (
        <div className={`p-4 rounded-xl ${
          message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 
          'bg-emerald-50 text-emerald-700 border border-emerald-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="col-span-2">
          <GlassCard hover={false} className="p-6">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-4xl text-white shadow-lg">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.displayName} className="w-full h-full rounded-2xl object-cover" />
                  ) : (
                    user.displayName.charAt(0).toUpperCase()
                  )}
                </div>
                {isEditing && (
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-sm hover:bg-slate-50">
                    📷
                  </button>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Display Name *</label>
                      <input
                        type="text"
                        value={formData.displayName}
                        onChange={e => setFormData(p => ({ ...p, displayName: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Location</label>
                      <input
                        type="text"
                        value={formData.location || ''}
                        onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none"
                        placeholder="e.g., California, USA"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1">Bio</label>
                      <textarea
                        value={formData.bio || ''}
                        onChange={e => setFormData(p => ({ ...p, bio: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-teal-400 focus:outline-none resize-none h-24"
                        placeholder="Tell others about yourself..."
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-slate-800">{user.displayName}</h2>
                    <p className="text-slate-500">{user.email}</p>
                    {user.location && (
                      <p className="text-slate-600 mt-2 flex items-center gap-1">
                        <span>📍</span> {user.location}
                      </p>
                    )}
                    {user.bio && (
                      <p className="text-slate-600 mt-3 leading-relaxed">{user.bio}</p>
                    )}
                    <p className="text-slate-400 text-sm mt-4">
                      Member since {user.joinDate}
                    </p>
                  </>
                )}
              </div>
            </div>
          </GlassCard>

          {/* Account Settings */}
          <GlassCard hover={false} className="p-6 mt-6">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Account Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <div className="font-medium text-slate-800">Email Address</div>
                  <div className="text-sm text-slate-500">{user.email}</div>
                </div>
                <button className="text-teal-600 text-sm font-medium hover:text-teal-700">Change</button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <div className="font-medium text-slate-800">Password</div>
                  <div className="text-sm text-slate-500">Last changed: Never</div>
                </div>
                <button className="text-teal-600 text-sm font-medium hover:text-teal-700">Update</button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <div className="font-medium text-slate-800">Email Notifications</div>
                  <div className="text-sm text-slate-500">Receive updates about your collection</div>
                </div>
                <button className="relative w-11 h-6 bg-teal-500 rounded-full transition-colors">
                  <span className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow"></span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <button
                onClick={onLogout}
                className="px-5 py-2.5 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <GlassCard hover={false} className="p-6">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Collection Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Total Plants</span>
                <span className="text-2xl font-bold text-teal-600">{userCollection.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Unique Species</span>
                <span className="text-2xl font-bold text-emerald-600">{uniqueSpecies}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Collection Value</span>
                <span className="text-2xl font-bold text-amber-600">${collectionValue.toLocaleString()}</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">🌿</span>
                <div>
                  <div className="text-slate-700">Added new plant</div>
                  <div className="text-slate-400 text-xs">2 days ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">📷</span>
                <div>
                  <div className="text-slate-700">Uploaded photo</div>
                  <div className="text-slate-400 text-xs">5 days ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">💬</span>
                <div>
                  <div className="text-slate-700">Posted in forum</div>
                  <div className="text-slate-400 text-xs">1 week ago</div>
                </div>
              </div>
            </div>
          </GlassCard>

          {user.isAdmin && (
            <GlassCard hover={false} className="p-6 border-2 border-violet-200 bg-violet-50/50">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-violet-500">⚡</span>
                <h3 className="font-bold text-violet-800">Admin Status</h3>
              </div>
              <p className="text-sm text-violet-600">You have administrator privileges</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

// Main App
export default function TerraphileApp() {
  // User authentication state
  const [user, setUser] = useState(null); // null = not logged in
  const [authLoading, setAuthLoading] = useState(true); // Loading on initial token check
  
  // All registered users (loaded from API for admin)
  const [allUsers, setAllUsers] = useState([]);
  
  // App state
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedSpecies, setSelectedSpecies] = useState(null);
  const [genusFilter, setGenusFilter] = useState('');
  const [customSpecies, setCustomSpecies] = useState([]);
  const [editedSpecies, setEditedSpecies] = useState({}); // { speciesId: { ...overrides } } for built-in species edits
  const [deletedSpeciesIds, setDeletedSpeciesIds] = useState([]); // IDs of deleted built-in species
  const [photos, setPhotos] = useState({}); // { speciesId: [{ id, url, caption, contributor, isOfficial, date }] }
  const [heroImages, setHeroImages] = useState({}); // { speciesId: [{ id, url, caption, date }] }
  const [userCollection, setUserCollection] = useState([]);
  
  // Feedback state
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedback, setFeedback] = useState([]);

  // Check for existing token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          setAuthToken(token);
          const { user: userData } = await api.auth.me();
          setUser(userData);
          await loadUserData(userData);
        } catch (error) {
          console.error('Token expired or invalid:', error);
          setAuthToken(null);
        }
      }
      setAuthLoading(false);
    };
    checkAuth();
  }, []);

  // Load user-specific data after login
  const loadUserData = async (userData) => {
    try {
      // Load collection
      const plants = await api.collection.getAll();
      setUserCollection(plants);

      // Load species edits
      const edits = await api.species.getEdits();
      setEditedSpecies(edits);

      // Load hero images
      const heroes = await api.images.getHeroes();
      setHeroImages(heroes);

      // Load gallery images  
      const gallery = await api.images.getGallery();
      setPhotos(gallery);

      // Load custom species
      const custom = await api.species.getCustom();
      setCustomSpecies(custom);

      // Admin-only: load feedback and users
      if (userData.isAdmin) {
        try {
          const fb = await api.feedback.getAll();
          setFeedback(fb);
          const users = await api.users.getAll();
          setAllUsers(users);
        } catch (e) {
          console.error('Failed to load admin data:', e);
        }
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const handleSubmitFeedback = async (newFeedback) => {
    try {
      const saved = await api.feedback.submit({
        type: newFeedback.type,
        message: newFeedback.message
      });
      setFeedback(prev => [saved, ...prev]);
    } catch (error) {
      console.error('Failed to submit feedback:', error);
      // Fallback to local state
      setFeedback(prev => [newFeedback, ...prev]);
    }
  };

  // Handle user registration
  const handleRegister = async (userData) => {
    try {
      const { user: newUser, token } = await api.auth.register({
        email: userData.email,
        password: userData.password,
        displayName: userData.displayName,
        location: userData.location || '',
        bio: userData.bio || ''
      });
      setAuthToken(token);
      setUser(newUser);
      setUserCollection([]);
    } catch (error) {
      throw error; // Let AuthScreen handle the error
    }
  };

  // Handle user login
  const handleLogin = async (email, password) => {
    try {
      const { user: loggedInUser, token } = await api.auth.login({ email, password });
      setAuthToken(token);
      setUser(loggedInUser);
      await loadUserData(loggedInUser);
    } catch (error) {
      throw error; // Let AuthScreen handle the error
    }
  };

  // Handle logout
  const handleLogout = () => {
    setAuthToken(null);
    setUser(null);
    setUserCollection([]);
    setFeedback([]);
    setAllUsers([]);
    setCurrentPage('home');
    setSelectedSpecies(null);
  };

  // Update user (including admin status changes)
  const handleUpdateUser = async (updatedUser) => {
    try {
      if (user && user._id === updatedUser._id) {
        const updated = await api.users.updateProfile({
          displayName: updatedUser.displayName,
          location: updatedUser.location,
          bio: updatedUser.bio,
          avatar: updatedUser.avatar
        });
        setUser(updated);
      }
      setAllUsers(prev => prev.map(u => (u._id || u.id) === (updatedUser._id || updatedUser.id) ? updatedUser : u));
    } catch (error) {
      console.error('Failed to update user:', error);
      // Fallback to local state
      setAllUsers(prev => prev.map(u => (u._id || u.id) === (updatedUser._id || updatedUser.id) ? updatedUser : u));
      if (user && (user._id || user.id) === (updatedUser._id || updatedUser.id)) {
        setUser(updatedUser);
      }
    }
  };

  // Update species (for inline editing on species detail page)
  const handleUpdateSpecies = async (speciesId, updates) => {
    try {
      await api.species.updateSpecies(speciesId, updates);
    } catch (error) {
      console.error('Failed to save species edit to API:', error);
    }
    // Always update local state for immediate UI
    setEditedSpecies(prev => ({
      ...prev,
      [speciesId]: { ...(prev[speciesId] || {}), ...updates }
    }));
    if (selectedSpecies && selectedSpecies.id === speciesId) {
      setSelectedSpecies(prev => ({ ...prev, ...updates }));
    }
  };

  // Check if current user is admin
  const isAdmin = user?.isAdmin || false;

  // Combine built-in species (with edits applied, excluding deleted) + custom species
  const allSpecies = useMemo(() => {
    const builtIn = getAllSpecies()
      .filter(s => !deletedSpeciesIds.includes(s.id))
      .map(s => editedSpecies[s.id] ? { ...s, ...editedSpecies[s.id] } : s);
    return [...builtIn, ...customSpecies];
  }, [customSpecies, editedSpecies, deletedSpeciesIds]);

  // Show loading screen while checking auth token
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 shadow-lg shadow-teal-500/30 mb-4 animate-pulse">
            <span className="text-4xl">❧</span>
          </div>
          <p className="text-slate-400 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth screen if not logged in
  if (!user) {
    return <AuthScreen onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-emerald-50/20">
      {/* Ambient background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-teal-200/20 via-emerald-200/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-200/20 via-teal-200/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        setSelectedSpecies={setSelectedSpecies}
        isAdmin={isAdmin}
        customSpeciesCount={customSpecies.length}
        user={user}
        onLogout={handleLogout}
      />
      
      {/* Top Header Bar with User Profile */}
      <TopHeader 
        user={user} 
        isAdmin={isAdmin} 
        onLogout={handleLogout} 
        setCurrentPage={setCurrentPage}
        setSelectedSpecies={setSelectedSpecies}
        onOpenFeedback={() => setShowFeedbackModal(true)}
      />
      
      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        user={user}
        onSubmit={handleSubmitFeedback}
      />
      
      <main className="ml-72 pt-16 p-8 relative">
        {currentPage === 'home' && !selectedSpecies && (
          <HomePage setCurrentPage={setCurrentPage} allSpecies={allSpecies} userCollection={userCollection} setGenusFilter={setGenusFilter} />
        )}
        {currentPage === 'species' && !selectedSpecies && (
          <SpeciesListPage setSelectedSpecies={setSelectedSpecies} userCollection={userCollection} allSpecies={allSpecies} initialGenusFilter={genusFilter} />
        )}
        {selectedSpecies && (
          <SpeciesDetailPage 
            species={selectedSpecies} 
            onBack={() => setSelectedSpecies(null)} 
            userCollection={userCollection}
            isAdmin={isAdmin}
            photos={photos}
            setPhotos={setPhotos}
            heroImages={heroImages}
            setHeroImages={setHeroImages}
            onUpdateSpecies={handleUpdateSpecies}
          />
        )}
        {currentPage === 'collection' && !selectedSpecies && (
          <CollectionPage userCollection={userCollection} setUserCollection={setUserCollection} allSpecies={allSpecies} />
        )}
        {currentPage === 'forum' && !selectedSpecies && <ForumPage />}
        {currentPage === 'profile' && !selectedSpecies && (
          <ProfilePage 
            user={user} 
            setUser={handleUpdateUser} 
            onLogout={handleLogout}
            userCollection={userCollection}
          />
        )}
        {currentPage === 'feedback-admin' && isAdmin && !selectedSpecies && (
          <FeedbackManagementPage feedback={feedback} setFeedback={setFeedback} />
        )}
        {currentPage === 'admin' && isAdmin && !selectedSpecies && (
          <AdminPanel 
            customSpecies={customSpecies} 
            setCustomSpecies={setCustomSpecies}
            editedSpecies={editedSpecies}
            setEditedSpecies={setEditedSpecies}
            deletedSpeciesIds={deletedSpeciesIds}
            setDeletedSpeciesIds={setDeletedSpeciesIds}
            allSpecies={allSpecies}
            heroImages={heroImages}
            setHeroImages={setHeroImages}
            allUsers={allUsers}
            setAllUsers={setAllUsers}
            currentUser={user}
          />
        )}
      </main>
    </div>
  );
}
