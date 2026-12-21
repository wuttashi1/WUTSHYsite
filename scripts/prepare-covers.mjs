// Only ingest public, timestamped covers uploaded by this site's media form.
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const origin = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const index = {};
const limit = 12 * 1024 * 1024;
const prefix = origin + "/storage/v1/object/public/media/covers/";
const directory = "public/cover-cache";
const deadline = Date.now() + 75000;

async function list(table) {
  const response = await fetch(`${origin}/rest/v1/${table}?select=cover_url&limit=100`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    redirect: "error", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const rows = await response.json();
  return rows.map(row => row.cover_url).filter(url => typeof url === "string" &&
    url.startsWith(prefix) && /^\d{10,16}\.(png|jpe?g|gif|webp)$/i.test(url.slice(prefix.length)));
}

async function prepare(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(20000) });
  if (!response.ok || !response.body || Number(response.headers.get("content-length")) > limit) return;
  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > limit) return;
    chunks.push(chunk);
  }
  const input = Buffer.concat(chunks);
  const options = { animated: true, limitInputPixels: 40000000 };
  const meta = await sharp(input, options).metadata();
  if (!["gif", "webp", "jpeg", "png"].includes(meta.format)) return;
  const animated = meta.pages > 1;
  const width = meta.autoOrient?.width ?? meta.width;
  const variants = {};
  for (const target of [128, 480, 1024]) {
    const size = Math.min(target, width);
    const encoder = sharp(input, options);
    if (!animated) encoder.autoOrient();
    const data = await encoder.resize({ width: size, withoutEnlargement: true })
      .webp({ quality: animated ? 74 : 82, effort: 3 }).toBuffer();
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 20);
    const file = `${hash}.webp`;
    await writeFile(`${directory}/${file}`, data);
    variants[size] = `/cover-cache/${file}`;
    if (size === width || (animated && target >= 480)) break;
  }
  index[url] = variants;
}

await mkdir(directory, { recursive: true });
if (origin && key && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(origin)) {
  const results = await Promise.allSettled(["works", "drum_kits"].map(list));
  const queue = [...new Set(results.flatMap(result => result.status === "fulfilled" ? result.value : []))];
  if (results.some(result => result.status === "rejected")) console.warn("Cover list incomplete. Using original URLs as fallback.");
  async function worker() {
    while (queue.length && Date.now() < deadline) {
      try { await prepare(queue.shift()); }
      catch { console.warn("Skipping unavailable cover. Original URL retained."); }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
}
await writeFile(".cover-index.json", JSON.stringify(index));
console.log("Prepared responsive artwork for", Object.keys(index).length, "public covers.");
