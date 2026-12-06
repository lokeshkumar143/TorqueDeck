import { useEffect, useRef, useState } from 'react';
import { BrandDef } from '../brands';
import { BikeModel } from '../data/brandModels';
import './BikeHeroPage.css';

interface BikeHeroPageProps {
  brand: BrandDef;
  model: BikeModel;
  onBack: () => void;
}

interface TankMark {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  halfWidth: number;
}

interface SlideDef {
  name: string;
  hex: string;
  rgb: [number, number, number];
  bounds: [number, number, number, number];
  marks: [TankMark, TankMark];
}

const WEBP_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261122_131809_0c1477f1-f13a-4b07-84e4-6ad1f33c15c5.png&w=3840&q=85';
const FALLBACK_PNG_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261122_131809_0c1477f1-f13a-4b07-84e4-6ad1f33c15c5.png';

const SLIDES: SlideDef[] = [
  {
    name: 'Magenta satin',
    hex: '#782956',
    rgb: [120, 41, 86],
    bounds: [92, 122, 1749, 992],
    marks: [
      { x0: 1041, y0: 265.5, x1: 1120, y1: 294.5, halfWidth: 7.5 },
      { x0: 1053, y0: 255, x1: 1109, y1: 275.5, halfWidth: 3.6 },
    ],
  },
  {
    name: 'Deep sapphire',
    hex: '#033878',
    rgb: [3, 56, 120],
    bounds: [1972, 121, 3636, 996],
    marks: [
      { x0: 2921, y0: 266, x1: 3002, y1: 294.5, halfWidth: 7.5 },
      { x0: 2940, y0: 257.5, x1: 2984, y1: 275, halfWidth: 3.6 },
    ],
  },
  {
    name: 'Cocoa copper',
    hex: '#593429',
    rgb: [89, 52, 41],
    bounds: [91, 1113, 1748, 1992],
    marks: [
      { x0: 1035, y0: 1258.5, x1: 1118, y1: 1288.5, halfWidth: 7.5 },
      { x0: 1058, y0: 1249.5, x1: 1114, y1: 1271.5, halfWidth: 3.6 },
    ],
  },
  {
    name: 'Violet pearl',
    hex: '#5b44a7',
    rgb: [91, 68, 167],
    bounds: [1970, 1111, 3636, 1991],
    marks: [
      { x0: 2921, y0: 1260.5, x1: 3002, y1: 1289, halfWidth: 7.5 },
      { x0: 2939, y0: 1252, x1: 2995, y1: 1272.5, halfWidth: 3.6 },
    ],
  },
];

const GRADIENT_STOPS: Array<{ pct: number; dark: number; light: number }> = [
  { pct: 0, dark: 0.62, light: 0 },
  { pct: 8, dark: 0.5, light: 0 },
  { pct: 16, dark: 0.34, light: 0 },
  { pct: 25, dark: 0.18, light: 0 },
  { pct: 35, dark: 0.04, light: 0 },
  { pct: 46, dark: 0, light: 0.05 },
  { pct: 57, dark: 0, light: 0.18 },
  { pct: 68, dark: 0, light: 0.38 },
  { pct: 78, dark: 0, light: 0.62 },
  { pct: 87, dark: 0, light: 0.8 },
  { pct: 94, dark: 0, light: 0.9 },
  { pct: 100, dark: 0, light: 0.94 },
];

const TEX_W = 2048;
const TEX_H = 1024;
const SHADOW_GROUND_Y = 490.5;
const TRANSITION_MS = 1400;
const AUTOPLAY_MS = 2000;

const SPEC_ICONS = [
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 9h10l3 3v4H5V9Z" />
      <path d="M8 9V6h4v3" />
      <path d="M18 12h3v3h-3" />
      <path d="M2 12h3" />
    </svg>
  ),
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  ),
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4a9 9 0 0 0-9 9c0 2.1.7 4 1.9 5.5h14.2A8.96 8.96 0 0 0 21 13a9 9 0 0 0-9-9Z" />
      <path d="m12 13 4-4" />
    </svg>
  ),
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 4v5h-5" />
    </svg>
  ),
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
      <path d="M6.5 9h11l2 11h-15l2-11Z" />
    </svg>
  ),
  (
    <svg className="hm-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5" />
      <path d="M9.5 2.5h5" />
    </svg>
  ),
];

function cubicBezierY(x: number, p1x: number, p1y: number, p2x: number, p2y: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let t = x;
  for (let i = 0; i < 8; i++) {
    const mt = 1 - t;
    const cx = 3 * mt * mt * t * p1x + 3 * mt * t * t * p2x + t * t * t - x;
    const dx = 3 * mt * mt * p1x + 6 * mt * t * (p2x - p1x) + 3 * t * t * (1 - p2x);
    if (Math.abs(dx) < 1e-6) break;
    t = Math.max(0, Math.min(1, t - cx / dx));
  }
  const mt = 1 - t;
  return 3 * mt * mt * t * p1y + 3 * mt * t * t * p2y + t * t * t;
}

