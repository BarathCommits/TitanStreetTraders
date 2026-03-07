#!/usr/bin/env node
/**
 * Exports public/logo/logo.svg to PNG and JPEG in public/logo/
 * Run: node scripts/export-logo.mjs
 * Requires: npm install sharp
 */

import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const logoDir = join(root, 'public', 'logo');
const svgPath = join(logoDir, 'logo.svg');

// Dark T on transparent - visible on light backgrounds (uploads, social, forms)
const svgDark = readFileSync(svgPath);
const sizes = [32, 64, 128, 256, 512];

async function exportLogo() {
  // PNG: dark T on transparent so logo is visible when uploaded (white/light bg)
  for (const size of sizes) {
    await sharp(svgDark)
      .resize(size, size)
      .png()
      .toFile(join(logoDir, `logo-${size}.png`));
    console.log(`Wrote logo-${size}.png`);
  }
  await sharp(svgDark)
    .resize(512, 512)
    .png()
    .toFile(join(logoDir, 'logo.png'));
  console.log('Wrote logo.png (512x512, dark T on transparent)');

  // JPEG: SVG is white on transparent; use dark background so logo is visible
  const jpegBg = Buffer.from(
    `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" fill="#0d1117"/>
      <g transform="scale(512/24) translate(0,0)">
        <path d="M2 4h20v4H2V4zm7 4v16h6V8H9z" fill="white" fill-rule="evenodd"/>
      </g>
    </svg>`
  );
  await sharp(jpegBg)
    .jpeg({ quality: 95 })
    .toFile(join(logoDir, 'logo.jpg'));
  console.log('Wrote logo.jpg (512x512, dark bg)');

  for (const size of sizes) {
    const bgSvg = Buffer.from(
      `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${size}" height="${size}" fill="#0d1117"/>
        <g transform="scale(${size}/24) translate(0,0)">
          <path d="M2 4h20v4H2V4zm7 4v16h6V8H9z" fill="white" fill-rule="evenodd"/>
        </g>
      </svg>`
    );
    await sharp(bgSvg)
      .jpeg({ quality: 95 })
      .toFile(join(logoDir, `logo-${size}.jpg`));
    console.log(`Wrote logo-${size}.jpg`);
  }
}

exportLogo().catch((err) => {
  console.error(err);
  process.exit(1);
});
