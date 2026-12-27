# Basm

A small, illustrated design system inspired by Romanian folk tales, for personal sites and side projects. One stylesheet, one script, no build.

**[See the guide](https://alexradunet.github.io/basm-design-system/)**: the story, how to use it, and a colour picker. To start a page of your own, copy [`template.html`](template.html).

I made it to give all my projects and hobbies one look. A *basm* is a Romanian folk tale. The system is inspired by the old illustrations in the *basme* I grew up with, and by the colours in Sanzo Wada's *A Dictionary of Color Combinations*. The balaur is the many-headed dragon from those tales, and its heads are my hobbies and passions.

## What it is

- **A look**: flat blocks of colour, one typeface, and drawings that seem carved.
- **A small CSS framework**: plain HTML is styled as it is, and a few classes do the rest.
- **A set of drawings**: a dragon with as many as 12 heads, and ten smaller drawings, all recoloured by the palette.
- **Made to be easy to read**: lines of a comfortable length, one idea in each tile, and colour combinations checked for contrast.

It has the basic form fields, but no dialogs, tabs or dropdown menus. For a large application, choose a bigger system.

## Use

Two files and a font folder. There is no build step and nothing to install.

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="stylesheet" href="basm.css">
<script src="basm.js"></script>
```

| File | What it holds |
|---|---|
| `basm.css` | Font, colours, type, spacing and [the parts](#the-parts). |
| `basm.js` | The dragon and the other drawings. Needed only where you use one. |
| `fonts/` | Bricolage Grotesque (SIL Open Font License). Keep it next to `basm.css`. |
| `mark.svg` | The logo. |
| `combinations.js` | The colour combinations in the guide. Your site doesn't need it. |
| `template.html` | A homepage to copy and fill in. |
| `article.html` | A sample article to copy. |
| `CHANGELOG.md` | What changed in each version. |

The version is on the first line of `basm.css` and `basm.js`. Before you copy a newer one, read [what changed](CHANGELOG.md).

Pages are dark by default. Set `data-theme="light"` on `<html>` for light, or `"system"` to follow the device.

Built in, with nothing to switch on: headlines wrap in balanced lines; content keeps clear of notches and rounded screen edges (this needs `viewport-fit=cover`, as above).

## The parts

| Class | What it does |
|---|---|
| `bento`, `tile` | Separate tiles on a quiet ground. `style="--span: 6"` is how many of the 12 columns a tile takes. |
| `tile--art`, `tile--figure` | A tile with a drawing at the bottom, or with the dragon standing on its bottom edge. |
| `tile-label` | A small label at the top of a tile. |
| `band` | A full-width block, for a page without tiles. |
| `band--sun`, `band--forest`, `band--carmine`, `band--lavender` | The colour of a band or a tile. Text, links, buttons and drawings inside follow it. |
| `hero`, `hero-body`, `hero-words` | The top of a page: words on the left, the dragon on the right. |
| `nav`, `footer`, `footer-links` | Links at the top and the bottom of a page. |
| `button`, `button--carmine` | A button, or a link that looks like one. |
| `card-grid`, `card` | A grid of coloured cards. Also `card--sun`, `card--carmine` and `card--lavender`. |
| `tag`, `note-list` | A coloured tag, and a list of posts with a tag on each row. Tags take the same colour names. |
| `article` | One column for long text, with room between its parts. See the [sample](article.html). |
| `table-scroll` | Around a wide table, so that it scrolls and the page doesn't. |
| `field`, `hint`, `check` | A label with its field, a line of help, and a checkbox or radio button with its label. |
| `message` | A short message. Also `message--error`, `message--success` and `message--warning`. Start it with a word that says which it is. |
| `display`, `lede`, `large`, `muted` | Sizes and tones of text. |
| `stack` | Even space between the things inside. |

Lists, quotes, tables, code and form fields need no class. For a form, tie each label to its field with `for`, tie hints and messages to it with `aria-describedby`, and set `aria-invalid="true"` on a field with a mistake.

## The dragon

```html
<basm-figure heads="1" specs sprout></basm-figure>
```

- `heads`: how many heads, from 1 to 12.
- `specs`: the first head wears glasses and a beard.
- `sprout`: one more head, just coming up out of the ground. `heads="0" sprout` draws only that one.
- `simple`: no scales or cut marks. Use it below about 120 pixels.
- `fit="cover"`: fill the box it is given, cropping the bottom of the necks. For tiles.

New heads always rise from the ground beside the others, never from a neck.

## The drawings

```html
<basm-art name="castle"></basm-art>
```

There are ten: `dancer`, `sneaker`, `keyboard`, `kettlebell`, `laptop`, `castle`, `sun`, `mountains`, `balaur`, the dragon with three heads, and `book`, a book of tales. They are decoration, so screen readers skip them; add `label="..."` when one carries meaning. New ones go in the `things` list in `basm.js`, and follow four rules:

1. Flat shapes in the palette's colours, with no gradients or shadows.
2. Where two parts meet, a carved gap in the background's colour, not an outline.
3. Cut marks for texture: thick in the middle, pointed at both ends.
4. Black only for things that are black, such as glasses, piano keys and screens.

They all stand on one line, 265 from the top of a frame 280 high. `STAND` in `basm.js` moves the ones that were drawn higher or lower.

## Colours of the dragon and the drawings

Tiles and bands set these for you. To change them, set `--basm-body`, `--basm-crest`, `--basm-spot`, `--basm-lens`, `--basm-pale`, `--basm-glow`, `--basm-ink` and `--basm-cut` on any element around the drawing. `--basm-cut` is the colour of the carved gaps, so it must match the background.

Outside a page (a video frame, an image, a build script), the same drawings are functions that return an SVG string:

```js
const { dragon, art } = require('./basm.js');
dragon({ heads: 3, specs: true, colors: { cut: '#16302D' } });
art('castle', { colors: { cut: '#16302D' } });
```

## Colour

Four colours, each with a job:

| Name | Job | In combination 338 |
|---|---|---|
| `--sun` | the bright one | `#FCB315` Orange Yellow |
| `--forest` | the dark one | `#004F46` Dusky Green |
| `--carmine` | the strong one | `#A62C37` Carmine Red |
| `--lavender` | the soft one | `#C0A9B3` Grayish Lavender |

They come from Sanzo Wada's *A Dictionary of Color Combinations*. Combination 338 is only the start: [pick another in the guide](https://alexradunet.github.io/basm-design-system/#colour) and paste its lines after `basm.css`. The 36 on offer are the four-colour ones that stay readable here. To use colours of your own, set the four above, and `--on-sun`, `--on-carmine` and `--on-lavender` to `var(--ink)`, `var(--paper)` or `var(--forest)`, whichever is readable.

Use flat blocks of one colour, with no shadows. Lines are only for lists, tables, quotes and form fields.

Messages have three colours of their own, `--error`, `--success` and `--warning`, which stay the same in every combination.

## What goes in

A new component goes in only when two sites need it. A site's one-off styles stay in that site. A browser feature is used only once Chrome, Edge, Firefox and Safari all have it.

## Licence

MIT. The colour values come from [Matt DesLauriers' edition](https://github.com/mattdesl/dictionary-of-colour-combinations) of data compiled by Dain M. Blodorn Kim, also MIT. Built by [Alex Radu](https://alexradu.net).
