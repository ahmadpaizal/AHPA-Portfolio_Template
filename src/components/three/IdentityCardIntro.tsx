import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { personalData } from "../../data/personal";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  applyStudioEnvironment,
  createRadialShadowTexture,
  createRoundedRectShape,
  detectSoftwareWebGL,
  disposeObject3D,
  hasWebGLSupport,
  scheduleSoftwareFrame,
} from "../../utils/webgl";
import { createIdentityCardTextures } from "./identityCardTextures";
import { ArrowRight, Rotate3d } from "lucide-react";

interface IdentityCardIntroProps {
  onComplete: () => void;
}

export function IdentityCardIntro({ onComplete }: IdentityCardIntroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    hasWebGLSupport(),
  );
  const [hasSettled, setHasSettled] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const triggerEnterRef = useRef<() => void>(() => {});
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    if (!webglReady || reducedMotion) {
      window.setTimeout(() => onCompleteRef.current(), 420);
      return;
    }
    triggerEnterRef.current();
  };

  const handleSkip = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => onCompleteRef.current(), 240);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      } else if (e.key === "Enter" || e.key === " ") {
        if (
          document.activeElement === document.body ||
          (document.activeElement as HTMLElement)?.dataset?.cardTrigger ===
            "true"
        ) {
          e.preventDefault();
          handleEnter();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExiting, webglReady, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !webglReady || !mountRef.current) {
      setHasSettled(true);
      return;
    }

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
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      setHasSettled(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5),
    );
    renderer.shadowMap.enabled = false;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090909);
    scene.fog = new THREE.FogExp2(0x090909, 0.068);

    const envTex = applyStudioEnvironment(renderer, scene);

    const isMobile = container.clientWidth < 640;
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 42 : 34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 0.65, isMobile ? 7.9 : 6.4);
    camera.lookAt(0, -0.05, 0);

    // Three-point warm/cool studio lighting
    const hemi = new THREE.HemisphereLight(0xd6c1a3, 0x161412, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffebd0, 2.75);
    keyLight.position.set(3.4, 5.2, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd58b45, 1.65);
    rimLight.position.set(-4.2, 2.4, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xbcc6d4, 0.55);
    fillLight.position.set(-3.5, -1.5, 3.0);
    scene.add(fillLight);

    // Studio matte ground plinth & soft contact shadow
    const floorY = -1.65;
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0b,
      roughness: 0.78,
      metalness: 0.12,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = floorY;
    scene.add(floor);

    // Subtle hairline horizon ring engraved onto studio floor
    const ringGeo = new THREE.RingGeometry(1.78, 1.8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd58b45,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = floorY + 0.01;
    scene.add(floorRing);

    const shadowTex = createRadialShadowTexture(256);
    const shadowPlaneGeo = new THREE.PlaneGeometry(4.2, 2.4);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = floorY + 0.02;
    scene.add(shadowPlane);

    // Composite Metallic 3D Identity Card Group
    const cardW = 3.2;
    const cardH = 2.0;
    const cardThick = 0.065;
    const cardRadius = 0.18;

    const cardPivot = new THREE.Group();
    scene.add(cardPivot);

    const shape = createRoundedRectShape(cardW, cardH, cardRadius);
    const edgeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: cardThick,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.016,
      bevelThickness: 0.016,
    });
    edgeGeo.center();

    const metalEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xc98b4d,
      metalness: 0.94,
      roughness: 0.24,
    });
    const coreMesh = new THREE.Mesh(edgeGeo, metalEdgeMat);
    cardPivot.add(coreMesh);

    // Front & Back engraved face plates using rounded shape UV mapping
    const faceGeo = new THREE.ShapeGeometry(shape, 12);
    const posAttr = faceGeo.attributes.position;
    const uvAttr = faceGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      uvAttr.setXY(i, (px + cardW / 2) / cardW, (py + cardH / 2) / cardH);
    }
    uvAttr.needsUpdate = true;

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createIdentityCardTextures(maxAniso, personalData);

    const frontMat = new THREE.MeshStandardMaterial({
      map: textures.frontMap,
      roughnessMap: textures.roughnessMap,
      roughness: 0.36,
      metalness: 0.78,
    });
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.z = cardThick / 2 + 0.0175;
    cardPivot.add(frontMesh);

    const backMat = new THREE.MeshStandardMaterial({
      map: textures.backMap,
      roughnessMap: textures.roughnessMap,
      roughness: 0.38,
      metalness: 0.76,
    });
    const backMesh = new THREE.Mesh(faceGeo.clone(), backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -(cardThick / 2 + 0.0175);
    cardPivot.add(backMesh);

    // Subtle brass corner accent pins on the bezel frame
    const accentTrimGeo = new THREE.BoxGeometry(cardW * 0.22, 0.018, cardThick + 0.036);
    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd6c1a3,
      metalness: 0.96,
      roughness: 0.16,
    });
    const bottomAccent = new THREE.Mesh(accentTrimGeo, accentTrimMat);
    bottomAccent.position.set(0, -cardH / 2 - 0.008, 0);
    cardPivot.add(bottomAccent);

    // Ambient subtle dust particles (InstancedMesh)
    const particleCount = isMobile ? 28 : 54;
    const pGeo = new THREE.OctahedronGeometry(0.014, 0);
    const pMat = new THREE.MeshBasicMaterial({
      color: 0xd6c1a3,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < particleCount; i++) {
      dummy.position.set(
        (Math.random() - 0.5) * 9,
        Math.random() * 5 - 1.2,
        (Math.random() - 0.5) * 4.5 - 1.5,
      );
      const s = 0.6 + Math.random() * 1.1;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    particles.computeBoundingSphere();
    scene.add(particles);

    // Physics state for falling card intro
    let y = 5.4;
    let vy = -0.8;
    const restY = 0.08;
    const hitY = -0.45;
    let rotX = -0.45;
    let rotY = 0.65;
    let rotZ = -0.18;
    let phase: "fall" | "settle" | "ready" | "exit" = "fall";
    let bounceCount = 0;
    let settleTime = 0;
    let exitTime = 0;
    let settledAnnounced = false;
    const pointer = { x: 0, y: 0 };
    const clock = new THREE.Clock();
    let elapsedTotal = 0;

    triggerEnterRef.current = () => {
      if (phase === "exit") return;
      phase = "exit";
      exitTime = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const mobile = w < 640;
      camera.fov = mobile ? 42 : 34;
      camera.aspect = w / h;
      camera.position.z = mobile ? 7.9 : 6.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    let isTabActive = !document.hidden;
    let running = false;

    const pauseLoop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    const resumeLoop = () => {
      if (disposed || running || !isTabActive) return;
      running = true;
      clock.getDelta();
      tick();
    };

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
      if (disposed || !isTabActive) {
        running = false;
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsedTotal += dt;

      if (phase === "fall") {
        // Gravity fall with realistic bounce
        vy -= 18.5 * dt;
        y += vy * dt;

        rotX = THREE.MathUtils.damp(rotX, 0.08, 2.2, dt);
        rotY = THREE.MathUtils.damp(rotY, 0.14, 2.1, dt);
        rotZ = THREE.MathUtils.damp(rotZ, 0.03, 2.4, dt);

        if (y <= hitY) {
          y = hitY;
          bounceCount += 1;
          vy = Math.abs(vy) * (bounceCount === 1 ? 0.42 : 0.28);
          rotZ += (bounceCount % 2 === 0 ? -1 : 1) * 0.045;
          if (bounceCount >= 2 || Math.abs(vy) < 1.2) {
            phase = "settle";
            settleTime = 0;
          }
        }
      } else if (phase === "settle") {
        settleTime += dt;
        // Rise gracefully into poised studio display height with micro-vibration
        const vibration = Math.exp(-settleTime * 5.2) * Math.sin(settleTime * 36) * 0.04;
        y = THREE.MathUtils.damp(y, restY, 5.2, dt) + vibration * dt * 8;
        rotX = THREE.MathUtils.damp(rotX, 0.02, 5.0, dt);
        rotY = THREE.MathUtils.damp(rotY, 0, 4.8, dt);
        rotZ = THREE.MathUtils.damp(rotZ, 0, 5.6, dt);

        if (settleTime > 0.72 && !settledAnnounced) {
          settledAnnounced = true;
          phase = "ready";
          setHasSettled(true);
        }
      } else if (phase === "ready") {
        const floatY = Math.sin(elapsedTotal * 1.45) * 0.075;
        y = THREE.MathUtils.damp(y, restY + floatY, 4.0, dt);
        const targetRX = -pointer.y * 0.2 + Math.sin(elapsedTotal * 0.9) * 0.025;
        const targetRY = pointer.x * 0.34 + Math.cos(elapsedTotal * 0.75) * 0.05;
        rotX = THREE.MathUtils.damp(rotX, targetRX, 5.0, dt);
        rotY = THREE.MathUtils.damp(rotY, targetRY, 5.0, dt);
        rotZ = THREE.MathUtils.damp(rotZ, -pointer.x * 0.03, 5.0, dt);
      } else if (phase === "exit") {
        exitTime += dt;
        const p = Math.min(exitTime / 0.85, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        rotY += dt * (4.6 + ease * 4.5);
        rotX = THREE.MathUtils.damp(rotX, -0.14, 4, dt);
        y = THREE.MathUtils.damp(y, 0.22, 4.5, dt);
        camera.position.z = THREE.MathUtils.lerp(
          isMobile ? 7.9 : 6.4,
          1.35,
          ease,
        );
        if (p >= 0.88) {
          disposed = true;
          onCompleteRef.current();
          return;
        }
      }

      // Safety announce settled if user sits past 3.5s
      if (!settledAnnounced && elapsedTotal > 3.2 && phase !== "exit") {
        settledAnnounced = true;
        setHasSettled(true);
      }

      cardPivot.position.set(0, y, 0);
      cardPivot.rotation.set(rotX, rotY, rotZ);

      // Update dynamic ground contact shadow based on height
      const heightFactor = THREE.MathUtils.clamp((y - hitY) / 5.2, 0, 1);
      const sScale = 1 + heightFactor * 0.65;
      shadowPlane.scale.set(sScale, sScale, 1);
      shadowPlaneMat.opacity = THREE.MathUtils.lerp(0.72, 0.14, heightFactor);

      // Subtle slow particle drift
      particles.rotation.y = elapsedTotal * 0.03;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleSoftwareFrame(renderer, tick, registerTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    renderer.render(scene, camera);
    resumeLoop();

    return () => {
      disposed = true;
      running = false;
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

  return (
    <div
      role="dialog"
      aria-label={`${personalData.brandName} interactive identity card introduction`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#090909] transition-opacity duration-500 ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top minimal chrome */}
      <div className="relative z-20 flex w-full items-center justify-between px-6 py-6 md:px-10">
        <span className="font-[var(--font-display)] text-sm font-semibold tracking-[0.22em] text-[#D6C1A3] whitespace-nowrap">
          {personalData.brandName.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="text-xs font-medium tracking-[0.14em] text-[#929292] transition-colors hover:text-[#F5F3EF] cursor-pointer whitespace-nowrap px-3 py-2"
          aria-label="Skip introduction"
        >
          Skip Intro
        </button>
      </div>

      {/* Three.js stage OR lightweight fallback card */}
      {webglReady && !reducedMotion ? (
        <div
          ref={mountRef}
          onClick={handleEnter}
          data-card-trigger="true"
          role="button"
          tabIndex={0}
          aria-label="Click the 3D identity card to enter the portfolio"
          className="absolute inset-0 z-10 cursor-pointer"
        />
      ) : (
        <div className="relative z-10 flex flex-1 items-center justify-center px-6">
          <button
            type="button"
            onClick={handleEnter}
            data-card-trigger="true"
            className="group relative w-full max-w-[440px] aspect-[1.6/1] rounded-2xl border border-[#D6C1A3]/30 bg-[#141311] p-7 text-left shadow-[0_32px_90px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1 hover:rotate-x-2 hover:rotate-y-3 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-[var(--font-display)] text-xs font-semibold tracking-[0.24em] text-[#D6C1A3]">
                {personalData.brandName.toUpperCase()}
              </span>
              <span className="h-6 w-9 rounded-md border border-[#D58B45]/50 bg-[#D58B45]/25" />
            </div>
            <div className="mt-12 sm:mt-16 border-t border-white/10 pt-5">
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F3EF]">
                {personalData.fullName}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#D58B45]">
                {personalData.tagline}
              </p>
            </div>
          </button>
        </div>
      )}

      {/* Bottom interaction cue */}
      <div className="relative z-20 flex w-full flex-col items-center gap-3 px-6 pb-8 text-center">
        <button
          type="button"
          onClick={handleEnter}
          className={`inline-flex items-center gap-2.5 rounded-full border border-[#D6C1A3]/30 bg-[#141311] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#F5F3EF] transition-all duration-300 hover:border-[#D58B45] hover:text-[#D58B45] cursor-pointer whitespace-nowrap ${
            hasSettled || !webglReady || reducedMotion
              ? "opacity-100 translate-y-0"
              : "opacity-80 translate-y-1"
          }`}
        >
          <Rotate3d className="h-3.5 w-3.5 text-[#D58B45]" aria-hidden="true" />
          <span>Enter Portfolio</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <p className="text-xs text-[#929292]">
          {webglReady && !reducedMotion
            ? "Click the card to rotate and enter"
            : "Select the card to continue"}
        </p>
      </div>
    </div>
  );
}
