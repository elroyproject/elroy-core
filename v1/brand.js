/* ==========================================================================
   THE BRAND PAGE (index.html): everything in this folder, live
   ==========================================================================
   Shows the one true copy of the color system, read live from colors.js
   and atlas.css, with contrast checks, and the Climate Color Wheel with
   buttons to download it. Nothing on the page is typed in by hand.
   ========================================================================== */

import { COLORS, COLOR_KEYS, getColor, colorValue } from "./colors.js";
import { renderSiteFoot } from "./site-foot.js";
import { renderWheel, wheelSVG, FONT_CSS } from "./wheel.js";

renderSiteFoot(document.getElementById("siteFoot"), "", { name: "The Elroy Project core" });

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- contrast (WCAG 2) ---------- */
const rgb = hex => [0, 2, 4].map(i => parseInt(hex.replace("#", "").slice(i, i + 2), 16));
const lum = c => {
  const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => a.map((v, i) => Math.round(v * t + b[i] * (1 - t)));   // t of a, rest of b
const toHex = c => "#" + c.map(v => v.toString(16).padStart(2, "0")).join("").toUpperCase();
const WHITE = [255, 255, 255], BLACK = [0, 0, 0];
const verdict = r => `<span class="ratio">${r.toFixed(2)} : 1</span> <span class="${r >= 4.5 ? "pass" : "fail"}">${r >= 4.5 ? "Pass" : "Fails 4.5"}</span>`;

/* ---------- color table ---------- */
document.getElementById("color-rows").innerHTML = COLOR_KEYS.map(getColor).map(c => {
  const color = colorValue(c.key), text = colorValue(c.key, "text");
  if (!color || !text) {
    return `<tr><td colspan="9" class="fail">${esc(c.key)}: couldn't read ${!color ? "--" + c.key.toLowerCase() + "-color" : "--" + c.key.toLowerCase() + "-text"} from atlas.css</td></tr>`;
  }
  const pillText = mix(rgb(text), BLACK, 0.88), pillBg = mix(rgb(color), WHITE, 0.08);
  const labelRgb = c.label === "black" ? BLACK : WHITE;
  return `<tr>
    <td><strong>${esc(c.key)}</strong></td>
    <td>${esc(c.archetype)}<br><span class="note">${esc(c.plural)} · ${esc(c.action)}</span></td>
    <td>${esc(c.provides)}</td>
    <td>${c.words.map(w => `<strong>${esc(w.word)}</strong> <span class="note">${esc(w.phrase)}</span>`).join("<br>")}</td>
    <td><span class="chip" style="background:${color}"></span><br><span class="mono">${color}</span></td>
    <td><span style="color:${text};font-weight:700">${esc(c.plural)}</span><br><span class="mono">${text}</span><br>${verdict(contrast(rgb(text), WHITE))}</td>
    <td><span class="pill" style="background:${toHex(pillBg)};color:${toHex(pillText)};border:1px solid ${toHex(mix(rgb(color), WHITE, 0.25))}">${esc(c.plural)}</span><br>${verdict(contrast(pillText, pillBg))}</td>
    <td><span class="pill" style="background:${color};color:${c.label}">${esc(c.key)}</span><br>${esc(c.label)}<br>${verdict(contrast(labelRgb, rgb(color)))}</td>
    <td>${[1, 2, 3].map(j => {
      const t = colorValue(c.key, `tint-${j}`);
      if (!t) return `<span class="fail">--${c.key.toLowerCase()}-tint-${j} missing</span><br>`;
      return `<span class="chip" style="background:${t};vertical-align:middle"></span> <span class="mono">${t}</span><br>`;
    }).join("")}</td>
  </tr>`;
}).join("");

/* ---------- accessibility checks ---------- */
const results = [];
const note = (where, problems) => results.push({ where, problems });
async function runChecks() {
  const live = Object.fromEntries(COLORS.map(c => [c.key, { color: colorValue(c.key), text: colorValue(c.key, "text") }]));

  // Labels must clear 4.5:1 on their color.
  note("colors.js labels", COLORS
    .filter(c => contrast(c.label === "black" ? BLACK : WHITE, rgb(live[c.key].color)) < 4.5)
    .map(c => `${c.key}: ${c.label} text is below 4.5:1 on ${live[c.key].color}`));

  // Every color needs its three tints.
  note("atlas.css tints", COLORS.flatMap(c => [1, 2, 3]
    .filter(j => !colorValue(c.key, `tint-${j}`))
    .map(j => `${c.key}: --${c.key.toLowerCase()}-tint-${j} is missing`)));

  // Text shades must clear 4.5:1 on white.
  note("atlas.css text shades", COLORS
    .filter(c => contrast(rgb(live[c.key].text), WHITE) < 4.5)
    .map(c => `${c.key}: ${live[c.key].text} is below 4.5:1 on white`));

  document.getElementById("checks").innerHTML = "<ul>" + results.map(r => {
    if (!r.problems.length) return `<li><span class="pass">Passes</span> <strong>${esc(r.where)}</strong></li>`;
    return `<li><span class="fail">${r.problems.length} problem${r.problems.length > 1 ? "s" : ""}</span> <strong>${esc(r.where)}</strong>
      <ul>${r.problems.map(x => `<li>${esc(x)}</li>`).join("")}</ul></li>`;
  }).join("") + "</ul>";
}
runChecks();

/* ---------- the wheel and its downloads ---------- */
/* The download is whichever wheel is showing: the brand wheel (with words)
   or the simple ring. The SVG stays sharp at any size; the PNG is 2400
   pixels square with a clear background. Both carry the globe and the
   wheel's two fonts inside the file, so they look the same on any computer. */
const box = document.getElementById("wheel");
const status = document.getElementById("dl-status");
let variant = "brand";
const draw = () => renderWheel(box, { variant, tooltip: false });
draw();
document.querySelectorAll("input[name=variant]").forEach(r => r.addEventListener("change", () => {
  variant = r.value;
  draw();
}));

const toDataURL = blob => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });

