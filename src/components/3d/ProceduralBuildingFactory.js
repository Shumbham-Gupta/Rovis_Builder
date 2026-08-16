import * as THREE from 'three';

/**
 * Creates high-fidelity procedural architectural 3D building models.
 * Supports all 4 buildings in the 3D View section:
 * - building-01: Modern 12-Story Glass & Concrete Solitaire Tower
 * - building-02: Eco-Luxury 8-Story Stepped Terraced Greens Tower
 * - building-03: Iconic 15-Story Imperial Signature Tower with Helipad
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
  const concreteMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.facade || 0xE8ECF2,
    roughness: 0.35,
    metalness: 0.1,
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

  const modernGlassMat = new THREE.MeshPhysicalMaterial({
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

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x2D6A4F,
    roughness: 0.8,
  });

  const floorMeshes = [];

  if (buildingId === 'building-04') {
    // -------------------------------------------------------------
    // BUILDING 04: EXACT REPRODUCTION OF THE UPLOADED REFERENCE IMAGE
    // 28-Story Neo-Classical High-Rise with Curved Glass Bay & Setbacks
    // -------------------------------------------------------------
    const floorH = 2.6; // meter scale per floor

    // 1. BASE PODIUM (Double Height Arcade with Stone Portals)
    const podiumHeight = 7.8;
    const podiumWidth = 22;
    const podiumDepth = 18;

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

      // Setback factors for upper tiers (Floors 23-28 step back)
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

  } else if (buildingId === 'building-01') {
    // -------------------------------------------------------------
    // BUILDING 01: Modern 12-Story Glass & Concrete Solitaire Tower
    // -------------------------------------------------------------
    const floorH = 3.2;

    // Base Podium
    const podiumGeo = new THREE.BoxGeometry(26, 1.4, 22);
    const podium = new THREE.Mesh(podiumGeo, concreteMat);
    podium.position.y = 0.7;
    podium.castShadow = true;
    podium.receiveShadow = true;
    group.add(podium);

    // Double Height Lobby
    const lobbyGeo = new THREE.BoxGeometry(22, 3.8, 18);
    const lobbyGlass = new THREE.Mesh(lobbyGeo, modernGlassMat);
    lobbyGlass.position.y = 1.4 + 1.9;
    group.add(lobbyGlass);

    for (let f = 0; f < floorsCount; f++) {
      const floorNumber = f + 1;
      const floorY = 5.2 + f * floorH;

      const floorGroup = new THREE.Group();
      floorGroup.name = `Floor_${floorNumber}`;
      floorGroup.userData = {
        buildingId: buildingData.id,
        floorNumber: floorNumber,
        floorInfo: buildingData.floorData?.[f] || { name: `Floor ${floorNumber}` }
      };

      const slabGeo = new THREE.BoxGeometry(20, 0.4, 16);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(18, floorH - 0.4, 14.4);
      const core = new THREE.Mesh(coreGeo, modernGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      const isLeft = f % 2 === 0;
      const balconyGeo = new THREE.BoxGeometry(5.5, 0.2, 3.5);
      const balcony = new THREE.Mesh(balconyGeo, goldAccentMat);
      balcony.position.set(isLeft ? -7.5 : 7.5, 0.3, 8.5);
      balcony.castShadow = true;
      floorGroup.add(balcony);

      const railGeo = new THREE.BoxGeometry(5.5, 1.0, 0.1);
      const rail = new THREE.Mesh(railGeo, modernGlassMat);
      rail.position.set(isLeft ? -7.5 : 7.5, 0.9, 10.2);
      floorGroup.add(rail);

      // Hitbox
      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(24, floorH, 20),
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

    // Rooftop Crown
    const topY = 5.2 + floorsCount * floorH;
    const crownGeo = new THREE.BoxGeometry(16, 2.4, 14);
    const crown = new THREE.Mesh(crownGeo, darkFrameMat);
    crown.position.y = topY + 1.2;
    crown.castShadow = true;
    group.add(crown);

  } else if (buildingId === 'building-02') {
    // -------------------------------------------------------------
    // BUILDING 02: Stepped Terraced Greens with Sky Gardens
    // -------------------------------------------------------------
    const floorH = 3.2;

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

      const stepFactor = Math.max(0.65, 1 - (f / floorsCount) * 0.35);
      const width = 22 * stepFactor;
      const depth = 16 * stepFactor;

      const slabGeo = new THREE.BoxGeometry(width + 1.2, 0.45, depth + 1.2);
      const slab = new THREE.Mesh(slabGeo, limestoneMat);
      slab.position.y = 0.22;
      slab.castShadow = true;
      slab.receiveShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(width, floorH - 0.45, depth);
      const core = new THREE.Mesh(coreGeo, modernGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      if (f % 2 === 1) {
        const planterGeo = new THREE.BoxGeometry(width * 0.5, 0.6, 1.8);
        const planter = new THREE.Mesh(planterGeo, darkFrameMat);
        planter.position.set(0, 0.5, depth / 2 + 0.9);
        floorGroup.add(planter);

        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7), foliageMat);
        bush.position.set(0, 1.1, depth / 2 + 0.9);
        floorGroup.add(bush);
      }

      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(width + 2, floorH, depth + 2),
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
  } else {
    // -------------------------------------------------------------
    // BUILDING 03: Imperial Signature Tower (Aerodynamic High-Rise)
    // -------------------------------------------------------------
    const floorH = 3.2;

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
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(17.8, floorH - 0.4, 17.8);
      const core = new THREE.Mesh(coreGeo, modernGlassMat);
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
    const helipad = new THREE.Mesh(
      new THREE.CylinderGeometry(5.5, 5.5, 0.4, 32),
      concreteMat
    );
    helipad.position.y = topY + 0.4;
    group.add(helipad);

    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.3, 5.0, 16),
      goldAccentMat
    );
    spire.position.y = topY + 2.9;
    group.add(spire);
  }

  group.userData = {
    buildingData,
    floorMeshes
  };

  return group;
}
