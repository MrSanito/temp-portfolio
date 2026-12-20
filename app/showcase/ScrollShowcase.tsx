'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './showcase.module.css';

gsap.registerPlugin(ScrollTrigger);

type LightingMood = 'studio' | 'amber' | 'cyan';

interface MoodConfig {
  keyColor: number;
  keyIntensity: number;
  fillColor: number;
  fillIntensity: number;
  rimColor: number;
  rimIntensity: number;
  glowPrimary: string;
  glowSecondary: string;
  accent: string;
}

const MOODS: Record<LightingMood, MoodConfig> = {
  studio: {
    keyColor: 0xfff5e8,
    keyIntensity: 2.5,
    fillColor: 0xaec8f5,
    fillIntensity: 0.95,
    rimColor: 0xffcb80,
    rimIntensity: 1.9,
    glowPrimary: 'rgba(125, 162, 224, 0.24)',
    glowSecondary: 'rgba(240, 179, 94, 0.14)',
    accent: '#f0b35e',
  },
  amber: {
    keyColor: 0xffc785,
    keyIntensity: 2.7,
    fillColor: 0x6f7aa8,
    fillIntensity: 0.85,
    rimColor: 0xff7b47,
    rimIntensity: 2.3,
    glowPrimary: 'rgba(245, 152, 74, 0.26)',
    glowSecondary: 'rgba(220, 88, 62, 0.16)',
    accent: '#ff9d52',
  },
  cyan: {
    keyColor: 0xdff6ff,
    keyIntensity: 2.4,
    fillColor: 0x6089ff,
    fillIntensity: 1.05,
    rimColor: 0x45f0df,
    rimIntensity: 2.2,
    glowPrimary: 'rgba(69, 210, 224, 0.24)',
    glowSecondary: 'rgba(92, 128, 255, 0.16)',
    accent: '#5ce6d8',
  },
};

// Keyframe choreography (units: meters in normalized 2-unit world space, radians for rotation)
const KEYFRAMES = [
  { xFactor: 0, y: 0, rotX: 0, rotY: 0, scale: 1.0 },
  { xFactor: 1, y: -0.1, rotX: 0, rotY: THREE.MathUtils.degToRad(120), scale: 1.0 },
  {
    xFactor: -1,
    y: 0.1,
    rotX: THREE.MathUtils.degToRad(15),
    rotY: THREE.MathUtils.degToRad(240),
    scale: 1.0,
  },
  { xFactor: 0, y: 0, rotX: 0, rotY: THREE.MathUtils.degToRad(360), scale: 1.15 },
] as const;

const DESKTOP_X_OFFSET = 1.6;
const CAMERA_FOV = 38;
const BASE_CAMERA_Z = 7.4;
const CAMERA_TARGET_Y = -0.22;

const SECTIONS = [
  { id: 'section-1', code: '01', label: 'Hero' },
  { id: 'section-2', code: '02', label: 'Composite Chassis' },
  { id: 'section-3', code: '03', label: 'Thermal Optics' },
  { id: 'section-4', code: '04', label: 'Final Inspection' },
] as const;

