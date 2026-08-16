export const buildings3DData = [
  {
    id: 'building-01',
    code: '01',
    name: 'Rovis Solitaire Tower',
    nameHi: 'रोविस सॉलिटेयर टॉवर',
    tagline: 'Modern Glass & Concrete Residential High-Rise',
    taglineHi: 'आधुनिक ग्लास एवं कंक्रीट आवासीय बहुमंजिला टॉवर',
    floors: 12,
    units: 96,
    parking: '2 Basement Levels (180+ Bays)',
    type: 'Luxury 3 & 4 BHK Residences',
    typeHi: 'लक्जरी 3 व 4 बीएचके निवास',
    status: 'Booking Open',
    statusHi: 'बुकिंग चालू',
    height: 48, // meters
    groundFootprint: '42m × 36m',
    completionTarget: 'Q4 2027',
    mapPosition: { x: -16, y: 0, z: -8 },
    modelPath: '/models/building-01.glb', // replaceable with actual GLB/GLTF
    architectureStyle: 'Contemporary Glass Curtain & Cantilever Balconies',
    colorTheme: {
      facade: 0xE8ECF2,
      glass: 0x507A9A,
      balcony: 0xC5942B,
      frame: 0x1E293B
    },
    floorData: Array.from({ length: 12 }, (_, i) => ({
      floorNumber: i + 1,
      name: `Floor ${String(i + 1).padStart(2, '0')}`,
      nameHi: `मंजिल ${String(i + 1).padStart(2, '0')}`,
      type: i === 11 ? 'Penthouse Sky Duplex' : i >= 8 ? '4 BHK Royal Suite' : '3 BHK Premium Residence',
      unitsOnFloor: i === 11 ? 4 : 8,
      areaRange: i === 11 ? '2,400 - 3,200 sq.ft.' : '1,450 - 1,850 sq.ft.',
      availableUnits: Math.max(1, (12 - i) % 6)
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
