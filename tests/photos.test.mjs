import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { getNextShoot, getShootBySlug, loosePhotos, photoShoots } from "../src/data/photos.ts";
import {
  CLOUDINARY_PHOTO_WIDTHS,
  cloudinaryPhotoLoader,
  getCloudinaryPhotoUrl,
  getCloudinaryPhotoZoomUrl,
  getPhotoRenditionWidth,
} from "../src/lib/cloudinary.ts";
import {
  getActiveStep,
  getRingPoint,
  getRingPose,
  getSceneLength,
  getSequencePosition,
  getStepScrollProgress,
  isPoseVisible,
  RING_SCALE,
} from "../src/lib/photo-ring.ts";

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");

test("keeps seven shoots in the approved order, without the private folders", async () => {
  assert.deepEqual(photoShoots.map((shoot) => shoot.slug), [
    "colecao-nova-sita",
    "atelie-sita",
    "marca-sita",
    "cafe",
    "modelos",
    "pedido-de-casamento",
    "festa-infantil",
  ]);
  const manifest = JSON.parse(await read("src/data/photos.generated.json"));
  for (const folder of ["removidas", "videos-edits", "videos-eventos", "samples"]) {
    assert.equal(manifest[folder], undefined);
  }
});

test("shows every synced photo exactly once", async () => {
  const manifest = JSON.parse(await read("src/data/photos.generated.json"));
  const shown = [...photoShoots.flatMap((shoot) => shoot.photos), ...loosePhotos];
  assert.equal(shown.length, Object.values(manifest).flat().length);
  assert.equal(new Set(shown.map((photo) => photo.src)).size, shown.length);
  assert.ok(getShootBySlug("festa-infantil").photos.some((photo) => photo.id === "menina_de_costas"));
});

test("selects at most 14 photos per shoot, opens with the cover and describes each one", () => {
  for (const shoot of photoShoots) {
    const selection = shoot.steps.flat();
    assert.ok(selection.length > 0 && selection.length <= 14, shoot.slug);
    assert.equal(new Set(selection.map((photo) => photo.id)).size, selection.length);
    assert.equal(shoot.cover, selection[0]);
    for (const photo of selection) {
      assert.doesNotMatch(photo.alt.pt, /foto \d+ de/, photo.id);
      assert.doesNotMatch(photo.alt.en, /photo \d+ of/, photo.id);
    }
    for (const photo of shoot.photos) assert.ok(photo.alt.pt && photo.alt.en);
  }
});

test("credits the profile named in the title, in both languages", () => {
  const credited = photoShoots.filter((shoot) => shoot.credit);
  assert.deepEqual(credited.map((shoot) => shoot.slug), ["colecao-nova-sita", "atelie-sita", "modelos"]);
  for (const { title, credit } of credited) {
    assert.equal(credit.url, `https://www.instagram.com/${credit.handle.slice(1)}/`);
    for (const text of Object.values(title)) assert.equal(text.split(credit.handle).length, 2);
  }
  for (const { title, credit } of photoShoots) if (!credit) assert.doesNotMatch(title.pt, /@/);
});

test("only pairs portrait photos in diptychs", () => {
  for (const step of photoShoots.flatMap((shoot) => shoot.steps)) {
    assert.ok(step.length === 1 || step.length === 2);
    if (step.length === 2) for (const photo of step) assert.ok(photo.height > photo.width, photo.id);
  }
});

test("walks the shoots in a circle and resolves unknown slugs safely", () => {
  assert.equal(getNextShoot("colecao-nova-sita").slug, "atelie-sita");
  assert.equal(getNextShoot("festa-infantil").slug, "colecao-nova-sita");
  assert.equal(getNextShoot("removidas"), undefined);
  assert.equal(getShootBySlug("diversos"), undefined);
});

