/* ==========================================================================
   ELROY PROJECT: who owns every project, written once
   ==========================================================================
   Every Elroy Project site names its owner from here: the "from Elroy
   Project" tag under a title, the footer's legal links, and its last
   line. No project types the owner's name or address itself.

     OWNER.name    The name people read.
     OWNER.legal   The legal name, for the footer's last line.
     OWNER.url     The home page.
     OWNER.links   The legal pages every footer links to.
     ownerLink()   The name as a link, ready to drop into HTML.
     PROJECTS      Every Elroy Project site: its name and address, so one
                   site can name or link another without retyping it.
                   Add a site here when it launches.
   ========================================================================== */

export const OWNER = {
  name: "Elroy Project",
  legal: "Elroy Project LLC",
  url: "https://elroyproject.com",
  links: [
    { name: "Terms of Service", url: "https://elroyproject.com/terms" },
    { name: "Privacy Policy", url: "https://elroyproject.com/privacy" },
    { name: "Accessibility", url: "https://elroyproject.com/accessibility" }
  ]
};

export const PROJECTS = {
  trailway: { name: "The Climate Trailway", url: "https://climatetrailway.com/trail/" },
  wheel: { name: "The Climate Color Wheel", url: "https://climatecolorwheel.com/" },
  earthling: { name: "Earthling Emoji", url: "https://earthlingemoji.com/" }
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* <a href="https://elroyproject.com">Elroy Project</a> */
export const ownerLink = () => `<a href="${esc(OWNER.url)}">${esc(OWNER.name)}</a>`;
