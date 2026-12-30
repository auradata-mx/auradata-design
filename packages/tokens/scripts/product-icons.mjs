// Draws the icon of every AuraData product into assets/products/<slug>: `npm run icons -w @auradata/tokens`.
// The files are committed, so products and builds never run this. Change a drawing here, never in its files.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const LIGHT = { blue: '#2563EB', violet: '#7C3AED', green: '#10B981', pink: '#EC4899', cyan: '#06B6D4', orange: '#F97316', amber: '#F59E0B' };
// The same hues, brighter, for dark backgrounds.
const DARK = { blue: '#5B8DF8', violet: '#A17BF9', green: '#34D399', pink: '#F472B6', cyan: '#22D3EE', orange: '#FB923C', amber: '#FBBF24' };
const ink = (color) => Object.fromEntries(Object.keys(LIGHT).map((key) => [key, color]));

/** Every drawing lives in a 96 x 96 box; `c` holds the colors. */
const PRODUCTS = {
  'auradata-bi': {
    name: 'AuraData BI',
    draw: (c) =>
      `<clipPath id="c"><path d="M8 62C44 60 70 40 88 6V64C70 82 44 90 8 88Z"/></clipPath><g clip-path="url(#c)"><path fill="${c.green}" d="M8 0h22v96H8z"/><path fill="${c.blue}" d="M37 0h22v96H37z"/><path fill="${c.violet}" d="M66 0h22v96H66z"/></g>`,
  },
  'auramed': {
    name: 'AuraMed',
    draw: (c) =>
      `<mask id="m"><path fill="#fff" d="M0 0h96v96H0z"/><path fill="none" stroke="#000" stroke-width="6" d="M78 -4C30 30 66 62 18 100"/></mask><clipPath id="c"><path d="M42 8H54A9 9 0 0 1 63 17V33H79A9 9 0 0 1 88 42V54A9 9 0 0 1 79 63H63V79A9 9 0 0 1 54 88H42A9 9 0 0 1 33 79V63H17A9 9 0 0 1 8 54V42A9 9 0 0 1 17 33H33V17A9 9 0 0 1 42 8Z"/></clipPath><g mask="url(#m)"><g clip-path="url(#c)"><path fill="${c.blue}" d="M0 0h96v96H0z"/><path fill="${c.green}" d="M78 -4C30 30 66 62 18 100H-9V-9Z"/></g></g>`,
  },
  'auracampus': {
    name: 'AuraCampus',
    draw: (c) =>
      `<path fill="${c.blue}" d="M42 14.500Q46 12.500 50 14.500L86 31Q91 34 86 37L50 53.500Q46 55.500 42 53.500L6 37Q1 34 6 31Z"/><path fill="${c.violet}" d="M18 50L41 60.500Q46 62.500 51 60.500L74 50V65C64 87 28 87 18 65Z"/><path fill="${c.amber}" d="M82 45L89 41.500V60C95 68 95 78 92 86H79C76 78 76 68 82 60Z"/>`,
  },
  'auratalent': {
    name: 'AuraTalent',
    draw: (c) =>
      `<circle cx="48" cy="19" r="13" fill="${c.amber}"/><path fill="${c.pink}" d="M6 26C16 42 30 44 45 44V90C22 84 6 62 6 26Z"/><path fill="${c.violet}" d="M90 26C80 42 66 44 51 44V90C74 84 90 62 90 26Z"/>`,
  },
  'auradata-sige': {
    name: 'AuraData SIGE',
    draw: (c) =>
      `<mask id="m"><path fill="#fff" d="M0 0h96v96H0z"/><path stroke="#000" stroke-width="8" stroke-linejoin="round" d="M31 43C38 48 43 54 46 63C54 42 70 22 94 6C75 30 61 54 54 78Q48 88 42 78C39 64 36 53 31 43Z"/></mask><path mask="url(#m)" fill="${c.cyan}" d="M68 14A40 40 0 1 0 87 56A33 33 0 1 1 68 14Z"/><path fill="${c.violet}" d="M31 43C38 48 43 54 46 63C54 42 70 22 94 6C75 30 61 54 54 78Q48 88 42 78C39 64 36 53 31 43Z"/>`,
  },
  'auradata-studio': {
    name: 'AuraData Studio',
    draw: (c) =>
      `<path fill="none" stroke="${c.blue}" stroke-width="11" stroke-linecap="round" d="M40 82H26A14 14 0 0 1 12 68V26A14 14 0 0 1 26 12H70A14 14 0 0 1 84 26V38"/><path fill="${c.orange}" d="M39 43Q37 37 43 39L88 55Q94 58 88 61L70 68L63 87Q60 93 57 87Z"/>`,
  },
  'auradata-design': {
    name: 'AuraData Design',
    draw: (c) =>
      `<g transform="rotate(45 48 48)"><path fill="${c.pink}" d="M45 98C40 78 24 66 22 48L32 16H45V46A8 8 0 0 0 45 61Z"/><path fill="${c.violet}" d="M51 98C56 78 72 66 74 48L64 16H51V46A8 8 0 0 1 51 61Z"/><rect x="30" y="-2" width="36" height="12" rx="4" fill="${c.orange}"/></g>`,
  },
};

