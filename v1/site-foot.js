/* ==========================================================================
   ELROY PROJECT: the footer every site shares
   ==========================================================================
   The owner's legal pages, a note about what the site is and isn't, and
   one line about the owner. The owner's name and links come from
   elroy.js; each site passes its own name. Every page of every site,
   404 pages included, draws its footer from here, so there are no typed
   copies to keep in step.

   USE
     import { renderSiteFoot } from "https://core.elroyproject.com/v1/site-foot.js";
     renderSiteFoot(el, "", { name: "The Climate Trailway" });
     renderSiteFoot(el, '<p class="feedback">...</p>',  // a page's own line
       { name: "The Climate Color Wheel" });            // on top
     renderSiteFoot(el, "", { name: "Elroy Project Cards",
       extra: "One more sentence for the note." });     // an added sentence
   ========================================================================== */

import { OWNER } from "./elroy.js";

export const SITE_FOOT = {
  note: "{name} is free and open to everyone, with no payment, login, or app to install. As far as we know, every outside resource linked here is free too. {owner} isn't affiliated with those organizations and gets nothing for sharing them.",
  made: "{name} is run by {legal}."
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The footer's inside as HTML text. `before` is HTML a page adds on top.
   `name` is the site's own name; `extra` adds a sentence to the note just
   before the line about the owner's links. */
export function siteFootHTML(before = "", { name = OWNER.name, extra = "" } = {}) {
  const fill = s => s.replace(/\{name\}/g, name).replace(/\{owner\}/g, OWNER.name).replace(/\{legal\}/g, OWNER.legal);
  const note = fill(SITE_FOOT.note).replace(` ${OWNER.name} isn't`, `${extra ? " " + extra : ""} ${OWNER.name} isn't`);
  return `${before}<ul>${OWNER.links.map(l => `<li><a href="${esc(l.url)}">${esc(l.name)}</a></li>`).join("")}</ul>` +
    `<p class="site-note">${esc(note)}</p><p>${esc(fill(SITE_FOOT.made))}</p>`;
}

/* Fills a <footer class="site-foot"> element. */
export function renderSiteFoot(el, before = "", opts) {
  if (el) el.innerHTML = siteFootHTML(before, opts);
}
