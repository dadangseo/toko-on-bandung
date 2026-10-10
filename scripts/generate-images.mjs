import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PRODUCTS_DIR = path.join(ROOT, 'public', 'images', 'products');
const WIDTHS = [400, 800];
const OG_SIZE = 800;
const RASTER_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif']);
const VARIANT_PATTERN = /^(.*)-(\d+)\.(webp|avif)$/i;
const OG_PATTERN = /-og\.jpe?g$/i;

const exists = async (filePath) => {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
};

const isVariant = (fileName) => {
  const match = VARIANT_PATTERN.exec(fileName);
  return Boolean(match && WIDTHS.includes(Number(match[2])));
};

const isSource = (fileName) => {
  const ext = path.extname(fileName).slice(1).toLowerCase();
  return RASTER_EXTENSIONS.has(ext) && !isVariant(fileName) && !OG_PATTERN.test(fileName);
};

const isFresh = async (source, target) => {
  if (!(await exists(target))) return false;
  const [sourceStat, targetStat] = await Promise.all([stat(source), stat(target)]);
  return targetStat.mtimeMs >= sourceStat.mtimeMs;
};

const collectSources = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const sources = [];

  for (const entry of entries) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      sources.push(...(await collectSources(entryPath)));
      continue;
    }
    if (isSource(entry.name)) sources.push(entryPath);
  }

  return sources;
};

const run = async () => {
  if (!(await exists(PRODUCTS_DIR))) {
    console.log('[images] public/images/products tidak ditemukan, dilewati.');
    return;
  }

  const sources = await collectSources(PRODUCTS_DIR);

  let generated = 0;
  let skipped = 0;

  for (const source of sources) {
    const dir = path.dirname(source);
    const base = path.basename(source, path.extname(source));
    const relative = path.relative(PRODUCTS_DIR, source);

    for (const width of WIDTHS) {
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

    console.log(`[images] ${relative} → ${base}-{${WIDTHS.join(',')}}.{webp,avif} + ${base}-og.jpg`);
  }

  console.log(`[images] selesai. dibuat ${generated}, dilewati ${skipped}.`);
};

run().catch((error) => {
  console.error('[images] gagal:', error);
  process.exitCode = 1;
});
