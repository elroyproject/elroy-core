# The Elroy Project voice

How every Elroy Project site writes and looks. Each project's README links
here instead of repeating these rules; when a rule changes, it changes
here.

## Who's speaking

* **Elroy Project** is the owner and the voice of every project. A project
  names it as "from Elroy Project", linked to elroyproject.com.
* The legal name, **Elroy Project LLC**, appears only in the footer's last
  line ("The Climate Trailway is run by Elroy Project LLC.").
* Never write "Elroy Project project". Use "from Elroy Project" or "run by
  Elroy Project".
* Projects keep their own names: **the Climate Trailway**, **the
  Stewardship Wheel**, **Earthling Emoji**.
* The owner's name, address, and legal links are written once, in
  `v1/elroy.js`, and every footer draws them from `v1/site-foot.js`. No site
  types them itself.

## The message

* **Community care is climate care.** What people already do for their
  community is what climate work needs too.
* Colors bring people in; archetypes make people understand, and stay.
* Every color has a place, and the circle is only whole with all six. No
  color is better than another.

## Plain words

* Write at a **9th-grade reading level or below**.
* Use **no words that assume a body or a sense**: walk, see, look, hear,
  listen, notice. Direct quotes from other people keep their own words.
* Short sentences, everyday words, and no jargon. When a term is needed,
  say what it means.
* Sentence case for titles and buttons.

## The Climate Color system

* **Color first, then archetype:** "Blue · Communicator". Never show a color
  without its name.
* In sentences, people use the archetype or the action form: "I am a
  Communicator", "I like Communicating".
* Color names are the keys in links and data (`?color=green`,
  `#green-water`). Archetypes are display labels only, so they can be
  renamed without breaking a link.
* The six colors, their archetypes, what each provides, and their three
  words live only in `v1/colors.js`. Sites read them from there and never
  keep a copy.

## Looks

* The brand colors, text shades, and tints live only in `v1/atlas.css`.
* **Contrast:** all text clears 4.5:1. The brand page (`v1/index.html`)
  checks the palette live.
* Text on a full brand color uses that color's `label` (black or white)
  from `v1/colors.js`.

## Links and sources

* Every outside link is written out in full.
* Sources carry an archived copy on the Wayback Machine where possible, so
  a link that breaks still leads somewhere.
* Each site runs the shared weekly link check (see the README).

## Promises every site keeps

* Free and open to everyone, with no payment, login, or app to install.
* No accounts and no tracking. Anything a reader types stays on their own
  device.

## Files

* Plain HTML, CSS, and JavaScript, with no build step.
* Windows line endings (CRLF).
