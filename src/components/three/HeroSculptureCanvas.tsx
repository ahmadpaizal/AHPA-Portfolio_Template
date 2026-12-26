import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  applyStudioEnvironment,
  createRadialShadowTexture,
  detectSoftwareWebGL,
  disposeObject3D,
  hasWebGLSupport,
  scheduleSoftwareFrame,
} from "../../utils/webgl";

export function HeroSculptureCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    hasWebGLSupport(),
  );

  useEffect(() => {
    if (reducedMotion || !webglReady || !mountRef.current) return;

    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    let frameId = 0;
    let disposed = false;
    const timerIds: number[] = [];
    const registerTimer = (id: number) => timerIds.push(id);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );

    // Exact bounding-sphere camera fit so rings & slabs never clip in fullscreen
    const fitCameraToSculpture = (w: number, h: number) => {
      const safeH = Math.max(h, 1);
      const aspect = w / safeH;
      const vFovHalf = THREE.MathUtils.degToRad(camera.fov * 0.5);
      const boundingRadius = 2.42;
      const padding = 1.12;
      const distV = (boundingRadius / Math.tan(vFovHalf)) * padding;
      const distH = (boundingRadius / (Math.tan(vFovHalf) * aspect)) * padding;
      camera.aspect = aspect;
      camera.position.set(0, 0, Math.max(distV, distH));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    fitCameraToSculpture(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    // Warm/cool studio rig
    const hemi = new THREE.HemisphereLight(0xd6c1a3, 0x161412, 0.65);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffebd0, 2.2);
    key.position.set(4, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd58b45, 1.85);
    rim.position.set(-4, -1, -3);
    scene.add(rim);

    // Composite sculptural group (multi-part architectural object)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary obsidian faceted core
    const coreGeo = new THREE.OctahedronGeometry(0.92, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x181614,
      roughness: 0.28,
      metalness: 0.88,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Inner warm copper wireframe lattice
    const cageGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0xd58b45,
      metalness: 0.94,
      roughness: 0.24,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    sculpture.add(cageMesh);

    // 3. Machined brushed copper outer orbital ring
    const ring1Geo = new THREE.TorusGeometry(1.75, 0.036, 14, 84);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xd58b45,
      metalness: 0.96,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.2, 0);
    sculpture.add(ring1);

    // 4. Champagne secondary calibrated ring
    const ring2Geo = new THREE.TorusGeometry(1.42, 0.02, 12, 76);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xd6c1a3,
      metalness: 0.94,
      roughness: 0.26,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.22, 0);
    sculpture.add(ring2);

    // 5. Matte titanium structural ring
    const ring3Geo = new THREE.TorusGeometry(2.08, 0.014, 10, 84);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x5f5d5a,
      metalness: 0.82,
      roughness: 0.48,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.18, -Math.PI * 0.42, 0);
    sculpture.add(ring3);

    // 6. Four floating smoked-glass discipline slabs
    const slabGroup = new THREE.Group();
    const slabGeo = new THREE.BoxGeometry(0.46, 0.28, 0.03);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x2a2724,
      roughness: 0.2,
      metalness: 0.45,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.62,
      depthWrite: false,
    });
    const slabTrimGeo = new THREE.BoxGeometry(0.48, 0.014, 0.036);
    const slabTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd6c1a3,
      metalness: 0.95,
      roughness: 0.2,
    });

    const slabOffsets = [
      [1.82, 0.55, 0.4],
      [-1.78, -0.45, 0.3],
      [0.35, 1.65, -0.55],
      [-0.45, -1.58, -0.35],
    ];
    slabOffsets.forEach(([sx, sy, sz], i) => {
      const holder = new THREE.Group();
      holder.position.set(sx, sy, sz);
      holder.rotation.set(i * 0.25, -i * 0.4, i * 0.1);
      const panel = new THREE.Mesh(slabGeo, slabMat);
      panel.renderOrder = 2;
      const trim = new THREE.Mesh(slabTrimGeo, slabTrimMat);
      trim.position.y = 0.14;
      holder.add(panel, trim);
      slabGroup.add(holder);
    });
    sculpture.add(slabGroup);

    // 7. Instanced subtle ambient dust nodes
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 32 : 72;
    const nodeGeo = new THREE.SphereGeometry(0.018, 6, 6);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xd6c1a3,
      transparent: true,
      opacity: 0.42,
    });
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const radius = 1.95 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta) * 0.78,
        radius * Math.cos(phi) - 0.5,
      );
      dummy.scale.setScalar(0.55 + Math.random() * 0.95);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
    }
    nodes.computeBoundingSphere();
    scene.add(nodes);

    // Soft ambient shadow beneath sculpture
    const shadowTex = createRadialShadowTexture(256);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.34,
    });
    const shadowGeo = new THREE.PlaneGeometry(3.8, 1.9);
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.08;
    scene.add(shadow);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      fitCameraToSculpture(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let running = false;

    const pauseLoop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    const resumeLoop = () => {
      if (disposed || running || !isVisible || !isTabActive) return;
      running = true;
      clock.getDelta();
      tick();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) resumeLoop();
        else pauseLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) resumeLoop();
      else pauseLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const tick = () => {
      if (disposed || !isVisible || !isTabActive) {
        running = false;
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      // Smooth damped pointer parallax
      const targetRotY = pointer.x * 0.42;
      const targetRotX = -pointer.y * 0.28;
      sculpture.rotation.y = THREE.MathUtils.damp(
        sculpture.rotation.y,
        targetRotY + elapsed * 0.08,
        3.2,
        dt,
      );
      sculpture.rotation.x = THREE.MathUtils.damp(
        sculpture.rotation.x,
        targetRotX,
        3.2,
        dt,
      );
      sculpture.position.y = Math.sin(elapsed * 0.95) * 0.14;

      coreMesh.rotation.y -= dt * 0.22;
      coreMesh.rotation.x += dt * 0.14;
      cageMesh.rotation.y += dt * 0.16;
      ring1.rotation.z += dt * 0.2;
      ring2.rotation.x -= dt * 0.24;
      ring3.rotation.y += dt * 0.11;
      slabGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.25;
      nodes.rotation.y -= dt * 0.04;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleSoftwareFrame(renderer, tick, registerTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    // Draw initial frame immediately and begin loop if visible
    renderer.render(scene, camera);
    resumeLoop();

    return () => {
      disposed = true;
      running = false;
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cancelAnimationFrame(frameId);
      timerIds.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      envTex.dispose();
      shadowTex.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, webglReady]);

  if (!webglReady || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center"
      >
        <div className="relative h-72 w-72 sm:h-96 sm:w-96">
          <div className="absolute inset-0 rounded-full border border-[#D58B45]/35" />
          <div className="absolute inset-8 rounded-full border border-[#D6C1A3]/25 rotate-12" />
          <div className="absolute inset-16 rounded-full border border-white/15 -rotate-12" />
          <div className="absolute inset-24 rotate-45 border border-[#D58B45]/50 bg-gradient-to-br from-[#1f1a15] to-[#0b0b0b] shadow-[0_24px_80px_rgba(213,139,69,0.18)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D geometric sculpture responding to cursor movement"
      className="h-full w-full min-h-[340px] sm:min-h-[460px] lg:min-h-[540px]"
    />
  );
}
