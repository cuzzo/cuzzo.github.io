// Copies the self-hosted font files out of node_modules into static/fonts. Run after bumping @fontsource/*.
import { copyFileSync, mkdirSync } from 'node:fs';

const FILES = [
  ['ibm-plex-serif', ['latin-400-normal', 'latin-400-italic', 'latin-600-normal']],
  ['ibm-plex-mono', ['latin-400-normal', 'latin-600-normal']],
];
mkdirSync('static/fonts', { recursive: true });
for (const [family, faces] of FILES) {
  for (const face of faces) {
    const name = `${family}-${face}.woff2`;
    copyFileSync(`node_modules/@fontsource/${family}/files/${name}`, `static/fonts/${name}`);
  }
}
copyFileSync('node_modules/@fontsource/ibm-plex-serif/LICENSE', 'static/fonts/LICENSE');