async function fontFace() {
  // Embed the wheel's two fonts (Latin letters only) so the saved file
  // looks the same on any computer.
  try {
    const css = await (await fetch(FONT_CSS)).text();
    const blocks = css.split("/* ").filter(b => b.startsWith("latin */")).map(b => b.slice(8));
    const faces = await Promise.all(blocks.map(async b => {
      const url = (/url\((https:[^)]+)\)/.exec(b) || [])[1];
      if (!url) return "";
      const data = await toDataURL(await (await fetch(url)).blob());
      return b.replace(url, data).replace(/\s+/g, " ").trim();
    }));
    return `<style>${faces.join("")}</style>`;
  } catch { return ""; }
}

async function downloadableSVG() {
  const globe = await toDataURL(await (await fetch(new URL("./images/climate-color-globe.png", import.meta.url))).blob());
  const svg = wheelSVG({ variant, inline: true, globeHref: globe });
  const font = await fontFace();
  return svg.replace(/(<svg[^>]*>)/, `$1${font}`);
}

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const fileName = ext => `climate-color-wheel-${variant}.${ext}`;

document.getElementById("dl-svg").addEventListener("click", async () => {
  status.textContent = "Preparing SVG…";
  save(new Blob([await downloadableSVG()], { type: "image/svg+xml" }), fileName("svg"));
  status.textContent = `Saved ${fileName("svg")}.`;
});

document.getElementById("dl-png").addEventListener("click", async () => {
  status.textContent = "Preparing PNG…";
  const url = URL.createObjectURL(new Blob([await downloadableSVG()], { type: "image/svg+xml" }));
  const img = new Image();
  img.onload = () => {
    const size = 2400, canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    canvas.getContext("2d").drawImage(img, 0, 0, size, size);
    URL.revokeObjectURL(url);
    canvas.toBlob(blob => { save(blob, fileName("png")); status.textContent = `Saved ${fileName("png")}.`; }, "image/png");
  };
  img.onerror = () => { status.textContent = "Couldn't make the PNG. Try the SVG instead."; };
  img.src = url;
});
