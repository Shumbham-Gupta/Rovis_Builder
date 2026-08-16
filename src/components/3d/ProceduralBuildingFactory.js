import * as THREE from 'three';

/**
 * Creates high-fidelity procedural architectural 3D building models
 * with floor-by-floor raycastable metadata and distinct styles.
 */
export function createBuildingModel(buildingData) {
  const group = new THREE.Group();
  group.name = buildingData.id;

  const floorsCount = buildingData.floors;
  const floorHeight = 3.2; // meters per floor
  const buildingId = buildingData.id;

  // Shared Architectural Materials
  const concreteMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.facade || 0xE8ECF2,
    roughness: 0.35,
    metalness: 0.1,
  });

  const darkFrameMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.frame || 0x1E293B,
    roughness: 0.3,
    metalness: 0.5,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: buildingData.colorTheme?.glass || 0x507A9A,
    roughness: 0.1,
    metalness: 0.2,
    transmission: 0.6,
    thickness: 1.2,
    transparent: true,
    opacity: 0.85,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  const goldAccentMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.balcony || 0xC5942B,
    roughness: 0.25,
    metalness: 0.85,
  });

  const groundPodiumMat = new THREE.MeshStandardMaterial({
    color: 0xCBD5E1,
    roughness: 0.5,
    metalness: 0.15,
  });

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x2D6A4F,
    roughness: 0.8,
  });

  // Base Podium
  const podiumGeo = new THREE.BoxGeometry(26, 1.4, 22);
  const podium = new THREE.Mesh(podiumGeo, groundPodiumMat);
  podium.position.y = 0.7;
  podium.castShadow = true;
  podium.receiveShadow = true;
  group.add(podium);

  // Entrance Lobby (Double Height)
  const lobbyGeo = new THREE.BoxGeometry(22, 3.8, 18);
  const lobbyGlass = new THREE.Mesh(lobbyGeo, glassMat);
  lobbyGlass.position.y = 1.4 + 1.9;
  group.add(lobbyGlass);

  // Lobby Columns
  const columnGeo = new THREE.CylinderGeometry(0.35, 0.35, 3.8, 16);
  const colPositions = [
    [-10, 3.3, 8.5],
    [-5, 3.3, 8.5],
    [5, 3.3, 8.5],
    [10, 3.3, 8.5],
    [-10, 3.3, -8.5],
    [10, 3.3, -8.5]
  ];
  colPositions.forEach(([cx, cy, cz]) => {
    const col = new THREE.Mesh(columnGeo, darkFrameMat);
    col.position.set(cx, cy, cz);
    col.castShadow = true;
    group.add(col);
  });

  // Main Floor Stack
  const floorMeshes = [];

  for (let f = 0; f < floorsCount; f++) {
    const floorNumber = f + 1;
    const floorY = 5.2 + f * floorHeight;

    const floorGroup = new THREE.Group();
    floorGroup.name = `Floor_${floorNumber}`;
    floorGroup.userData = {
      buildingId: buildingData.id,
      floorNumber: floorNumber,
      floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
    };

    if (buildingId === 'building-01') {
      // Style 01: Modern Glass Curtain with Cantilever Balconies
      const slabGeo = new THREE.BoxGeometry(20, 0.4, 16);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      // Glass core
      const coreGeo = new THREE.BoxGeometry(18, floorHeight - 0.4, 14.4);
      const core = new THREE.Mesh(coreGeo, glassMat);
      core.position.y = floorHeight / 2;
      core.castShadow = true;
      floorGroup.add(core);

      // Corner Balconies on alternating sides
      const isLeft = f % 2 === 0;
      const balconyGeo = new THREE.BoxGeometry(5.5, 0.2, 3.5);
      const balcony = new THREE.Mesh(balconyGeo, goldAccentMat);
      balcony.position.set(isLeft ? -7.5 : 7.5, 0.3, 8.5);
      balcony.castShadow = true;
      floorGroup.add(balcony);

      // Balcony Railing Glass
      const railGeo = new THREE.BoxGeometry(5.5, 1.0, 0.1);
      const rail = new THREE.Mesh(railGeo, glassMat);
      rail.position.set(isLeft ? -7.5 : 7.5, 0.9, 10.2);
      floorGroup.add(rail);

      // Mullion Vertical Frames
      [-6, 0, 6].forEach((mx) => {
        const mulGeo = new THREE.BoxGeometry(0.15, floorHeight - 0.4, 0.15);
        const mul = new THREE.Mesh(mulGeo, darkFrameMat);
        mul.position.set(mx, floorHeight / 2, 7.25);
        floorGroup.add(mul);
      });
    } else if (buildingId === 'building-02') {
      // Style 02: Stepped Terraced Greens with Sky Gardens
      const stepFactor = Math.max(0.65, 1 - (f / floorsCount) * 0.35);
      const width = 22 * stepFactor;
      const depth = 16 * stepFactor;

      const slabGeo = new THREE.BoxGeometry(width + 1.2, 0.45, depth + 1.2);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0.22;
      slab.castShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(width, floorHeight - 0.45, depth);
      const core = new THREE.Mesh(coreGeo, glassMat);
      core.position.y = floorHeight / 2;
      floorGroup.add(core);

      // Planter Box with Vegetation
      if (f % 2 === 1) {
        const planterGeo = new THREE.BoxGeometry(width * 0.5, 0.6, 1.8);
        const planter = new THREE.Mesh(planterGeo, darkFrameMat);
        planter.position.set(0, 0.5, depth / 2 + 0.9);
        floorGroup.add(planter);

        const bushGeo = new THREE.DodecahedronGeometry(0.7);
        const bush = new THREE.Mesh(bushGeo, foliageMat);
        bush.position.set(0, 1.1, depth / 2 + 0.9);
        floorGroup.add(bush);
      }
    } else {
      // Style 03: Imperial Signature Tower (Aerodynamic High-Rise)
      const slabGeo = new THREE.BoxGeometry(19, 0.4, 19);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      floorGroup.add(slab);

      // Monolithic Glass Core with Gold Accent Fins
      const coreGeo = new THREE.BoxGeometry(17.8, floorHeight - 0.4, 17.8);
      const core = new THREE.Mesh(coreGeo, glassMat);
      core.position.y = floorHeight / 2;
      floorGroup.add(core);

      // Vertical Gold Fins
      [-8.5, 8.5].forEach((fx) => {
        const finGeo = new THREE.BoxGeometry(0.25, floorHeight, 1.5);
        const fin = new THREE.Mesh(finGeo, goldAccentMat);
        fin.position.set(fx, floorHeight / 2, 0);
        floorGroup.add(fin);
      });
    }

    // Raycastable Floor Hitbox covering the whole floor volume
    const hitBoxGeo = new THREE.BoxGeometry(24, floorHeight, 20);
    const hitBoxMat = new THREE.MeshBasicMaterial({
      color: 0xC5942B,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const hitBox = new THREE.Mesh(hitBoxGeo, hitBoxMat);
    hitBox.position.y = floorHeight / 2;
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

  // Rooftop Crown / Penthouse Deck
  const topY = 5.2 + floorsCount * floorHeight;
  const crownGeo = new THREE.BoxGeometry(16, 2.4, 14);
  const crown = new THREE.Mesh(crownGeo, darkFrameMat);
  crown.position.y = topY + 1.2;
  crown.castShadow = true;
  group.add(crown);

  if (buildingId === 'building-03') {
    // Helipad / Crown Spire for Building 03
    const helipadGeo = new THREE.CylinderGeometry(5.5, 5.5, 0.4, 32);
    const helipad = new THREE.Mesh(helipadGeo, concreteMat);
    helipad.position.y = topY + 2.6;
    group.add(helipad);

    const spireGeo = new THREE.ConeGeometry(0.3, 5.0, 16);
    const spire = new THREE.Mesh(spireGeo, goldAccentMat);
    spire.position.y = topY + 5.1;
    group.add(spire);
  }

  group.userData = {
    buildingData,
    floorMeshes
  };

  return group;
}
