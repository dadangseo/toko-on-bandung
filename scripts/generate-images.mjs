import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PRODUCTS_DIR = path.join(ROOT, 'public', 'images', 'products');
const WIDTHS = [400, 800];
const SOURCE_BASENAMES = ['galleryImage', 'image'];
const SOURCE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'avif', 'svg'];

const exists = async (filePath) => {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
};

const findSource = async (dir) => {
  for (const base of SOURCE_BASENAMES) {
    for (const ext of SOURCE_EXTENSIONS) {
      const candidate = path.join(dir, `${base}.${ext}`);
      if (await exists(candidate)) return { file: candidate, base };
    }
  }
  return null;
};

const isFresh = async (source, target) => {
  if (!(await exists(target))) return false;
  const [sourceStat, targetStat] = await Promise.all([stat(source), stat(target)]);
  return targetStat.mtimeMs >= sourceStat.mtimeMs;
};

const run = async () => {
  if (!(await exists(PRODUCTS_DIR))) {
    console.log('[images] public/images/products tidak ditemukan, dilewati.');
    return;
  }

  const entries = await readdir(PRODUCTS_DIR, { withFileTypes: true });
  const dirs = entries.filter((entry) => entry.isDirectory());

  let generated = 0;
  let skipped = 0;

  for (const dir of dirs) {
    const dirPath = path.join(PRODUCTS_DIR, dir.name);
    const source = await findSource(dirPath);

    if (!source) {
      console.warn(`[images] dilewati (tidak ada gambar sumber): ${dir.name}`);
      continue;
    }

    for (const width of WIDTHS) {
      const variants = [
        { target: path.join(dirPath, `${source.base}-${width}.webp`), encode: (image) => image.webp({ quality: 80 }) },
        { target: path.join(dirPath, `${source.base}-${width}.avif`), encode: (image) => image.avif({ quality: 55 }) },
      ];

      for (const variant of variants) {
        if (await isFresh(source.file, variant.target)) {
          skipped += 1;
          continue;
        }
        const pipeline = sharp(source.file).resize({ width, withoutEnlargement: true });
        await variant.encode(pipeline).toFile(variant.target);
        generated += 1;
      }
    }

    console.log(`[images] ${dir.name} → ${source.base}-{${WIDTHS.join(',')}}.{webp,avif}`);
  }

  console.log(`[images] selesai. dibuat ${generated}, dilewati ${skipped}.`);
};

run().catch((error) => {
  console.error('[images] gagal:', error);
  process.exitCode = 1;
});
