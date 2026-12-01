// Shared drawing kit for the Getting Better skating-drill diagrams.
// Drawn 22 Oct 2026, approved by the owner 28 Oct 2026, built for the site by
// site/scripts/build-drills.mjs. This directory is the source; the drafts under
// project/getting_better_drafts/ are the review-era copy and are not read by the site.
//
// Every drill diagram is a TOP-DOWN view of a small patch of ice. Units are feet;
// the default patch is 24 ft wide by 14 ft high, drawn at 30 px per foot.
//
// Conventions (the legend draws them, so every diagram reads the same):
//   - LEFT foot is blue, RIGHT foot is orange.
//   - A solid skate = foot on the ice. A hollow (outlined) skate = foot lifted.
//   - A solid line = the path a blade carves on the ice, arrow at the end.
//   - A dotted line = in the air (a jump), arrow at landing.
//   - A grey wide arrow = direction of travel.
//   - Circled numbers = the order of the steps.
//   - Short hatch marks beside a blade = snow spray (a stop).
//   - Edge labels sit beside a track: "IN" = inside edge, "OUT" = outside edge.
//
// TEXT SIZE (28 Oct 2026). The drawings scale to the text column: on a 388 px phone a
// 22 ft canvas renders about 359 px wide, a factor of ~0.54. Labels were first sized at
// 0.40-0.50 ft, which is 6.5-7.5 CSS px there, too small to read. Every label size a
// module asks for is now multiplied by TEXT_SCALE and floored at TEXT_MIN, which lands
// all text at about 10-11.5 px on that phone. Modules keep their original relative sizes.
//
// FLOOR RAISED (1 Dec 2026). On a 320 px phone the text column is 291.2 px, so the 22 ft
// (660 unit) canvas renders at a factor of 0.441 and the old 0.62 ft floor was 8.2 px; 762
// of 1,064 text runs sat on it. 11 px there needs 11 / 0.441 / 30 = 0.83 ft; TEXT_MIN is
// 0.84 ft (11.1 px at 320, about 13.7 px at 388). Almost every label now renders at the
// floor, so the drills were re-laid-out around it, and the legend wraps to a second row
// rather than running off the right edge.
// Right-foot TEXT uses COL.Rtext, a darker orange that reaches 4.5:1 on the ice colour;
// strokes, skates and tracks keep COL.R.
//
// Angles are in degrees, 0 = pointing right (+x), 90 = pointing down the page (+y).
// A skate's angle is the direction its TOE points.

export const PX = 30;
export const COL = {
  L: '#1f6fd1',
  R: '#e0731b',
  Rtext: '#b2570e', // 4.65:1 on the ice colour, 4.93:1 on white
  ice: '#f4f9fd',
  rim: '#c9dbe8',
  travel: '#9aa7b2',
  ink: '#22303c',
  muted: '#5b6b78',
  spray: '#7fa6c4',
};

export const TEXT_SCALE = 1.4;
export const TEXT_MIN = 0.84;
/** Rendered font size in feet for a requested label size. */
export const fs = (size) => Math.max(size * TEXT_SCALE, TEXT_MIN);
/** Text colour for a stroke colour: the right-foot orange is darkened for contrast. */
const tc = (c) => (c === COL.R ? COL.Rtext : c);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const r = (n) => Math.round(n * PX * 10) / 10;

/**
 * Lay out legend keys ([glyphWidth, glyph(x, y), label], feet) left to right under a
 * drawing w feet wide whose ice panel is h feet high, wrapping onto further rows when they
 * do not fit one. Returns the legend group and the total canvas height in feet. Shared by
 * the skate legend below and the replacement legends in figure.mjs and office_stick.mjs.
 * Text width is estimated at 0.52 em a character, generous for system-ui lower case.
 */
export const LEGEND_ROW = 1.15;
export function legend(keys, w, h) {
  const size = fs(0.42), gap = 0.22, tw = (s) => s.length * size * 0.52, minBetween = 0.6, pad = 0.6;
  const width = ([gw, , s]) => gw + gap + tw(s);
  const rows = [[]];
  let used = 0;
  for (const k of keys) {
    const need = width(k) + (rows.at(-1).length ? minBetween : 0);
    if (rows.at(-1).length && used + need > w - 2 * pad) { rows.push([]); used = 0; }
    used += width(k) + (rows.at(-1).length ? minBetween : 0);
    rows.at(-1).push(k);
  }
  // Every row uses the first row's spacing, so the keys line up loosely in columns.
  const tot0 = rows[0].reduce((a, k) => a + width(k), 0);
  const between = rows[0].length > 1 ? Math.max(minBetween, (w - 2 * pad - tot0) / (rows[0].length - 1)) : 0;
  let g = '';
  rows.forEach((row, ri) => {
    const y = h + 0.75 + ri * LEGEND_ROW;
    let x = pad;
    for (const [gw, glyph, s] of row) {
      g += glyph(x, y) + `<text x="${r(x + gw + gap)}" y="${r(y + size * 0.34)}" font-size="${r(size)}" fill="${COL.muted}">${esc(s)}</text>`;
      x += gw + gap + tw(s) + between;
    }
  });
  return { g: `<g>${g}</g>`, H: h + 1.4 + (rows.length - 1) * LEGEND_ROW };
}
/** Replace a finished drawing's legend (its last <g>) with these keys, resizing the canvas. */
export function relegend(svg, keys, w, h) {
  const i = svg.lastIndexOf('<g>');
  const { g, H } = legend(keys, w, h);
  return (svg.slice(0, i) + g + '</svg>').replace(/viewBox="0 0 ([\d.]+) [\d.]+" width="([\d.]+)" height="[\d.]+"/,
    `viewBox="0 0 $1 ${r(H)}" width="$2" height="${r(H)}"`);
}

