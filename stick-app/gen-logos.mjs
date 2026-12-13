// Genera los logos SVG de las empresas clientes en public/images/logos
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'public', 'images', 'logos');
mkdirSync(root, { recursive: true });

const BLUE = '#2563eb';
const INK = '#0f172a';

/** Marca + logotipo tipográfico, lienzo 200×44 */
const make = (mark, word1, word2 = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="44" viewBox="0 0 200 44" font-family="Arial, Helvetica, sans-serif">
  <g fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${mark}</g>
  <text x="42" y="21" font-size="14" font-weight="bold" fill="${INK}" letter-spacing="0.5">${word1}</text>
  ${word2 ? `<text x="42" y="35" font-size="9.5" font-weight="bold" fill="#64748b" letter-spacing="2.4">${word2}</text>` : ''}
</svg>`;

const logos = {
  // Nova Bank Corp: frontispicio bancario
  'nova-bank': make(
    '<path d="M4 14 L16 6 L28 14" /><path d="M7 14 V27 M13 14 V27 M19 14 V27 M25 14 V27" /><path d="M4 27 H28" />',
    'NOVA BANK',
    'CORP',
  ),
  // Vitalis Health: pulso cardiaco en recuadro
  'vitalis-health': make(
    '<rect x="4" y="7" width="24" height="22" rx="5" /><path d="M8 18 H12 L14.5 13 L17.5 22 L19.5 18 H24" />',
    'VITALIS',
    'HEALTH',
  ),
  // HyperCloud AI: nube con nodo
  'hypercloud-ai': make(
    '<path d="M9 22 a5 5 0 0 1 .8-9.9 A7 7 0 0 1 23 12 a4.5 4.5 0 0 1 1 8.9" /><circle cx="16" cy="26" r="2.6" fill="#2563eb" stroke="none" /><path d="M16 22.5 V20" />',
    'HYPERCLOUD',
    'AI',
  ),
  // Defense Core: escudo
  'defense-core': make(
    '<path d="M16 5 L26 9 V17 C26 23 21.5 27.5 16 29.5 C10.5 27.5 6 23 6 17 V9 Z" /><path d="M11.5 17 L14.8 20.3 L20.5 14" />',
    'DEFENSE',
    'CORE',
  ),
  // Aura Commerce: bolsa de compra
  'aura-commerce': make(
    '<path d="M7 12 H25 L23.5 28 H8.5 Z" /><path d="M12 12 V10 a4 4 0 0 1 8 0 v2" />',
    'AURA',
    'COMMERCE',
  ),
  // Kinetic SaaS: rayo
  'kinetic-saas': make(
    '<path d="M17 5 L9 19 H15 L13.5 31 L23 15 H16.5 Z" fill="#2563eb" fill-opacity="0.12" />',
    'KINETIC',
    'SAAS',
  ),
};

for (const [name, svg] of Object.entries(logos)) {
  writeFileSync(join(root, `${name}.svg`), svg);
}
console.log('OK:', Object.keys(logos).length, 'logos en', root);