function disposeObjectSubtree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        for (const value of Object.values(mat)) {
          if (value && typeof value === 'object' && 'isTexture' in value) {
            (value as THREE.Texture).dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

export default function ScrollShowcase() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const phaseReadoutRef = useRef<HTMLSpanElement | null>(null);
  const poseChipRef = useRef<HTMLDivElement | null>(null);
  const navDotsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const moodTargetRef = useRef<LightingMood>('studio');
  const spinActionRef = useRef<() => void>(() => {});
  const previewMotionRef = useRef(false);
  const rebuildChoreographyRef = useRef<() => void>(() => {});

  const [loadProgress, setLoadProgress] = useState(8);
  const [loadStatus, setLoadStatus] = useState('Loading /models/product.glb…');
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [mood, setMood] = useState<LightingMood>('studio');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [previewMotion, setPreviewMotion] = useState(false);
  const [actionFeedback, setActionFeedback] = useState('');

  useEffect(() => {
    moodTargetRef.current = mood;
    const pageEl = pageRef.current;
    if (!pageEl) return;
    const cfg = MOODS[mood];
    pageEl.style.setProperty('--glow-primary', cfg.glowPrimary);
    pageEl.style.setProperty('--glow-secondary', cfg.glowSecondary);
    pageEl.style.setProperty('--accent', cfg.accent);
  }, [mood]);

  useEffect(() => {
    const canvasHost = canvasHostRef.current;
    const story = storyRef.current;
    const pageEl = pageRef.current;
    if (!canvasHost || !story || !pageEl) return;

    let disposed = false;
    let modelLoaded = false;

    ScrollTrigger.config({ ignoreMobileResize: true });

    // Create a fresh canvas per effect mount so React Strict Mode double-mounts
    // never reuse a disposed WebGL context.
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    canvas.style.background = 'transparent';
    canvasHost.innerHTML = '';
    canvasHost.appendChild(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        premultipliedAlpha: true,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      queueMicrotask(() => {
        if (disposed) return;
        setRuntimeError(`WebGL initialization failed: ${msg}`);
        setLoadError(true);
        setLoadStatus('WebGL unavailable in this browser.');
      });
      return () => {
        disposed = true;
        canvas.remove();
      };
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setRuntimeError('WebGL context was lost. Try refreshing or checking hardware acceleration.');
    };
    const handleContextRestored = () => {
      setRuntimeError(null);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.autoClear = true;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.background = null;

    // Balanced studio lighting: RoomEnvironment IBL + Hemisphere + Key/Fill/Rim directional lights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnvironment, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.9;
    roomEnvironment.dispose();
    pmremGenerator.dispose();

    // Explicitly restore default transparent framebuffer state after PMREM generation
    renderer.setRenderTarget(null);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const hemiLight = new THREE.HemisphereLight(0xdbe8ff, 0x201c1a, 0.55);
    scene.add(hemiLight);

    const initialMood = MOODS[moodTargetRef.current];
    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyIntensity);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(initialMood.fillColor, initialMood.fillIntensity);
    fillLight.position.set(-5.0, 2.0, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(initialMood.rimColor, initialMood.rimIntensity);
    rimLight.position.set(-3.5, 3.8, -5.0);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    const lookTarget = new THREE.Vector3(0, CAMERA_TARGET_Y, 0);
    const fovRad = THREE.MathUtils.degToRad(CAMERA_FOV);
    const tanHalfFov = Math.tan(fovRad / 2);

    const updateResponsiveCamera = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      const aspect = w / h;
      camera.aspect = aspect;

      // Pull camera back on narrow portrait viewports so the 2-unit model (1.15x max) stays framed
      const neededZ = 1.55 / (Math.max(aspect, 0.35) * tanHalfFov);
      const camZ = THREE.MathUtils.clamp(Math.max(BASE_CAMERA_Z, neededZ), BASE_CAMERA_Z, 11);
      lookTarget.y = aspect < 1 ? -0.35 : CAMERA_TARGET_Y;
      camera.position.set(0, lookTarget.y, camZ);
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    const getEffectiveXOffset = () => {
      const halfWidth = camera.position.z * tanHalfFov * camera.aspect;
      // Keep the 2-unit bounding sphere (radius ~1.08–1.15) cleanly inside viewport bounds
      const maxSafeOffset = Math.max(0, halfWidth - 1.15 - 0.18);
      return Math.min(DESKTOP_X_OFFSET, maxSafeOffset);
    };

    updateResponsiveCamera();

    // Hierarchy:
    // scrollGroup -> driven strictly by scroll keyframes (exact [x, y, 0], [rotX, rotY, 0], scale)
    // actionGroup -> additive 360° inspect spin button
    // idleGroup -> subtle breathing hover + desktop pointer parallax (zero under reduced motion)
    const scrollGroup = new THREE.Group();
    const actionGroup = new THREE.Group();
    const idleGroup = new THREE.Group();
    scrollGroup.add(actionGroup);
    actionGroup.add(idleGroup);
    scene.add(scrollGroup);

    // Pose state (single source of truth driven by ScrollTrigger -> damped in frame loop)
    const targetPose = {
      xFactor: KEYFRAMES[0].xFactor as number,
      y: KEYFRAMES[0].y as number,
      rotX: KEYFRAMES[0].rotX as number,
      rotY: KEYFRAMES[0].rotY as number,
      scale: KEYFRAMES[0].scale as number,
    };
    const currentPose = {
      x: 0,
      y: 0,
      rotX: 0,
      rotY: 0,
      scale: 1.0,
    };
    const scrollProgressState = { value: 0 };
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const inspectSpin = { angle: 0, pulse: 0 };
    const tempKeyColor = new THREE.Color();
    const tempFillColor = new THREE.Color();
    const tempRimColor = new THREE.Color();

    let isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mixer: THREE.AnimationMixer | null = null;
    let clipDuration = 0;

    // Interactive "Run 360° Scan" action (crisp, punchy spin)
    spinActionRef.current = () => {
      if (isReducedMotion) {
        setActionFeedback('Motion is locked. Click "Unlock Motion" below first.');
        return;
      }
      gsap.killTweensOf(inspectSpin);
      inspectSpin.angle = 0;
      inspectSpin.pulse = 1;
      setActionFeedback('360° scan active…');
      gsap.to(inspectSpin, {
        angle: Math.PI * 2,
        duration: 1.05,
        ease: 'power3.inOut',
        onComplete: () => {
          inspectSpin.angle = 0;
          actionGroup.rotation.y = 0;
          setActionFeedback('Scan complete — all telemetry nominal.');
        },
      });
      gsap.to(inspectSpin, {
        pulse: 0,
        duration: 1.1,
        ease: 'power2.out',
      });
    };

    const setActiveNavDot = (index: number) => {
      navDotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        if (i === index) {
          dot.classList.add(styles.navDotActive);
        } else {
          dot.classList.remove(styles.navDotActive);
        }
      });
    };

    const lockToHeroPose = () => {
      targetPose.xFactor = KEYFRAMES[0].xFactor;
      targetPose.y = KEYFRAMES[0].y;
      targetPose.rotX = KEYFRAMES[0].rotX;
      targetPose.rotY = KEYFRAMES[0].rotY;
      targetPose.scale = KEYFRAMES[0].scale;

      currentPose.x = 0;
      currentPose.y = 0;
      currentPose.rotX = 0;
      currentPose.rotY = 0;
      currentPose.scale = 1.0;

      gsap.killTweensOf(inspectSpin);
      inspectSpin.angle = 0;
      inspectSpin.pulse = 0;
      actionGroup.rotation.y = 0;
      idleGroup.position.set(0, 0, 0);
      idleGroup.rotation.set(0, 0, 0);

      scrollGroup.position.set(0, 0, 0);
      scrollGroup.rotation.set(0, 0, 0);
      scrollGroup.scale.setScalar(1.0);
    };

    const updateHUD = (progress: number) => {
      const clamped = THREE.MathUtils.clamp(progress, 0, 1);
      const sectionIndex = Math.min(3, Math.round(clamped * 3));
      const pct = Math.round(clamped * 100);
      if (phaseReadoutRef.current) {
        phaseReadoutRef.current.textContent = `${SECTIONS[sectionIndex].code} / 04 · ${String(pct).padStart(2, '0')}%`;
      }
      setActiveNavDot(sectionIndex);

      // Shift backdrop cyclorama glow softly behind the model
      const glowPct = isReducedMotion ? 50 : 50 + currentPose.x * 16;
      pageEl.style.setProperty('--glow-x', `${glowPct.toFixed(1)}%`);

      if (poseChipRef.current) {
        const degY = Math.round(THREE.MathUtils.radToDeg(currentPose.rotY));
        const degX = Math.round(THREE.MathUtils.radToDeg(currentPose.rotX));
        poseChipRef.current.textContent =
          `POS [${currentPose.x.toFixed(2)}, ${currentPose.y.toFixed(2)}, 0] · ROT [${degX}°, ${degY}°] · SCL ${currentPose.scale.toFixed(2)}`;
      }
    };

    // GSAP matchMedia: scrub choreography vs strict reduced-motion Hero lock
    let mm = gsap.matchMedia();
    let activeTimeline: gsap.core.Timeline | null = null;
    let activeReducedTrigger: ScrollTrigger | null = null;

    const killActiveScroll = () => {
      if (activeTimeline) {
        activeTimeline.scrollTrigger?.kill();
        activeTimeline.kill();
        activeTimeline = null;
      }
      if (activeReducedTrigger) {
        activeReducedTrigger.kill();
        activeReducedTrigger = null;
      }
    };

    const buildScrubTimeline = () => {
      killActiveScroll();
      isReducedMotion = false;
      const tl = gsap.timeline({
        // Linear progression with tight scrub so motion starts immediately with zero dead zone
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: story,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressState.value = self.progress;
          },
        },
      });
      activeTimeline = tl;

      // 0 -> 1: Hero [0,0,0] -> Feature 1 [1.6, -0.1, 0], Y=120°
      tl.to(
        targetPose,
        {
          xFactor: KEYFRAMES[1].xFactor,
          y: KEYFRAMES[1].y,
          rotX: KEYFRAMES[1].rotX,
          rotY: KEYFRAMES[1].rotY,
          scale: KEYFRAMES[1].scale,
        },
        0,
      );
      // 1 -> 2: Feature 1 -> Feature 2 [-1.6, 0.1, 0], Y=240°, X=15°
      tl.to(
        targetPose,
        {
          xFactor: KEYFRAMES[2].xFactor,
          y: KEYFRAMES[2].y,
          rotX: KEYFRAMES[2].rotX,
          rotY: KEYFRAMES[2].rotY,
          scale: KEYFRAMES[2].scale,
        },
        1,
      );
      // 2 -> 3: Feature 2 -> CTA [0, 0, 0], Y=360°, X=0°, scale=1.15
      tl.to(
        targetPose,
        {
          xFactor: KEYFRAMES[3].xFactor,
          y: KEYFRAMES[3].y,
          rotX: KEYFRAMES[3].rotX,
          rotY: KEYFRAMES[3].rotY,
          scale: KEYFRAMES[3].scale,
        },
        2,
      );

      // Sync target pose immediately with current scroll progress on toggle
      const maxScroll = Math.max(1, story.scrollHeight - window.innerHeight);
      const currentProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      scrollProgressState.value = currentProgress;
      tl.progress(currentProgress);

      ScrollTrigger.refresh();
    };

    const setupScrollChoreography = () => {
      killActiveScroll();
      mm.revert();
      mm = gsap.matchMedia();

      if (previewMotionRef.current) {
        setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        buildScrubTimeline();
        return;
      }

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        setReducedMotion(false);
        buildScrubTimeline();
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        isReducedMotion = true;
        setReducedMotion(true);
        lockToHeroPose();
        updateHUD(scrollProgressState.value);

        activeReducedTrigger = ScrollTrigger.create({
          trigger: story,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            scrollProgressState.value = self.progress;
            lockToHeroPose();
            updateHUD(self.progress);
          },
        });
      });
    };

    rebuildChoreographyRef.current = setupScrollChoreography;

    // Load /models/product.glb with DRACOLoader support and auto-center/normalize to a 2-unit box
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let loadedModelRoot: THREE.Object3D | null = null;

    gltfLoader.load(
      '/models/product.glb',
      (gltf) => {
        if (disposed) {
          disposeObjectSubtree(gltf.scene);
          return;
        }

        const root = gltf.scene;
        loadedModelRoot = root;

        // Auto-center and normalize scale to fit inside a 2-unit bounding box
        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const normalizeScale = 2.0 / maxDim;

        root.scale.setScalar(normalizeScale);
        root.position.set(
          -center.x * normalizeScale,
          -center.y * normalizeScale,
          -center.z * normalizeScale,
        );

        root.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh && mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of mats) {
              mat.needsUpdate = true;
            }
          }
        });

        idleGroup.add(root);

        // If the asset ever includes glTF animation clips, scrub them paused from scroll progress
        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(root);
          const clip = gltf.animations[0];
          clipDuration = clip.duration;
          const action = mixer.clipAction(clip);
          action.play();
          action.paused = true;
        }

        modelLoaded = true;
        setLoadProgress(100);
        setLoadStatus('Ready');
        setIsLoaded(true);
        setupScrollChoreography();
      },
      (event) => {
        if (disposed) return;
        if (event.total > 0) {
          const pct = Math.min(96, Math.max(10, Math.round((event.loaded / event.total) * 100)));
          setLoadProgress(pct);
          setLoadStatus(`Loading /models/product.glb… ${pct}%`);
        }
      },
      (error) => {
        if (disposed) return;
        console.error('Failed to load /models/product.glb:', error);
        setLoadError(true);
        setLoadStatus('Failed to load /models/product.glb. Verify the file exists in /public/models/.');
      },
    );

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isReducedMotion) return;
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      updateResponsiveCamera();
      ScrollTrigger.refresh();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // Frame loop using THREE.Timer (r186 standard) + exponential damping
    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      // Smoothly interpolate studio lighting moods
      const targetMood = MOODS[moodTargetRef.current];
      tempKeyColor.setHex(targetMood.keyColor);
      tempFillColor.setHex(targetMood.fillColor);
      tempRimColor.setHex(targetMood.rimColor);
      keyLight.color.lerp(tempKeyColor, 1 - Math.exp(-5 * dt));
      fillLight.color.lerp(tempFillColor, 1 - Math.exp(-5 * dt));
      rimLight.color.lerp(tempRimColor, 1 - Math.exp(-5 * dt));
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, targetMood.keyIntensity, 5, dt);
      fillLight.intensity = THREE.MathUtils.damp(fillLight.intensity, targetMood.fillIntensity, 5, dt);
      const boostRim = isReducedMotion ? 0 : inspectSpin.pulse * 2.1;
      rimLight.intensity = THREE.MathUtils.damp(
        rimLight.intensity,
        targetMood.rimIntensity + boostRim,
        6,
        dt,
      );

      if (modelLoaded) {
        if (isReducedMotion) {
          lockToHeroPose();
        } else {
          const effXOffset = getEffectiveXOffset();
          const targetX = targetPose.xFactor * effXOffset;

          // Crisp, responsive damping: kills wheel-notch jitter without sluggish lag
          const lambda = 18;
          currentPose.x = THREE.MathUtils.damp(currentPose.x, targetX, lambda, dt);
          currentPose.y = THREE.MathUtils.damp(currentPose.y, targetPose.y, lambda, dt);
          currentPose.rotX = THREE.MathUtils.damp(currentPose.rotX, targetPose.rotX, lambda, dt);
          currentPose.rotY = THREE.MathUtils.damp(currentPose.rotY, targetPose.rotY, lambda, dt);
          currentPose.scale = THREE.MathUtils.damp(currentPose.scale, targetPose.scale, lambda, dt);

          scrollGroup.position.set(currentPose.x, currentPose.y, 0);
          scrollGroup.rotation.set(currentPose.rotX, currentPose.rotY, 0);
          scrollGroup.scale.setScalar(currentPose.scale);

          actionGroup.rotation.y = inspectSpin.angle;

          // Subtle idle breathing + crisp mouse parallax on child group so keyframes stay exact
          pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 9, dt);
          pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 9, dt);
          idleGroup.position.y = Math.sin(elapsed * 1.8) * 0.024;
          idleGroup.rotation.y = pointer.x * 0.09;
          idleGroup.rotation.x = pointer.y * 0.055;

          if (mixer && clipDuration > 0) {
            mixer.setTime(THREE.MathUtils.clamp(scrollProgressState.value, 0, 1) * clipDuration);
          }
        }

        updateHUD(scrollProgressState.value);
      }

      camera.lookAt(lookTarget);
      renderer.setClearColor(0x000000, 0);
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.setAnimationLoop(null);
      gsap.killTweensOf(inspectSpin);
      killActiveScroll();
      mm.revert();
      if (mixer && loadedModelRoot) {
        mixer.stopAllAction();
        mixer.uncacheRoot(loadedModelRoot);
      }
      dracoLoader.dispose();
      envRT.dispose();
      disposeObjectSubtree(scene);
      timer.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  const togglePreviewMotion = () => {
    const next = !previewMotionRef.current;
    previewMotionRef.current = next;
    setPreviewMotion(next);
    rebuildChoreographyRef.current();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion && !previewMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div
      ref={pageRef}
      className={styles.page}
      style={{ backgroundColor: '#080a0e', color: '#f3f5f8' }}
    >
      {/* Layer 0: Studio backdrop behind transparent WebGL canvas */}
      <div
        className={styles.backdrop}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, #1a2030 0%, #0b0e15 54%, #050609 100%)',
        }}
      >
        <div className={styles.glowPrimary} />
        <div className={styles.glowSecondary} />
        <div className={styles.grid} />
        <div className={styles.vignette} />
        <div className={styles.grain} />
      </div>

      {/* Layer 1: Fixed full-viewport transparent WebGL canvas host (pointer-events: none) */}
      <div
        ref={canvasHostRef}
        className={styles.canvasHost}
        aria-hidden="true"
        style={{ background: 'transparent' }}
      />

      {runtimeError && (
        <div className={styles.runtimeError} role="alert">
          {runtimeError}
        </div>
      )}

      {/* Minimal loading overlay */}
      <div
        className={`${styles.loader} ${isLoaded ? styles.loaderHidden : ''} ${loadError ? styles.loaderError : ''}`}
        role="status"
        aria-live="polite"
      >
        <div className={styles.loaderCard}>
          <span className={styles.loaderKicker}>
            {loadError ? 'ASSET ERROR' : 'INITIALIZING ASSET'}
          </span>
          <span className={styles.loaderTitle}>AEGIS MK-IV</span>
          <div className={styles.loaderTrack}>
            <div className={styles.loaderBar} style={{ width: `${loadProgress}%` }} />
          </div>
          <span className={styles.loaderStatus}>{loadStatus}</span>
        </div>
      </div>

      {/* Fixed UI chrome */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button
            type="button"
            className={styles.brand}
            onClick={() => scrollToSection('section-1')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Scroll to Hero section"
          >
            <span className={styles.brandDot} />
            <span className={styles.brandName}>AEGIS</span>
            <span className={styles.brandTag}>MK-IV</span>
          </button>
          <Link href="/" className={styles.backLink}>
            ← Portfolio
          </Link>
        </div>
        <div className={styles.headerMeta}>
          {reducedMotion && (
            <button
              type="button"
              className={styles.statusBadge}
              onClick={togglePreviewMotion}
              title="Your OS/browser has prefers-reduced-motion enabled, locking the model in its Hero pose by default. Click to toggle motion preview."
            >
              {previewMotion ? 'MOTION PREVIEW · ON' : 'REDUCED MOTION · LOCKED (Preview)'}
            </button>
          )}
          <span ref={phaseReadoutRef} className={styles.phaseReadout}>
            01 / 04 · 00%
          </span>
        </div>
      </header>

      {/* Right-edge interactive section progress dots */}
      <nav className={styles.sectionNav} aria-label="Section navigation">
        {SECTIONS.map((s, idx) => (
          <button
            key={s.id}
            ref={(el) => {
              navDotsRef.current[idx] = el;
            }}
            type="button"
            className={`${styles.navDot} ${idx === 0 ? styles.navDotActive : ''}`}
            onClick={() => scrollToSection(s.id)}
            aria-label={`Jump to Section ${idx + 1}: ${s.label}`}
          >
            {s.code}
          </button>
        ))}
      </nav>

      {/* Interactive lighting mood controls + visible reduced-motion unlock */}
      <aside className={styles.studioControls} aria-label="Studio controls">
        <span className={styles.controlsLabel}>LIGHT</span>
        {(['studio', 'amber', 'cyan'] as const).map((m) => (
          <button
            key={m}
            type="button"
            className={`${styles.moodBtn} ${mood === m ? styles.moodBtnActive : ''}`}
            onClick={() => setMood(m)}
            aria-pressed={mood === m}
          >
            {m[0].toUpperCase() + m.slice(1)}
          </button>
        ))}
        {reducedMotion && (
          <>
            <span className={styles.controlsDivider} aria-hidden="true" />
            <button
              type="button"
              className={`${styles.moodBtn} ${previewMotion ? styles.moodBtnActive : styles.motionUnlockBtn}`}
              onClick={togglePreviewMotion}
              title="Windows/browser prefers-reduced-motion is enabled. Click to toggle live scroll choreography."
            >
              {previewMotion ? 'Motion: ON' : 'Unlock Motion'}
            </button>
          </>
        )}
      </aside>

      {/* Live keyframe telemetry pill */}
      <div ref={poseChipRef} className={styles.poseChip} aria-hidden="true">
        POS [0.00, 0.00, 0] · ROT [0°, 0°] · SCL 1.00
      </div>

      {/* Layer 2: 4 full-height (100vh) HTML content sections */}
      <main ref={storyRef} id="story" className={styles.story}>
        {/* Section 1: Hero (text centered/bottom; pose [0, 0, 0], rot [0, 0, 0], scale 1.0) */}
        <section id="section-1" className={`${styles.section} ${styles.sectionHero}`}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>01 / ORBITAL SHELL</p>
            <h1 className={styles.displayTitle}>AEGIS MK-IV</h1>
            <p className={styles.heroSubtitle}>
              Battle-proven telemetry helmet built for high-altitude reconnaissance and low-orbit survival.
            </p>
            <div className={styles.scrollCue} aria-hidden="true">
              <span className={styles.scrollCueLine} />
              <span>SCROLL TO ROTATE</span>
            </div>
          </div>
        </section>

        {/* Section 2: Feature 1 (text left; pose [1.6, -0.1, 0], rot Y=120°) */}
        <section id="section-2" className={`${styles.section} ${styles.sectionLeft}`}>
          <div className={styles.panel}>
            <p className={styles.eyebrow}>02 / COMPOSITE CHASSIS</p>
            <h2 className={styles.sectionTitle}>Weathered for extreme reentry</h2>
            <p className={styles.sectionBody}>
              Multi-layer sintered alloy plates absorb kinetic shear and thermal spikes while keeping the shell balanced during rapid pitch shifts.
            </p>
            <dl className={styles.specList}>
              <div className={styles.specRow}>
                <dt>SHELL MASS</dt>
                <dd>1.18 kg</dd>
              </div>
              <div className={styles.specRow}>
                <dt>OUTER MATRIX</dt>
                <dd>Ti-6Al-4V</dd>
              </div>
              <div className={styles.specRow}>
                <dt>YAW SWEEP</dt>
                <dd>120° INSPECT</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Section 3: Feature 2 (text right; pose [-1.6, 0.1, 0], rot Y=240°, X=15°) */}
        <section id="section-3" className={`${styles.section} ${styles.sectionRight}`}>
          <div className={styles.panel}>
            <p className={styles.eyebrow}>03 / THERMAL OPTICS</p>
            <h2 className={styles.sectionTitle}>Gold vapor visor &amp; side arrays</h2>
            <p className={styles.sectionBody}>
              Tilted fifteen degrees into view, the curved reflective shield blocks solar glare and routes telemetry from dual rear sensor pods directly into the frame.
            </p>
            <dl className={styles.specList}>
              <div className={styles.specRow}>
                <dt>SOLAR REJECTION</dt>
                <dd>99.4% UV/IR</dd>
              </div>
              <div className={styles.specRow}>
                <dt>PITCH TILT</dt>
                <dd>+15° X-AXIS</dd>
              </div>
              <div className={styles.specRow}>
                <dt>YAW ANGLE</dt>
                <dd>240° REAR</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Section 4: CTA (text centered; pose [0, 0, 0], rot Y=360°, scale 1.15) */}
        <section id="section-4" className={`${styles.section} ${styles.sectionCta}`}>
          <div className={styles.ctaHeader}>
            <p className={styles.eyebrow}>04 / FINAL INSPECTION</p>
            <h2 className={`${styles.displayTitle} ${styles.displayTitleCta}`}>
              Full 360° clearance
            </h2>
          </div>
          <div className={styles.ctaFooter}>
            <p className={styles.ctaCopy}>
              Centered at 1.15× scale after a complete orbital rotation. Trigger a live inspection spin or jump back to the hero pose.
            </p>
            <div className={styles.ctaActions}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => spinActionRef.current()}
              >
                Run 360° Scan
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnGhost}`}
                onClick={() => scrollToSection('section-1')}
              >
                Back to Hero
              </button>
            </div>
            <p className={styles.actionFeedback} role="status" aria-live="polite">
              {actionFeedback}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