/**
 * Hide every drawn <text> from assistive technology, leaving <title> and <desc> as the
 * drill's only accessible text. Same treatment as hideLabels in site/scripts/lib/rink.mjs.
 *
 * `role="img"` should make an SVG's children presentational, but Chrome still exposes each
 * <text> in the accessibility tree after the description, so a screen reader can read step
 * numbers, IN/OUT tags and legend words as noise after the <desc>, which already says it in
 * sentences.
 *
 * ATTRIBUTE ONLY: nothing visual changes. Idempotent. The attribute goes FIRST so anything
 * parsing `<text\b([^>]*)>` still sees every other attribute unchanged.
 *
 * Exported because figure.mjs and office_stick.mjs splice a replacement legend in AFTER
 * svg() returns, so the call inside svg() cannot reach those labels.
 */
export function hideLabels(svg) {
  return svg.replace(/<text\b(?![^>]*\baria-hidden=)/g, '<text aria-hidden="true"');
}

/** Start a diagram. Returns a builder; call .svg() at the end. */
const legendFn = legend;
export function diagram({ title, w = 22, h = 11, legend = true, desc = '' } = {}) {
  const parts = [];
  const legendH = legend ? 1.4 : 0;
  const W = w, H = h + legendH;
  const add = (s) => { parts.push(s); return api; };

  const api = {
    w, h,
    /** A blade glyph. foot 'L'|'R'; lifted draws it hollow. */
    skate(x, y, angle, foot, { lifted = false, label = '', len = 1.6 } = {}) {
      const c = COL[foot];
      const L = len * PX, Wd = 0.4 * PX;
      const fill = lifted ? 'none' : c;
      const dash = lifted ? ' stroke-dasharray="3 2"' : '';
      add(`<g transform="translate(${r(x)} ${r(y)}) rotate(${angle})">` +
        `<rect x="${-L / 2}" y="${-Wd / 2}" width="${L}" height="${Wd}" rx="${Wd / 2}" fill="${fill}" stroke="${c}" stroke-width="2"${dash}/>` +
        `<path d="M ${L / 2 - 2} ${-Wd / 2 - 3} L ${L / 2 + 7} 0 L ${L / 2 - 2} ${Wd / 2 + 3} Z" fill="${c}"/>` +
        `</g>`);
      if (label) api.text(x, y - 0.85, label, { size: 0.5, color: c, weight: 600 });
      return api;
    },
    /** A carved path. d is an SVG path in FEET (M x y C ... ). */
    track(d, foot, { air = false, arrow = true, width = 3, edge = '', edgeAt = null } = {}) {
      const c = foot === 'travel' ? COL.travel : COL[foot] || COL.ink;
      const scaled = d.replace(/-?\d*\.?\d+/g, (n) => String(r(Number(n))));
      const dash = air ? ' stroke-dasharray="2 7" stroke-linecap="round"' : '';
      const mk = arrow ? ` marker-end="url(#ah-${foot})"` : '';
      add(`<path d="${scaled}" fill="none" stroke="${c}" stroke-width="${width}"${dash}${mk}/>`);
      if (edge && edgeAt) api.tag(edgeAt[0], edgeAt[1], edge, foot);
      return api;
    },
    /** Grey wide arrow for direction of travel, from (x1,y1) to (x2,y2). */
    travel(x1, y1, x2, y2) {
      add(`<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${COL.travel}" stroke-width="9" stroke-opacity="0.45" marker-end="url(#ah-travel)"/>`);
      return api;
    },
    /** Small rounded tag, e.g. IN / OUT, in the foot colour. */
    tag(x, y, text, foot = 'ink') {
      const c = COL[foot] || COL.ink;
      const size = fs(0.44), th = size * 1.42;
      const tw = size * 0.7 * text.length + 0.42;
      add(`<rect x="${r(x - tw / 2)}" y="${r(y - th / 2)}" width="${r(tw)}" height="${r(th)}" rx="7" fill="#fff" stroke="${c}" stroke-width="1.5"/>` +
        `<text x="${r(x)}" y="${r(y + size * 0.36)}" text-anchor="middle" font-size="${r(size)}" font-weight="700" fill="${tc(c)}">${esc(text)}</text>`);
      return api;
    },
    /** Circled step number. */
    step(x, y, n) {
      const size = fs(0.46);
      add(`<circle cx="${r(x)}" cy="${r(y)}" r="${r(size * 0.78)}" fill="${COL.ink}"/>` +
        `<text x="${r(x)}" y="${r(y + size * 0.35)}" text-anchor="middle" font-size="${r(size)}" font-weight="700" fill="#fff">${n}</text>`);
      return api;
    },
    /** Plain text in feet coordinates. */
    text(x, y, s, { size = 0.48, color = COL.muted, anchor = 'middle', weight = 400 } = {}) {
      add(`<text x="${r(x)}" y="${r(y)}" text-anchor="${anchor}" font-size="${r(fs(size))}" font-weight="${weight}" fill="${tc(color)}">${esc(s)}</text>`);
      return api;
    },
    /** Snow spray: short hatch marks fanning out on one side of a point, toward angle. */
    spray(x, y, angle, { n = 5, len = 0.9, spread = 50 } = {}) {
      for (let i = 0; i < n; i++) {
        const a = (angle - spread / 2 + (spread * i) / (n - 1)) * Math.PI / 180;
        const x1 = x + Math.cos(a) * 0.35, y1 = y + Math.sin(a) * 0.35;
        const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
        add(`<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${COL.spray}" stroke-width="2" stroke-linecap="round"/>`);
      }
      return api;
    },
    /** A cone or marker on the ice (for slaloms and turns). */
    cone(x, y) {
      add(`<path d="M ${r(x)} ${r(y - 0.3)} L ${r(x + 0.25)} ${r(y + 0.22)} L ${r(x - 0.25)} ${r(y + 0.22)} Z" fill="#f2b705" stroke="#b58500" stroke-width="1"/>`);
      return api;
    },
    /** A painted line on the ice (e.g. a blue line or a reference line), feet coords. */
    iceLine(x1, y1, x2, y2, color = '#c33') {
      add(`<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${color}" stroke-width="4" stroke-opacity="0.5"/>`);
      return api;
    },
    raw(s) { return add(s); },
    svg() {
      const arrows = ['L', 'R', 'ink', 'travel'].map((k) => {
        const c = k === 'travel' ? COL.travel : COL[k] || COL.ink;
        return `<marker id="ah-${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="${k === 'travel' ? 3 : 5}" markerHeight="${k === 'travel' ? 3 : 5}" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${c}"/></marker>`;
      }).join('');
      let leg = '', Hc = H;
      if (legend) {
        const mini = (x, y, foot, lifted) => {
          const c = COL[foot];
          return `<rect x="${r(x)}" y="${r(y - 0.14)}" width="${r(0.8)}" height="${r(0.28)}" rx="4" fill="${lifted ? 'none' : c}" stroke="${c}" stroke-width="2"${lifted ? ' stroke-dasharray="3 2"' : ''}/>`;
        };
        const line = (x, y, stroke) => `<line x1="${r(x)}" y1="${r(y)}" x2="${r(x + 1.1)}" y2="${r(y)}" ${stroke}/>`;
        const keys = [
          [0.8, (x, y) => mini(x, y, 'L'), 'left foot'],
          [0.8, (x, y) => mini(x, y, 'R'), 'right foot'],
          [0.8, (x, y) => mini(x, y, 'L', true), 'lifted'],
          [1.1, (x, y) => line(x, y, `stroke="${COL.ink}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"`), 'in the air'],
          [1.1, (x, y) => line(x, y, `stroke="${COL.travel}" stroke-width="8" stroke-opacity="0.45"`), 'travel'],
        ];
        const L = legendFn(keys, w, h);
        leg = L.g; Hc = L.H;
      }
      return hideLabels(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * PX} ${r(Hc)}" width="${W * PX}" height="${r(Hc)}" role="img" aria-labelledby="t" aria-describedby="d" font-family="system-ui, -apple-system, Segoe UI, sans-serif">` +
        `<title id="t">${esc(title || '')}</title><desc id="d">${esc(desc)}</desc>` +
        `<defs>${arrows}</defs>` +
        `<rect x="2" y="2" width="${w * PX - 4}" height="${h * PX - 4}" rx="18" fill="${COL.ice}" stroke="${COL.rim}" stroke-width="3"/>` +
        parts.join('') + leg + `</svg>`);
    },
  };
  return api;
}
