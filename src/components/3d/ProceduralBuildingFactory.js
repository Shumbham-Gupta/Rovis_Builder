import * as THREE from 'three';

/**
 * Creates rich surroundings and environment for a building:
 * - Sandstone paved entrance plaza and driveway
 * - Drop-off porte-cochère with roundabout pavers
 * - Central reflection fountain with water ripples
 * - 3D Royal palm trees & manicured ornamental shrubs
 * - Glowing architectural bollard lights & curbed green lawns
 * - Luxury sedan vehicles in drop-off bay
 */
export function createBuildingSurroundings(podiumWidth = 32, podiumDepth = 28) {
  const envGroup = new THREE.Group();
  envGroup.name = 'SurroundingsEnvironment';

  // 1. Materials
  const lawnMat = new THREE.MeshStandardMaterial({
    color: 0x5D8A66,
    roughness: 0.85,
  });

  const pavingMat = new THREE.MeshStandardMaterial({
    color: 0xE5DFD3,
    roughness: 0.6,
  });

  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x2A3342,
    roughness: 0.55,
  });

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x1E5E7A,
    roughness: 0.08,
    transmission: 0.8,
    thickness: 1.0,
    transparent: true,
    opacity: 0.9,
    reflectivity: 0.95,
  });

  const curbMat = new THREE.MeshStandardMaterial({
    color: 0xC8BFB0,
    roughness: 0.4,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xC5942B,
    metalness: 0.85,
    roughness: 0.2,
  });

  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x5B4033,
    roughness: 0.9,
  });

  const palmFoliageMat = new THREE.MeshStandardMaterial({
    color: 0x2D6E44,
    roughness: 0.7,
  });

  const bollardGlowMat = new THREE.MeshStandardMaterial({
    color: 0xFFF2D1,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.8,
  });

  const carMat = new THREE.MeshStandardMaterial({
    color: 0x1E293B,
    metalness: 0.8,
    roughness: 0.2,
  });

  // 2. Base Landscaped Ground (Large Paved Perimeter)
  const baseGroundGeo = new THREE.BoxGeometry(podiumWidth + 36, 0.4, podiumDepth + 40);
  const baseGround = new THREE.Mesh(baseGroundGeo, pavingMat);
  baseGround.position.y = 0.2;
  baseGround.receiveShadow = true;
  envGroup.add(baseGround);

  // 3. Green Lawn Flanks
  const leftLawnGeo = new THREE.BoxGeometry(14, 0.5, podiumDepth + 32);
  const leftLawn = new THREE.Mesh(leftLawnGeo, lawnMat);
  leftLawn.position.set(-(podiumWidth / 2 + 10), 0.25, 0);
  leftLawn.receiveShadow = true;
  envGroup.add(leftLawn);

  const rightLawnGeo = new THREE.BoxGeometry(14, 0.5, podiumDepth + 32);
  const rightLawn = new THREE.Mesh(rightLawnGeo, lawnMat);
  rightLawn.position.set(podiumWidth / 2 + 10, 0.25, 0);
  rightLawn.receiveShadow = true;
  envGroup.add(rightLawn);

  // 4. Entrance Drop-off Driveway (Curved / Looped Approach)
  const driveGeo = new THREE.BoxGeometry(podiumWidth + 12, 0.45, 14);
  const drive = new THREE.Mesh(driveGeo, asphaltMat);
  drive.position.set(0, 0.23, podiumDepth / 2 + 11);
  drive.receiveShadow = true;
  envGroup.add(drive);

  // 5. Central Grand Water Feature / Reflection Fountain
  const fountainRadius = 4.2;
  const fountainRim = new THREE.Mesh(
    new THREE.CylinderGeometry(fountainRadius + 0.5, fountainRadius + 0.6, 0.8, 24),
    curbMat
  );
  fountainRim.position.set(0, 0.4, podiumDepth / 2 + 11);
  fountainRim.castShadow = true;
  fountainRim.receiveShadow = true;
  envGroup.add(fountainRim);

  const fountainWater = new THREE.Mesh(
    new THREE.CylinderGeometry(fountainRadius, fountainRadius, 0.6, 24),
    waterMat
  );
  fountainWater.position.set(0, 0.55, podiumDepth / 2 + 11);
  envGroup.add(fountainWater);

  const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.2, 12), goldMat);
  nozzle.position.set(0, 1.0, podiumDepth / 2 + 11);
  envGroup.add(nozzle);

  // 6. Royal Palm Trees Flanking the Entrance & Sides
  const treePositions = [
    [-(podiumWidth / 2 + 4), podiumDepth / 2 + 11],
    [podiumWidth / 2 + 4, podiumDepth / 2 + 11],
    [-(podiumWidth / 2 + 6), 4],
    [-(podiumWidth / 2 + 6), -8],
    [podiumWidth / 2 + 6, 4],
    [podiumWidth / 2 + 6, -8],
    [-8, podiumDepth / 2 + 18],
    [8, podiumDepth / 2 + 18],
    [-(podiumWidth / 2 + 8), -podiumDepth / 2],
    [podiumWidth / 2 + 8, -podiumDepth / 2],
  ];

  treePositions.forEach(([tx, tz]) => {
    const palm = new THREE.Group();
    // Trunk
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.35, 4.5, 8), trunkMat);
    trunk.position.y = 2.25;
    trunk.castShadow = true;
    palm.add(trunk);

    // Palm Crown Fronds (Radiating Drooping Blades)
    for (let p = 0; p < 7; p++) {
      const angle = (p / 7) * Math.PI * 2;
      const frondGeo = new THREE.BoxGeometry(2.4, 0.1, 0.8);
      const frond = new THREE.Mesh(frondGeo, palmFoliageMat);
      frond.position.set(Math.cos(angle) * 1.2, 4.6 - Math.sin(p) * 0.2, Math.sin(angle) * 1.2);
      frond.rotation.y = angle;
      frond.rotation.z = 0.35;
      frond.castShadow = true;
      palm.add(frond);
    }

    palm.position.set(tx, 0.2, tz);
    envGroup.add(palm);
  });

  // 7. Architectural Pathway Bollard Lights
  const bollardPositions = [
    [-podiumWidth / 2 + 2, podiumDepth / 2 + 4],
    [-podiumWidth / 4, podiumDepth / 2 + 4],
    [podiumWidth / 4, podiumDepth / 2 + 4],
    [podiumWidth / 2 - 2, podiumDepth / 2 + 4],
    [-(podiumWidth / 2 + 2), 12],
    [-(podiumWidth / 2 + 2), -4],
    [podiumWidth / 2 + 2, 12],
    [podiumWidth / 2 + 2, -4],
  ];

  bollardPositions.forEach(([bx, bz]) => {
    const bollard = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 8), curbMat);
    post.position.y = 0.45;
    bollard.add(post);

    const lightCap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.25, 8), bollardGlowMat);
    lightCap.position.y = 0.85;
    bollard.add(lightCap);

    bollard.position.set(bx, 0.2, bz);
    envGroup.add(bollard);
  });

  // 8. Luxury Sedans Stationed at Drop-off Bay
  const carPositions = [
    { x: -7, z: podiumDepth / 2 + 7, rot: 0.15 },
    { x: 7, z: podiumDepth / 2 + 15, rot: -Math.PI + 0.1 },
  ];

  carPositions.forEach((cp) => {
    const car = new THREE.Group();
    // Body
    const carBody = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.0, 1.9), carMat);
    carBody.position.y = 0.6;
    carBody.castShadow = true;
    car.add(carBody);

    // Cabin
    const carCabin = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.7, 1.7),
      new THREE.MeshPhysicalMaterial({ color: 0x111827, roughness: 0.1, transmission: 0.4 })
    );
    carCabin.position.set(-0.2, 1.35, 0);
    carCabin.castShadow = true;
    car.add(carCabin);

    // Wheels
    [-1.2, 1.2].forEach((wx) => {
      [-0.95, 0.95].forEach((wz) => {
        const wheel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.35, 0.25, 12),
          new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 })
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.35, wz);
        car.add(wheel);
      });
    });

    car.position.set(cp.x, 0.2, cp.z);
    car.rotation.y = cp.rot;
    envGroup.add(car);
  });

  return envGroup;
}

