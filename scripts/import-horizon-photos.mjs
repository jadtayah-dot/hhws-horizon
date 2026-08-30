/**
 * Horizon 2025 photo import — run once at build time.
 *   node scripts/import-horizon-photos.mjs
 *
 * Randomly samples N images per day from the user's local folders, resizes to
 * ~1600px on the long edge, writes optimized WebP (+ a JPG fallback), strips EXIF,
 * and emits public/images/horizon-2025/manifest.json with { src, fallback, day, alt,
 * caption, width, height } per image. The gallery reads this manifest; the Day 1 / Day 2
 * filter uses the `day` field.
 *
 * Re-running re-samples and overwrites — the random build-time sample is the gallery pool.
 */
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// --- Config (easy to change) -------------------------------------------------
const N_PER_DAY = 12; // images sampled per day
const LONG_EDGE = 1600; // px on the long edge
const WEBP_QUALITY = 82;
const JPG_QUALITY = 80;

const SRC = {
  "day-1": "C:\\Users\\jtayah\\Downloads\\Horizon photos\\Day 1 photos\\DAY 1 PHOTOS",
  "day-2": "C:\\Users\\jtayah\\Downloads\\Horizon photos\\Day 2 photos\\DAY 2 PHOTOS",
};
const OUT = join(process.cwd(), "public", "images", "horizon-2025");
const IMG_EXT = /\.(jpe?g|png|webp)$/i;

// --- Helpers -----------------------------------------------------------------
function sample(arr, n) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, Math.min(n, a.length));
}

// --- Run ---------------------------------------------------------------------
async function run() {
  const manifest = [];
  let dayLabel = { "day-1": "Day 1", "day-2": "Day 2" };

  for (const [day, folder] of Object.entries(SRC)) {
    if (!existsSync(folder)) {
      console.error(`! Source folder not found: ${folder}`);
      continue;
    }
    const files = readdirSync(folder).filter((f) => IMG_EXT.test(f) && !f.startsWith("."));
    if (files.length === 0) {
      console.error(`! No images in ${folder}`);
      continue;
    }
    const picks = sample(files, N_PER_DAY);

    const dstDir = join(OUT, day);
    rmSync(dstDir, { recursive: true, force: true });
    mkdirSync(dstDir, { recursive: true });

    let i = 0;
    for (const file of picks) {
      i += 1;
      const base = `${day}-${String(i).padStart(2, "0")}`;
      const input = sharp(join(folder, file), { failOn: "none" }).rotate(); // honor EXIF orientation, then strip
      const resized = input.resize({
        width: LONG_EDGE,
        height: LONG_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      });

      const webpInfo = await resized
        .clone()
        .webp({ quality: WEBP_QUALITY })
        .toFile(join(dstDir, `${base}.webp`));
      await resized
        .clone()
        .jpeg({ quality: JPG_QUALITY, mozjpeg: true })
        .toFile(join(dstDir, `${base}.jpg`));

      manifest.push({
        src: `/images/horizon-2025/${day}/${base}.webp`,
        fallback: `/images/horizon-2025/${day}/${base}.jpg`,
        day,
        dayLabel: dayLabel[day],
        alt: `Horizon 2025 — ${dayLabel[day]} workshop photograph ${i}`,
        caption: "",
        width: webpInfo.width,
        height: webpInfo.height,
      });
      console.log(`  ✓ ${base}.webp (${webpInfo.width}×${webpInfo.height})`);
    }
    console.log(`Imported ${picks.length} from ${day}`);
  }

  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`\nWrote manifest with ${manifest.length} photos -> ${join(OUT, "manifest.json")}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
