import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const output = "public/media";
await mkdir(output, { recursive: true });
const photographs = [
  "germany-students-campus",
  "eurostep-consultation",
  "scholarship-financial-planning",
];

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

for (const width of [768, 1280, 1860]) {
  await generate(
    "images/heidelberg-students.png",
    "heidelberg-" + width + ".webp",
    (image) => image.resize(width).webp({ quality: 86 }),
  );
}

const scenes = ["campus", "library", "documents", "arrival"];
for (const [index, scene] of scenes.entries()) {
  for (const width of [480, 768]) {
    await generate(
      "images/study-scenes.png",
      scene + "-" + width + ".webp",
      (image) =>
        image
          .extract({
            left: (index % 2) * 768,
            top: Math.floor(index / 2) * 512,
            width: 768,
            height: 512,
          })
          .resize(width)
          .webp({ quality: 84 }),
    );
  }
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
await generate(
  "images/germany-students-campus.png",
  "eurostep-germany.jpg",
  (image) =>
    image.resize(1200, 630, { position: "centre" }).jpeg({ quality: 85 }),
);
await generate("favicon.svg", "logo.png", (image) =>
  image.resize(512, 512, { fit: "contain", background: "#f7f9fc" }).png(),
);
