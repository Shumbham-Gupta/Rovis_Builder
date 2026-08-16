import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { createBuildingModel } from './ProceduralBuildingFactory';
import { createSiteMapScene } from './SiteMap3DFactory';
import { buildings3DData } from '../../data/buildings3DData';

const Building3DCanvas = forwardRef(function Building3DCanvas(
  {
    mode = 'single', // 'single' | 'map'
    selectedBuildingId = 'building-01',
    onSelectBuilding,
    onFloorHover,
    onUserInteracted,
    isAutoRotateEnabled = true,
  },
  ref
) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const currentModelGroupRef = useRef(null);
  const siteMapGroupRef = useRef(null);
  const isInteractingRef = useRef(false);
  const idleTimeoutRef = useRef(null);
  const animFrameIdRef = useRef(null);

  const [webGLSupported, setWebGLSupported] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic Camera Framing calculation based on building bounding box & height
  const getCameraTarget = (currentMode, bId) => {
    if (currentMode === 'map') {
      return {
        pos: new THREE.Vector3(0, 62, 78),
        target: new THREE.Vector3(0, 8, 0),
      };
    }
    const bData = buildings3DData.find((b) => b.id === bId) || buildings3DData[0];
    
    // For 28-story Building 04 (Uploaded reference high-rise tower)
    if (bId === 'building-04') {
      const midHeight = 38;
      return {
        pos: new THREE.Vector3(42, 42, 65), // Clean front / slight three-quarter architectural view matching reference image
        target: new THREE.Vector3(0, midHeight, 0),
      };
    }

    if (bId === 'building-01') {
      const midHeight = 22;
      return {
        pos: new THREE.Vector3(32, 28, 38),
        target: new THREE.Vector3(0, midHeight, 0),
      };
    }

    if (bId === 'building-02') {
      const midHeight = 14;
      return {
        pos: new THREE.Vector3(28, 20, 32),
        target: new THREE.Vector3(0, midHeight, 0),
      };
    }

    if (bId === 'building-03') {
      const midHeight = 26;
      return {
        pos: new THREE.Vector3(34, 32, 40),
        target: new THREE.Vector3(0, midHeight, 0),
      };
    }

    const midHeight = (bData.floors * 3.2) / 2 + 2;
    const dist = 36 + bData.floors * 1.2;
    return {
      pos: new THREE.Vector3(dist * 0.75, midHeight + 12, dist * 0.75),
      target: new THREE.Vector3(0, midHeight, 0),
    };
  };

  // Camera animation interpolation helper
  const animateCameraTo = (targetPos, targetLookAt, duration = 1200) => {
    if (!cameraRef.current || !controlsRef.current) return;

    const startPos = cameraRef.current.position.clone();
    const startTarget = controlsRef.current.target.clone();
    const startTime = performance.now();

    const updateCameraAnim = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-in-out
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      cameraRef.current.position.lerpVectors(startPos, targetPos, ease);
      controlsRef.current.target.lerpVectors(startTarget, targetLookAt, ease);
      controlsRef.current.update();

      if (progress < 1) {
        requestAnimationFrame(updateCameraAnim);
      }
    };
    requestAnimationFrame(updateCameraAnim);
  };

  // Expose imperative helper methods for HUD controls
  useImperativeHandle(ref, () => ({
    zoomIn: () => {
      if (!cameraRef.current || !controlsRef.current) return;
      const dir = new THREE.Vector3();
      cameraRef.current.getWorldDirection(dir);
      cameraRef.current.position.addScaledVector(dir, 8);
      controlsRef.current.update();
    },
    zoomOut: () => {
      if (!cameraRef.current || !controlsRef.current) return;
      const dir = new THREE.Vector3();
      cameraRef.current.getWorldDirection(dir);
      cameraRef.current.position.addScaledVector(dir, -8);
      controlsRef.current.update();
    },
    resetView: () => {
      const { pos, target } = getCameraTarget(mode, selectedBuildingId);
      animateCameraTo(pos, target, 900);
    },
    focusOnBuilding: (bId) => {
      const { pos, target } = getCameraTarget('single', bId);
      animateCameraTo(pos, target, 1100);
    },
  }));

  // Initial WebGL Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        setIsLoading(false);
        return;
      }
    } catch (e) {
      setWebGLSupported(false);
      setIsLoading(false);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF5EFE6);
    scene.fog = new THREE.FogExp2(0xF5EFE6, 0.005);
    sceneRef.current = scene;

    // 2. Camera with large clipping range for tall skyscrapers
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 600);
    const initialPreset = getCameraTarget(mode, selectedBuildingId);
    camera.position.copy(initialPreset.pos);
    cameraRef.current = camera;

    // 3. Renderer with soft shadows & antialias
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.target.copy(initialPreset.target);
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Prevent clipping under ground
    controls.minDistance = 18;
    controls.maxDistance = 240;
    controls.enablePan = true;
    controlsRef.current = controls;

    // Architectural Ground Presentation Shadow Plane
    const groundGeo = new THREE.PlaneGeometry(240, 240);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xECE5D8,
      roughness: 0.9,
      metalness: 0.05,
    });
    const presentationGround = new THREE.Mesh(groundGeo, groundMat);
    presentationGround.rotation.x = -Math.PI / 2;
    presentationGround.position.y = -0.05;
    presentationGround.receiveShadow = true;
    scene.add(presentationGround);

    // Interaction Listeners
    const handleStartInteraction = () => {
      isInteractingRef.current = true;
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      if (onUserInteracted) onUserInteracted();
    };

    const handleEndInteraction = () => {
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      idleTimeoutRef.current = setTimeout(() => {
        isInteractingRef.current = false;
      }, 3500);
    };

    controls.addEventListener('start', handleStartInteraction);
    controls.addEventListener('end', handleEndInteraction);

    // 5. Lighting Setup (Soft Daylight Architectural Rig)
    const hemiLight = new THREE.HemisphereLight(0xFFFFFF, 0xE2D8C6, 0.9);
    hemiLight.position.set(0, 80, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xFFF9EE, 1.5);
    sunLight.position.set(65, 110, 55);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 350;
    const d = 70;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xC5942B, 0.4);
    fillLight.position.set(-45, 35, -45);
    scene.add(fillLight);

    // 6. Raycasting Setup
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      if (mode === 'single' && currentModelGroupRef.current) {
        const intersects = raycaster.intersectObjects(currentModelGroupRef.current.children, true);
        const hitFloor = intersects.find((i) => i.object.userData?.isFloorHitBox);

        if (hitFloor) {
          const { floorNumber, floorInfo } = hitFloor.object.userData;
          if (onFloorHover) onFloorHover({ floorNumber, floorInfo });
          renderer.domElement.style.cursor = 'pointer';
        } else {
          if (onFloorHover) onFloorHover(null);
          renderer.domElement.style.cursor = 'grab';
        }
      } else if (mode === 'map' && siteMapGroupRef.current) {
        const intersects = raycaster.intersectObjects(siteMapGroupRef.current.children, true);
        const hitBuilding = intersects.find(
          (i) => i.object.userData?.isMapBuilding || i.object.userData?.isMapPin || i.object.parent?.userData?.isMapPin
        );

        if (hitBuilding) {
          renderer.domElement.style.cursor = 'pointer';
        } else {
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };

    const handlePointerClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      if (mode === 'map' && siteMapGroupRef.current) {
        const intersects = raycaster.intersectObjects(siteMapGroupRef.current.children, true);
        const hit = intersects.find(
          (i) => i.object.userData?.isMapBuilding || i.object.userData?.isMapPin || i.object.parent?.userData?.isMapPin
        );

        if (hit) {
          const bId = hit.object.userData?.buildingId || hit.object.parent?.userData?.buildingId;
          if (bId && onSelectBuilding) {
            onSelectBuilding(bId);
          }
        }
      }
    };

    const handleDblClick = () => {
      const { pos, target } = getCameraTarget(mode, selectedBuildingId);
      animateCameraTo(pos, target, 800);
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handlePointerClick);
    renderer.domElement.addEventListener('dblclick', handleDblClick);

    // 7. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 8. Animation Loop with Subtle Auto-Rotation
    let clock = new THREE.Clock();

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Subtle slow auto-rotation when idle
      if (isAutoRotateEnabled && !isInteractingRef.current) {
        if (mode === 'single' && currentModelGroupRef.current) {
          currentModelGroupRef.current.rotation.y += delta * 0.14;
        } else if (mode === 'map' && siteMapGroupRef.current) {
          siteMapGroupRef.current.rotation.y += delta * 0.07;
        }
      }

      // Gentle floating bob for 3D map pins
      if (mode === 'map' && siteMapGroupRef.current) {
        const elapsed = clock.getElapsedTime();
        siteMapGroupRef.current.traverse((child) => {
          if (child.userData?.isMapPin) {
            child.position.y = (child.userData.buildingData?.floors || 12) * 2.6 + 6 + Math.sin(elapsed * 2.5) * 0.4;
          }
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    setIsLoading(false);

    // Cleanup on unmount
    return () => {
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      resizeObserver.disconnect();

      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handlePointerClick);
      renderer.domElement.removeEventListener('dblclick', handleDblClick);
      controls.removeEventListener('start', handleStartInteraction);
      controls.removeEventListener('end', handleEndInteraction);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update Model / Scene when mode or selectedBuildingId changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Clear old models
    if (currentModelGroupRef.current) {
      scene.remove(currentModelGroupRef.current);
      currentModelGroupRef.current = null;
    }
    if (siteMapGroupRef.current) {
      scene.remove(siteMapGroupRef.current);
      siteMapGroupRef.current = null;
    }

    if (mode === 'single') {
      const bData = buildings3DData.find((b) => b.id === selectedBuildingId) || buildings3DData[0];
      
      // Load 3D Architectural Model (Procedural or GLTF/GLB if present)
      const model = createBuildingModel(bData);
      scene.add(model);
      currentModelGroupRef.current = model;

      // Smooth camera pan to single building
      const { pos, target } = getCameraTarget('single', selectedBuildingId);
      animateCameraTo(pos, target, 1100);
    } else {
      const siteMap = createSiteMapScene(buildings3DData);
      scene.add(siteMap);
      siteMapGroupRef.current = siteMap;

      // Smooth camera pan to site map overview
      const { pos, target } = getCameraTarget('map');
      animateCameraTo(pos, target, 1200);
    }
  }, [mode, selectedBuildingId]);

  if (!webGLSupported) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#FAF5EC] text-rovis-primary text-center">
        <div className="w-16 h-16 rounded-full bg-rovis-accent/20 text-rovis-accent flex items-center justify-center mb-4 text-2xl font-serif">
          3D
        </div>
        <h4 className="font-serif text-xl font-bold">Interactive 3D Preview Unavailable</h4>
        <p className="text-xs text-rovis-muted max-w-md mt-2">
          Your device or browser does not currently support WebGL hardware acceleration. Please view our high-resolution 2D architectural master layout.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[500px] sm:min-h-[580px] lg:min-h-[660px] overflow-hidden select-none">
      {/* 3D Canvas Mount Point */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#FAF5EC]/90 backdrop-blur-sm flex flex-col items-center justify-center z-20">
          <div className="w-12 h-12 rounded-full border-3 border-rovis-accent border-t-transparent animate-spin mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-rovis-primary">
            Loading 3D Architectural Scene...
          </span>
        </div>
      )}
    </div>
  );
});

export default Building3DCanvas;