const assets = fileURLToPath(new URL('../assets', import.meta.url));
const SIZES = [16, 32, 48, 180, 192, 512];
const svg = (viewBox, content) => `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="${viewBox}">${content}</svg>\n`;

/** The square around the artwork, with a small margin, so every icon is centered and weighs the same. */
async function squareBox(content, box, width) {
  const scale = 1024 / width;
  const { info } = await sharp(Buffer.from(svg(box, content)), { density: 72 * 8 })
    .resize({ width: 1024 })
    .png()
    .toBuffer()
    // Trimming runs before resizing inside one pipeline, so it needs its own.
    .then((large) => sharp(large).trim({ background: '#00000000', threshold: 1 }).toBuffer({ resolveWithObject: true }));
  const x = -info.trimOffsetLeft / scale;
  const y = -info.trimOffsetTop / scale;
  const w = info.width / scale;
  const h = info.height / scale;
  const side = Math.max(w, h) * 1.04;
  return [x + w / 2 - side / 2, y + h / 2 - side / 2, side, side].map((n) => Number(n.toFixed(2))).join(' ');
}

/** A PNG of `size`; `fill` is how much of it the artwork takes, over `background` when there is one. */
async function png(source, size, fill = 1, background = '#00000000') {
  const inner = Math.round(size * fill);
  const art = await sharp(Buffer.from(source), { density: 72 * 12 }).resize(inner, inner, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  const canvas = sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: art }]);
  return (background === '#00000000' ? canvas : canvas.flatten({ background })).png({ compressionLevel: 9 }).toBuffer();
}

/** An .ico with PNG images, which every current browser and Windows read. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

/** What a site or an app needs besides the SVGs. `white` is the one-ink version on transparent. */
async function appIcons(folder, color, white) {
  const write = (file, data) => writeFileSync(`${folder}/${file}`, data);
  for (const size of SIZES) write(`favicon-${size}.png`, await png(color, size));
  write('favicon.ico', ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(color, size) })))));
  // iOS paints transparency black and Android cuts the icon to a circle: both get a white plate and room around.
  write('apple-touch-icon.png', await png(color, 180, 0.7, '#FFFFFF'));
  write('maskable-512.png', await png(color, 512, 0.56, '#FFFFFF'));
  // Android tints it: only its transparency counts.
  write('monochrome-512.png', await png(white, 512, 0.56));
}

for (const [slug, { draw }] of Object.entries(PRODUCTS)) {
  const folder = `${assets}/products/${slug}`;
  mkdirSync(folder, { recursive: true });
  const box = await squareBox(draw(LIGHT), '0 0 96 96', 96);
  const color = svg(box, draw(LIGHT));
  const white = svg(box, draw(ink('#FFFFFF')));
  writeFileSync(`${folder}/isotipo-color.svg`, color);
  writeFileSync(`${folder}/isotipo-oscuro.svg`, svg(box, draw(DARK)));
  writeFileSync(`${folder}/isotipo-negro.svg`, svg(box, draw(ink('#000000'))));
  writeFileSync(`${folder}/isotipo-blanco.svg`, white);
  // One file for both modes of the browser: the colors change inside it.
  const names = Object.fromEntries(Object.keys(LIGHT).map((key) => [key, `var(--${key})`]));
  const vars = (colors) => `:root{${Object.entries(colors).filter(([key]) => draw(names).includes(`var(--${key})`)).map(([key, value]) => `--${key}:${value}`).join(';')}}`;
  const adaptive = draw(names).replace(/(fill|stroke)="var\((--[a-z]+)\)"/g, 'style="$1:var($2)"');
  writeFileSync(`${folder}/favicon.svg`, svg(box, `<style>${vars(LIGHT)}@media(prefers-color-scheme:dark){${vars(DARK)}}</style>${adaptive}`));
  await appIcons(folder, color, white);
}

// AuraData itself: Continua keeps its PNGs; these are the files it did not have. White on dark, as the guide asks.
const continua = `${assets}/continua`;
const image = readFileSync(`${continua}/isotipo-color.svg`, 'utf8').match(/<image[^>]+>/)[0];
const square = '0 -42.5 260 260';
const aura = svg(square, image);
const auraWhite = svg(square, readFileSync(`${continua}/isotipo-blanco.svg`, 'utf8').replace(/^<svg[^>]+>|<\/svg>\s*$/g, ''));
writeFileSync(`${continua}/favicon.svg`, svg(square, `<style>@media(prefers-color-scheme:dark){image{filter:brightness(0) invert(1)}}</style>${image}`));
writeFileSync(`${continua}/favicon.ico`, ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(aura, size) })))));
writeFileSync(`${continua}/apple-touch-icon.png`, await png(aura, 180, 0.76, '#FFFFFF'));
writeFileSync(`${continua}/maskable-512.png`, await png(aura, 512, 0.66, '#FFFFFF'));
writeFileSync(`${continua}/monochrome-512.png`, await png(auraWhite, 512, 0.66));
