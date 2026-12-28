import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const output = "public/media";
await mkdir(output, { recursive: true });
const photographs = [
  "germany-students-campus",
  "eurostep-consultation",
  "scholarship-financial-planning",
];
const admissions = { govind: " (1)", sandeep: "", lahari: " (2)" };

async function generate(source, name, transform) {
  const file = output + "/" + name;
  const existing = await stat(file).catch(() => null);
  if (
    existing &&
    existing.mtimeMs >
      Math.max(
        (await stat(source)).mtimeMs,
        (await stat(new URL(import.meta.url))).mtimeMs,
      )
  )
    return;
  await transform(sharp(source)).toFile(file);
}

for (const photo of photographs) {
  for (const width of [480, 768, 1122]) {
    await generate(
      "images/" + photo + ".png",
      photo + "-" + width + ".webp",
      (image) => image.resize(width).webp({ quality: 82 }),
    );
  }
}
for (const [student, suffix] of Object.entries(admissions)) {
  const source =
    "images/WhatsApp Image 2026-09-12 at 1.31.15 PM" + suffix + ".jpeg";
  for (const width of [480, 768, 1079]) {
    await generate(source, student + "-admission-" + width + ".webp", (image) =>
      image.resize(width).webp({ quality: width === 1079 ? 94 : 85 }),
    );
  }
}
await generate(
  "images/germany-students-campus.png",
  "eurostep-germany.jpg",
  (image) =>
    image.resize(1200, 630, { position: "centre" }).jpeg({ quality: 85 }),
);
await generate("favicon.svg", "logo.png", (image) =>
  image.resize(512, 512, { fit: "contain", background: "#f7f9fc" }).png(),
);
