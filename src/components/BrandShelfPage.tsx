import { useEffect, useMemo, useRef, useState } from 'react';
import { BrandDef } from '../brands';
import { BikeCategory, BikeModel, buildModelArtwork, getBrandModels } from '../data/brandModels';
import './BrandShelfPage.css';

interface BrandShelfPageProps {
  brand: BrandDef;
  logoImg: HTMLImageElement | null;
  initialModelIdx?: number;
  onBack: () => void;
  onOpenHero: (model: BikeModel, modelIdx: number) => void;
}

const TABS: Array<{ key: 'all' | BikeCategory; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'cruiser', label: 'Cruiser' },
  { key: 'street', label: 'Street' },
  { key: 'track', label: 'Track' },
  { key: 'adventure', label: 'Adventure' },
];

const BLOBS: Array<{ cx: number; cy: number; delay: number }> = [
  { cx: 150, cy: 310, delay: 0 },
  { cx: 340, cy: 564, delay: 120 },
  { cx: 250, cy: 113, delay: 220 },
  { cx: 90, cy: 714, delay: 300 },
  { cx: 400, cy: 235, delay: 360 },
  { cx: 260, cy: 808, delay: 420 },
  { cx: 230, cy: 442, delay: 180 },
];

function smoothstep(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

function B(r: number): number {
  if (Math.abs(r) < 1) return (r + Math.sin(Math.PI * r) / Math.PI) * 0.5;
  return r > 0 ? 0.5 : -0.5;
}

function wrapRel(v: number, s: number): number {
  let r = (v - s) % 36;
  if (r > 18) r -= 36;
  if (r < -18) r += 36;
  return r;
}

export function BrandShelfPage({ brand, logoImg, initialModelIdx = 6, onBack, onOpenHero }: BrandShelfPageProps) {
  const models = useMemo(() => getBrandModels(brand), [brand]);
  const artworks = useMemo(
    () => models.map((m, idx) => buildModelArtwork(brand, m, idx, logoImg)),
    [brand, models, logoImg]
  );

  const overlayRef = useRef<HTMLDivElement>(null);
  const shelfWrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cvRefs = useRef<(HTMLDivElement | null)[]>([]);
  const playRingRef = useRef<HTMLButtonElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const tabIndRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const capNameRef = useRef<HTMLDivElement>(null);
  const capSubRef = useRef<HTMLDivElement>(null);
  const capYearRef = useRef<HTMLDivElement>(null);

  const detailRef = useRef<HTMLElement>(null);
  const detailLineRefs = useRef<(HTMLElement | null)[]>([]);
  const blobRefs = useRef<(SVGCircleElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(initialModelIdx);
  const [detailModel, setDetailModel] = useState<BikeModel>(models[initialModelIdx] ?? models[6]);
  const [detailVisible, setDetailVisible] = useState(false);

  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;
  const onOpenHeroRef = useRef(onOpenHero);
  onOpenHeroRef.current = onOpenHero;

  const engineRef = useRef<{
    setTargetByDelta: (delta: number) => void;
    jumpToCategory: (cat: 'all' | BikeCategory) => void;
    openActiveDetail: () => void;
    closeActiveDetail: () => void;
  } | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const shelfWrap = shelfWrapRef.current;
    const stage = stageRef.current;
    const playRing = playRingRef.current;
    const cursorEl = cursorRef.current;
    const detailEl = detailRef.current;
    if (!overlay || !shelfWrap || !stage || !playRing || !detailEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let W = window.innerWidth;
    let H_view = window.innerHeight;
    let H = 320;
    let ws = 60;
    let d = 180;
    let gap = 10;

    const measureH = () => {
      W = window.innerWidth;
      H_view = window.innerHeight;
      const probe = document.createElement('div');
      probe.style.position = 'fixed';
      probe.style.visibility = 'hidden';
      probe.style.height = 'var(--H)';
      overlay.appendChild(probe);
      H = probe.getBoundingClientRect().height || 320;
      probe.remove();
      ws = H * 0.19;
      d = H * 0.56;
      gap = H * 0.03;
      stage.style.setProperty('--ws', `${ws}px`);
      stage.style.setProperty('--d', `${d}px`);
    };
    measureH();

    let s = 12 + initialModelIdx; // opens on selected/default item in middle copy
    let T = 12 + initialModelIdx;
    let active = initialModelIdx;
    let hoverV = -1;
    let hoveringControl = false;
    const lifts = new Float32Array(36);
    const lastZ = new Int16Array(36).fill(-999);
    const lastSpShade = new Float32Array(36).fill(-1);
    const lastCvShade = new Float32Array(36).fill(-1);

    let mx = W * 0.5;
    let my = H_view * 0.5;
    let cx = mx;
    let cy = my;
    let tiltX = 0;
    let tiltY = 0;
    let onCover = false;
    let isOpen = false;
    let cursorMode: '' | 'spine' | 'btn' | 'open' = '';

    let dragging = false;
    let dragMoved = false;
    let dragStartX = 0;
    let dragStartT = 0;
    let wheelTimer: number | null = null;
    let inkRaf = 0;
    let detailAnim: Animation | null = null;

    const updateTabIndicator = (itemIdx: number) => {
      const cat = models[itemIdx].category;
      const tabIdx = TABS.findIndex((t) => t.key === cat);
      const btn = tabRefs.current[tabIdx >= 0 ? tabIdx : 1];
      const ind = tabIndRef.current;
      if (!btn || !ind) return;
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
    };

    const swapCaptionLine = (container: HTMLDivElement | null, text: string, dir: number) => {
      if (!container) return;
      if (reduced) {
        container.innerHTML = '';
        const span = document.createElement('span');
        span.className = 'td-cap-line';
        span.textContent = text;
        container.appendChild(span);
        return;
      }

      const existing = Array.from(container.children) as HTMLElement[];
      const incoming = document.createElement('span');
      incoming.className = 'td-cap-line';
      incoming.textContent = text;
      container.appendChild(incoming);

      const dSign = dir >= 0 ? 1 : -1;
      incoming.animate(
        [
          { transform: `translateY(${dSign * 105}%)` },
          { transform: 'translateY(0%)' },
        ],
        { duration: 650, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
      );

      existing.forEach((oldEl) => {
        if (oldEl.dataset.leaving) return;
        oldEl.dataset.leaving = '1';
        oldEl.classList.add('leaving');
        const currentTransform = getComputedStyle(oldEl).transform;
        const from = currentTransform === 'none' ? 'translateY(0%)' : currentTransform;
        const anim = oldEl.animate(
          [
            { transform: from },
            { transform: `translateY(${-dSign * 105}%)` },
          ],
          { duration: 650, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
        );
        anim.onfinish = () => oldEl.remove();
      });
    };

    const setActive = (nextIdx: number, dir: number) => {
      active = nextIdx;
      setActiveIdx(nextIdx);
      updateTabIndicator(nextIdx);
      const m = models[nextIdx];
      swapCaptionLine(capNameRef.current, m.name, dir);
      swapCaptionLine(capSubRef.current, m.subtitle, dir);
      swapCaptionLine(capYearRef.current, m.year, dir);
    };

    // Seed initial caption lines
    const initCap = (container: HTMLDivElement | null, text: string) => {
      if (!container) return;
      container.innerHTML = '';
      const span = document.createElement('span');
      span.className = 'td-cap-line';
      span.textContent = text;
      container.appendChild(span);
    };
    initCap(capNameRef.current, (models[initialModelIdx] ?? models[6]).name);
    initCap(capSubRef.current, (models[initialModelIdx] ?? models[6]).subtitle);
    initCap(capYearRef.current, (models[initialModelIdx] ?? models[6]).year);
    updateTabIndicator(initialModelIdx);

    const findActiveVirtualIdx = () => {
      const target = Math.round(s);
      return ((target % 36) + 36) % 36;
    };

    const openDetail = () => {
      if (isOpen) return;
      T = Math.round(s);
      s = T;
      const itemIdx = ((Math.round(s) % 12) + 12) % 12;
      const m = models[itemIdx];
      setDetailModel(m);
      setDetailVisible(true);
      isOpen = true;
      cursorMode = '';
      if (cursorEl) cursorEl.className = 'td-cursor';

      const activeV = findActiveVirtualIdx();
      const cvEl = cvRefs.current[activeV];
      const rect = cvEl?.getBoundingClientRect() || {
        left: W * 0.5 - d * 0.5,
        top: H_view * 0.5 - H * 0.5,
        right: W * 0.5 + d * 0.5,
        bottom: H_view * 0.5 + H * 0.5,
        width: d,
        height: H,
      };

      const topInset = Math.max(0, rect.top);
      const rightInset = Math.max(0, W - rect.right);
      const bottomInset = Math.max(0, H_view - rect.bottom);
      const leftInset = Math.max(0, rect.left);

      detailEl.style.transformOrigin = `${rect.left + rect.width * 0.5}px ${rect.top + rect.height * 0.5}px`;
      detailAnim?.cancel();
      detailAnim = detailEl.animate(
        [
          {
            clipPath: `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px round 3px)`,
            transform: 'rotate(-4.5deg)',
          },
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            transform: 'rotate(0deg)',
          },
        ],
        {
          duration: reduced ? 1 : 680,
          easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
          fill: 'both',
        }
      );
      detailAnim.onfinish = () => {
        onOpenHeroRef.current(m, itemIdx);
      };

      detailLineRefs.current.forEach((lineEl, i) => {
        if (!lineEl) return;
        lineEl.getAnimations().forEach((a) => a.cancel());
        lineEl.animate(
          [
            { transform: 'translateY(110%)' },
            { transform: 'translateY(0%)' },
          ],
          {
            duration: reduced ? 1 : 900,
            delay: reduced ? 0 : 620 + i * 75,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            fill: 'both',
          }
        );
      });

      blobRefs.current.forEach((c) => c?.setAttribute('r', '0'));
      cancelAnimationFrame(inkRaf);
      const startTime = performance.now() + (reduced ? -5000 : 520);
      const stepInk = (now: number) => {
        const elapsed = now - startTime;
        BLOBS.forEach((b, idx) => {
          const circle = blobRefs.current[idx];
          if (!circle) return;
          const p = Math.max(0, Math.min(1, (elapsed - b.delay) / 1250));
          const eased = 1 - Math.pow(1 - p, 3);
          circle.setAttribute('r', (eased * 720).toFixed(1));
        });
        if (elapsed < 2400 && isOpen) {
          inkRaf = requestAnimationFrame(stepInk);
        }
      };
      inkRaf = requestAnimationFrame(stepInk);
    };

    const closeDetail = () => {
      if (!isOpen) return;
      cancelAnimationFrame(inkRaf);
      const activeV = findActiveVirtualIdx();
      const cvEl = cvRefs.current[activeV];
      const rect = cvEl?.getBoundingClientRect() || {
        left: W * 0.5 - d * 0.5,
        top: H_view * 0.5 - H * 0.5,
        right: W * 0.5 + d * 0.5,
        bottom: H_view * 0.5 + H * 0.5,
      };
      const topInset = Math.max(0, rect.top);
      const rightInset = Math.max(0, W - rect.right);
      const bottomInset = Math.max(0, H_view - rect.bottom);
      const leftInset = Math.max(0, rect.left);

      detailAnim?.cancel();
      detailAnim = detailEl.animate(
        [
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            transform: 'rotate(0deg)',
          },
          {
            clipPath: `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px round 3px)`,
            transform: 'rotate(-4.5deg)',
          },
        ],
        {
          duration: reduced ? 1 : 850,
          easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
          fill: 'both',
        }
      );
      detailAnim.onfinish = () => {
        isOpen = false;
        setDetailVisible(false);
        detailAnim?.cancel();
        detailLineRefs.current.forEach((l) => l?.getAnimations().forEach((a) => a.cancel()));
      };
    };

    engineRef.current = {
      setTargetByDelta: (delta: number) => {
        if (isOpen) return;
        T = Math.round(T) + delta;
      },
      jumpToCategory: (cat: 'all' | BikeCategory) => {
        if (isOpen) return;
        const targetItem = cat === 'all' ? 0 : models.findIndex((m) => m.category === cat);
        if (targetItem < 0) return;
        const curMod = ((Math.round(T) % 12) + 12) % 12;
        let diff = targetItem - curMod;
        if (diff > 6) diff -= 12;
        if (diff < -6) diff += 12;
        T = Math.round(T) + diff;
      },
      openActiveDetail: openDetail,
      closeActiveDetail: closeDetail,
    };

    // Frame loop
    let lastTime = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (reduced) {
        s = T;
      } else {
        const k = dragging ? 18 : 5.2;
        const factor = 1 - Math.exp(-k * dt);
        s += (T - s) * factor;
        if (Math.abs(T - s) < 1e-4) s = T;
      }

      if (s > 60 || s < -24) {
        const loops = Math.floor(s / 12) - 1;
        s -= loops * 12;
        T -= loops * 12;
      }

      const nextActive = ((Math.round(s) % 12) + 12) % 12;
      if (nextActive !== active) {
        setActive(nextActive, T - s >= 0 ? 1 : -1);
      }

      const shelfCy = H_view * 0.5;
      onCover =
        !isOpen &&
        Math.abs(T - s) < 0.3 &&
        Math.abs(mx - W * 0.5) < 0.55 * d &&
        Math.abs(my - shelfCy) < 0.55 * H;

      const targetTiltY = onCover ? ((mx - W * 0.5) / (0.55 * d)) * 9 : ((mx - W * 0.5) / W) * 5;
      const targetTiltX = onCover ? (-(my - shelfCy) / (H * 0.5)) * 6 : 0;
      const tiltEase = reduced ? 1 : 1 - Math.exp(-7 * dt);
      tiltY += (targetTiltY - tiltY) * tiltEase;
      tiltX += (targetTiltX - tiltX) * tiltEase;

      const liftEase = reduced ? 1 : 1 - Math.exp(-12 * dt);

      for (let v = 0; v < 36; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;
        const r = wrapRel(v, s);
        const x = r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);

        if (Math.abs(x) > W * 0.5 + 1.5 * d) {
          el.style.visibility = 'hidden';
          continue;
        }
        el.style.visibility = 'visible';

        const liftTarget = v === hoverV && Math.abs(r) > 0.5 ? 1 : 0;
        lifts[v] += (liftTarget - lifts[v]) * liftEase;

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const ry = -90 * o + tiltY * o;
        const rx = tiltX * o;
        const rz = -4.5 * o;
        const tz = o * 0.2 * H;
        const ty = -o * 0.025 * H - lifts[v] * 0.045 * H;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateZ(${rz.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        const z = Math.round(100 - Math.abs(r) * 4);
        if (lastZ[v] !== z) {
          lastZ[v] = z;
          el.style.zIndex = String(z);
        }

        const sp = spRefs.current[v];
        const cv = cvRefs.current[v];
        const spShade = Math.round(o * 0.55 * 200) / 200;
        const cvShade = Math.round((1 - o) * 0.5 * 200) / 200;
        if (sp && lastSpShade[v] !== spShade) {
          lastSpShade[v] = spShade;
          sp.style.setProperty('--shade', spShade.toFixed(3));
        }
        if (cv && lastCvShade[v] !== cvShade) {
          lastCvShade[v] = cvShade;
          cv.style.setProperty('--shade', cvShade.toFixed(3));
        }
      }

      // Play ring
      const playScale = isOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(T - s) * 3));
      playRing.style.left = `${W * 0.5 - 0.5 * d - 6}px`;
      playRing.style.top = `${shelfCy + 0.36 * H}px`;
      playRing.style.transform = `scale(${playScale.toFixed(3)})`;
      playRing.style.pointerEvents = playScale > 0.2 ? 'auto' : 'none';

      // Custom cursor
      if (finePointer && cursorEl) {
        const curEase = 1 - Math.exp(-16 * dt);
        cx += (mx - cx) * curEase;
        cy += (my - cy) * curEase;
        cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

        let nextMode: '' | 'spine' | 'btn' | 'open' = '';
        if (onCover) {
          nextMode = 'open';
        } else if (hoveringControl) {
          nextMode = 'btn';
        } else if (!isOpen && hoverV >= 0) {
          nextMode = 'spine';
        }
        if (nextMode !== cursorMode) {
          cursorMode = nextMode;
          cursorEl.className = nextMode ? `td-cursor ${nextMode}` : 'td-cursor';
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) dragMoved = true;
      T = dragStartT - dx / (ws + gap);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isOpen || e.button !== 0) return;
      dragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartT = T;
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      T = Math.round(T);
    };

    const onWheel = (e: WheelEvent) => {
      if (isOpen) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      T += (delta / (ws + gap)) * 0.5;
      if (wheelTimer) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        T = Math.round(T);
      }, 160);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (isOpen) closeDetail();
        else onBackRef.current();
      } else if (!isOpen) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          T = Math.round(T) + 1;
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          T = Math.round(T) - 1;
        } else if (e.key === 'Enter' && document.activeElement === document.body) {
          e.preventDefault();
          openDetail();
        }
      }
    };

    const onTapeClick = (v: number) => {
      if (dragMoved || isOpen) return;
      const r = wrapRel(v, s);
      if (Math.abs(r) < 0.5) openDetail();
      else T = Math.round(T + r);
    };

    // Attach click & hover handlers via stage delegation
    const onStageClick = (e: MouseEvent) => {
      const tapeEl = (e.target as HTMLElement).closest('.td-tape') as HTMLElement | null;
      if (!tapeEl) return;
      const v = Number(tapeEl.dataset.v);
      if (!Number.isNaN(v)) onTapeClick(v);
    };

    const onStageOver = (e: PointerEvent) => {
      const tapeEl = (e.target as HTMLElement).closest('.td-tape') as HTMLElement | null;
      hoverV = tapeEl ? Number(tapeEl.dataset.v) : -1;
    };

    const onStageOut = (e: PointerEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (!related || !related.closest('.td-tape')) hoverV = -1;
    };

    const onOverlayOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      hoveringControl = Boolean(target.closest('button, a') && !target.closest('.td-tape'));
    };

    const onOverlayOut = () => {
      hoveringControl = false;
    };

    const onResize = () => {
      measureH();
      updateTabIndicator(active);
    };

    window.addEventListener('pointermove', onPointerMove);
    shelfWrap.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    overlay.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    stage.addEventListener('click', onStageClick);
    stage.addEventListener('pointerover', onStageOver);
    stage.addEventListener('pointerout', onStageOut);
    overlay.addEventListener('pointerover', onOverlayOver);
    overlay.addEventListener('pointerout', onOverlayOut);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(inkRaf);
      if (wheelTimer) window.clearTimeout(wheelTimer);
      window.removeEventListener('pointermove', onPointerMove);
      shelfWrap.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      overlay.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      stage.removeEventListener('click', onStageClick);
      stage.removeEventListener('pointerover', onStageOver);
      stage.removeEventListener('pointerout', onStageOut);
      overlay.removeEventListener('pointerover', onOverlayOver);
      overlay.removeEventListener('pointerout', onOverlayOut);
      shelfWrap.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      stage.removeEventListener('click', onStageClick);
      stage.removeEventListener('pointerover', onStageOver);
      stage.removeEventListener('pointerout', onStageOut);
    };
  }, [models, dCheckPlaceholder()]);

  function dCheckPlaceholder() {
    return brand.i;
  }

  const activeCategory = models[activeIdx]?.category;
  const detailArtIndex = models.findIndex((m) => m.id === detailModel.id);
  const detailCoverUrl = artworks[detailArtIndex >= 0 ? detailArtIndex : 0]?.coverUrl || '';

  return (
    <div ref={overlayRef} className="td-shelf-overlay">
      {/* Paper grain overlay (static tiled texture) */}
      <div className="td-grain" aria-hidden="true" />

      {/* Top bar */}
      <header className="td-topbar">
        <button
          type="button"
          className="td-topbar-back td-lbl td-box"
          onClick={onBack}
        >
          BACK / SHOWROOM
        </button>

        <div className="td-logo">
          <span className="td-logo-main">{brand.brand}</span>
          <span className="td-logo-sub">TORQUEDECK</span>
        </div>

        <span className="td-topbar-right td-lbl">
          {`MODELS · ${brand.origin.toUpperCase()} · EST. ${brand.est}`}
        </span>
      </header>

      {/* Category tabs */}
      <nav className="td-tabs" aria-label="Bike categories">
        <div ref={tabIndRef} className="td-tab-ind" aria-hidden="true" />
        {TABS.map((t, idx) => {
          const isActive = t.key !== 'all' && activeCategory === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              className={`td-tab td-lbl${isActive ? ' active' : ''}`}
              data-dec={t.key}
              onClick={() => engineRef.current?.jumpToCategory(t.key)}
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      {/* 3D Endless Shelf */}
      <section ref={shelfWrapRef} className="td-shelf-wrap" aria-label="Motorcycle Lineup Shelf">
        <div ref={stageRef} className="td-stage">
          {Array.from({ length: 36 }).map((_, v) => {
            const i = v % 12;
            const art = artworks[i];
            return (
              <div
                key={v}
                ref={(el) => {
                  tapeRefs.current[v] = el;
                }}
                className="td-tape"
                data-v={v}
              >
                <div
                  ref={(el) => {
                    spRefs.current[v] = el;
                  }}
                  className="td-face td-sp"
                  style={{ backgroundImage: `url("${art.spineUrl}")` }}
                />
                <div
                  ref={(el) => {
                    cvRefs.current[v] = el;
                  }}
                  className="td-face td-cv"
                  style={{ backgroundImage: `url("${art.coverUrl}")` }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Play ring */}
      <button
        ref={playRingRef}
        type="button"
        className="td-play-ring"
        aria-label="Open bike"
        onClick={() => engineRef.current?.openActiveDetail()}
      >
        <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d="M2 1.5L10.5 6L2 10.5Z" />
        </svg>
      </button>

      {/* Masked Caption */}
      <div className="td-caption" aria-live="polite">
        <div ref={capNameRef} className="td-cap-mask td-cap-name" />
        <div ref={capSubRef} className="td-cap-mask td-cap-sub td-lbl" />
        <div ref={capYearRef} className="td-cap-mask td-cap-year" />
      </div>

      {/* Arrows */}
      <button
        type="button"
        className="td-arrow td-arrow-prev"
        aria-label="Previous bike"
        onClick={() => engineRef.current?.setTargetByDelta(-1)}
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M5 1L1 5L5 9M1 5H17" />
        </svg>
      </button>
      <button
        type="button"
        className="td-arrow td-arrow-next"
        aria-label="Next bike"
        onClick={() => engineRef.current?.setTargetByDelta(1)}
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M13 1L17 5L13 9M17 5H1" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="td-footer">
        <span className="td-lbl">© TORQUEDECK INDIA. ALL RIGHTS RESERVED.</span>
        <div className="td-footer-links td-lbl">
          <button type="button" onClick={() => onBackRef.current()}>SHOWROOM</button>
          <span>/</span>
          <button type="button" onClick={() => onOpenHeroRef.current(models[activeIdx], activeIdx)}>360° HERO</button>
        </div>
      </footer>

      {/* Custom ring cursor */}
      <div ref={cursorRef} className="td-cursor" aria-hidden="true">
        <div className="td-cursor-ring" />
        <div className="td-cursor-dot" />
        <div className="td-cursor-label">OPEN</div>
      </div>

      {/* Detail paper sheet + ink blot SVG reveal */}
      <section
        ref={detailRef}
        className={`td-detail${detailVisible ? ' visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Bike detail"
      >
        <button
          type="button"
          className="td-detail-close td-lbl td-box"
          onClick={() => engineRef.current?.closeActiveDetail()}
        >
          CLOSE
        </button>

        <div className="td-detail-head">
          <div className="td-logo">
            <span className="td-logo-main">{brand.brand}</span>
            <span className="td-logo-sub">TORQUEDECK</span>
          </div>
        </div>

        <div className="td-detail-grid">
          <div className="td-detail-left">
            <div className="td-detail-mask">
              <span
                ref={(el) => {
                  detailLineRefs.current[0] = el;
                }}
                className="td-detail-line td-lbl td-detail-sub"
              >
                {detailModel.subtitle}
              </span>
            </div>

            <div className="td-detail-mask">
              <h2
                ref={(el) => {
                  detailLineRefs.current[1] = el;
                }}
                className="td-detail-line td-detail-title"
              >
                {detailModel.name}
              </h2>
            </div>

            <div className="td-detail-mask">
              <span
                ref={(el) => {
                  detailLineRefs.current[2] = el;
                }}
                className="td-detail-line td-lbl td-detail-meta"
              >
                {detailModel.meta}
              </span>
            </div>

            <div className="td-detail-mask">
              <p
                ref={(el) => {
                  detailLineRefs.current[3] = el;
                }}
                className="td-detail-line td-detail-desc"
              >
                {detailModel.description}
              </p>
            </div>

            <div className="td-detail-mask">
              <span
                ref={(el) => {
                  detailLineRefs.current[4] = el;
                }}
                className="td-detail-line td-detail-credit"
              >
                {`Engineered by ${brand.brand} · ${brand.origin}`}
              </span>
            </div>

            <div className="td-detail-mask">
              <button
                ref={(el) => {
                  detailLineRefs.current[5] = el;
                }}
                type="button"
                className="td-detail-line td-lbl td-detail-cta"
                onClick={() => onOpenHeroRef.current(detailModel, detailArtIndex >= 0 ? detailArtIndex : activeIdx)}
              >
                VIEW SUPERBIKE 360° HERO →
              </button>
            </div>
          </div>

          <div className="td-detail-right">
            <div className="td-detail-art" aria-hidden="true">
              <svg viewBox="0 0 474 846">
                <defs>
                  <filter id="td-ink-bleed" x="-40%" y="-40%" width="180%" height="180%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={3} seed={7} result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale={120} xChannelSelector="R" yChannelSelector="G" />
                  </filter>
                  <mask id="td-ink-mask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="874" height="1246">
                    <g filter="url(#td-ink-bleed)" fill="#ffffff">
                      {BLOBS.map((b, idx) => (
                        <circle
                          key={idx}
                          ref={(el) => {
                            blobRefs.current[idx] = el;
                          }}
                          cx={b.cx}
                          cy={b.cy}
                          r="0"
                        />
                      ))}
                    </g>
                  </mask>
                  <clipPath id="td-cover-clip">
                    <rect x="0" y="0" width="474" height="846" />
                  </clipPath>
                </defs>
                <g clipPath="url(#td-cover-clip)" mask="url(#td-ink-mask)">
                  <image href={detailCoverUrl} x="0" y="0" width="474" height="846" preserveAspectRatio="none" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
