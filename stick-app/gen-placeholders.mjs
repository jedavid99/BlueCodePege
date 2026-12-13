// Genera SVG de placeholder para las 10 imágenes de la landing Blue Codes
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'public', 'images');
mkdirSync(root, { recursive: true });

const projects = [
  { file: 'aura-ledger', name: 'AURA CAPITAL LEDGER', tag: 'Fintech · Dashboard analítico', c1: '#1d4ed8', c2: '#60a5fa', type: 'line' },
  { file: 'vitalis-biosync', name: 'VITALIS BIOSYNC', tag: 'HealthTech · Monitorización', c1: '#0e7490', c2: '#38bdf8', type: 'pulse' },
  { file: 'aura-soundworks', name: 'AURA SOUNDWORKS', tag: 'Audio · Estudio de producción', c1: '#1e3a8a', c2: '#818cf8', type: 'wave' },
  { file: 'shieldcore', name: 'SHIELDCORE', tag: 'Security · Zero-Trust', c1: '#0f766e', c2: '#5eead4', type: 'shield' },
  { file: 'kubernetes-mesh', name: 'KUBERNETES MESH', tag: 'Cloud · Orquestación', c1: '#4338ca', c2: '#a5b4fc', type: 'grid' },
  { file: 'devops-suites', name: 'SQUADS DEVOPS SUITE', tag: 'DevOps · CI/CD Pipeline', c1: '#1d4ed8', c2: '#38bdf8', type: 'bars' },
];

const chart = (type) => {
  switch (type) {
    case 'line':
      return `<polyline points="120,330 210,290 300,310 390,240 480,265 570,190 660,215 740,150" fill="none" stroke="#2563eb" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="120,330 210,290 300,310 390,240 480,265 570,190 660,215 740,150 740,400 120,400" fill="url(#area)" opacity="0.35"/>`;
    case 'pulse':
      return `<polyline points="110,300 230,300 270,240 310,350 350,270 400,300 540,300 580,235 620,355 660,285 760,300" fill="none" stroke="#0891b2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'wave':
      return Array.from({ length: 46 }, (_, i) => {
        const h = 40 + Math.abs(Math.sin(i * 0.8)) * 150 + (i % 3) * 22;
        return `<rect x="${110 + i * 15}" y="${340 - h}" width="8" height="${h}" rx="4" fill="url(#bar)"/>`;
      }).join('');
    case 'shield':
      return `<path d="M430 150 L560 195 V300 C560 375 500 425 430 455 C360 425 300 375 300 300 V195 Z" fill="none" stroke="#0d9488" stroke-width="9" stroke-linejoin="round"/>
        <path d="M375 300 l40 45 l75 -95" fill="none" stroke="#0d9488" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'grid':
      return [[0,0],[1,0],[2,0],[0,1],[2,1],[1,2],[2,2],[0,2]].map(([c, r]) =>
        `<rect x="${300 + c * 105}" y="${175 + r * 85}" width="86" height="66" rx="12" fill="none" stroke="#6366f1" stroke-width="6"/>`
      ).join('') + `<path d="M443 175 V260 M386 260 H500 M386 345 H500" stroke="#6366f1" stroke-width="5" stroke-dasharray="10 10"/>`;
    default:
      return [210, 130, 300, 175, 260, 340, 195].map((h, i) =>
        `<rect x="${135 + i * 88}" y="${400 - h}" width="54" height="${h}" rx="10" fill="url(#bar)"/>`
      ).join('');
  }
};

for (const p of projects) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" font-family="Arial, Helvetica, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef4ff"/>
    </linearGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.c2}"/><stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.c2}"/><stop offset="1" stop-color="${p.c1}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" rx="26" fill="url(#bg)"/>
  <rect x="0" y="0" width="800" height="70" fill="#f1f5f9"/>
  <circle cx="36" cy="35" r="8" fill="#f87171"/><circle cx="64" cy="35" r="8" fill="#fbbf24"/><circle cx="92" cy="35" r="8" fill="#34d399"/>
  <rect x="130" y="24" width="300" height="22" rx="11" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <rect x="0" y="70" width="96" height="430" fill="#f8fafc"/>
  <rect x="24" y="104" width="48" height="14" rx="7" fill="${p.c1}"/>
  <rect x="24" y="146" width="48" height="14" rx="7" fill="#cbd5e1"/>
  <rect x="24" y="188" width="48" height="14" rx="7" fill="#cbd5e1"/>
  <rect x="24" y="230" width="48" height="14" rx="7" fill="#cbd5e1"/>
  <rect x="128" y="98" width="270" height="46" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <rect x="418" y="98" width="270" height="46" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <rect x="146" y="114" width="120" height="14" rx="7" fill="#e2e8f0"/>
  <rect x="436" y="114" width="150" height="14" rx="7" fill="#e2e8f0"/>
  <rect x="128" y="162" width="624" height="266" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  ${chart(p.type)}
  <rect x="128" y="444" width="180" height="34" rx="17" fill="${p.c1}" opacity="0.14"/>
  <text x="152" y="467" font-size="17" font-weight="bold" fill="${p.c1}" letter-spacing="1.5">PROYECTO</text>
  <text x="152" y="46" font-size="19" font-weight="bold" fill="#334155" letter-spacing="0.5">${p.name}</text>
  <text x="740" y="466" text-anchor="end" font-size="18" fill="#94a3b8">${p.tag}</text>
</svg>`;
  writeFileSync(join(root, `${p.file}.svg`), svg);
}

const people = [
  { file: 'team-alejandro', name: 'ALEJANDRO M.', role: 'CEO & Chief Architect', c1: '#1d4ed8', c2: '#93c5fd' },
  { file: 'team-sofia', name: 'SOFÍA R.', role: 'Directora de Producto', c1: '#0e7490', c2: '#67e8f9' },
  { file: 'team-david', name: 'DAVID H.', role: 'Lead de Ingeniería', c1: '#4338ca', c2: '#a5b4fc' },
  { file: 'team-camila', name: 'CAMILA T.', role: 'Directora de Diseño', c1: '#1e40af', c2: '#bfdbfe' },
];

for (const p of people) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750" font-family="Arial, Helvetica, sans-serif">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="750" fill="url(#g)"/>
  <circle cx="300" cy="300" r="150" fill="#ffffff" opacity="0.16"/>
  <circle cx="300" cy="262" r="78" fill="#ffffff" opacity="0.85"/>
  <path d="M162 470 C162 372 224 330 300 330 C376 330 438 372 438 470 Z" fill="#ffffff" opacity="0.85"/>
  <rect x="60" y="560" width="480" height="1" fill="#ffffff" opacity="0.35"/>
  <text x="300" y="628" text-anchor="middle" font-size="40" font-weight="bold" fill="#ffffff" letter-spacing="2">${p.name}</text>
  <text x="300" y="674" text-anchor="middle" font-size="24" fill="#ffffff" opacity="0.85" letter-spacing="1">${p.role}</text>
  <text x="300" y="716" text-anchor="middle" font-size="17" fill="#ffffff" opacity="0.6" letter-spacing="4">BLUE CODES</text>
</svg>`;
  writeFileSync(join(root, `${p.file}.svg`), svg);
}

console.log('OK:', 10, 'placeholders en', root);