test("never serves an original photo and limits renditions to fixed widths", () => {
  const source = "https://res.cloudinary.com/amh1rowo/image/upload/v1/C%C3%B3pia_de_DSC05844";
  assert.equal(
    getCloudinaryPhotoUrl(source, 1080),
    "https://res.cloudinary.com/amh1rowo/image/upload/c_limit,w_1080,q_auto,f_auto/v1/C%C3%B3pia_de_DSC05844",
  );
  for (const width of [16, 384, 750, 828, 1200, 1920, 2048, 3840]) {
    assert.ok(CLOUDINARY_PHOTO_WIDTHS.includes(getPhotoRenditionWidth(width)));
    assert.match(cloudinaryPhotoLoader({ src: source, width }), /w_(320|640|1080|1600|2400),/);
  }
  assert.deepEqual([384, 828, 1920, 3840].map(getPhotoRenditionWidth), [320, 1080, 1600, 2400]);
  assert.throws(() => getCloudinaryPhotoUrl("https://example.com/photo.jpg", 320));
  for (const photo of photoShoots.flatMap((shoot) => shoot.photos)) assert.equal(photo.src, encodeURI(decodeURI(photo.src)));
});

test("serves the zoom in 4K on the longest side, never the original", () => {
  assert.equal(
    getCloudinaryPhotoZoomUrl("https://res.cloudinary.com/amh1rowo/image/upload/v1/brownie_1"),
    "https://res.cloudinary.com/amh1rowo/image/upload/c_limit,w_3840,h_3840,q_auto:best,f_auto/v1/brownie_1",
  );
  assert.throws(() => getCloudinaryPhotoZoomUrl("https://example.com/photo.jpg"));
});

test("starts as a ring and settles each step in the centre of the stage", () => {
  const count = 14;
  const stepCount = 7;
  const point = getRingPoint(4, count);
  const ring = getRingPose({ index: 4, count, step: 2, side: 0 }, 0, stepCount);
  assert.equal(ring.scale, RING_SCALE);
  assert.deepEqual([ring.x, ring.y], [point.x, point.y]);

  for (let step = 0; step < stepCount; step += 1) {
    const position = getStepScrollProgress(step, stepCount) * getSceneLength(stepCount);
    const pose = getRingPose({ index: step * 2, count, step, side: 0 }, position, stepCount);
    assert.equal(getActiveStep(position, stepCount), step);
    for (const [key, value] of Object.entries({ x: 0, y: 0, offset: 0, rotate: 0, scale: 1, opacity: 1 })) {
      assert.ok(Math.abs(pose[key] - value) < 1e-6, `${key} no passo ${step}`);
    }
  }
});

test("holds on each step, clamps at both ends and hides ring-only photos", () => {
  assert.equal(getSequencePosition(-1, 7), 0);
  assert.equal(getSequencePosition(2.15, 7), 1);
  assert.equal(getSequencePosition(99, 7), 6);
  const extra = { index: 1, count: 14, step: null, side: 0 };
  assert.equal(isPoseVisible(getRingPose(extra, 0, 7)), true);
  assert.equal(isPoseVisible(getRingPose(extra, 1, 7)), false);
});

test("places diptych halves on opposite sides", () => {
  const left = getRingPose({ index: 0, count: 2, step: 0, side: -1 }, 1, 1);
  const right = getRingPose({ index: 1, count: 2, step: 0, side: 1 }, 1, 1);
  assert.ok(left.shift < -50 && right.shift > 50);
});

test("links the home page and menu to the photo portfolio without loading its data", async () => {
  const page = await read("src/components/HomePage.tsx");
  const navbar = await read("src/components/Navbar.tsx");
  const teaser = await read("src/components/photos/PhotosTeaser.tsx");

  assert.match(page, /<PhotosTeaser photos=\{getTeaserPhotos\(\)\} \/>\s*<About \/>/);
  assert.match(navbar, /href: localizePath\(lang, "\/fotos"\)/);
  assert.match(teaser, /href=\{localizePath\(lang, "\/fotos"\)\}/);
  for (const source of [page, navbar, teaser]) assert.doesNotMatch(source, /data\/photos/);
});

test("keeps Cloudinary credentials out of the application code", async () => {
  const script = await read("scripts/sync-photos.mjs");
  assert.match(script, /process\.env\[name\]/);
  for (const file of ["src/lib/cloudinary.ts", "src/data/photos.ts", "src/app/(pt)/fotos/page.tsx", "src/app/(pt)/fotos/[captacao]/page.tsx", "src/app/en/photos/page.tsx", "src/app/en/photos/[shoot]/page.tsx"]) {
    assert.doesNotMatch(await read(file), /API_(KEY|SECRET)/);
  }
});
