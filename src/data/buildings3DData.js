export const buildings3DData = [
  {
    id: 'building-01',
    code: '01',
    name: 'Rovis Grand Horizon Tower',
    nameHi: 'रोविस ग्रैंड होराइजन टॉवर',
    tagline: 'Iconic 28-Story High-Rise with Cylindrical Glass Bays & Tiered Penthouse Crown',
    taglineHi: '28-मंजिला प्रतिष्ठित गगनचुंबी टॉवर • कर्व्ड ग्लास बे एवं स्काई पेंटहाउस',
    floors: 28,
    units: 168,
    parking: '3 Podium + 2 Basement Levels (320+ Bays)',
    type: '3 & 4 BHK Royal Residences & Duplex Penthouses',
    typeHi: '3 व 4 बीएचके रॉयल निवास एवं डुप्लेक्स पेंटहाउस',
    status: 'Exclusive Booking Open',
    statusHi: 'विशेष बुकिंग चालू',
    height: 92, // meters
    groundFootprint: '36m × 32m',
    completionTarget: 'Q4 2027',
    mapPosition: { x: -16, y: 0, z: -8 },
    modelPath: '/models/building-01.glb',
    architectureStyle: 'Neo-Classical High-Rise with Stepped Parapets & Curved Glass Facade',
    colorTheme: {
      facade: 0xF4EFE6, // Limestone Warm White
      pilaster: 0xFAF6EE, // Crisp Stone Trims
      glass: 0x1E4A6F, // Deep Royal Blue Architectural Glass
      balcony: 0x1E293B, // Bronze Slate Railing
      frame: 0x334155, // Window Mullions
      podium: 0xE8E1D5 // Arcade Stone Base
    },
    floorData: Array.from({ length: 28 }, (_, i) => ({
      floorNumber: i + 1,
      name: `Floor ${String(i + 1).padStart(2, '0')}`,
      nameHi: `मंजिल ${String(i + 1).padStart(2, '0')}`,
      type: i >= 25
        ? 'Presidential Sky Penthouse'
        : i >= 20
        ? '4 BHK Grand Panoramic Suite'
        : i >= 10
        ? '3.5 BHK Royal Residence'
        : '3 BHK Classic Luxury Apartment',
      unitsOnFloor: i >= 25 ? 2 : i >= 20 ? 4 : 6,
      areaRange: i >= 25 ? '3,800 - 5,200 sq.ft.' : i >= 20 ? '2,400 - 3,100 sq.ft.' : '1,550 - 2,100 sq.ft.',
      availableUnits: Math.max(1, (28 - i) % 6)
    }))
  },
  {
    id: 'building-02',
    code: '02',
    name: 'Pavilion Terraced Greens',
    nameHi: 'पैवेलियन टेरेस्ड ग्रीन्स',
    tagline: 'Eco-Luxury Stepped Architecture with Sky Gardens',
    taglineHi: 'इको-लक्जरी स्टेप्ड विला अपार्टमेंट्स एवं स्काई गार्डन',
    floors: 8,
    units: 48,
    parking: '1 Podium + Ground (100 Bays)',
    type: 'Terrace Duplex & Garden Suites',
    typeHi: 'टेरेस डुप्लेक्स एवं गार्डन सूट्स',
    status: 'Phase II Allotment',
    statusHi: 'द्वितीय चरण आवंटन',
    height: 32, // meters
    groundFootprint: '48m × 30m',
    completionTarget: 'Q2 2028',
    mapPosition: { x: 14, y: 0, z: -14 },
    modelPath: '/models/building-02.glb',
    architectureStyle: 'Stepped Terraces & Vertical Planters',
    colorTheme: {
      facade: 0xF2EDE4,
      glass: 0x4A6B61,
      balcony: 0x1E4E36,
      frame: 0x2A3342
    },
    floorData: Array.from({ length: 8 }, (_, i) => ({
      floorNumber: i + 1,
      name: `Floor ${String(i + 1).padStart(2, '0')}`,
      nameHi: `मंजिल ${String(i + 1).padStart(2, '0')}`,
      type: i >= 6 ? 'Sky Garden Duplex' : 'Terraced 3 BHK',
      unitsOnFloor: i >= 6 ? 4 : 6,
      areaRange: '1,650 - 2,250 sq.ft.',
      availableUnits: Math.max(2, (8 - i) % 5)
    }))
  },
  {
    id: 'building-03',
    code: '03',
    name: 'Imperial Signature Tower',
    nameHi: 'इम्पीरियल सिग्नेचर टॉवर',
    tagline: 'Iconic 15-Story Architectural Landmark with Helipad',
    taglineHi: '15 मंजिला प्रतिष्ठित लैंडमार्क एवं रूफटॉप क्लब',
    floors: 15,
    units: 120,
    parking: '3 Level Underground Smart Parking',
    type: 'Signature 4 BHK & Sky Mansions',
    typeHi: 'सिग्नेचर 4 बीएचके एवं स्काई मैंशन',
    status: 'Exclusive Preview',
    statusHi: 'विशेष पूर्वावलोकन',
    height: 60, // meters
    groundFootprint: '38m × 38m',
    completionTarget: 'Q1 2029',
    mapPosition: { x: 0, y: 0, z: 12 },
    modelPath: '/models/building-03.glb',
    architectureStyle: 'Monolithic Glass Crown & Aerodynamic Finishes',
    colorTheme: {
      facade: 0xDFE5ED,
      glass: 0x3E6080,
      balcony: 0xC5942B,
      frame: 0x0F172A
    },
    floorData: Array.from({ length: 15 }, (_, i) => ({
      floorNumber: i + 1,
      name: `Floor ${String(i + 1).padStart(2, '0')}`,
      nameHi: `मंजिल ${String(i + 1).padStart(2, '0')}`,
      type: i >= 13 ? 'Presidential Sky Villa' : i >= 8 ? '4 BHK Imperial Suite' : '3.5 BHK Executive',
      unitsOnFloor: i >= 13 ? 2 : 8,
      areaRange: i >= 13 ? '3,600 - 4,800 sq.ft.' : '1,850 - 2,600 sq.ft.',
      availableUnits: Math.max(1, (15 - i) % 7)
    }))
  }
];

export const siteMapLandmarks = [
  { id: 'gate', name: '30ft Grand Entrance Gateway', nameHi: '30 फीट मुख्य प्रवेश द्वार', pos: [0, 0.5, 34], type: 'gate' },
  { id: 'park', name: 'Central Lotus Park & Water Feature', nameHi: 'केंद्रीय कमल पार्क व जलकुंड', pos: [-2, 0.2, -2], type: 'park' },
  { id: 'club', name: 'Club Royale & Infinity Deck', nameHi: 'क्लब रोयाल एवं स्विमिंग डेक', pos: [16, 0.4, 6], type: 'amenity' },
  { id: 'sports', name: 'Multi-Sport Turf & Jogging Loop', nameHi: 'स्पोर्ट्स टर्फ एवं जॉगिंग ट्रैक', pos: [-18, 0.2, 14], type: 'amenity' }
];
