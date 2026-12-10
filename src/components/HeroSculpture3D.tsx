import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Builds a cool futuristic studio environment cubemap for iridescent glass,
 * liquid chrome, and obsidian titanium reflections.
 */
function createFuturisticStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x07090e);

  const platinumPanelMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
  const cyanPanelMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const indigoPanelMat = new THREE.MeshBasicMaterial({ color: 0x818cf8 });

  const keyGeo = new THREE.PlaneGeometry(14, 10);
  const keyPanel = new THREE.Mesh(keyGeo, platinumPanelMat);
  keyPanel.position.set(8, 7, 7);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  const rimGeo = new THREE.PlaneGeometry(12, 8);
  const rimPanel = new THREE.Mesh(rimGeo, cyanPanelMat);
  rimPanel.position.set(-9, 4, -5);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  const bounceGeo = new THREE.PlaneGeometry(16, 14);
  const bouncePanel = new THREE.Mesh(bounceGeo, indigoPanelMat);
  bouncePanel.position.set(2, -7, -4);
  bouncePanel.lookAt(0, 0, 0);
  envScene.add(bouncePanel);

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();

  keyGeo.dispose();
  rimGeo.dispose();
  bounceGeo.dispose();
  platinumPanelMat.dispose();
  cyanPanelMat.dispose();
  indigoPanelMat.dispose();

  return renderTarget.texture;
}

/**
 * Creates a gently arched translucent glass-foil geometry.
 */
