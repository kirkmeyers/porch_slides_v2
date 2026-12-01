// Turn a ProPresenter presentation (.pro, or a .probundle's .pro) into the
// theme file shape this app reads: Theme.3 { 1: Slide, 2: name }, one entry
// per slide. Use it when a series look arrives as a sample presentation
// instead of a ProPresenter theme.
//
//   node scripts/pro-to-theme.mjs <in.pro> <out/Theme.bin> "Slide name" ["Slide name" ...]
//
// Names go to the presentation's slides in order. The sample text in each
// text box is swapped for a placeholder, so no sermon or Bible text is kept.
//
// Presentation layout (schema-less): Presentation.13 cue { 10 action {
//   23 slide type { 2 presentation slide { 1 Slide } } } }

import { readFileSync, writeFileSync } from 'node:fs';
import { decode, encode, get, getAll, getMessage, asString, messageField, stringField } from '../src/protobuf.js';
import { rewriteElement } from '../src/elements.js';
import { fillRtf } from '../src/propresenter.js';

const [, , input, output, ...names] = process.argv;
if (!input || !output || !names.length) {
  console.error('Usage: node scripts/pro-to-theme.mjs <in.pro> <out/Theme.bin> "Slide name" ...');
  process.exit(1);
}

const slides = [];
for (const cue of getAll(decode(readFileSync(input)), 13)) {
  for (const action of getAll(decode(cue.value), 10)) {
    const type = getMessage(decode(action.value), 23);
    const pres = type && getMessage(type, 2);
    const slide = pres && getMessage(pres, 1);
    if (slide) slides.push(slide);
  }
}
if (slides.length !== names.length) {
  console.error(`The presentation has ${slides.length} slides; ${names.length} names given.`);
  process.exit(1);
}

// A sample that opens with a verse number leaves \super among the run's
// opening codes, which the export would carry into every slide's text.
const plainStart = rtf => {
  const at = rtf.indexOf('\\partightenfactor0') + '\\partightenfactor0'.length;
  return rtf.slice(0, at) + rtf.slice(at).replace(/^(\s*(?:\\(?!super)[A-Za-z]+-?\d* ?\n?)*)\\super /, '$1');
};
const SAMPLE = 'Sample text';

const entries = slides.map((slide, i) =>
  messageField(3, [
    messageField(1, slide.map(f => {
      if (f.field !== 1) return f;
      const el = getMessage(decode(f.value), 1);
      const text = el && getMessage(el, 13);
      const rtf = text && asString(get(text, 5));
      if (!rtf || !/\\fcharset0 /.test(rtf)) return f;
      const value = rewriteElement(f.value, { rtf: fillRtf(plainStart(rtf), SAMPLE), dropRanges: true, length: SAMPLE.length });
      return { ...f, value };
    })),
    stringField(2, names[i]),
  ]),
);
writeFileSync(output, encode(entries));
console.log(`Wrote ${output}: ${names.join(', ')}`);