function easeSlide(t: number): number {
  return cubicBezierY(t, 0.51, 0, 0, 0.98);
}

function invEase(y: number): number {
  if (y <= 0) return 0;
  if (y >= 1) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) * 0.5;
    if (easeSlide(mid) < y) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function modN(n: number, count: number): number {
  return ((n % count) + count) % count;
}

function buildBackgroundGradient(rgb: [number, number, number]): string {
  const parts = GRADIENT_STOPS.map(({ pct, dark, light }) => {
    let r = rgb[0];
    let g = rgb[1];
    let b = rgb[2];
    if (dark > 0) {
      r = Math.round(r * (1 - dark) + 12 * dark);
      g = Math.round(g * (1 - dark) + 8 * dark);
      b = Math.round(b * (1 - dark) + 14 * dark);
    } else if (light > 0) {
      r = Math.round(r * (1 - light) + 247 * light);
      g = Math.round(g * (1 - light) + 245 * light);
      b = Math.round(b * (1 - light) + 248 * light);
    }
    return `rgb(${r}, ${g}, ${b}) ${pct}%`;
  });
  return `linear-gradient(180deg, ${parts.join(', ')})`;
}

function paintOutTankMark(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  halfWidth: number
) {
  const pad = Math.ceil(halfWidth + 4);
  const minX = Math.max(0, Math.floor(Math.min(x0, x1) - pad));
  const maxX = Math.min(w - 1, Math.ceil(Math.max(x0, x1) + pad));
  const minY = Math.max(0, Math.floor(Math.min(y0, y1) - pad));
  const maxY = Math.min(h - 1, Math.ceil(Math.max(y0, y1) + pad));

  const vx = x1 - x0;
  const vy = y1 - y0;
  const lenSq = vx * vx + vy * vy || 1;
  const len = Math.sqrt(lenSq);
  const nx = -vy / len;
  const ny = vx / len;

  const copy = new Uint8ClampedArray(data);
  for (let py = minY; py <= maxY; py++) {
    for (let px = minX; px <= maxX; px++) {
      const t = Math.max(0, Math.min(1, ((px - x0) * vx + (py - y0) * vy) / lenSq));
      const projX = x0 + t * vx;
      const projY = y0 + t * vy;
      const dist = Math.hypot(px - projX, py - projY);
      if (dist <= halfWidth + 1.2) {
        const sampleOffset = halfWidth + 3.2;
        const sx1 = Math.max(0, Math.min(w - 1, Math.round(projX + nx * sampleOffset)));
        const sy1 = Math.max(0, Math.min(h - 1, Math.round(projY + ny * sampleOffset)));
        const sx2 = Math.max(0, Math.min(w - 1, Math.round(projX - nx * sampleOffset)));
        const sy2 = Math.max(0, Math.min(h - 1, Math.round(projY - ny * sampleOffset)));
        const i1 = (sy1 * w + sx1) * 4;
        const i2 = (sy2 * w + sx2) * 4;
        const idx = (py * w + px) * 4;
        if (copy[idx + 3] > 20 && copy[i1 + 3] > 20 && copy[i2 + 3] > 20) {
          const blend = dist <= halfWidth ? 1 : 1 - (dist - halfWidth) / 1.2;
          data[idx] = Math.round(lerp(copy[idx], (copy[i1] + copy[i2]) * 0.5, blend));
          data[idx + 1] = Math.round(lerp(copy[idx + 1], (copy[i1 + 1] + copy[i2 + 1]) * 0.5, blend));
          data[idx + 2] = Math.round(lerp(copy[idx + 2], (copy[i1 + 2] + copy[i2 + 2]) * 0.5, blend));
        }
      }
    }
  }
}

