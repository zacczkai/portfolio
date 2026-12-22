import test from "node:test";
import assert from "node:assert/strict";
import { getPathLanguage, localizePath, stripLanguage, switchLanguagePath } from "../src/lib/routes.ts";
import { keepWhole } from "../src/lib/typography.ts";

const pairs = [
  ["/", "/en"],
  ["/#contato", "/en#contato"],
  ["/?ver=contato", "/en?ver=contato"],
  ["/fotos", "/en/photos"],
  ["/fotos?ver=contato", "/en/photos?ver=contato"],
  ["/fotos/cafe", "/en/photos/cafe"],
  ["/projetos", "/en/projects"],
  ["/projetos#video", "/en/projects#video"],
  ["/projetos/valia-investimentos", "/en/projects/valia-investimentos"],
];

test("maps every Portuguese address to English and back", () => {
  for (const [pt, en] of pairs) {
    assert.equal(localizePath("pt", pt), pt);
    assert.equal(localizePath("en", pt), en);
    assert.equal(stripLanguage(en), pt);
    assert.equal(stripLanguage(pt), pt);
    assert.equal(switchLanguagePath(pt, "en"), en);
    assert.equal(switchLanguagePath(en, "pt"), pt);
    assert.equal(switchLanguagePath(en, "en"), en);
  }
});

test("reads the language only from the /en prefix", () => {
  assert.equal(getPathLanguage("/en"), "en");
  assert.equal(getPathLanguage("/en/photos"), "en");
  assert.equal(getPathLanguage("/energia"), "pt");
  assert.equal(getPathLanguage("/projetos/en"), "pt");
});

test("never splits DF-Previcom at the hyphen", () => {
  assert.equal(keepWhole("na DF-Previcom, em"), "na DF\u2060-\u2060Previcom, em");
  assert.equal(keepWhole("DF-PREVICOM"), "DF\u2060-\u2060PREVICOM");
  assert.equal(keepWhole("pós-graduação"), "pós-graduação");
});
