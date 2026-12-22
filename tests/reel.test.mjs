import test from "node:test";
import assert from "node:assert/strict";

import { getPosterTime, getProjectBySlug, mangaProject, reelProjects } from "../src/data/projects.ts";
import {
  formatTimecode,
  getActiveTake,
  getClipStops,
  getTakeScrollProgress,
} from "../src/lib/reel.ts";

test("formats real video time as HH:MM:SS:FF at 24 fps", () => {
  assert.equal(formatTimecode(0), "00:00:00:00");
  assert.equal(formatTimecode(27.5), "00:00:27:12");
  assert.equal(formatTimecode(3661.25), "01:01:01:06");
  assert.equal(formatTimecode(Number.NaN), "00:00:00:00");
  assert.equal(formatTimecode(-4), "00:00:00:00");
});

test("cuts to each take inside its transition and clamps at both ends", () => {
  assert.equal(getActiveTake(-1, 4), 0);
  assert.equal(getActiveTake(0.5, 4), 0);
  assert.equal(getActiveTake(1.04, 4), 0);
  assert.equal(getActiveTake(1.06, 4), 1);
  assert.equal(getActiveTake(3.5, 4), 3);
  assert.equal(getActiveTake(4, 4), 3);
});

test("timeline jumps land on the take they name", () => {
  for (let index = 0; index < 4; index += 1) {
    assert.equal(getActiveTake(getTakeScrollProgress(index, 4) * 4, 4), index);
  }
});

test("sizes timeline clips by their real preview duration", () => {
  assert.deepEqual(getClipStops([1, 1, 2]), [0, 0.25, 0.5, 1]);
});

test("posters skip the black opening frame when a video has one", () => {
  const council = getProjectBySlug("conselho-deliberativo");
  const workshop = getProjectBySlug("workshop-df-previcom");
  assert.equal(getPosterTime(council.media), 4);
  assert.equal(getPosterTime(workshop.media), workshop.media.preview.start);
});

test("the reel holds the three featured landscape videos", () => {
  assert.deepEqual(reelProjects.map((project) => project.slug), [
    "spider-verse",
    "institucional-7-anos",
    "la-la-land",
  ]);
  assert.equal(mangaProject.slug, "naruto-manga-motion");
  for (const project of reelProjects) {
    assert.equal(project.media.orientation, "landscape");
    assert.match(project.grade ?? "", /^#[0-9A-F]{6}$/i);
  }
});