function buildBikeTextureCanvas(img: HTMLImageElement, slide: SlideDef): HTMLCanvasElement {
  const scaleX = img.naturalWidth / 3840;
  const scaleY = img.naturalHeight / 2160;
  const [left, top, right, bottom] = slide.bounds;
  const sx = Math.round(left * scaleX);
  const sy = Math.round(top * scaleY);
  const sw = Math.round((right - left) * scaleX);
  const sh = Math.round((bottom - top) * scaleY);

  const cropCanvas = document.createElement('canvas');
  cropCanvas.width = sw;
  cropCanvas.height = sh;
  const cropCtx = cropCanvas.getContext('2d')!;
  cropCtx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

  const imgData = cropCtx.getImageData(0, 0, sw, sh);
  for (const m of slide.marks) {
    paintOutTankMark(
      imgData.data,
      sw,
      sh,
      (m.x0 - left) * scaleX,
      (m.y0 - top) * scaleY,
      (m.x1 - left) * scaleX,
      (m.y1 - top) * scaleY,
      m.halfWidth * scaleX
    );
  }

  // Alpha solidification for clean satin silhouette edges
  const d = imgData.data;
  for (let i = 3; i < d.length; i += 4) {
    const a = d[i];
    if (a > 215) d[i] = 255;
    else if (a < 8) d[i] = 0;
  }
  cropCtx.putImageData(imgData, 0, 0);

  const texCanvas = document.createElement('canvas');
  texCanvas.width = TEX_W;
  texCanvas.height = TEX_H;
  const ctx = texCanvas.getContext('2d')!;

  const bikeTargetW = 1660;
  const bikeTargetH = Math.round((sh / sw) * bikeTargetW);
  const bikeX = (TEX_W - bikeTargetW) * 0.5;
  const bikeY = SHADOW_GROUND_Y - bikeTargetH * 0.96 + 440;

  // Four elliptical ground contact shadows
  const shadows = [
    { cx: TEX_W * 0.5, cy: bikeY + bikeTargetH * 0.955, rx: 720, ry: 28, alpha: 0.2 },
    { cx: TEX_W * 0.5, cy: bikeY + bikeTargetH * 0.96, rx: 560, ry: 18, alpha: 0.28 },
    { cx: TEX_W * 0.295, cy: bikeY + bikeTargetH * 0.962, rx: 190, ry: 15, alpha: 0.44 },
    { cx: TEX_W * 0.72, cy: bikeY + bikeTargetH * 0.962, rx: 185, ry: 15, alpha: 0.44 },
  ];

  for (const s of shadows) {
    ctx.save();
    ctx.translate(s.cx, s.cy);
    ctx.scale(1, s.ry / s.rx);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s.rx);
    grad.addColorStop(0, `rgba(12, 8, 16, ${s.alpha})`);
    grad.addColorStop(0.65, `rgba(12, 8, 16, ${s.alpha * 0.35})`);
    grad.addColorStop(1, 'rgba(12, 8, 16, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, s.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.drawImage(cropCanvas, bikeX, bikeY, bikeTargetW, bikeTargetH);
  return texCanvas;
}

function buildStandaloneBikeTextureCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const texCanvas = document.createElement('canvas');
  texCanvas.width = TEX_W;
  texCanvas.height = TEX_H;
  const ctx = texCanvas.getContext('2d')!;

  const maxW = 1660;
  const maxH = 880;
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const bikeTargetW = Math.round(img.naturalWidth * scale);
  const bikeTargetH = Math.round(img.naturalHeight * scale);
  const bikeX = (TEX_W - bikeTargetW) * 0.5;
  const bikeY = SHADOW_GROUND_Y + 440 - bikeTargetH * 0.96;

  const shadows = [
    { cx: TEX_W * 0.5, cy: bikeY + bikeTargetH * 0.955, rx: 720, ry: 28, alpha: 0.2 },
    { cx: TEX_W * 0.5, cy: bikeY + bikeTargetH * 0.96, rx: 560, ry: 18, alpha: 0.28 },
    { cx: TEX_W * 0.295, cy: bikeY + bikeTargetH * 0.962, rx: 190, ry: 15, alpha: 0.44 },
    { cx: TEX_W * 0.72, cy: bikeY + bikeTargetH * 0.962, rx: 185, ry: 15, alpha: 0.44 },
  ];

  for (const s of shadows) {
    ctx.save();
    ctx.translate(s.cx, s.cy);
    ctx.scale(1, s.ry / s.rx);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s.rx);
    grad.addColorStop(0, `rgba(12, 8, 16, ${s.alpha})`);
    grad.addColorStop(0.65, `rgba(12, 8, 16, ${s.alpha * 0.35})`);
    grad.addColorStop(1, 'rgba(12, 8, 16, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, s.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.drawImage(img, bikeX, bikeY, bikeTargetW, bikeTargetH);
  return texCanvas;
}

interface LayoutMetrics {
  tierClass: string;
  u: number;
  w: number;
  h: number;
  centerW: number;
  centerY: number;
  sideW: number;
  sideOffsetX: number;
  sideY: number;
  sideBlur: number;
  wordLeft: number;
  wordTop: number;
  wordW: number;
  wordH: number;
  dotsH: number;
  dotsSpacing: number;
  leftArrow: { x: number; y: number; size: number };
  rightArrow: { x: number; y: number; size: number };
}

function computeLayout(w: number, h: number): LayoutMetrics {
  const isShort = h < 640 && w >= 600;
  const isWide = !isShort && w >= 900 && h >= 640;

  if (isWide) {
    const u = Math.min(w / 1728, h / 992);
    const centerW = Math.min(w * 0.62, 1050 * u);
    const centerY = h * 0.525;
    const sideW = centerW * 0.46;
    const sideOffsetX = w * 0.5 + sideW * 0.17;
    const sideY = centerY - 125 * u;
    const wordW = Math.min(w * 0.88, 1460 * u);
    const wordH = wordW * 0.24;
    const wordLeft = (w - wordW) * 0.5;
    const wordTop = centerY - wordH * 0.86;
    const arrowSize = Math.max(38, 52 * u);
    return {
      tierClass: 'tier-wide',
      u,
      w,
      h,
      centerW,
      centerY,
      sideW,
      sideOffsetX,
      sideY,
      sideBlur: 7.5 * u,
      wordLeft,
      wordTop,
      wordW,
      wordH,
      dotsH: h * 0.62,
      dotsSpacing: Math.max(12, Math.round(16 * u)),
      leftArrow: { x: Math.max(36, w * 0.5 - centerW * 0.52), y: centerY + 42 * u, size: arrowSize },
      rightArrow: { x: Math.min(w - 36, w * 0.5 + centerW * 0.52), y: centerY + 42 * u, size: arrowSize },
    };
  }

  if (isShort) {
    const u = Math.min(w / 1100, h / 560);
    const cols3 = w < 780;
    const centerW = Math.min(w * 0.52, h * 0.92);
    const centerY = h * 0.44;
    const sideW = centerW * 0.42;
    const sideOffsetX = w * 0.5 + sideW * 0.18;
    const sideY = centerY - 62 * u;
    const wordW = Math.min(w * 0.82, h * 1.45);
    const wordH = wordW * 0.22;
    const wordLeft = (w - wordW) * 0.5;
    const wordTop = centerY - wordH * 0.84;
    return {
      tierClass: `tier-short${cols3 ? ' cols-3' : ''}`,
      u,
      w,
      h,
      centerW,
      centerY,
      sideW,
      sideOffsetX,
      sideY,
      sideBlur: 5,
      wordLeft,
      wordTop,
      wordW,
      wordH,
      dotsH: h * 0.55,
      dotsSpacing: 13,
      leftArrow: { x: Math.max(28, w * 0.5 - centerW * 0.56), y: centerY + 18, size: 34 },
      rightArrow: { x: Math.min(w - 28, w * 0.5 + centerW * 0.56), y: centerY + 18, size: 34 },
    };
  }

  // tier-tall (portrait / mobile / tablet)
  const isTablet = w >= 680;
  const isNarrow = w < 380;
  const isRoomy = !isTablet && h >= 760;
  const cols3 = isTablet || w >= 480;
  const mods = [
    'tier-tall',
    cols3 ? 'cols-3' : '',
    isNarrow ? 'narrow' : '',
    isRoomy ? 'roomy' : '',
    isTablet ? 'tablet' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const u = w / 430;
  const centerW = Math.min(w * (isTablet ? 0.78 : 0.94), isTablet ? 780 : 460);
  const centerY = h * (isTablet ? 0.47 : 0.46);
  const sideW = centerW * 0.45;
  const sideOffsetX = w * 0.5 + sideW * 0.32;
  const sideY = centerY - (isTablet ? 95 : 64);
  const wordW = w * 0.9;
  const wordH = wordW * 0.26;
  const wordLeft = (w - wordW) * 0.5;
  const wordTop = centerY - wordH * 0.95;
  const arrowSize = isTablet ? 48 : 38;
  const arrowY = centerY + centerW * 0.24;

  return {
    tierClass: mods,
    u,
    w,
    h,
    centerW,
    centerY,
    sideW,
    sideOffsetX,
    sideY,
    sideBlur: 6,
    wordLeft,
    wordTop,
    wordW,
    wordH,
    dotsH: h * 0.54,
    dotsSpacing: isTablet ? 16 : 13,
    leftArrow: { x: isTablet ? 44 : 28, y: arrowY, size: arrowSize },
    rightArrow: { x: w - (isTablet ? 44 : 28), y: arrowY, size: arrowSize },
  };
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D uTex;
  uniform float uBlur;
  uniform vec2 uTexelSize;
  varying vec2 vUv;

  void main() {
    if (uBlur <= 0.05) {
      gl_FragColor = texture2D(uTex, vUv);
      return;
    }
    vec4 acc = vec4(0.0);
    float total = 0.0;
    const float GOLDEN = 2.39996323;
    for (int i = 0; i < 28; i++) {
      float fi = float(i) + 0.5;
      float r = sqrt(fi / 28.0) * uBlur;
      float theta = fi * GOLDEN;
      vec2 offset = vec2(cos(theta), sin(theta)) * r * uTexelSize;
      float w = 1.0 - (fi / 36.0);
      acc += texture2D(uTex, vUv + offset) * w;
      total += w;
    }
    gl_FragColor = acc / total;
  }
`;

export function BikeHeroPage({ brand, model, onBack }: BikeHeroPageProps) {
  const customSlides = model.heroSlides;
  const activeSlides = customSlides && customSlides.length > 0 ? customSlides : SLIDES;
  const isSingleSlide = activeSlides.length === 1;
  const displayBrand = model.heroBrand || brand.brand;
  const thirdSpec = model.meta.split('/')[2]?.trim() || 'BS6 Phase 2';
  const specs = [
    { label: 'Engine', value: model.heroSpecs?.engine ?? model.cc, icon: SPEC_ICONS[0] },
    { label: 'Ex-Showroom', value: model.heroSpecs?.price ?? model.price, icon: SPEC_ICONS[1] },
    { label: 'Segment', value: model.heroSpecs?.segment ?? model.category.toUpperCase(), icon: SPEC_ICONS[2] },
    { label: 'Spec / Output', value: model.heroSpecs?.output ?? thirdSpec, icon: SPEC_ICONS[3] },
    { label: 'Origin', value: model.heroSpecs?.origin ?? brand.origin, icon: SPEC_ICONS[4] },
    { label: 'Model Year', value: model.heroSpecs?.modelYear ?? model.year, icon: SPEC_ICONS[5] },
  ];
  const heroRef = useRef<HTMLElement | null>(null);
  const dotsRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const wordSvgRef = useRef<SVGSVGElement | null>(null);
  const wordTextRef = useRef<SVGTextElement | null>(null);
  const stageRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const leftArrowRef = useRef<HTMLButtonElement | null>(null);
  const rightArrowRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);

  const [pending, setPending] = useState(true);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [tierClass, setTierClass] = useState('tier-wide');
  const [dragging, setDragging] = useState(false);

  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  const controlsRef = useRef<{
    stepBy: (delta: number) => void;
  } | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const stageEl = stageRef.current;
    const dragEl = dragRef.current;
    const dotsEl = dotsRef.current;
    const wordEl = wordRef.current;
    const wordSvgEl = wordSvgRef.current;
    const wordTextEl = wordTextRef.current;
    const leftArrowEl = leftArrowRef.current;
    const rightArrowEl = rightArrowRef.current;
    if (!heroEl || !stageEl || !dragEl || !dotsEl || !wordEl || !wordSvgEl || !wordTextEl) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let pos = 0;
    let targetPos = 0;
    let animStartPos = 0;
    let animStartTime = 0;
    let animDuration = 0;
    let animating = false;
    let queuedSteps = 0;
    let lastReportedIdx = 0;
    let layout = computeLayout(window.innerWidth, window.innerHeight);

    let isDragging = false;
    let dragPointerId = -1;
    let dragStartX = 0;
    let dragStartPos = 0;
    let dragLastX = 0;
    let dragLastTime = 0;
    let dragVelocity = 0;

    let autoplayTimer: number | null = null;
    let wheelTimer: number | null = null;
    let rafId = 0;
    let destroyed = false;

    const texCanvases: HTMLCanvasElement[] = [];
    let texturesReady = false;

    // WebGL setup with 2D fallback
    let gl: WebGLRenderingContext | null = null;
    let glProgram: WebGLProgram | null = null;
    let glTextures: WebGLTexture[] = [];
    let uTexLoc: WebGLUniformLocation | null = null;
    let uBlurLoc: WebGLUniformLocation | null = null;
    let uTexelLoc: WebGLUniformLocation | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    const initWebGL = () => {
      try {
        const ctx = stageEl.getContext('webgl', {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        });
        if (!ctx) return false;

        const vs = ctx.createShader(ctx.VERTEX_SHADER)!;
        ctx.shaderSource(vs, VERT_SRC);
        ctx.compileShader(vs);

        const fs = ctx.createShader(ctx.FRAGMENT_SHADER)!;
        ctx.shaderSource(fs, FRAG_SRC);
        ctx.compileShader(fs);

        const prog = ctx.createProgram()!;
        ctx.attachShader(prog, vs);
        ctx.attachShader(prog, fs);
        ctx.linkProgram(prog);
        ctx.useProgram(prog);

        const buf = ctx.createBuffer();
        ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
        ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);

        const aPos = ctx.getAttribLocation(prog, 'aPos');
        ctx.enableVertexAttribArray(aPos);
        ctx.vertexAttribPointer(aPos, 2, ctx.FLOAT, false, 0, 0);

        ctx.enable(ctx.BLEND);
        ctx.blendFunc(ctx.ONE, ctx.ONE_MINUS_SRC_ALPHA);

        gl = ctx;
        glProgram = prog;
        uTexLoc = ctx.getUniformLocation(prog, 'uTex');
        uBlurLoc = ctx.getUniformLocation(prog, 'uBlur');
        uTexelLoc = ctx.getUniformLocation(prog, 'uTexelSize');
        return true;
      } catch {
        return false;
      }
    };

    if (!initWebGL()) {
      ctx2d = stageEl.getContext('2d');
    }

    const uploadTexturesToGL = () => {
      if (!gl || !texCanvases.length) return;
      glTextures = texCanvases.map((canvas) => {
        const tex = gl!.createTexture()!;
        gl!.bindTexture(gl!.TEXTURE_2D, tex);
        gl!.pixelStorei(gl!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, canvas);
        return tex;
      });
    };

    const fitWord = () => {
      const text = 'RIDE OUT';
      const measureCanvas = document.createElement('canvas');
      const mCtx = measureCanvas.getContext('2d');
      if (!mCtx) return;
      mCtx.font = '450 100px "Albert Sans", Arial, sans-serif';
      const widths = [...text].map((ch) => (ch === ' ' ? 22 : mCtx.measureText(ch).width));
      const total = widths.reduce((a, b) => a + b, 0);
      const vbW = total * 1.04;
      const vbH = 110;
      wordSvgEl.setAttribute('viewBox', `0 0 ${vbW.toFixed(1)} ${vbH}`);
      wordTextEl.setAttribute('x', (vbW * 0.5).toFixed(1));
      wordTextEl.setAttribute('y', '92');
      wordTextEl.setAttribute('text-anchor', 'middle');
      wordTextEl.setAttribute('font-size', '104');
      wordTextEl.setAttribute('letter-spacing', '-0.025em');
    };

    const applyLayout = () => {
      const w = heroEl.clientWidth || window.innerWidth;
      const h = heroEl.clientHeight || window.innerHeight;
      layout = computeLayout(w, h);
      setTierClass(layout.tierClass);
      heroEl.style.setProperty('--u', `${layout.u}px`);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stageEl.width = Math.round(w * dpr);
      stageEl.height = Math.round(h * dpr);

      dotsEl.style.height = `${layout.dotsH}px`;
      dotsEl.style.backgroundSize = `${layout.dotsSpacing}px ${layout.dotsSpacing}px`;

      wordEl.style.left = `${layout.wordLeft}px`;
      wordEl.style.top = `${layout.wordTop}px`;
      wordEl.style.width = `${layout.wordW}px`;
      wordEl.style.height = `${layout.wordH}px`;

      if (leftArrowEl) {
        leftArrowEl.style.left = `${layout.leftArrow.x}px`;
        leftArrowEl.style.top = `${layout.leftArrow.y}px`;
        leftArrowEl.style.width = `${layout.leftArrow.size}px`;
        leftArrowEl.style.height = `${layout.leftArrow.size}px`;
      }

      if (rightArrowEl) {
        rightArrowEl.style.left = `${layout.rightArrow.x}px`;
        rightArrowEl.style.top = `${layout.rightArrow.y}px`;
        rightArrowEl.style.width = `${layout.rightArrow.size}px`;
        rightArrowEl.style.height = `${layout.rightArrow.size}px`;
      }

      fitWord();
    };

    const updateBackground = (currentPos: number) => {
      const base = Math.floor(currentPos);
      const frac = currentPos - base;
      const s0 = activeSlides[modN(base, activeSlides.length)];
      const s1 = activeSlides[modN(base + 1, activeSlides.length)];
      const rgb: [number, number, number] = [
        Math.round(lerp(s0.rgb[0], s1.rgb[0], frac)),
        Math.round(lerp(s0.rgb[1], s1.rgb[1], frac)),
        Math.round(lerp(s0.rgb[2], s1.rgb[2], frac)),
      ];
      heroEl.style.background = buildBackgroundGradient(rgb);
    };

    const renderBikes = (currentPos: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = stageEl.width;
      const ch = stageEl.height;

      if (gl && glProgram) {
        gl.viewport(0, 0, cw, ch);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      } else if (ctx2d) {
        ctx2d.clearRect(0, 0, cw, ch);
      }

      if (!texturesReady) return;

      const items: Array<{
        idx: number;
        x: number;
        y: number;
        w: number;
        h: number;
        blur: number;
        depth: number;
      }> = [];

      const base = Math.round(currentPos);
      const minOffset = isSingleSlide ? 0 : -1;
      const maxOffset = isSingleSlide ? 0 : 1;
      for (let offset = minOffset; offset <= maxOffset; offset++) {
        const slot = base + offset;
        const delta = slot - currentPos; // -1 left, 0 center, +1 right
        const absD = Math.min(1.3, Math.abs(delta));
        const bw = lerp(layout.centerW, layout.sideW, absD);
        const bh = bw * (TEX_H / TEX_W);
        const bx = layout.w * 0.5 + Math.sign(delta) * lerp(0, layout.sideOffsetX, absD);
        const by = lerp(layout.centerY, layout.sideY, absD);
        const blur = lerp(0, layout.sideBlur, absD);
        items.push({
          idx: modN(slot, activeSlides.length),
          x: bx,
          y: by,
          w: bw,
          h: bh,
          blur,
          depth: 1 - absD,
        });
      }

      items.sort((a, b) => a.depth - b.depth);

      for (const item of items) {
        const vx = Math.round((item.x - item.w * 0.5) * dpr);
        const vy = Math.round((layout.h - (item.y + item.h * 0.5)) * dpr);
        const vw = Math.round(item.w * dpr);
        const vh = Math.round(item.h * dpr);

        if (gl && glProgram && glTextures[item.idx]) {
          gl.viewport(vx, vy, vw, vh);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, glTextures[item.idx]);
          gl.uniform1i(uTexLoc, 0);
          gl.uniform1f(uBlurLoc, item.blur * dpr);
          gl.uniform2f(uTexelLoc, 1 / TEX_W, 1 / TEX_H);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        } else if (ctx2d && texCanvases[item.idx]) {
          ctx2d.save();
          if (item.blur > 0.2) {
            ctx2d.filter = `blur(${(item.blur * 0.85 * dpr).toFixed(1)}px)`;
          }
          ctx2d.drawImage(
            texCanvases[item.idx],
            (item.x - item.w * 0.5) * dpr,
            (item.y - item.h * 0.5) * dpr,
            item.w * dpr,
            item.h * dpr
          );
          ctx2d.restore();
        }
      }
    };

    const scheduleAutoplay = () => {
      if (autoplayTimer) window.clearTimeout(autoplayTimer);
      if (isSingleSlide || prefersReducedMotion || isDragging || document.hidden) return;
      autoplayTimer = window.setTimeout(() => {
        if (!destroyed && !isDragging && !animating) {
          animateTo(Math.round(pos) + 1);
        }
      }, AUTOPLAY_MS);
    };

    const animateTo = (nextTarget: number, durationOverride?: number) => {
      animStartPos = pos;
      targetPos = nextTarget;
      animStartTime = performance.now();
      animDuration = prefersReducedMotion ? 0 : (durationOverride ?? TRANSITION_MS);
      animating = animDuration > 0;
      if (!animating) {
        pos = targetPos;
        const idx = modN(Math.round(pos), activeSlides.length);
        if (idx !== lastReportedIdx) {
          lastReportedIdx = idx;
          setActiveSlideIdx(idx);
        }
        scheduleAutoplay();
      }
    };

    const stepBy = (delta: number) => {
      if (isSingleSlide) return;
      if (autoplayTimer) window.clearTimeout(autoplayTimer);
      if (wheelTimer) window.clearTimeout(wheelTimer);
      if (animating) {
        queuedSteps += delta;
        return;
      }
      animateTo(Math.round(pos) + delta);
    };

    controlsRef.current = { stepBy };

    const tick = (now: number) => {
      if (destroyed) return;
      if (animating) {
        const elapsed = now - animStartTime;
        const t = Math.min(1, elapsed / animDuration);
        const eased = easeSlide(t);
        pos = lerp(animStartPos, targetPos, eased);
        if (t >= 1) {
          pos = targetPos;
          animating = false;
          if (queuedSteps !== 0) {
            const nextDelta = Math.sign(queuedSteps);
            queuedSteps -= nextDelta;
            animateTo(Math.round(pos) + nextDelta);
          } else {
            scheduleAutoplay();
          }
        }
      }

      const nearest = modN(Math.round(pos), activeSlides.length);
      if (nearest !== lastReportedIdx) {
        lastReportedIdx = nearest;
        setActiveSlideIdx(nearest);
      }

      updateBackground(pos);
      renderBikes(pos);
      rafId = requestAnimationFrame(tick);
    };

    // Drag handlers
    const onPointerDown = (e: PointerEvent) => {
      if (isSingleSlide || e.button !== 0) return;
      if (autoplayTimer) window.clearTimeout(autoplayTimer);
      if (wheelTimer) window.clearTimeout(wheelTimer);
      isDragging = true;
      setDragging(true);
      animating = false;
      queuedSteps = 0;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartPos = pos;
      dragLastX = e.clientX;
      dragLastTime = performance.now();
      dragVelocity = 0;
      dragEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      const dx = e.clientX - dragStartX;
      const stride = Math.max(240, layout.w * 0.42);
      pos = dragStartPos - dx / stride;
      const now = performance.now();
      const dt = Math.max(8, now - dragLastTime);
      dragVelocity = (e.clientX - dragLastX) / dt;
      dragLastX = e.clientX;
      dragLastTime = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      isDragging = false;
      setDragging(false);
      if (dragEl.hasPointerCapture(e.pointerId)) {
        dragEl.releasePointerCapture(e.pointerId);
      }
      const moved = pos - dragStartPos;
      let snap = Math.round(pos);
      if (Math.abs(dragVelocity) > 0.35) {
        snap = dragVelocity < 0 ? Math.ceil(pos) : Math.floor(pos);
      } else if (Math.abs(moved) > 0.14) {
        snap = moved > 0 ? Math.ceil(dragStartPos) : Math.floor(dragStartPos);
      }

      const dist = Math.abs(snap - pos);
      const fracDone = Math.max(0, Math.min(0.85, 1 - dist));
      const remainingT = 1 - invEase(fracDone);
      animateTo(snap, Math.max(380, Math.round(TRANSITION_MS * remainingT)));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onBackRef.current();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (isSingleSlide) return;
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 1) return;
      if (autoplayTimer) window.clearTimeout(autoplayTimer);
      animating = false;
      queuedSteps = 0;
      const stride = Math.max(280, layout.w * 0.45);
      pos += delta / stride;
      if (wheelTimer) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        const snap = Math.round(pos);
        const dist = Math.abs(snap - pos);
        const fracDone = Math.max(0, Math.min(0.85, 1 - dist));
        const remainingT = 1 - invEase(fracDone);
        animateTo(snap, Math.max(380, Math.round(TRANSITION_MS * remainingT)));
      }, 150);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (autoplayTimer) window.clearTimeout(autoplayTimer);
      } else if (!animating && !isDragging) {
        scheduleAutoplay();
      }
    };

    dragEl.addEventListener('pointerdown', onPointerDown);
    dragEl.addEventListener('pointermove', onPointerMove);
    dragEl.addEventListener('pointerup', onPointerUp);
    dragEl.addEventListener('pointercancel', onPointerUp);
    dragEl.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const ro = new ResizeObserver(() => {
      applyLayout();
    });
    ro.observe(heroEl);
    applyLayout();

    // Load font & image sheet, then run load-in reveal
    const runReveal = () => {
      if (destroyed) return;
      setPending(false);
      if (!prefersReducedMotion) {
        const targets = [
          wordEl,
          stageEl,
          navRef.current,
          leftArrowEl,
          rightArrowEl,
          panelRef.current,
        ].filter((el): el is HTMLElement => Boolean(el));

        targets.forEach((el, idx) => {
          el.animate(
            [
              { opacity: 0, transform: idx === 5 ? 'translateX(-50%) translateY(16px)' : undefined },
              { opacity: 1, transform: idx === 5 ? 'translateX(-50%) translateY(0px)' : undefined },
            ],
            {
              duration: 650,
              delay: idx * 70,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'both',
            }
          );
        });
      }
      scheduleAutoplay();
    };

    const loadImage = (url: string): Promise<HTMLImageElement> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${url}`));
        img.src = url;
      });

    const fontReady = document.fonts ? document.fonts.ready.catch(() => undefined) : Promise.resolve();

    if (customSlides && customSlides.length > 0) {
      Promise.all([
        fontReady,
        ...customSlides.map((s) => loadImage(s.imgUrl)),
      ])
        .then(([, ...imgs]) => {
          if (destroyed) return;
          for (const img of imgs) {
            texCanvases.push(buildStandaloneBikeTextureCanvas(img));
          }
          texturesReady = true;
          uploadTexturesToGL();
          fitWord();
          runReveal();
        })
        .catch(() => {
          if (destroyed) return;
          runReveal();
        });
    } else {
      const sheetPromise = loadImage(WEBP_URL).catch(() => loadImage(FALLBACK_PNG_URL));

      Promise.all([fontReady, sheetPromise])
        .then(([, img]) => {
          if (destroyed) return;
          for (const slide of SLIDES) {
            texCanvases.push(buildBikeTextureCanvas(img, slide));
          }
          texturesReady = true;
          uploadTexturesToGL();
          fitWord();
          runReveal();
        })
        .catch(() => {
          if (destroyed) return;
          runReveal();
        });
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      destroyed = true;
      if (autoplayTimer) window.clearTimeout(autoplayTimer);
      if (wheelTimer) window.clearTimeout(wheelTimer);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dragEl.removeEventListener('pointerdown', onPointerDown);
      dragEl.removeEventListener('pointermove', onPointerMove);
      dragEl.removeEventListener('pointerup', onPointerUp);
      dragEl.removeEventListener('pointercancel', onPointerUp);
      dragEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (gl) {
        glTextures.forEach((t) => gl!.deleteTexture(t));
      }
    };
  }, []);

  return (
    <div className="hm-hero-overlay">
      <main
        ref={heroRef}
        className={`hm-hero ${tierClass}${pending ? ' pending' : ''}`}
        aria-label="TorqueDeck Superbike Showcase"
      >
        <div ref={dotsRef} className="hm-dots" aria-hidden="true" />

        <div ref={wordRef} className="hm-word" aria-hidden="true">
          <svg ref={wordSvgRef} preserveAspectRatio="xMidYMid meet">
            <text ref={wordTextRef}>RIDE OUT</text>
          </svg>
        </div>

        <canvas ref={stageRef} className="hm-stage" aria-hidden="true" />
        <div
          ref={dragRef}
          className={`hm-drag${dragging ? ' dragging' : ''}`}
          aria-hidden="true"
        />

        <nav ref={navRef} className="hm-nav" aria-label="Showroom navigation">
          <button
            type="button"
            className="hm-nav-menu"
            aria-label="Back to bike shelf"
            title="Back to Shelf"
            onClick={() => onBackRef.current()}
          >
            <svg viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 1 1 6l5 5M1 6h12" />
            </svg>
          </button>

          <div className="hm-logo">
            {displayBrand}
            <sup>™</sup>
          </div>

          <button
            type="button"
            className="hm-nav-cta"
            onClick={onBack}
          >
            Back to Shelf
          </button>
        </nav>

        {!isSingleSlide && (
          <>
            <button
              ref={leftArrowRef}
              type="button"
              className="hm-arrow"
              aria-label="Previous paint"
              onClick={() => controlsRef.current?.stepBy(-1)}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 3.5 5.5 8 10 12.5" />
              </svg>
            </button>

            <button
              ref={rightArrowRef}
              type="button"
              className="hm-arrow"
              aria-label="Next paint"
              onClick={() => controlsRef.current?.stepBy(1)}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
          </>
        )}

        <p className="hm-sr-only" aria-live="polite">
          {`Showing ${displayBrand} ${model.name} in ${activeSlides[activeSlideIdx % activeSlides.length].name}`}
        </p>

        <section ref={panelRef} className="hm-panel" aria-label={`${model.name} Specifications`}>
          <div className="hm-panel-head">
            <h2>{`${model.name} — Specifications`}</h2>
            <button type="button" className="hm-panel-cta" onClick={onBack}>
              All Models
            </button>
          </div>

          <dl className="hm-specs">
            {specs.map((s) => (
              <div key={s.label} className="hm-spec-item">
                {s.icon}
                <div className="hm-spec-text">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