/**
 * Creates high-fidelity procedural architectural 3D building models.
 * Features 4 distinct architectural towers with rich luxury surroundings:
 * - building-01: Curved Aerodynamic Glass & Champagne Helix Tower
 * - building-02: Biophilic Cascading Terraced Villa High-Rise with Sky Gardens & Pools
 * - building-03: Iconic 15-Story Imperial Signature Tower with Helipad & Spire
 * - building-04: The Uploaded Reference 28-Story Neo-Classical High-Rise with
 *                limestone pilasters, blue-tinted windows, right-hand curved
 *                cylindrical glass bay, stepped setbacks & penthouse crown.
 */
export function createBuildingModel(buildingData) {
  const group = new THREE.Group();
  group.name = buildingData.id;

  const buildingId = buildingData.id;
  const floorsCount = buildingData.floors;

  // Shared Architectural Materials
  const travertineMat = new THREE.MeshStandardMaterial({
    color: 0xF2EAE0,
    roughness: 0.35,
    metalness: 0.08,
  });

  const limestoneMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.facade || 0xF4EFE6,
    roughness: 0.38,
    metalness: 0.08,
  });

  const stoneTrimMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.pilaster || 0xFAF7F2,
    roughness: 0.3,
    metalness: 0.12,
  });

  const darkFrameMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.frame || 0x1E293B,
    roughness: 0.3,
    metalness: 0.5,
  });

  const teakWoodMat = new THREE.MeshStandardMaterial({
    color: 0x8B5A2B,
    roughness: 0.6,
    metalness: 0.05,
  });

  const blueGlassMat = new THREE.MeshPhysicalMaterial({
    color: buildingData.colorTheme?.glass || 0x1E4A6F,
    roughness: 0.08,
    metalness: 0.35,
    transmission: 0.45,
    thickness: 1.5,
    transparent: true,
    opacity: 0.92,
    reflectivity: 0.98,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const champagneGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x4A6B82,
    roughness: 0.08,
    metalness: 0.3,
    transmission: 0.55,
    thickness: 1.4,
    transparent: true,
    opacity: 0.88,
    reflectivity: 0.95,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const emeraldGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x2A5D50,
    roughness: 0.1,
    metalness: 0.25,
    transmission: 0.6,
    thickness: 1.2,
    transparent: true,
    opacity: 0.88,
    reflectivity: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  const goldAccentMat = new THREE.MeshStandardMaterial({
    color: 0xC5942B,
    roughness: 0.25,
    metalness: 0.85,
  });

  const poolWaterMat = new THREE.MeshPhysicalMaterial({
    color: 0x00A896,
    roughness: 0.05,
    transmission: 0.85,
    thickness: 0.8,
    transparent: true,
    opacity: 0.9,
    reflectivity: 0.98,
  });

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x2E6F40,
    roughness: 0.85,
  });

  const floorMeshes = [];

  if (buildingId === 'building-01') {
    // -------------------------------------------------------------
    // REDESIGNED BUILDING 01:
    // Curved Aerodynamic Glass & Champagne Helix Tower (12 Floors)
    // -------------------------------------------------------------
    const floorH = 3.4;
    const podiumW = 24;
    const podiumD = 20;

    // Attach Landscaped Surroundings & Driveway
    const surroundings = createBuildingSurroundings(podiumW, podiumD);
    group.add(surroundings);

    // 1. Grand Double-Height Elliptical Glass Lobby Base
    const lobbyRadiusX = 12;
    const lobbyRadiusZ = 9.5;
    const lobbyGeo = new THREE.CylinderGeometry(lobbyRadiusX, lobbyRadiusX + 0.8, 5.0, 32);
    const lobbyMesh = new THREE.Mesh(lobbyGeo, champagneGlassMat);
    lobbyMesh.position.y = 2.7;
    lobbyMesh.castShadow = true;
    group.add(lobbyMesh);

    // Lobby Grand Portico Canopy
    const porticoGeo = new THREE.BoxGeometry(14, 0.6, 9);
    const portico = new THREE.Mesh(porticoGeo, goldAccentMat);
    portico.position.set(0, 4.8, 10.5);
    portico.castShadow = true;
    group.add(portico);

    // Portico Slender Pillars
    [-5.5, 5.5].forEach((px) => {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.6, 16), darkFrameMat);
      pil.position.set(px, 2.4, 13.8);
      pil.castShadow = true;
      group.add(pil);
    });

    // 2. Tower Shaft (Floors 1 to 12) with Curved Aerodynamic Ribbon Balconies
    for (let f = 0; f < floorsCount; f++) {
      const floorNumber = f + 1;
      const floorY = 5.4 + f * floorH;

      const floorGroup = new THREE.Group();
      floorGroup.name = `Floor_${floorNumber}`;
      floorGroup.userData = {
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };

      // Sweeping Aerodynamic Floor Slab
      const slabGeo = new THREE.CylinderGeometry(11.5, 11.5, 0.45, 32, 1, false);
      const slab = new THREE.Mesh(slabGeo, travertineMat);
      slab.position.y = 0.22;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Curved Glass Facade Core
      const coreGeo = new THREE.CylinderGeometry(10.2, 10.2, floorH - 0.45, 32);
      const core = new THREE.Mesh(coreGeo, champagneGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      // Gold Accent Ribbon Edge around Balcony
      const ribbonGeo = new THREE.TorusGeometry(11.5, 0.12, 8, 32);
      const ribbon = new THREE.Mesh(ribbonGeo, goldAccentMat);
      ribbon.rotation.x = Math.PI / 2;
      ribbon.position.y = 0.22;
      floorGroup.add(ribbon);

      // Continuous Tinted Glass Balcony Railing
      const railGeo = new THREE.CylinderGeometry(11.4, 11.4, 0.95, 32, 1, true);
      const rail = new THREE.Mesh(railGeo, champagneGlassMat);
      rail.position.y = 0.9;
      floorGroup.add(rail);

      // Dynamic Vertical Gold Architectural Fins (Rotated progressively)
      const finCount = 6;
      for (let fin = 0; fin < finCount; fin++) {
        const finAngle = (fin / finCount) * Math.PI * 2 + (f * 0.08);
        const finGeo = new THREE.BoxGeometry(0.2, floorH, 1.4);
        const finMesh = new THREE.Mesh(finGeo, goldAccentMat);
        finMesh.position.set(Math.cos(finAngle) * 10.6, floorH / 2, Math.sin(finAngle) * 10.6);
        finMesh.rotation.y = -finAngle;
        finMesh.castShadow = true;
        floorGroup.add(finMesh);
      }

      // Hitbox
      const hitBox = new THREE.Mesh(
        new THREE.CylinderGeometry(13.0, 13.0, floorH, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = floorH / 2;
      hitBox.userData = {
        isFloorHitBox: true,
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };
      floorGroup.add(hitBox);

      floorGroup.position.y = floorY;
      group.add(floorGroup);
      floorMeshes.push(floorGroup);
    }

    // 3. Rooftop Sky Lounge & Cantilever Pergola Crown
    const topY = 5.4 + floorsCount * floorH;
    const skyLounge = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 3.2, 32), champagneGlassMat);
    skyLounge.position.y = topY + 1.6;
    skyLounge.castShadow = true;
    group.add(skyLounge);

    const roofRing = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.4, 8, 32), goldAccentMat);
    roofRing.rotation.x = Math.PI / 2;
    roofRing.position.y = topY + 3.2;
    group.add(roofRing);

  } else if (buildingId === 'building-02') {
    // -------------------------------------------------------------
    // REDESIGNED BUILDING 02:
    // Biophilic Cascading Terraced Villa High-Rise (8 Floors)
    // -------------------------------------------------------------
    const floorH = 3.6;
    const podiumW = 28;
    const podiumD = 24;

    // Attach Landscaped Surroundings & Driveway
    const surroundings = createBuildingSurroundings(podiumW, podiumD);
    group.add(surroundings);

    // Podium Base with Stone Cladding
    const podiumGeo = new THREE.BoxGeometry(podiumW + 2, 1.4, podiumD + 2);
    const podiumMesh = new THREE.Mesh(podiumGeo, travertineMat);
    podiumMesh.position.y = 0.7;
    podiumMesh.castShadow = true;
    group.add(podiumMesh);

    // Cascading Terraces (Floors 1 to 8)
    for (let f = 0; f < floorsCount; f++) {
      const floorNumber = f + 1;
      const floorY = 1.4 + f * floorH;

      const floorGroup = new THREE.Group();
      floorGroup.name = `Floor_${floorNumber}`;
      floorGroup.userData = {
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };

      // Terraced stepped progression: Each 2 floors step back on alternating axes
      const stepX = Math.max(0.6, 1 - (f / floorsCount) * 0.38);
      const stepZ = Math.max(0.65, 1 - (f / floorsCount) * 0.32);
      const currentW = podiumW * stepX;
      const currentD = podiumD * stepZ;

      // Slab with warm limestone edge
      const slabGeo = new THREE.BoxGeometry(currentW + 1.2, 0.45, currentD + 1.2);
      const slab = new THREE.Mesh(slabGeo, travertineMat);
      slab.position.y = 0.22;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Emerald & Slate Glazed Residence Core
      const coreGeo = new THREE.BoxGeometry(currentW - 1.2, floorH - 0.45, currentD - 1.2);
      const core = new THREE.Mesh(coreGeo, emeraldGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      // Teakwood Architectural Louvers & Sunshades
      [-currentW / 2 + 1, currentW / 2 - 1].forEach((lx) => {
        const louverGeo = new THREE.BoxGeometry(0.3, floorH - 0.45, 2.4);
        const louver = new THREE.Mesh(louverGeo, teakWoodMat);
        louver.position.set(lx, floorH / 2, currentD / 2);
        louver.castShadow = true;
        floorGroup.add(louver);
      });

      // Cascading Garden Terraces with 3D Planters & Lush Vegetation
      const planterW = currentW * 0.45;
      const planterGeo = new THREE.BoxGeometry(planterW, 0.65, 2.2);
      const planter = new THREE.Mesh(planterGeo, darkFrameMat);
      planter.position.set(f % 2 === 0 ? -currentW * 0.22 : currentW * 0.22, 0.55, currentD / 2 + 1.1);
      planter.castShadow = true;
      floorGroup.add(planter);

      // Foliage Clumps
      [-1.2, 0, 1.2].forEach((fx) => {
        const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), foliageMat);
        shrub.position.set((f % 2 === 0 ? -currentW * 0.22 : currentW * 0.22) + fx, 1.2, currentD / 2 + 1.1);
        shrub.castShadow = true;
        floorGroup.add(shrub);
      });

      // Cantilevered Private Plunge Pool on Alternating Floors (Floors 3, 5, 7)
      if (f === 2 || f === 4 || f === 6) {
        const poolDeckGeo = new THREE.BoxGeometry(4.8, 0.6, 4.0);
        const poolDeck = new THREE.Mesh(poolDeckGeo, travertineMat);
        poolDeck.position.set(f === 2 ? currentW / 2 + 1.8 : -currentW / 2 - 1.8, 0.3, 0);
        poolDeck.castShadow = true;
        floorGroup.add(poolDeck);

        const poolWaterGeo = new THREE.BoxGeometry(3.8, 0.2, 3.0);
        const poolWater = new THREE.Mesh(poolWaterGeo, poolWaterMat);
        poolWater.position.set(f === 2 ? currentW / 2 + 1.8 : -currentW / 2 - 1.8, 0.65, 0);
        floorGroup.add(poolWater);

        const glassPoolWallGeo = new THREE.BoxGeometry(4.8, 0.8, 0.1);
        const glassPoolWall = new THREE.Mesh(glassPoolWallGeo, emeraldGlassMat);
        glassPoolWall.position.set(f === 2 ? currentW / 2 + 1.8 : -currentW / 2 - 1.8, 0.9, 2.0);
        floorGroup.add(glassPoolWall);
      }

      // Hitbox
      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(currentW + 4, floorH, currentD + 4),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = floorH / 2;
      hitBox.userData = {
        isFloorHitBox: true,
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };
      floorGroup.add(hitBox);

      floorGroup.position.y = floorY;
      group.add(floorGroup);
      floorMeshes.push(floorGroup);
    }

    // Rooftop Teak Pergola Pavilion
    const topY = 1.4 + floorsCount * floorH;
    const pergolaGeo = new THREE.BoxGeometry(podiumW * 0.5, 0.35, podiumD * 0.5);
    const pergola = new THREE.Mesh(pergolaGeo, teakWoodMat);
    pergola.position.y = topY + 2.8;
    pergola.castShadow = true;
    group.add(pergola);

    // Pergola Posts
    [-podiumW * 0.22, podiumW * 0.22].forEach((px) => {
      [-podiumD * 0.22, podiumD * 0.22].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.8, 8), darkFrameMat);
        post.position.set(px, topY + 1.4, pz);
        group.add(post);
      });
    });

  } else if (buildingId === 'building-03') {
    // -------------------------------------------------------------
    // BUILDING 03: Imperial Signature Tower (15 Floors with Helipad)
    // -------------------------------------------------------------
    const floorH = 3.2;
    const podiumW = 24;
    const podiumD = 24;

    const surroundings = createBuildingSurroundings(podiumW, podiumD);
    group.add(surroundings);

    for (let f = 0; f < floorsCount; f++) {
      const floorNumber = f + 1;
      const floorY = 1.0 + f * floorH;

      const floorGroup = new THREE.Group();
      floorGroup.name = `Floor_${floorNumber}`;
      floorGroup.userData = {
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };

      const slabGeo = new THREE.BoxGeometry(19, 0.4, 19);
      const slab = new THREE.Mesh(slabGeo, travertineMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(17.8, floorH - 0.4, 17.8);
      const core = new THREE.Mesh(coreGeo, blueGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      [-8.5, 8.5].forEach((fx) => {
        const finGeo = new THREE.BoxGeometry(0.25, floorH, 1.5);
        const fin = new THREE.Mesh(finGeo, goldAccentMat);
        fin.position.set(fx, floorH / 2, 0);
        floorGroup.add(fin);
      });

      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(21, floorH, 21),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = floorH / 2;
      hitBox.userData = {
        isFloorHitBox: true,
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };
      floorGroup.add(hitBox);

      floorGroup.position.y = floorY;
      group.add(floorGroup);
      floorMeshes.push(floorGroup);
    }

    const topY = 1.0 + floorsCount * floorH;
    const helipad = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.4, 32), travertineMat);
    helipad.position.y = topY + 0.4;
    group.add(helipad);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.3, 5.0, 16), goldAccentMat);
    spire.position.y = topY + 2.9;
    group.add(spire);

  } else {
    // -------------------------------------------------------------
    // BUILDING 04: THE UPLOADED REFERENCE IMAGE
    // 28-Story Neo-Classical Skyscraper with Curved Bay & Setbacks
    // -------------------------------------------------------------
    const floorH = 2.6;
    const podiumWidth = 22;
    const podiumDepth = 18;

    // Attach Landscaped Surroundings & Driveway
    const surroundings = createBuildingSurroundings(podiumWidth, podiumDepth);
    group.add(surroundings);

    // 1. BASE PODIUM (Double Height Arcade with Stone Portals)
    const podiumHeight = 7.8;
    const podiumBaseGeo = new THREE.BoxGeometry(podiumWidth + 1.6, 0.8, podiumDepth + 1.6);
    const podiumBase = new THREE.Mesh(podiumBaseGeo, limestoneMat);
    podiumBase.position.y = 0.4;
    podiumBase.castShadow = true;
    podiumBase.receiveShadow = true;
    group.add(podiumBase);

    // Ground Arcade Glazed Core
    const arcadeGeo = new THREE.BoxGeometry(podiumWidth, podiumHeight, podiumDepth);
    const arcadeCore = new THREE.Mesh(arcadeGeo, blueGlassMat);
    arcadeCore.position.y = podiumHeight / 2 + 0.8;
    group.add(arcadeCore);

    // Vertical Stone Arcade Pilasters around Base
    const pilasterCountX = 6;
    for (let i = 0; i <= pilasterCountX; i++) {
      const px = -podiumWidth / 2 + (i * podiumWidth) / pilasterCountX;
      const colGeo = new THREE.BoxGeometry(0.85, podiumHeight, 0.85);
      const colFront = new THREE.Mesh(colGeo, stoneTrimMat);
      colFront.position.set(px, podiumHeight / 2 + 0.8, podiumDepth / 2 + 0.35);
      colFront.castShadow = true;
      group.add(colFront);

      const colBack = new THREE.Mesh(colGeo, stoneTrimMat);
      colBack.position.set(px, podiumHeight / 2 + 0.8, -podiumDepth / 2 - 0.35);
      colBack.castShadow = true;
      group.add(colBack);
    }

    const pilasterCountZ = 4;
    for (let j = 0; j <= pilasterCountZ; j++) {
      const pz = -podiumDepth / 2 + (j * podiumDepth) / pilasterCountZ;
      const colGeo = new THREE.BoxGeometry(0.85, podiumHeight, 0.85);
      const colLeft = new THREE.Mesh(colGeo, stoneTrimMat);
      colLeft.position.set(-podiumWidth / 2 - 0.35, podiumHeight / 2 + 0.8, pz);
      colLeft.castShadow = true;
      group.add(colLeft);
    }

    // Right-side Curved Arcade Base
    const curvedBaseGeo = new THREE.CylinderGeometry(4.2, 4.4, podiumHeight, 24, 1, false, -Math.PI / 2, Math.PI);
    const curvedBase = new THREE.Mesh(curvedBaseGeo, blueGlassMat);
    curvedBase.position.set(podiumWidth / 2 - 0.8, podiumHeight / 2 + 0.8, 0);
    group.add(curvedBase);

    // Base Cornice
    const baseCorniceGeo = new THREE.BoxGeometry(podiumWidth + 2.4, 0.7, podiumDepth + 2.4);
    const baseCornice = new THREE.Mesh(baseCorniceGeo, stoneTrimMat);
    baseCornice.position.y = podiumHeight + 0.8 + 0.35;
    baseCornice.castShadow = true;
    group.add(baseCornice);

    // 2. TOWER SHAFT (Floors 4 to 28)
    const shaftStartY = podiumHeight + 0.8 + 0.7;

    for (let f = 3; f < floorsCount; f++) {
      const floorNumber = f + 1;
      const floorY = shaftStartY + (f - 3) * floorH;

      const floorGroup = new THREE.Group();
      floorGroup.name = `Floor_${floorNumber}`;
      floorGroup.userData = {
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };

      // Setback factors for upper tiers
      let currentWidth = podiumWidth;
      let currentDepth = podiumDepth;
      const isSetbackTier1 = floorNumber >= 23 && floorNumber <= 25;
      const isSetbackTier2 = floorNumber >= 26;

      if (isSetbackTier1) {
        currentWidth = podiumWidth * 0.88;
        currentDepth = podiumDepth * 0.88;
      } else if (isSetbackTier2) {
        currentWidth = podiumWidth * 0.74;
        currentDepth = podiumDepth * 0.74;
      }

      // Horizontal Floor Slab
      const slabGeo = new THREE.BoxGeometry(currentWidth + 0.4, 0.35, currentDepth + 0.4);
      const slab = new THREE.Mesh(slabGeo, limestoneMat);
      slab.position.y = 0.17;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Deep Blue Glass Core
      const glassCoreGeo = new THREE.BoxGeometry(currentWidth - 0.4, floorH - 0.35, currentDepth - 0.4);
      const glassCore = new THREE.Mesh(glassCoreGeo, blueGlassMat);
      glassCore.position.y = floorH / 2;
      glassCore.castShadow = true;
      floorGroup.add(glassCore);

      // Vertical Limestone Pilasters on Facades
      const pilCount = isSetbackTier2 ? 4 : isSetbackTier1 ? 5 : 6;
      for (let p = 0; p <= pilCount; p++) {
        const px = -currentWidth / 2 + (p * currentWidth) / pilCount;
        const pilGeo = new THREE.BoxGeometry(0.55, floorH - 0.35, 0.4);
        const pilFront = new THREE.Mesh(pilGeo, stoneTrimMat);
        pilFront.position.set(px, floorH / 2, currentDepth / 2 + 0.1);
        pilFront.castShadow = true;
        floorGroup.add(pilFront);

        const pilBack = new THREE.Mesh(pilGeo, stoneTrimMat);
        pilBack.position.set(px, floorH / 2, -currentDepth / 2 - 0.1);
        pilBack.castShadow = true;
        floorGroup.add(pilBack);
      }

      // Side Pilasters on Left Facade
      for (let sp = 0; sp <= 3; sp++) {
        const pz = -currentDepth / 2 + (sp * currentDepth) / 3;
        const sidePilGeo = new THREE.BoxGeometry(0.4, floorH - 0.35, 0.55);
        const sidePil = new THREE.Mesh(sidePilGeo, stoneTrimMat);
        sidePil.position.set(-currentWidth / 2 - 0.1, floorH / 2, pz);
        sidePil.castShadow = true;
        floorGroup.add(sidePil);
      }

      // Recessed Central Balconies
      if (floorNumber % 2 === 0 && !isSetbackTier2) {
        const balcGeo = new THREE.BoxGeometry(4.2, 0.15, 1.2);
        const balc = new THREE.Mesh(balcGeo, stoneTrimMat);
        balc.position.set(0, 0.2, currentDepth / 2 + 0.6);
        balc.castShadow = true;
        floorGroup.add(balc);

        const railGeo = new THREE.BoxGeometry(4.2, 0.8, 0.08);
        const rail = new THREE.Mesh(railGeo, darkFrameMat);
        rail.position.set(0, 0.6, currentDepth / 2 + 1.15);
        floorGroup.add(rail);
      }

      // RIGHT-HAND CURVED / CYLINDRICAL CORNER BAY (Rises up to Floor 22)
      if (floorNumber <= 22) {
        const curvedRadius = 3.8;
        const curvedGlassGeo = new THREE.CylinderGeometry(
          curvedRadius,
          curvedRadius,
          floorH - 0.35,
          20,
          1,
          false,
          -Math.PI / 2,
          Math.PI
        );
        const curvedGlass = new THREE.Mesh(curvedGlassGeo, blueGlassMat);
        curvedGlass.position.set(currentWidth / 2 - 0.6, floorH / 2, 0);
        curvedGlass.castShadow = true;
        floorGroup.add(curvedGlass);

        const ringGeo = new THREE.CylinderGeometry(
          curvedRadius + 0.3,
          curvedRadius + 0.3,
          0.35,
          20,
          1,
          false,
          -Math.PI / 2,
          Math.PI
        );
        const ring = new THREE.Mesh(ringGeo, stoneTrimMat);
        ring.position.set(currentWidth / 2 - 0.6, 0.17, 0);
        ring.castShadow = true;
        floorGroup.add(ring);
      }

      // Setback Decorative Cornice Ledges
      if (floorNumber === 23 || floorNumber === 26) {
        const corniceGeo = new THREE.BoxGeometry(currentWidth + 1.8, 0.6, currentDepth + 1.8);
        const corniceMesh = new THREE.Mesh(corniceGeo, stoneTrimMat);
        corniceMesh.position.y = 0.3;
        corniceMesh.castShadow = true;
        floorGroup.add(corniceMesh);
      }

      // Hitbox
      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(currentWidth + 3.0, floorH, currentDepth + 3.0),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = floorH / 2;
      hitBox.userData = {
        isFloorHitBox: true,
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };
      floorGroup.add(hitBox);

      floorGroup.position.y = floorY;
      group.add(floorGroup);
      floorMeshes.push(floorGroup);
    }

    // 3. STEPPED PENTHOUSE CROWN & MECHANICAL ROOF CAP
    const topFloorY = shaftStartY + (floorsCount - 3) * floorH;

    const crownTier1Geo = new THREE.BoxGeometry(podiumWidth * 0.62, 3.2, podiumDepth * 0.62);
    const crownTier1 = new THREE.Mesh(crownTier1Geo, blueGlassMat);
    crownTier1.position.y = topFloorY + 1.6;
    crownTier1.castShadow = true;
    group.add(crownTier1);

    [-podiumWidth * 0.3, 0, podiumWidth * 0.3].forEach((cx) => {
      const cColGeo = new THREE.BoxGeometry(0.5, 3.2, podiumDepth * 0.64);
      const cCol = new THREE.Mesh(cColGeo, stoneTrimMat);
      cCol.position.set(cx, topFloorY + 1.6, 0);
      group.add(cCol);
    });

    const crownTier2Geo = new THREE.BoxGeometry(podiumWidth * 0.5, 2.2, podiumDepth * 0.5);
    const crownTier2 = new THREE.Mesh(crownTier2Geo, stoneTrimMat);
    crownTier2.position.y = topFloorY + 3.2 + 1.1;
    crownTier2.castShadow = true;
    group.add(crownTier2);

    const roofCapGeo = new THREE.ConeGeometry(podiumWidth * 0.28, 1.8, 4);
    const roofCap = new THREE.Mesh(roofCapGeo, darkFrameMat);
    roofCap.rotation.y = Math.PI / 4;
    roofCap.position.y = topFloorY + 3.2 + 2.2 + 0.9;
    roofCap.castShadow = true;
    group.add(roofCap);
  }

  group.userData = {
    buildingData,
    floorMeshes
  };

  return group;
}
