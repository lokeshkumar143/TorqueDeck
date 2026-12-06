import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BikeHeroPage } from './components/BikeHeroPage';
import { BrandShelfPage } from './components/BrandShelfPage';
import { BikeModel } from './data/brandModels';
import {
  BRANDS,
  SHEET_H,
  SHEET_W,
  buildCompositeSheet,
  buildExtraPoster,
  loadAllBrandLogos,
} from './brands';

interface GarageItem {
  brandIdx: number;
  engine: string;
  qty: number;
}

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

const SMALL_QUERY =
  '(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)';

export default function App() {
  const galleryRef = useRef<HTMLElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const guiRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const enterLinkRef = useRef<HTMLButtonElement>(null);
  const drawerItemsRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<'gallery' | 'list' | 'page'>('gallery');
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [overPrint, setOverPrint] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [selectedBrandIdx, setSelectedBrandIdx] = useState(0);
  const [selectedModelIdx, setSelectedModelIdx] = useState(6);
  const [selectedModel, setSelectedModel] = useState<BikeModel | null>(null);
  const [showHero, setShowHero] = useState(false);
  const returnModeRef = useRef<'gallery' | 'list'>('gallery');
  const [brandLogos, setBrandLogos] = useState<(HTMLImageElement | null)[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [garage, setGarage] = useState<GarageItem[]>([]);

  const [sheetData, setSheetData] = useState(() => buildCompositeSheet());
  const [extraUrls, setExtraUrls] = useState(() =>
    [9, 10, 11].map((i) => buildExtraPoster(BRANDS[i]))
  );

  useEffect(() => {
    let alive = true;
    loadAllBrandLogos(`${import.meta.env.BASE_URL}logos/`).then((logos) => {
      if (!alive) return;
      setBrandLogos(logos);
      setSheetData(buildCompositeSheet(logos));
      setExtraUrls([9, 10, 11].map((i) => buildExtraPoster(BRANDS[i], logos[i])));
    });
    return () => {
      alive = false;
    };
  }, []);

  const printMaterialsRef = useRef<{ mats: THREE.MeshBasicMaterial[]; maxAniso: number } | null>(null);

  useEffect(() => {
    const ref = printMaterialsRef.current;
    if (!ref) return;
    const baseTex = new THREE.CanvasTexture(sheetData.canvas);
    baseTex.colorSpace = THREE.SRGBColorSpace;
    baseTex.needsUpdate = true;
    BRANDS.slice(0, 9).forEach((b, i) => {
      const t = baseTex.clone();
      t.needsUpdate = true;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = ref.maxAniso;
      t.repeat.set(b.crop.w / SHEET_W, b.crop.h / SHEET_H);
      t.offset.set(b.crop.x / SHEET_W, 1 - (b.crop.y + b.crop.h) / SHEET_H);
      ref.mats[i].map?.dispose();
      ref.mats[i].map = t;
      ref.mats[i].needsUpdate = true;
    });
  }, [sheetData]);

  const actionsRef = useRef<{
    snapStep: (dir: number) => void;
    returnToGallery: () => void;
    openBrandPage: (brandIdx: number, sourceRect?: DOMRect) => void;
  } | null>(null);

  const modeRef = useRef(mode);
  modeRef.current = mode;

  const formatPrice = (inr: number) => {
    if (currency === 'INR') return `₹ ${inr.toLocaleString('en-IN')}`;
    return `$ ${Math.round(inr / 84).toLocaleString('en-US')}`;
  };

  const getCropStyle = (brandIdx: number, width: number, height: number): React.CSSProperties => {
    if (brandIdx >= 9) {
      return {
        backgroundImage: `url("${extraUrls[brandIdx - 9]}")`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    }
    const { x, y, w, h } = BRANDS[brandIdx].crop;
    if (!width || !height) return {};
    const sx = width / w;
    const sy = height / h;
    return {
      backgroundImage: `url("${sheetData.dataUrl}")`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: `${(SHEET_W * sx).toFixed(2)}px ${(SHEET_H * sy).toFixed(2)}px`,
      backgroundPosition: `${(-x * sx).toFixed(2)}px ${(-y * sy).toFixed(2)}px`,
    };
  };

  useEffect(() => {
    const applyAllCrops = () => {
      document.querySelectorAll<HTMLElement>('[data-brand-crop]').forEach((el) => {
        const idx = Number(el.dataset.brandCrop);
        const rect = el.getBoundingClientRect();
        const W = rect.width || el.clientWidth;
        const H = rect.height || el.clientHeight;
        if (!W || !H) return;
        const style = getCropStyle(idx, W, H);
        Object.assign(el.style, style);
      });
    };
    const raf = requestAnimationFrame(applyAllCrops);
    window.addEventListener('resize', applyAllCrops);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', applyAllCrops);
    };
  });

  useEffect(() => {
    const galleryEl = galleryRef.current;
    const veilEl = veilRef.current;
    const pillEl = pillRef.current;
    const headlineEl = headlineRef.current;
    const enterLinkEl = enterLinkRef.current;
    if (!galleryEl || !veilEl || !pillEl || !headlineEl || !enterLinkEl) return;

    const smallMQ = window.matchMedia(SMALL_QUERY);
    const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isSmall = smallMQ.matches;
    let isReduced = reducedMQ.matches;

    const positionEnterLink = () => {
      if (isSmall || window.innerHeight <= 500) {
        enterLinkEl.style.left = '';
        return;
      }
      const hRect = headlineEl.getBoundingClientRect();
      const rowRect = headlineEl.parentElement!.getBoundingClientRect();
      const u = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
      enterLinkEl.style.left = `${(hRect.right - rowRect.left + 26 * u).toFixed(1)}px`;
    };

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    galleryEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#26232C');
    scene.fog = new THREE.Fog('#26232C', 10, 46);

    const camera = new THREE.PerspectiveCamera(
      window.innerWidth >= window.innerHeight ? 56 : 70,
      window.innerWidth / window.innerHeight,
      0.05,
      100
    );

    scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55));
    scene.add(new THREE.AmbientLight(0xfff6e6, 0.55));

    const R = 18;
    const RIN = 12.2;
    const H = 6.2;
    const PW = 1.36;
    const PH = (1.36 * 763) / 567;
    const PY = 1.95;

    const makeGradTex = (stops: [number, string][]) => {
      const c = document.createElement('canvas');
      c.width = 4;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      for (const [pos, col] of stops) g.addColorStop(pos, col);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 4, 256);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeGradTex([[0, '#1C1A21'], [0.2, '#2A2730'], [0.6, '#2A2730'], [0.86, '#25222B'], [1, '#18161C']]),
        side: THREE.BackSide,
      })
    );
    outerWall.position.y = 3.1;
    scene.add(outerWall);

    const innerPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeGradTex([[0, '#1E1C23'], [0.3, '#2E2B35'], [0.8, '#2A2730'], [1, '#1A181F']]),
        side: THREE.FrontSide,
      })
    );
    innerPillar.position.y = 3.1;
    scene.add(innerPillar);

    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 1024;
    floorCanvas.height = 1024;
    {
      const ctx = floorCanvas.getContext('2d')!;
      const g = ctx.createRadialGradient(512, 512, (512 * RIN) / R, 512, 512, 512);
      g.addColorStop(0, '#16141A');
      g.addColorStop(0.55, '#1F1D24');
      g.addColorStop(1, '#18161C');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 1024);
    }
    const floorTex = new THREE.CanvasTexture(floorCanvas);
    floorTex.colorSpace = THREE.SRGBColorSpace;
    const floorMesh = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ map: floorTex })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    scene.add(floorMesh);

    const ceilingMesh = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ color: '#211E26', side: THREE.BackSide })
    );
    ceilingMesh.rotation.x = -Math.PI / 2;
    ceilingMesh.position.y = H;
    scene.add(ceilingMesh);

    const makeLightGlowTex = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 512;
      const ctx = c.getContext('2d')!;
      ctx.save();
      ctx.translate(128, 186);
      ctx.scale(1, 1.3);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
      g.addColorStop(0, 'rgba(255,196,120,0.95)');
      g.addColorStop(0.32, 'rgba(255,196,120,0.59)');
      g.addColorStop(0.66, 'rgba(255,196,120,0.19)');
      g.addColorStop(1, 'rgba(255,196,120,0)');
      ctx.fillStyle = g;
      ctx.fillRect(-128, -200, 256, 400);
      ctx.restore();

      ctx.globalCompositeOperation = 'destination-in';
      const mask = ctx.createLinearGradient(0, 0, 0, 512);
      mask.addColorStop(0, 'rgba(255,255,255,1)');
      mask.addColorStop(0.4, 'rgba(255,255,255,1)');
      mask.addColorStop(0.7, 'rgba(255,255,255,0.16)');
      mask.addColorStop(0.9, 'rgba(255,255,255,0)');
      mask.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, 256, 512);

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    const makeShadowTex = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      const g = ctx.createRadialGradient(128, 128, 32, 128, 128, 128);
      g.addColorStop(0, 'rgba(0,0,0,0.5)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    };

    const glowTex = makeLightGlowTex();
    const shadowTex = makeShadowTex();

    const makeBentGlowGeo = (rr: number, sign: number) => {
      const geo = new THREE.PlaneGeometry(1.75 * PW, 1.6 * PH, 32, 1);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = sign * (rr - Math.sqrt(Math.max(0, rr * rr - x * x)));
        pos.setZ(i, z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const glowGeoOuter = makeBentGlowGeo(17.98, 1);
    const glowGeoInner = makeBentGlowGeo(12.22, -1);
    const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
    const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
    const printGeo = new THREE.PlaneGeometry(PW, PH);
    const labelGeo = new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640);

    const frameMat = new THREE.MeshBasicMaterial({ color: '#B8893E' });
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    const glowMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: true });

    const labelTextures = BRANDS.slice(0, 9).map(() => {
      const c = document.createElement('canvas');
      c.width = 640;
      c.height = 260;
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return { c, tex };
    });

    const drawLabelTextures = () => {
      BRANDS.slice(0, 9).forEach((b, i) => {
        const { c, tex } = labelTextures[i];
        const ctx = c.getContext('2d')!;
        ctx.clearRect(0, 0, 640, 260);
        ctx.fillStyle = '#F2ECE2';
        ctx.font = '500 58px "Newsreader", Georgia, serif';
        ctx.fillText(b.brand, 30, 82);
        ctx.font = 'italic 400 54px "Newsreader", Georgia, serif';
        ctx.fillText(b.flagship.split('&')[0].trim(), 30, 150);
        ctx.globalAlpha = 0.7;
        ctx.font = '400 30px "DM Mono", ui-monospace, monospace';
        ctx.fillText(`EST. ${b.est} · INDIA SPEC`, 30, 215);
        ctx.globalAlpha = 1;
        tex.needsUpdate = true;
      });
    };

    const printMeshes: THREE.Mesh[] = [];
    const printMaterials = BRANDS.slice(0, 9).map(
      () => new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    const baseTex = new THREE.CanvasTexture(sheetData.canvas);
    baseTex.colorSpace = THREE.SRGBColorSpace;
    baseTex.needsUpdate = true;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    printMaterialsRef.current = { mats: printMaterials, maxAniso };

    BRANDS.slice(0, 9).forEach((b, i) => {
      const t = baseTex.clone();
      t.needsUpdate = true;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      t.repeat.set(b.crop.w / SHEET_W, b.crop.h / SHEET_H);
      t.offset.set(b.crop.x / SHEET_W, 1 - (b.crop.y + b.crop.h) / SHEET_H);
      printMaterials[i].map = t;
      printMaterials[i].needsUpdate = true;
    });

    const addPrintGroup = (angle: number, radius: number, isOuter: boolean, printIdx: number) => {
      const grp = new THREE.Group();
      const x = radius * Math.cos(angle);
      const z = radius * Math.sin(angle);
      grp.position.set(x, 0, z);
      if (isOuter) grp.lookAt(0, 0, 0);
      else grp.lookAt(2 * x, 0, 2 * z);

      const glow = new THREE.Mesh(isOuter ? glowGeoOuter : glowGeoInner, glowMat);
      glow.position.set(0, PY + 0.276 * PH, 0.005);
      grp.add(glow);

      const shadow = new THREE.Mesh(shadowGeo, shadowMat);
      shadow.position.set(0.05, PY - 0.06, 0.01);
      grp.add(shadow);

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(0, PY, 0.045);
      grp.add(frame);

      const printPlane = new THREE.Mesh(printGeo, printMaterials[printIdx]);
      printPlane.position.set(0, PY, 0.077);
      printPlane.userData = { printIdx, angle, isOuter };
      grp.add(printPlane);
      printMeshes.push(printPlane);

      const label = new THREE.Mesh(
        labelGeo,
        new THREE.MeshBasicMaterial({ map: labelTextures[printIdx].tex, transparent: true, depthWrite: false })
      );
      label.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
      grp.add(label);

      scene.add(grp);
    };

    for (let s = 0; s < 36; s++) addPrintGroup((s * 2 * Math.PI) / 36, 17.98, true, s % 9);
    for (let k = 0; k < 24; k++) addPrintGroup(((k + 0.5) * 2 * Math.PI) / 24, 12.22, false, (k + 4) % 9);

    const STEP = (2 * Math.PI) / 36;
    const getWalkOffset = () => (isSmall && window.innerHeight > window.innerWidth ? 0.14 + 0.9 * STEP : 0.14);
    const getWalkPose = (th: number): Pose =>
      isSmall && window.innerHeight > window.innerWidth
        ? { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
        : { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };

    const getFocusPose = (th: number, isOuter: boolean): Pose =>
      isSmall && window.innerHeight > window.innerWidth
        ? {
            th,
            r: isOuter ? 18 - 5.2 : 12.2 + 5.2,
            yaw: isOuter ? Math.PI / 2 : -Math.PI / 2,
            y: PY - 1.05,
            pitch: 0,
          }
        : {
            th,
            r: isOuter ? 18 - 4.26 : 12.2 + 4.26,
            yaw: isOuter ? Math.PI / 2 : -Math.PI / 2,
            y: PY - 0.52,
            pitch: 0,
          };

    let D = getWalkOffset();
    let targetTh = D;
    let pose = getWalkPose(D);
    let introAnim: { start: number; dur: number; from: Pose; to: Pose } | null = null;
    let glideAnim: { start: number; dur: number; from: Pose; to: Pose } | null = null;
    let focusedMesh: THREE.Mesh | null = null;
    let lastBrandIdx = 0;

    const applyCameraPose = (p: Pose) => {
      const px = p.r * Math.cos(p.th);
      const pz = p.r * Math.sin(p.th);
      camera.position.set(px, p.y, pz);
      const tx = Math.sin(p.th);
      const tz = -Math.cos(p.th);
      const nx = Math.cos(p.th);
      const nz = Math.sin(p.th);
      const dx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx;
      const dz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
      camera.lookAt(px + dx, p.y + p.pitch, pz + dz);
    };

    const shortestAngle = (target: number, ref: number) => {
      let a = target;
      while (a - ref > Math.PI) a -= Math.PI * 2;
      while (a - ref < -Math.PI) a += Math.PI * 2;
      return a;
    };

    const startGlide = (fromPose: Pose, toPose: Pose, durationMs: number) => {
      if (isReduced || durationMs <= 0) {
        pose = { ...toPose };
        targetTh = toPose.th;
        glideAnim = null;
        return;
      }
      glideAnim = { start: performance.now(), dur: durationMs, from: { ...fromPose }, to: { ...toPose } };
    };

    const getProjectedRect = (mesh: THREE.Mesh) => {
      mesh.updateMatrixWorld();
      const hw = PW / 2;
      const hh = PH / 2;
      const corners = [
        new THREE.Vector3(-hw, -hh, 0),
        new THREE.Vector3(hw, -hh, 0),
        new THREE.Vector3(-hw, hh, 0),
        new THREE.Vector3(hw, hh, 0),
      ];
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const c of corners) {
        c.applyMatrix4(mesh.matrixWorld).project(camera);
        const sx = (c.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-c.y * 0.5 + 0.5) * window.innerHeight;
        if (sx < minX) minX = sx;
        if (sy < minY) minY = sy;
        if (sx > maxX) maxX = sx;
        if (sy > maxY) maxY = sy;
      }
      return new DOMRect(minX, minY, maxX - minX, maxY - minY);
    };

    const focusPrint = (mesh: THREE.Mesh) => {
      focusedMesh = mesh;
      lastBrandIdx = mesh.userData.printIdx;
      setFocused(true);
      const toTh = shortestAngle(mesh.userData.angle, pose.th);
      startGlide(pose, getFocusPose(toTh, mesh.userData.isOuter), 950);
      if (isSmall) {
        const rect = getProjectedRect(mesh);
        pillEl.style.left = `${(rect.left + rect.width * 0.5).toFixed(1)}px`;
        pillEl.style.top = `${(rect.top + rect.height * 0.55).toFixed(1)}px`;
        pillEl.classList.add('show');
      }
    };

    const stepBack = () => {
      if (!focusedMesh) return;
      focusedMesh = null;
      setFocused(false);
      pillEl.classList.remove('show');
      const walkTh = pose.th + D;
      targetTh = walkTh;
      startGlide(pose, getWalkPose(walkTh), 950);
    };

    const openBrandPage = (brandIdx: number, _sourceRect?: DOMRect) => {
      lastBrandIdx = brandIdx;
      returnModeRef.current = modeRef.current === 'list' ? 'list' : 'gallery';
      setSelectedBrandIdx(brandIdx);
      setSelectedModelIdx(6);
      setShowHero(false);
      setMode('page');
      pillEl.classList.remove('show');
    };

    const snapStep = (dir: number) => {
      if (focusedMesh) {
        stepBack();
        return;
      }
      targetTh = (Math.round((targetTh - D) / STEP) - dir) * STEP + D;
      if (isReduced) pose.th = targetTh;
    };

    const returnToGallery = () => {
      setShowHero(false);
      if (returnModeRef.current === 'list') {
        returnModeRef.current = 'gallery';
        setMode('list');
        return;
      }
      setMode('gallery');
      if (lastBrandIdx >= 9) {
        focusedMesh = null;
        setFocused(false);
        return;
      }
      const corridorIdx = lastBrandIdx % 9;
      let bestAngle = (corridorIdx * 2 * Math.PI) / 36;
      let bestDist = Infinity;
      for (let s = corridorIdx; s < 36; s += 9) {
        const a = shortestAngle((s * 2 * Math.PI) / 36, pose.th);
        const d = Math.abs(a - pose.th);
        if (d < bestDist) {
          bestDist = d;
          bestAngle = a;
        }
      }
      const mesh =
        printMeshes.find(
          (m) =>
            m.userData.isOuter &&
            m.userData.printIdx === corridorIdx &&
            Math.abs(shortestAngle(m.userData.angle, bestAngle) - bestAngle) < 0.01
        ) || printMeshes[corridorIdx];
      if (mesh) focusPrint(mesh);
    };

    actionsRef.current = { snapStep, returnToGallery, openBrandPage };

    const onWheel = (e: WheelEvent) => {
      if (modeRef.current !== 'gallery') return;
      e.preventDefault();
      if (focusedMesh) {
        stepBack();
        return;
      }
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      targetTh += -dy * 0.0016;
      if (isReduced) pose.th = targetTh;
    };
    galleryEl.addEventListener('wheel', onWheel, { passive: false });

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const drag = { down: false, active: false, id: null as number | null, sx: 0, sy: 0, startTh: 0 };

    const onPointerDown = (e: PointerEvent) => {
      if (modeRef.current !== 'gallery' || e.button !== 0) return;
      drag.down = true;
      drag.active = false;
      drag.id = e.pointerId;
      drag.sx = e.clientX;
      drag.sy = e.clientY;
      drag.startTh = targetTh;
      galleryEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (drag.down && e.pointerId === drag.id) {
        const dx = e.clientX - drag.sx;
        const dy = e.clientY - drag.sy;
        if (!drag.active && Math.hypot(dx, dy) > 6) {
          drag.active = true;
          setDragging(true);
          if (focusedMesh) stepBack();
        }
        if (drag.active && !focusedMesh) {
          const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
          targetTh = drag.startTh + delta * (isSmall ? 0.0042 : 0.0022);
          if (isReduced) pose.th = targetTh;
        }
        return;
      }

      if (modeRef.current === 'gallery') {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(printMeshes, false);
        const hit = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
        setOverPrint(Boolean(hit));
        if (!isSmall && focusedMesh && hit === focusedMesh) {
          pillEl.style.left = `${e.clientX}px`;
          pillEl.style.top = `${e.clientY}px`;
          pillEl.classList.add('show');
        } else if (!isSmall) {
          pillEl.classList.remove('show');
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      const wasDrag = drag.active;
      drag.down = false;
      drag.active = false;
      setDragging(false);
      if (wasDrag) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(printMeshes, false);
      const hit = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;

      if (focusedMesh) {
        if (hit === focusedMesh) {
          openBrandPage(focusedMesh.userData.printIdx, getProjectedRect(focusedMesh));
        } else if (hit) {
          focusPrint(hit);
        } else {
          stepBack();
        }
      } else if (hit) {
        focusPrint(hit);
      }
    };

    galleryEl.addEventListener('pointerdown', onPointerDown);
    galleryEl.addEventListener('pointermove', onPointerMove);
    galleryEl.addEventListener('pointerup', onPointerUp);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        if (focusedMesh && modeRef.current === 'gallery') stepBack();
      } else if (modeRef.current === 'gallery') {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') snapStep(1);
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') snapStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const onResize = () => {
      isSmall = smallMQ.matches;
      D = getWalkOffset();
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = window.innerWidth >= window.innerHeight ? 56 : 70;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      positionEnterLink();
    };
    window.addEventListener('resize', onResize);

    const onReducedChange = (e: MediaQueryListEvent) => {
      isReduced = e.matches;
    };
    reducedMQ.addEventListener('change', onReducedChange);

    let introStarted = false;
    const startIntro = () => {
      if (introStarted) return;
      introStarted = true;
      positionEnterLink();
      if (isReduced) {
        veilEl.style.display = 'none';
        return;
      }
      veilEl.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 900,
        easing: 'ease-out',
        fill: 'forwards',
      }).onfinish = () => {
        veilEl.style.display = 'none';
      };

      const walk = getWalkPose(D);
      pose = { ...walk, th: walk.th + 0.16, r: walk.r - 0.35 };
      introAnim = { start: performance.now(), dur: 1400, from: { ...pose }, to: walk };

      const masks = document.querySelectorAll('.gui .mask > span');
      const navItems = document.querySelectorAll('.nav > a, .nav-links > *, .nav-right > *');
      let idx = 0;
      masks.forEach((el) => {
        el.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }], {
          duration: 1000,
          delay: 250 + idx * 60,
          easing: 'cubic-bezier(.2,.7,.2,1)',
          fill: 'backwards',
        });
        idx++;
      });
      navItems.forEach((el) => {
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 1000,
          delay: 250 + idx * 60,
          easing: 'cubic-bezier(.2,.7,.2,1)',
          fill: 'backwards',
        });
        idx++;
      });
    };

    document.fonts.ready.then(() => {
      drawLabelTextures();
      positionEnterLink();
      startIntro();
    });
    const failsafe = window.setTimeout(startIntro, 4000);

    let rafId = 0;
    let lastTime = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (modeRef.current === 'page') {
        lastTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (introAnim) {
        const t = Math.min(1, (now - introAnim.start) / introAnim.dur);
        const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        pose.th = introAnim.from.th + (introAnim.to.th - introAnim.from.th) * e;
        pose.r = introAnim.from.r + (introAnim.to.r - introAnim.from.r) * e;
        if (t >= 1) introAnim = null;
      } else if (glideAnim) {
        const t = Math.min(1, (now - glideAnim.start) / glideAnim.dur);
        const eTh = 1 - Math.pow(1 - t, 4);
        const eYaw = 1 - Math.pow(1 - t, 2);
        const eCubic = 1 - Math.pow(1 - t, 3);
        pose.th = glideAnim.from.th + (glideAnim.to.th - glideAnim.from.th) * eTh;
        pose.yaw = glideAnim.from.yaw + (glideAnim.to.yaw - glideAnim.from.yaw) * eYaw;
        pose.r = glideAnim.from.r + (glideAnim.to.r - glideAnim.from.r) * eCubic;
        pose.y = glideAnim.from.y + (glideAnim.to.y - glideAnim.from.y) * eCubic;
        pose.pitch = glideAnim.from.pitch + (glideAnim.to.pitch - glideAnim.from.pitch) * eCubic;
        if (t >= 1) glideAnim = null;
      } else if (!focusedMesh) {
        const alpha = isReduced ? 1 : 1 - Math.exp(-dt / 0.36);
        pose.th += (targetTh - pose.th) * alpha;
      }

      applyCameraPose(pose);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(failsafe);
      galleryEl.removeEventListener('wheel', onWheel);
      galleryEl.removeEventListener('pointerdown', onPointerDown);
      galleryEl.removeEventListener('pointermove', onPointerMove);
      galleryEl.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      reducedMQ.removeEventListener('change', onReducedChange);
      renderer.dispose();
      if (renderer.domElement.parentNode === galleryEl) {
        galleryEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  const totalGarageQty = garage.reduce((s, x) => s + x.qty, 0);
  const subtotalInr = garage.reduce((s, x) => s + BRANDS[x.brandIdx].priceInr * x.qty, 0);

  return (
    <>
      <header className={`nav${mode !== 'gallery' ? ' solid' : ''}`} id="nav">
        <a
          href="#gallery"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            actionsRef.current?.returnToGallery();
          }}
        >
          <span>TorqueDeck</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <button type="button" onClick={() => actionsRef.current?.returnToGallery()}>
            <span>Showroom</span>
          </button>
          <button type="button" onClick={() => setMode('list')}>
            <span>All Brands</span>
          </button>
          <a href="#specs"><span>Specs</span></a>
          <a href="#dealers"><span>Dealers</span></a>
          <a href="#help"><span>Help</span></a>
        </nav>
        <div className="nav-right">
          <div className="search-pill" role="search">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <circle cx={7} cy={7} r={4.8} />
              <path d="m10.8 10.8 3.2 3.2" />
            </svg>
            <span>Search brand…</span>
            <kbd>⌘K</kbd>
          </div>
          <button
            type="button"
            className="currency-pill"
            aria-label="Toggle currency"
            onClick={() => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR'))}
          >
            <span>{currency === 'INR' ? 'INR ₹' : 'USD $'}</span>
            <svg width={8} height={6} viewBox="0 0 8 6" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
              <path d="M1 1.5 4 4.5 7 1.5" />
            </svg>
          </button>
          <button type="button" className="nav-icon nav-account" aria-label="Rider profile">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <circle cx={10} cy={6.5} r={3.2} />
              <path d="M4 17c.5-3.2 2.8-5 6-5s5.5 1.8 6 5" />
            </svg>
          </button>
          <button type="button" className="nav-icon nav-heart" aria-label="Wishlist">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M10 17s-6.5-4.2-6.5-8.5A3.8 3.8 0 0 1 10 5.8a3.8 3.8 0 0 1 6.5 2.7C16.5 12.8 10 17 10 17z" />
            </svg>
          </button>
          <button type="button" className="nav-icon nav-bag" aria-label="Your garage" onClick={() => setDrawerOpen(true)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M4.5 7h11l1 10.5h-13L4.5 7z" />
              <path d="M7.5 7V5.2a2.5 2.5 0 0 1 5 0V7" />
            </svg>
            <span className={`bag-badge${totalGarageQty > 0 ? ' show' : ''}`}>{totalGarageQty}</span>
          </button>
        </div>
      </header>

      <main
        ref={galleryRef}
        id="gallery"
        className={`${dragging ? 'dragging ' : ''}${overPrint ? 'over-print' : ''}`}
        aria-label="3D TorqueDeck India Showroom"
      >
        <div ref={veilRef} id="veil" />
      </main>

      <div ref={guiRef} className={`gui${mode !== 'gallery' ? ' hidden' : ''}`}>
        <div className="arrows">
          <button type="button" className="arrow-btn" aria-label="Previous brand" onClick={() => actionsRef.current?.snapStep(-1)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M16 10H4M9 5l-5 5 5 5" />
            </svg>
          </button>
          <button type="button" className="arrow-btn" aria-label="Next brand" onClick={() => actionsRef.current?.snapStep(1)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </button>
        </div>

        <p className="hint">
          <span className="mask hint-line">
            <span>{focused ? 'Click the brand to open specs' : 'Scroll or drag to walk round'}</span>
          </span>
          <span className="mask hint-line">
            <span>{focused ? 'Esc or click away to step back' : 'Click a bike brand to look closer'}</span>
          </span>
        </p>

        <div className="view-toggle" role="tablist" aria-label="View mode">
          <button
            type="button"
            className={`toggle-btn${mode === 'gallery' ? ' active' : ''}`}
            role="tab"
            aria-selected={mode === 'gallery'}
            onClick={() => actionsRef.current?.returnToGallery()}
          >
            SHOWROOM
          </button>
          <button
            type="button"
            className={`toggle-btn${mode === 'list' ? ' active' : ''}`}
            role="tab"
            aria-selected={mode === 'list'}
            onClick={() => setMode('list')}
          >
            ALL BRANDS
          </button>
        </div>

        <div className="caption">
          <p className="kicker">
            <span className="mask"><span>YOU ARE WALKING PAST</span></span>
          </p>
          <div className="headline-row">
            <h1 ref={headlineRef} className="headline">
              <span className="mask"><span>INDIAN BIKES</span></span>
            </h1>
            <button ref={enterLinkRef} type="button" className="enter-link" onClick={() => setMode('list')}>
              <span className="mask"><span>EXPLORE ALL BRANDS →</span></span>
            </button>
          </div>
        </div>
      </div>

      <div ref={pillRef} id="pill" aria-hidden="true">OPEN THE BRAND</div>

      {mode === 'page' && !showHero && (
        <BrandShelfPage
          brand={BRANDS[selectedBrandIdx]}
          logoImg={brandLogos[selectedBrandIdx] ?? null}
          initialModelIdx={selectedModelIdx}
          onBack={() => actionsRef.current?.returnToGallery()}
          onOpenHero={(model, modelIdx) => {
            setSelectedModelIdx(modelIdx);
            setSelectedModel(model);
            setShowHero(true);
          }}
        />
      )}

      {mode === 'page' && showHero && selectedModel && (
        <BikeHeroPage
          brand={BRANDS[selectedBrandIdx]}
          model={selectedModel}
          onBack={() => setShowHero(false)}
        />
      )}

      <section id="list" className={mode === 'list' ? 'open' : ''} aria-label="Motorcycle brands in India">
        <h2 className="list-title">MOTORCYCLE BRANDS IN INDIA — ALL 12 MARQUES</h2>
        <div className="list-grid">
          {BRANDS.map((b) => (
            <button
              key={b.i}
              type="button"
              className="card"
              onClick={(e) => {
                const r = e.currentTarget.querySelector('.card-img')?.getBoundingClientRect();
                actionsRef.current?.openBrandPage(b.i, r);
              }}
            >
              <div className="card-img" data-brand-crop={b.i} />
              <p className="card-title">{b.brand}</p>
              <p className="card-artist">{b.flagship}</p>
              <p className="card-price">{formatPrice(b.priceInr)}</p>
            </button>
          ))}
        </div>
      </section>

      <aside className={`drawer${drawerOpen ? ' open' : ''}`} aria-label="Your Garage">
        <div className="drawer-head">
          <h2>YOUR GARAGE</h2>
          <button type="button" className="drawer-close" aria-label="Close garage" onClick={() => setDrawerOpen(false)}>×</button>
        </div>
        <div ref={drawerItemsRef} className="drawer-items">
          {garage.length === 0 ? (
            <p className="drawer-empty">YOUR GARAGE IS EMPTY</p>
          ) : (
            garage.map((item, idx) => {
              const b = BRANDS[item.brandIdx];
              return (
                <div key={`${item.brandIdx}-${item.engine}`} className="bag-item show">
                  <div className="bag-thumb" data-brand-crop={item.brandIdx} />
                  <div className="bag-info">
                    <h3>{b.brand}</h3>
                    <p className="bag-artist">{b.flagship}</p>
                    <p className="bag-size">{item.engine}</p>
                    <div className="bag-controls">
                      <div className="bag-qty">
                        <button
                          type="button"
                          aria-label="Decrease"
                          onClick={() =>
                            setGarage((prev) =>
                              prev
                                .map((g, i) => (i === idx ? { ...g, qty: g.qty - 1 } : g))
                                .filter((g) => g.qty > 0)
                            )
                          }
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase"
                          onClick={() =>
                            setGarage((prev) =>
                              prev.map((g, i) => (i === idx ? { ...g, qty: Math.min(9, g.qty + 1) } : g))
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => setGarage((prev) => prev.filter((_, i) => i !== idx))}
                      >
                        <svg width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}>
                          <path d="M2.5 4h11M6 4V2.5h4V4M5 4l.5 9.5h5L11 4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="drawer-foot">
          <div className="subtotal-row">
            <span>Estimated Total</span>
            <span>{formatPrice(subtotalInr)}</span>
          </div>
          <button type="button" className="checkout-btn">BOOK TEST RIDE →</button>
        </div>
      </aside>
    </>
  );
}
