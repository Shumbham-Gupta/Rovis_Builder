import * as THREE from 'three';

/**
 * Creates high-fidelity procedural architectural 3D building models.
 * Building 01 strictly reproduces the reference image:
 * - 28-Story Neo-Classical Luxury Skyscraper
 * - Limestone cream-white pilasters & cornices
 * - Deep blue-tinted architectural reflective glass
 * - Cylindrical/curved corner glass bay on the right
 * - Stepped upper setbacks and tiered penthouse crown
 * - Double-height ground arcade entrance base
 */
export function createBuildingModel(buildingData) {
  const group = new THREE.Group();
  group.name = buildingData.id;

  const buildingId = buildingData.id;
  const floorsCount = buildingData.floors;

  // Shared Architectural Materials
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

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.frame || 0x1E293B,
    roughness: 0.35,
    metalness: 0.6,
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

  const goldAccentMat = new THREE.MeshStandardMaterial({
    color: buildingData.colorTheme?.balcony || 0xC5942B,
    roughness: 0.25,
    metalness: 0.85,
  });

  const floorMeshes = [];

  if (buildingId === 'building-01') {
    // -------------------------------------------------------------
    // BUILDING 01: EXACT REPRODUCTION OF THE UPLOADED REFERENCE IMAGE
    // -------------------------------------------------------------
    const floorH = 2.6; // meter scale per floor

    // 1. BASE PODIUM (Floors 1 - 3: Double Height Arcade with Stone Portals)
    const podiumHeight = 7.8;
    const podiumWidth = 22;
    const podiumDepth = 18;

    const podiumBaseGeo = new THREE.BoxGeometry(podiumWidth + 1.6, 0.8, podiumDepth + 1.6);
    const podiumBase = new THREE.Mesh(podiumBaseGeo, limestoneMat);
    podiumBase.position.y = 0.4;
    podiumBase.castShadow = true;
    podiumBase.receiveShadow = true;
    group.add(podiumBase);

    // Ground Arcade Pillars & Glazed Entrances
    const arcadeGeo = new THREE.BoxGeometry(podiumWidth, podiumHeight, podiumDepth);
    const arcadeCore = new THREE.Mesh(arcadeGeo, blueGlassMat);
    arcadeCore.position.y = podiumHeight / 2 + 0.8;
    group.add(arcadeCore);

    // Vertical Stone Arcade Pilasters around Base
    const pilasterCountX = 6;
    for (let i = 0; i <= pilasterCountX; i++) {
      const px = -podiumWidth / 2 + (i * podiumWidth) / pilasterCountX;
      // Front pilasters
      const colGeo = new THREE.BoxGeometry(0.85, podiumHeight, 0.85);
      const colFront = new THREE.Mesh(colGeo, stoneTrimMat);
      colFront.position.set(px, podiumHeight / 2 + 0.8, podiumDepth / 2 + 0.35);
      colFront.castShadow = true;
      group.add(colFront);

      // Back pilasters
      const colBack = new THREE.Mesh(colGeo, stoneTrimMat);
      colBack.position.set(px, podiumHeight / 2 + 0.8, -podiumDepth / 2 - 0.35);
      colBack.castShadow = true;
      group.add(colBack);
    }

    // Side arcade pilasters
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

    // Cornice band separating podium from tower shaft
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

      // Calculate Setback factors for upper tiers (Floors 23-28 step back)
      let currentWidth = podiumWidth;
      let currentDepth = podiumDepth;
      const isSetbackTier1 = floorNumber >= 23 && floorNumber <= 25; // Tier 1 Setback
      const isSetbackTier2 = floorNumber >= 26; // Tier 2 Penthouse Crown Setback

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

      // Vertical Limestone Pilasters on Front & Back Facades
      const pilCount = isSetbackTier2 ? 4 : isSetbackTier1 ? 5 : 6;
      for (let p = 0; p <= pilCount; p++) {
        const px = -currentWidth / 2 + (p * currentWidth) / pilCount;
        const pilGeo = new THREE.BoxGeometry(0.55, floorH - 0.35, 0.4);
        // Front pilaster
        const pilFront = new THREE.Mesh(pilGeo, stoneTrimMat);
        pilFront.position.set(px, floorH / 2, currentDepth / 2 + 0.1);
        pilFront.castShadow = true;
        floorGroup.add(pilFront);

        // Back pilaster
        const pilBack = new THREE.Mesh(pilGeo, stoneTrimMat);
        pilBack.position.set(px, floorH / 2, -currentDepth / 2 - 0.1);
        pilBack.castShadow = true;
        floorGroup.add(pilBack);
      }

      // Side Pilasters on Left Facade
      const sidePilCount = 3;
      for (let sp = 0; sp <= sidePilCount; sp++) {
        const pz = -currentDepth / 2 + (sp * currentDepth) / sidePilCount;
        const sidePilGeo = new THREE.BoxGeometry(0.4, floorH - 0.35, 0.55);
        const sidePil = new THREE.Mesh(sidePilGeo, stoneTrimMat);
        sidePil.position.set(-currentWidth / 2 - 0.1, floorH / 2, pz);
        sidePil.castShadow = true;
        floorGroup.add(sidePil);
      }

      // Recessed Central Balconies (Front facade center)
      if (floorNumber % 2 === 0 && !isSetbackTier2) {
        const balcGeo = new THREE.BoxGeometry(4.2, 0.15, 1.2);
        const balc = new THREE.Mesh(balcGeo, stoneTrimMat);
        balc.position.set(0, 0.2, currentDepth / 2 + 0.6);
        balc.castShadow = true;
        floorGroup.add(balc);

        // Balcony Railing
        const railGeo = new THREE.BoxGeometry(4.2, 0.8, 0.08);
        const rail = new THREE.Mesh(railGeo, darkTrimMat);
        rail.position.set(0, 0.6, currentDepth / 2 + 1.15);
        floorGroup.add(rail);
      }

      // RIGHT-HAND CURVED / CYLINDRICAL CORNER BAY (Rises up to Floor 22 as in reference)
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

        // Curved Floor Stone Ring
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

      // Invisible Raycastable Hitbox for Floor Selection & Hover
      const hitBoxGeo = new THREE.BoxGeometry(currentWidth + 3.0, floorH, currentDepth + 3.0);
      const hitBoxMat = new THREE.MeshBasicMaterial({
        color: 0xC5942B,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const hitBox = new THREE.Mesh(hitBoxGeo, hitBoxMat);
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

    // 3. STEPPED PENTHOUSE CROWN & MECHANICAL ROOF CAP (As in reference image)
    const topFloorY = shaftStartY + (floorsCount - 3) * floorH;

    // Crown Tier 1 (Blue Glass Clerestory Lantern)
    const crownTier1Geo = new THREE.BoxGeometry(podiumWidth * 0.62, 3.2, podiumDepth * 0.62);
    const crownTier1 = new THREE.Mesh(crownTier1Geo, blueGlassMat);
    crownTier1.position.y = topFloorY + 1.6;
    crownTier1.castShadow = true;
    group.add(crownTier1);

    // Crown Tier 1 Stone Frame Pillars
    [-podiumWidth * 0.3, 0, podiumWidth * 0.3].forEach((cx) => {
      const cColGeo = new THREE.BoxGeometry(0.5, 3.2, podiumDepth * 0.64);
      const cCol = new THREE.Mesh(cColGeo, stoneTrimMat);
      cCol.position.set(cx, topFloorY + 1.6, 0);
      group.add(cCol);
    });

    // Crown Tier 2 (Beveled Cap Roof with Blue Ribbon Windows)
    const crownTier2Geo = new THREE.BoxGeometry(podiumWidth * 0.5, 2.2, podiumDepth * 0.5);
    const crownTier2 = new THREE.Mesh(crownTier2Geo, stoneTrimMat);
    crownTier2.position.y = topFloorY + 3.2 + 1.1;
    crownTier2.castShadow = true;
    group.add(crownTier2);

    const roofCapGeo = new THREE.ConeGeometry(podiumWidth * 0.28, 1.8, 4);
    const roofCap = new THREE.Mesh(roofCapGeo, darkTrimMat);
    roofCap.rotation.y = Math.PI / 4;
    roofCap.position.y = topFloorY + 3.2 + 2.2 + 0.9;
    roofCap.castShadow = true;
    group.add(roofCap);

  } else if (buildingId === 'building-02') {
    // -------------------------------------------------------------
    // BUILDING 02: Stepped Terraced Greens with Sky Gardens
    // -------------------------------------------------------------
    const floorH = 3.2;
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2D6A4F, roughness: 0.8 });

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
      const core = new THREE.Mesh(coreGeo, blueGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      if (f % 2 === 1) {
        const planterGeo = new THREE.BoxGeometry(width * 0.5, 0.6, 1.8);
        const planter = new THREE.Mesh(planterGeo, darkTrimMat);
        planter.position.set(0, 0.5, depth / 2 + 0.9);
        floorGroup.add(planter);

        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7), foliageMat);
        bush.position.set(0, 1.1, depth / 2 + 0.9);
        floorGroup.add(bush);
      }

      // Hitbox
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
      const slab = new THREE.Mesh(slabGeo, limestoneMat);
      slab.position.y = 0.2;
      slab.castShadow = true;
      floorGroup.add(slab);

      const coreGeo = new THREE.BoxGeometry(17.8, floorH - 0.4, 17.8);
      const core = new THREE.Mesh(coreGeo, blueGlassMat);
      core.position.y = floorH / 2;
      core.castShadow = true;
      floorGroup.add(core);

      // Gold accent vertical fins
      [-8.5, 8.5].forEach((fx) => {
        const finGeo = new THREE.BoxGeometry(0.25, floorH, 1.5);
        const fin = new THREE.Mesh(finGeo, goldAccentMat);
        fin.position.set(fx, floorH / 2, 0);
        floorGroup.add(fin);
      });

      // Hitbox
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

    // Rooftop Helipad
    const topY = 1.0 + floorsCount * floorH;
    const helipad = new THREE.Mesh(
      new THREE.CylinderGeometry(5.5, 5.5, 0.4, 32),
      limestoneMat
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
