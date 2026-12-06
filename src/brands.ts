export const SHEET_W = 1744;
export const SHEET_H = 2336;
export const COLS = [[0, 576], [588, 1159], [1169, 1743]] as const;
export const ROWS = [[0, 767], [778, 1536], [1546, 2335]] as const;

const SUFFIX =
  ', engineered for Indian highways, mountain passes, and city streets. Showroom collector edition with official Indian spec sheet.';

export interface BrandDef {
  i: number;
  brand: string;
  flagship: string;
  est: number;
  origin: string;
  cc: string;
  priceInr: number;
  accent: string;
  bg: string;
  desc: string;
  crop: { x: number; y: number; w: number; h: number };
}

export const BRANDS: BrandDef[] = [
  {
    brand: 'Royal Enfield', flagship: 'Classic 350 & Continental GT 650', est: 1901, origin: 'Chennai',
    cc: '349–648 CC', priceInr: 225000, accent: '#C82026', bg: '#221416',
    desc: 'Iconic thumping single and parallel-twin roadsters with timeless metal bodywork and heritage tank badges',
  },
  {
    brand: 'Bajaj Auto', flagship: 'Pulsar NS400Z & Dominar 400', est: 1945, origin: 'Pune',
    cc: '125–373 CC', priceInr: 185000, accent: '#1D74C8', bg: '#131A26',
    desc: 'Aggressive streetfighter performance machines built with triple-spark precision and muscular perimeter frames',
  },
  {
    brand: 'TVS Motor', flagship: 'Apache RR 310 & Ronin', est: 1978, origin: 'Hosur',
    cc: '125–312 CC', priceInr: 272000, accent: '#D62839', bg: '#181524',
    desc: 'Track-bred aerodynamics, race-tuned throttle response, and sharp LED fangs born from TVS Racing heritage',
  },
  {
    brand: 'Hero MotoCorp', flagship: 'Mavrick 440 & Karizma XMR', est: 1984, origin: 'New Delhi',
    cc: '100–440 CC', priceInr: 199000, accent: '#E11D48', bg: '#221318',
    desc: 'High-torque modern roadsters and sculpted full-faired sport tourers crafted for everyday Indian dominance',
  },
  {
    brand: 'Yamaha India', flagship: 'YZF-R15 V4 & MT-15', est: 1955, origin: 'Surajpur',
    cc: '149–321 CC', priceInr: 182000, accent: '#D4A348', bg: '#161622',
    desc: 'Razor-sharp Deltabox handling, liquid-cooled VVA performance, and dark-side street agility',
  },
  {
    brand: 'KTM India', flagship: '390 Duke & RC 390', est: 1934, origin: 'Chakan',
    cc: '200–399 CC', priceInr: 313000, accent: '#FF6600', bg: '#261710',
    desc: 'Lightweight trellis-frame corner carvers with WP Apex suspension and explosive single-cylinder punch',
  },
  {
    brand: 'Honda BigWing', flagship: "CB350 H'ness & CBR650R", est: 1948, origin: 'Manesar',
    cc: '300–1000 CC', priceInr: 210000, accent: '#CC1D24', bg: '#241215',
    desc: 'Refined retro-modern cruisers and screaming inline-four supersports with signature Japanese smoothness',
  },
  {
    brand: 'Suzuki India', flagship: 'Hayabusa & Gixxer SF 250', est: 1909, origin: 'Gurugram',
    cc: '155–1340 CC', priceInr: 192000, accent: '#2563EB', bg: '#121828',
    desc: 'Wind-tunnel sculpted aerodynamic hyper-tourers and oil-cooled quarter-litre sport machines',
  },
  {
    brand: 'Jawa Yezdi', flagship: 'Jawa 42 Bobber & Yezdi Adventure', est: 1929, origin: 'Pithampur',
    cc: '294–334 CC', priceInr: 212000, accent: '#B84A5E', bg: '#231317',
    desc: 'Low-slung factory-custom bobbers and rugged dual-purpose tourers steeped in classic Indian motorcycling soul',
  },
  {
    brand: 'Triumph India', flagship: 'Speed 400 & Street Triple RS', est: 1902, origin: 'Chakan',
    cc: '398–765 CC', priceInr: 234000, accent: '#C9A25E', bg: '#1A1A20',
    desc: 'British modern-classic roadster craftsmanship paired with crisp liquid-cooled torque and premium finishes',
  },
  {
    brand: 'Kawasaki India', flagship: 'Ninja ZX-10R & Z900', est: 1896, origin: 'Chakan',
    cc: '451–998 CC', priceInr: 938000, accent: '#4ADE80', bg: '#101F16',
    desc: 'Superbike-spec inline-four powerhouses finished in signature lime-green and carbon track livery',
  },
  {
    brand: 'BMW Motorrad', flagship: 'G 310 RR & S 1000 RR', est: 1923, origin: 'Chennai',
    cc: '312–999 CC', priceInr: 305000, accent: '#3B82F6', bg: '#141726',
    desc: 'Bavarian twin-spar and ShiftCam supersport precision engineered for track and highway balance',
  },
].map((b, i) => {
  const [cx0, cx1] = COLS[i % 3];
  const [ry0, ry1] = ROWS[Math.floor(i / 3) % 3];
  return {
    ...b,
    i,
    desc: b.desc + SUFFIX,
    crop: {
      x: cx0 + 6,
      y: ry0 + 6,
      w: cx1 - cx0 - 12,
      h: ry1 - ry0 - 12,
    },
  };
});