function createCurvedGlassGeometry(
  width: number,
  height: number,
  curveAmount: number,
  segments = 24
): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, height, segments, segments);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5);
    const ny = y / (height * 0.5);
    const z = Math.sin(nx * 1.45) * curveAmount + Math.cos(ny * 1.1) * (curveAmount * 0.45);
    pos.setZ(i, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function HeroSculpture3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = isMobile
      ? Math.min(window.devicePixelRatio || 1, 1.5)
      : Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = createFuturisticStudioEnvironment(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.2, isMobile ? 7.8 : 6.9);

    // Cool futuristic studio lighting
    const ambient = new THREE.AmbientLight(0xcbd5e1, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf1f5f9, 2.3);
    keyLight.position.set(4.5, 5.5, 5);
    if (!isMobile) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.radius = 5;
    }
    scene.add(keyLight);

    const cyanRimLight = new THREE.PointLight(0x38bdf8, 6.2, 18);
    cyanRimLight.position.set(-4.2, -1.6, -2.5);
    scene.add(cyanRimLight);

    const violetFillLight = new THREE.PointLight(0x818cf8, 4.8, 16);
    violetFillLight.position.set(3.8, -2.2, 2.5);
    scene.add(violetFillLight);

    // Master sculpture group
    const sculpture = new THREE.Group();
    sculpture.position.set(0, 0.08, 0);
    sculpture.scale.setScalar(isMobile ? 1.0 : 1.08);
    scene.add(sculpture);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Translucent Holographic Prism Crystal Sphere
    const glassSegments = isMobile ? 36 : 64;
    const sphereGeo = new THREE.SphereGeometry(0.98, glassSegments, glassSegments);
    const prismGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xdbeafe),
      roughness: 0.06,
      metalness: 0.0,
      transmission: 0.9,
      thickness: 1.7,
      ior: 1.5,
      attenuationColor: new THREE.Color(0x38bdf8),
      attenuationDistance: 1.65,
      iridescence: 0.9,
      iridescenceIOR: 1.36,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.45,
    });
    const prismSphere = new THREE.Mesh(sphereGeo, prismGlassMat);
    prismSphere.castShadow = !isMobile;
    sculpture.add(prismSphere);
    disposables.push(sphereGeo, prismGlassMat);

    // 2. Inner delicate luminous chrome filament inside the crystal sphere
    const coreGeo = new THREE.TorusKnotGeometry(
      0.34,
      0.044,
      isMobile ? 64 : 110,
      isMobile ? 12 : 18,
      2,
      3
    );
    const chromeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xe2e8f0),
      metalness: 0.95,
      roughness: 0.14,
      envMapIntensity: 1.55,
    });
    const innerCore = new THREE.Mesh(coreGeo, chromeMat);
    sculpture.add(innerCore);
    disposables.push(coreGeo, chromeMat);

    // 3. Sculptural Obsidian Titanium Organic Ribbon
    const obsidianRibbonGeo = new THREE.TorusKnotGeometry(
      1.36,
      0.115,
      isMobile ? 96 : 160,
      isMobile ? 16 : 26,
      2,
      3
    );
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x0f172a),
      roughness: 0.18,
      metalness: 0.65,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      iridescence: 0.35,
      envMapIntensity: 1.35,
    });
    const obsidianRibbon = new THREE.Mesh(obsidianRibbonGeo, obsidianMat);
    obsidianRibbon.rotation.set(0.45, 0.3, -0.2);
    obsidianRibbon.castShadow = !isMobile;
    sculpture.add(obsidianRibbon);
    disposables.push(obsidianRibbonGeo, obsidianMat);

    // 4. Precision Brushed Silver & Cyan Orbital Rings
    const ringGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(1.78, 0.02, 16, isMobile ? 72 : 128);
    const outerRing = new THREE.Mesh(outerRingGeo, chromeMat);
    ringGroup.add(outerRing);

    const innerHairRingGeo = new THREE.TorusGeometry(1.64, 0.01, 12, isMobile ? 64 : 110);
    const cyanMetalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x38bdf8),
      emissive: new THREE.Color(0x0ea5e9),
      emissiveIntensity: 0.45,
      metalness: 0.75,
      roughness: 0.25,
    });
    const innerHairRing = new THREE.Mesh(innerHairRingGeo, cyanMetalMat);
    ringGroup.add(innerHairRing);

    // Calibration nodes
    const pinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.11, 10);
    const pinAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    pinAngles.forEach((angle) => {
      const pin = new THREE.Mesh(pinGeo, chromeMat);
      pin.position.set(Math.cos(angle) * 1.71, Math.sin(angle) * 1.71, 0);
      pin.rotation.z = angle + Math.PI * 0.5;
      ringGroup.add(pin);
    });

    ringGroup.rotation.set(1.08, -0.35, 0.42);
    sculpture.add(ringGroup);
    disposables.push(outerRingGeo, innerHairRingGeo, cyanMetalMat, pinGeo);

    // 5. Floating Curved Translucent Frosted-Glass Panels
    const sheetOneGeo = createCurvedGlassGeometry(1.22, 1.62, 0.14, isMobile ? 14 : 24);
    const frostedIceMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xe0f2fe),
      roughness: 0.28,
      metalness: 0.05,
      transmission: 0.7,
      thickness: 0.3,
      opacity: 0.82,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const sheetOne = new THREE.Mesh(sheetOneGeo, frostedIceMat);
    sheetOne.position.set(-1.12, -0.36, -0.58);
    sheetOne.rotation.set(-0.24, 0.48, 0.32);
    sculpture.add(sheetOne);

    const sheetTwoGeo = createCurvedGlassGeometry(0.94, 1.24, 0.1, isMobile ? 12 : 20);
    const frostedIndigoMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x818cf8),
      roughness: 0.3,
      metalness: 0.12,
      transmission: 0.6,
      thickness: 0.25,
      opacity: 0.72,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const sheetTwo = new THREE.Mesh(sheetTwoGeo, frostedIndigoMat);
    sheetTwo.position.set(1.16, 0.52, -0.68);
    sheetTwo.rotation.set(0.32, -0.55, -0.28);
    sculpture.add(sheetTwo);
    disposables.push(sheetOneGeo, frostedIceMat, sheetTwoGeo, frostedIndigoMat);

    // Interaction state
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let scrollOffset = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = nx;
      pointer.targetY = ny;
    };

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      scrollOffset = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      if (!prefersReducedMotion) {
        sculpture.rotation.y = elapsed * 0.14 + pointer.x * 0.36;
        sculpture.rotation.x = Math.sin(elapsed * 0.28) * 0.08 + pointer.y * 0.22;
        sculpture.position.y =
          0.08 + Math.sin(elapsed * 0.65) * 0.075 - scrollOffset * 0.42;

        innerCore.rotation.x = elapsed * 0.24;
        innerCore.rotation.y = -elapsed * 0.19;

        ringGroup.rotation.z = 0.42 + elapsed * 0.06;
        sheetOne.position.y = -0.36 + Math.sin(elapsed * 0.72 + 1.1) * 0.045;
        sheetTwo.position.y = 0.52 + Math.cos(elapsed * 0.64) * 0.045;

        camera.position.x = pointer.x * 0.24;
        camera.position.y = 0.2 - pointer.y * 0.18 + scrollOffset * 0.12;
        camera.lookAt(0, 0.02, 0);
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      disposables.forEach((item) => item.dispose());
      envTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="hero-sculpture-fallback" aria-hidden="true">
        <div className="fallback-orb" />
        <div className="fallback-ring" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="hero-sculpture-canvas"
      aria-hidden="true"
    />
  );
}
