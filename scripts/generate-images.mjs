import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { CONTENT_IMAGE_WIDTHS, PRODUCT_IMAGE_WIDTHS } from '../src/data/images.mjs';

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, 'public', 'images');
const SOURCES = [
  { dir: path.join(IMAGES_DIR, 'products'), widths: PRODUCT_IMAGE_WIDTHS, withOg: true },
  { dir: path.join(IMAGES_DIR, 'uploads'), widths: CONTENT_IMAGE_WIDTHS, withOg: false },
  { file: path.join(IMAGES_DIR, 'og-default.png'), widths: CONTENT_IMAGE_WIDTHS, withOg: false },
];
const OG_SIZE = 800;
const RASTER_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif']);
const VARIANT_PATTERN = /-\d+\.(webp|avif)$/i;
const OG_PATTERN = /-og\.jpe?g$/i;

const exists = async (filePath) => {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
};

const isVariant = (fileName) => VARIANT_PATTERN.test(fileName);

const isSource = (fileName) => {
  const ext = path.extname(fileName).slice(1).toLowerCase();
  return RASTER_EXTENSIONS.has(ext) && !isVariant(fileName) && !OG_PATTERN.test(fileName);
};

const isFresh = async (source, target) => {
  if (!(await exists(target))) return false;
  const [sourceStat, targetStat] = await Promise.all([stat(source), stat(target)]);
  return targetStat.mtimeMs >= sourceStat.mtimeMs;
};

const collectSources = async ({ dir, file }) => {
  if (file) return (await exists(file)) ? [file] : [];

  const entries = await readdir(dir, { withFileTypes: true });
  const sources = [];

  for (const entry of entries) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      sources.push(...(await collectSources({ dir: entryPath })));
      continue;
    }
    if (isSource(entry.name)) sources.push(entryPath);
  }

  return sources;
};

const convert = async ({ source, widths, withOg }) => {
  const dir = path.dirname(source);
  const base = path.basename(source, path.extname(source));
  const relative = path.relative(ROOT, source);
  let generated = 0;
  let skipped = 0;

  for (const width of widths) {
    const variants = [
      {
        target: path.join(dir, `${base}-${width}.webp`),
        encode: (image) => image.webp({ quality: 80 }),
      },
      {
        target: path.join(dir, `${base}-${width}.avif`),
        encode: (image) => image.avif({ quality: 55 }),
      },
    ];

    for (const variant of variants) {
      if (await isFresh(source, variant.target)) {
        skipped += 1;
        continue;
      }
      const pipeline = sharp(source).resize({ width, withoutEnlargement: true });
      await variant.encode(pipeline).toFile(variant.target);
      generated += 1;
    }
  }

  if (withOg) {
    const ogTarget = path.join(dir, `${base}-og.jpg`);
    if (await isFresh(source, ogTarget)) {
      skipped += 1;
    } else {
      await sharp(source)
        .resize({ width: OG_SIZE, height: OG_SIZE, fit: 'cover', position: 'centre' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(ogTarget);
      generated += 1;
    }
  }

  console.log(
    `[images] ${relative} → ${base}-{${widths.join(',')}}.{webp,avif}${withOg ? ` + ${base}-og.jpg` : ''}`,
  );

  return { generated, skipped };
};

const run = async () => {
  let generated = 0;
  let skipped = 0;

  for (const entry of SOURCES) {
    if (entry.dir && !(await exists(entry.dir))) {
      console.log(`[images] ${path.relative(ROOT, entry.dir)} tidak ditemukan, dilewati.`);
      continue;
    }

    for (const source of await collectSources(entry)) {
      const result = await convert({ source, widths: entry.widths, withOg: entry.withOg });
      generated += result.generated;
      skipped += result.skipped;
    }
  }

  console.log(`[images] selesai. dibuat ${generated}, dilewati ${skipped}.`);
};

run().catch((error) => {
  console.error('[images] gagal:', error);
  process.exitCode = 1;
});
