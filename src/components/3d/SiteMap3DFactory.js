import * as THREE from 'three';
import { createBuildingModel } from './ProceduralBuildingFactory';

/**
 * Creates the entire 3D Master Site Plan environment
 * including terrain, roads, water features, landscape, and positioned buildings.
 */
export function createSiteMapScene(buildingsList) {
  const siteGroup = new THREE.Group();
  siteGroup.name = 'MasterSitePlan';

  // 1. Terrain Ground
  const terrainGeo = new THREE.PlaneGeometry(100, 100, 32, 32);
  const terrainMat = new THREE.MeshStandardMaterial({
    color: 0xEEF3F8,
    roughness: 0.8,
    metalness: 0.05,
  });
  const ground = new THREE.Mesh(terrainGeo, terrainMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  siteGroup.add(ground);

  // 2. Green Landscape Lawn Patches
  const lawnMat = new THREE.MeshStandardMaterial({
    color: 0x76A07E,
    roughness: 0.9,
  });

  const lawnConfigs = [
    { x: -25, z: -20, w: 32, d: 24 },
    { x: 25, z: -22, w: 30, d: 26 },
    { x: -24, z: 20, w: 34, d: 24 },
    { x: 24, z: 22, w: 30, d: 24 },
    { x: 0, z: -2, w: 18, d: 16 }
  ];

  lawnConfigs.forEach((lc) => {
    const lawnGeo = new THREE.BoxGeometry(lc.w, 0.15, lc.d);
    const lawn = new THREE.Mesh(lawnGeo, lawnMat);
    lawn.position.set(lc.x, 0.08, lc.z);
    lawn.receiveShadow = true;
    siteGroup.add(lawn);
  });

  // 3. Asphalt Road Network (30ft Main Entrance + 25ft Loops)
  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x2A3342,
    roughness: 0.6,
  });

  // Main Central Avenue (30ft)
  const mainRoadGeo = new THREE.BoxGeometry(10, 0.2, 85);
  const mainRoad = new THREE.Mesh(mainRoadGeo, roadMat);
  mainRoad.position.set(0, 0.1, 0);
  mainRoad.receiveShadow = true;
  siteGroup.add(mainRoad);

  // Cross Roads (25ft)
  const crossRoad1 = new THREE.Mesh(new THREE.BoxGeometry(85, 0.2, 8), roadMat);
  crossRoad1.position.set(0, 0.1, -18);
  crossRoad1.receiveShadow = true;
  siteGroup.add(crossRoad1);

  const crossRoad2 = new THREE.Mesh(new THREE.BoxGeometry(85, 0.2, 8), roadMat);
  crossRoad2.position.set(0, 0.1, 16);
  crossRoad2.receiveShadow = true;
  siteGroup.add(crossRoad2);

  // 4. Central Lotus Water Pond
  const pondWaterMat = new THREE.MeshPhysicalMaterial({
    color: 0x2E6F8E,
    roughness: 0.1,
    transmission: 0.75,
    thickness: 1.0,
    transparent: true,
    opacity: 0.9,
    reflectivity: 0.95,
  });
  const pondGeo = new THREE.CylinderGeometry(5.5, 5.5, 0.25, 32);
  const pond = new THREE.Mesh(pondGeo, pondWaterMat);
  pond.position.set(-2, 0.15, -2);
  siteGroup.add(pond);

  const pondRimGeo = new THREE.RingGeometry(5.4, 6.2, 32);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xD8C7AA, roughness: 0.4 });
  const rim = new THREE.Mesh(pondRimGeo, rimMat);
  rim.rotation.x = -Math.PI / 2;
  rim.position.set(-2, 0.28, -2);
  siteGroup.add(rim);

  // 5. Trees and Foliage
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5C4033, roughness: 0.9 });
  const treeFoliageMat = new THREE.MeshStandardMaterial({ color: 0x2E6845, roughness: 0.75 });

  const treePositions = [
    [-8, 0, 12], [-8, 0, 4], [-8, 0, -8], [-8, 0, -28],
    [8, 0, 12], [8, 0, 4], [8, 0, -8], [8, 0, -28],
    [-28, 0, -4], [-34, 0, -4], [28, 0, -4], [34, 0, -4],
    [-4, 0, 26], [4, 0, 26], [-12, 0, 24], [12, 0, 24]
  ];

  treePositions.forEach(([tx, ty, tz]) => {
    const treeGroup = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.8, 8), trunkMat);
    trunk.position.y = 0.9;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3, 1), treeFoliageMat);
    foliage.position.y = 2.4;
    foliage.castShadow = true;
    treeGroup.add(foliage);

    treeGroup.position.set(tx, ty, tz);
    siteGroup.add(treeGroup);
  });

  // 6. Entrance Gate Arch
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xC5942B, metalness: 0.8, roughness: 0.2 });
  const gateArchGeo = new THREE.BoxGeometry(12, 0.6, 1.2);
  const gateArch = new THREE.Mesh(gateArchGeo, gateMat);
  gateArch.position.set(0, 5.0, 36);
  siteGroup.add(gateArch);

  const pillarGeo = new THREE.BoxGeometry(1.2, 5.0, 1.2);
  const pillar1 = new THREE.Mesh(pillarGeo, gateMat);
  pillar1.position.set(-5.4, 2.5, 36);
  siteGroup.add(pillar1);

  const pillar2 = new THREE.Mesh(pillarGeo, gateMat);
  pillar2.position.set(5.4, 2.5, 36);
  siteGroup.add(pillar2);

  // 7. Position All 3 Buildings in the Site Map
  const mapBuildingMeshes = [];

  buildingsList.forEach((bData) => {
    const bModel = createBuildingModel(bData);
    // Scale slightly for map perspective
    bModel.scale.set(0.65, 0.65, 0.65);
    bModel.position.set(bData.mapPosition.x, bData.mapPosition.y, bData.mapPosition.z);

    // Add clickable invisible bounding volume for map raycasting
    const boundGeo = new THREE.BoxGeometry(22, bData.floors * 2.8, 20);
    const boundMat = new THREE.MeshBasicMaterial({ visible: false });
    const boundMesh = new THREE.Mesh(boundGeo, boundMat);
    boundMesh.position.y = (bData.floors * 2.8) / 2;
    boundMesh.userData = {
      isMapBuilding: true,
      buildingId: bData.id,
      buildingData: bData
    };
    bModel.add(boundMesh);

    // Floating 3D Marker Pin over building
    const pinGroup = new THREE.Group();
    pinGroup.name = `Pin_${bData.id}`;
    pinGroup.position.set(0, bData.floors * 2.8 + 6, 0);

    const pinConeGeo = new THREE.ConeGeometry(1.2, 2.4, 16);
    const pinConeMat = new THREE.MeshStandardMaterial({
      color: 0xC5942B,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x6B4F10,
      emissiveIntensity: 0.4
    });
    const pinCone = new THREE.Mesh(pinConeGeo, pinConeMat);
    pinCone.rotation.x = Math.PI; // point downwards
    pinGroup.add(pinCone);

    const pinSphereGeo = new THREE.SphereGeometry(1.0, 16, 16);
    const pinSphereMat = new THREE.MeshStandardMaterial({
      color: 0xFFF8E7,
      metalness: 0.2,
      roughness: 0.1,
      emissive: 0xC5942B,
      emissiveIntensity: 0.3
    });
    const pinSphere = new THREE.Mesh(pinSphereGeo, pinSphereMat);
    pinSphere.position.y = 1.6;
    pinGroup.add(pinSphere);

    pinGroup.userData = {
      isMapPin: true,
      buildingId: bData.id,
      buildingData: bData
    };
    bModel.add(pinGroup);

    siteGroup.add(bModel);
    mapBuildingMeshes.push(bModel);
  });

  siteGroup.userData = {
    mapBuildingMeshes
  };

  return siteGroup;
}