export const ENGINES = ['150–250cc Street', '300–450cc Performance', '650cc+ Twin / Superbike'] as const;
export const EDITIONS = ['Standard ABS', 'Dual-Channel Pro', 'Factory Custom / Stealth'] as const;
export const DELIVERIES = ['Showroom Pickup', 'Doorstep Flatbed Delivery'] as const;
export const LIVERIES = [
  { name: 'Heritage Chrome', cls: '' },
  { name: 'Matte Stealth', cls: 'classic' },
  { name: 'Track Livery', cls: 'canvas' },
] as const;

export const ACCORDIONS = [
  {
    title: 'Engine & Chassis Specs',
    body: 'All models meet BS6 OBD-2B norms with dual-channel ABS, slipper-assist clutch, and LED lighting across authorized Indian dealerships.',
  },
  {
    title: 'Showroom & Delivery Info',
    body: 'Pan-India delivery across 28 states and 8 union territories. Standard models dispatch within 5–7 working days; CBU/CKD superbikes within 14–21 days.',
  },
  {
    title: 'Warranty & RSA',
    body: 'Includes 3-year / 40,000 km standard manufacturer warranty and 24×7 pan-India Roadside Assistance (RSA).',
  },
] as const;

export function drawBrandPosterOnCtx(
  ctx: CanvasRenderingContext2D,
  b: BrandDef,
  x: number,
  y: number,
  w: number,
  h: number,
  logoImg?: HTMLImageElement | null
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, b.bg);
  g.addColorStop(0.55, '#19161E');
  g.addColorStop(1, '#100E14');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  const cx = x + w * 0.5;
  const cy = y + h * 0.44;
  const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.48);
  halo.addColorStop(0, 'rgba(255, 196, 120, 0.24)');
  halo.addColorStop(0.45, `${b.accent}33`);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = 'rgba(184, 137, 62, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 26, y + 26, w - 52, h - 52);

  ctx.fillStyle = 'rgba(242, 236, 226, 0.65)';
  ctx.font = '400 18px "DM Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`EST. ${b.est}`, x + 44, y + 60);
  ctx.textAlign = 'right';
  ctx.fillText(b.origin.toUpperCase(), x + w - 44, y + 60);

  ctx.save();
  ctx.translate(cx, cy - 12);

  // Use dark studio plaque for light/white logos (TVS, Yamaha, Suzuki, Jawa, Triumph, Kawasaki, BMW)
  // and warm cream plaque for dark-ink logos (Royal Enfield, Bajaj, Hero, KTM, Honda)
  const darkPlaque = [2, 4, 7, 8, 9, 10, 11].includes(b.i);
  ctx.fillStyle = darkPlaque ? 'rgba(18, 16, 22, 0.94)' : 'rgba(242, 236, 226, 0.96)';
  ctx.strokeStyle = '#B8893E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-165, -96, 330, 178, 18);
  ctx.fill();
  ctx.stroke();

  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const maxW = 276;
    const maxH = 140;
    const scale = Math.min(maxW / logoImg.naturalWidth, maxH / logoImg.naturalHeight);
    const dw = logoImg.naturalWidth * scale;
    const dh = logoImg.naturalHeight * scale;
    ctx.drawImage(logoImg, -dw / 2, -7 - dh / 2, dw, dh);
  } else {
    ctx.fillStyle = darkPlaque ? '#F2ECE2' : '#111116';
    ctx.font = '700 40px "Oswald", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.brand.toUpperCase(), 0, 8);
  }
  ctx.restore();

  ctx.fillStyle = 'rgba(184, 137, 62, 0.2)';
  ctx.strokeStyle = '#B8893E';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - 88, y + h - 208, 176, 34, 17);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F3B562';
  ctx.textAlign = 'center';
  ctx.font = '500 17px "DM Mono", monospace';
  ctx.fillText(b.cc, cx, y + h - 185);

  ctx.fillStyle = '#F2ECE2';
  ctx.font = '600 44px "Oswald", "Arial Narrow", sans-serif';
  ctx.fillText(b.brand.toUpperCase(), cx, y + h - 114);

  ctx.fillStyle = 'rgba(242, 236, 226, 0.68)';
  ctx.font = 'italic 400 21px "Newsreader", Georgia, serif';
  ctx.fillText(b.flagship, cx, y + h - 72);

  ctx.restore();
}

export function loadAllBrandLogos(basePath = '/logos/'): Promise<(HTMLImageElement | null)[]> {
  return Promise.all(
    BRANDS.map(
      (b) =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = `${basePath}${b.i}.png`;
        })
    )
  );
}

export function buildCompositeSheet(logos?: (HTMLImageElement | null)[]) {
  const c = document.createElement('canvas');
  c.width = SHEET_W;
  c.height = SHEET_H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, SHEET_W, SHEET_H);
  for (let i = 0; i < 9; i++) {
    const b = BRANDS[i];
    drawBrandPosterOnCtx(ctx, b, b.crop.x, b.crop.y, b.crop.w, b.crop.h, logos?.[i]);
  }
  return { canvas: c, dataUrl: c.toDataURL('image/png') };
}

export function buildExtraPoster(b: BrandDef, logoImg?: HTMLImageElement | null) {
  const c = document.createElement('canvas');
  c.width = b.crop.w;
  c.height = b.crop.h;
  const ctx = c.getContext('2d')!;
  drawBrandPosterOnCtx(ctx, b, 0, 0, b.crop.w, b.crop.h, logoImg);
  return c.toDataURL('image/png');
}
