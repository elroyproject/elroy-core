/* ==========================================================================
   ELROY PROJECT: one card per color
   ==========================================================================
   The card a color shows wherever a color is introduced (the Climate
   Color Wheel, for one). It shows the color with its archetype, what it
   provides, and its three words, each with its plain meaning, plus a
   button to wherever the site sends that color. Everything comes from
   colors.js; the card's look is in atlas.css (.color-card).

   USE
     import { colorCard } from "https://core.elroyproject.com/v1/color-card.js";
     el.innerHTML = colorCard("Blue", { href: trailUrl("Blue") });

   OPTIONS (all optional)
     href     Where the button goes. Leave out for a card with no button.
     button   The button's words, as a function of the color key; each
              site writes its own: key => `Take the ${key} Trail`.
              Leave out for "Explore Green".
     target   The button's target, e.g. "_top" to open in the whole window.
     label    A small line above the title.
   ========================================================================== */

import { getColor } from "./colors.js";

// The card's own words.
export const CARD_TEXT = {
  provides: "Provides",
  button: key => `Explore ${key}`
};

const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The card as HTML text. Returns "" for a name that isn't one of the six. */
export function colorCard(name, { href = "", target = "", label = "", button = CARD_TEXT.button } = {}) {
  const c = getColor(name);
  if (!c) return "";
  const k = c.key.toLowerCase();
  return `<div class="color-card" style="--card-color: var(--${k}-color);">
  ${label ? `<p class="color-card-label">${esc(label)}</p>` : ""}
  <h3 class="color-card-title"><span class="theme-${k}">${esc(c.key)}</span> · ${esc(c.archetype)}</h3>
  <p class="color-card-provides">${CARD_TEXT.provides} <strong>${esc(c.provides)}</strong></p>
  <ul class="color-card-words">
    ${c.words.map(w => `<li><span class="color-card-word theme-${k}">${esc(w.word)}</span> ${esc(w.phrase)}</li>`).join("\n    ")}
  </ul>
  ${href ? `<a class="pill-btn pill-${k} color-card-btn" href="${esc(href)}"${target ? ` target="${esc(target)}"` : ""}>${esc(button(c.key))} <span aria-hidden="true">&rarr;</span></a>` : ""}
</div>`;
}
