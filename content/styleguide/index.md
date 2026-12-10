+++
title = "Style guide"
description = "How a page on this site is put together, and how to build the parts that are not prose."
template = "page.html"
+++

<p class="lead">Every piece on this page is the real thing, built from the site's one stylesheet. An article uses these and adds only what its own figures need.</p>

Three rules do most of the work:

1. **One gutter.** The page has one horizontal padding. Nothing inside adds another, so a phone keeps its full width for words and pictures.
2. **Bands, not boxes.** A block that must stand apart gets a background and a line above and below. No rounded card, no inner margin.
3. **Three widths.** Text, wide, and full. A figure picks one, and picks a shape.

<p class="eyebrow">Tokens</p>

## Colour

Thirteen named colours, each with a light and a dark value. Article CSS uses the names and never a raw colour; the linter rejects a hex value outside the token block.

<div class="swatches">
<div class="sw-ground">ground</div>
<div class="sw-surface">surface</div>
<div class="sw-surface-2">surface-2</div>
<div class="sw-rule">rule</div>
<div class="sw-rule-soft">rule-soft</div>
<div class="sw-ink">ink</div>
<div class="sw-ink-soft">ink-soft</div>
<div class="sw-ink-faint">ink-faint</div>
<div class="sw-teal">teal</div>
<div class="sw-gold">gold</div>
<div class="sw-green">green</div>
<div class="sw-red">red</div>
<div class="sw-plum">plum</div>
</div>

<dl class="rule">
<dt>ground, surface</dt><dd>The page, and a band on it. <code>surface-2</code> is a band inside a band, and a control at rest.</dd>
<dt>ink</dt><dd>Text. <code>ink-soft</code> for secondary text, <code>ink-faint</code> for labels and captions.</dd>
<dt>teal</dt><dd>Links, the selected control, and the first data series.</dd>
<dt>gold</dt><dd>The site's mark: eyebrows, figure numbers, list markers. Second data series.</dd>
<dt>green, red</dt><dd>Good and bad, right and wrong. Never the only signal: pair them with a word.</dd>
<dt>plum</dt><dd>Pull quotes, and a third data series.</dd>
</dl>

## Type

Two families, self-hosted: IBM Plex Serif for reading, IBM Plex Mono for headings, labels, numbers and code. Body text is 17px on a 1.62 line, in a column of at most 68 characters.

<p class="eyebrow">An eyebrow sets the scene · 150 AD</p>

<h2>A section heading is mono and short</h2>

### A sub-heading is a small label

<p class="dek">A dek is one italic sentence under the title that says what the piece claims.</p>

<p class="lead">A lead paragraph is slightly larger and opens the article.</p>

Body text carries <a href="#type">links</a>, <i>emphasis</i>, <b>strong words</b>, <code>inline code</code> and <kbd>Ctrl</kbd> keys. A footnote goes at the foot of the page.[^fn-plain]

[^fn-plain]: Footnotes are plain Markdown. Use one for a source or an aside, not for something the argument needs.

<p class="eyebrow">Layout</p>

## One gutter, three widths

The text column is the default. A block marked `wide` runs to the right of the text column on a desktop. A block marked `full` runs from one edge of the window to the other. On a phone all three are the width of the screen, less the gutter for the first two.

<div class="slot stage r-8x1">text · the default</div>

<div class="slot stage r-8x1 wide">wide · class="wide"</div>

<div class="slot stage r-8x1 full">full · class="full"</div>

## Bands

A band is how a sub-section, a figure or a callout is set apart: a background, a line above and a line below. Its text stays on the same left edge as this paragraph.

<div class="band">

**A band.** Its background runs one gutter past the text on each side, which on a phone is the edge of the screen. The words did not move.

<div class="band tint">

**A band inside a band** sits on the same edges. It changes the background again and does not step in.

</div>

</div>

<p class="eyebrow">Blocks</p>

## Quotes

> A block quote is for someone else's words. It is the one block with a left rule and an indent.

<p class="pull">A pull quote is the article's own line, said once, large.</p>

## Callouts

The five GitHub alert kinds, written as in a README (`> [!NOTE]`).

> [!NOTE]
> Something the reader should know, even when skimming.

> [!TIP]
> A better way to do the thing.

> [!IMPORTANT]
> What the reader needs to get right.

> [!WARNING]
> Something that needs attention now.

> [!CAUTION]
> What goes wrong if you do it.

<div class="callout warning" role="note"><b>Spoiler</b><p>A callout with its own title, for the cases those five do not name. Use <code>class="callout"</code>, plus <code>warning</code> or <code>caution</code> for the tone.</p></div>

## Definitions

<dl class="rule">
<dt>Term</dt><dd>What it means, in a sentence.</dd>
<dt>Why it helps</dt><dd>On a phone the term moves above its definition.</dd>
</dl>

## Code

A fenced block is a band, highlighted at build time with no script. A caption line above it is optional and can mark the block good or bad.

<p class="codecap bad"><span>Independent ifs</span><span>cyclomatic 3 · NPath 4</span></p>

```go
func calculate_orbit(p *Planet) {
    if p.is_retrograde {
        p.angle -= 15 // each if doubles the paths
    }
    if p.near_jupiter {
        p.speed *= 1.2
    }
}
```

## Tables

A table of two or three columns sits in the text column. Wrap a wider one in `<div class="scroll">` so it scrolls inside itself and the page does not.

<div class="scroll"><table>
<thead><tr><th>Gaming attempt</th><th>Cyclomatic</th><th>Bug Bits</th></tr></thead>
<tbody>
<tr><td>Chop a function into 5 helpers</td><td class="good">Goes down</td><td>Unchanged</td></tr>
<tr><td>Stash boolean flags on a struct</td><td class="good">Goes down</td><td class="bad">Goes up</td></tr>
<tr><td>Add an order-dependent step</td><td>Unchanged</td><td class="bad">Goes up</td></tr>
</tbody></table></div>

<div class="formula">Bug Bits = log₂( n! · k² · d² )<small>A formula gets a line of its own and one line of explanation.</small></div>

<p class="eyebrow">Pictures</p>

## Figures

A figure is a band with a heavier top line. Its parts are always in this order:

1. A number and a **title that states the finding**, not the topic.
2. Controls, if it has any.
3. The stage: the picture, in one of the fixed shapes.
4. A readout: one sentence that says in words what the picture shows now.
5. A note: scale, source, what is schematic.

<figure class="fig wide" id="fig-shapes">
<figcaption><span class="no">Fig. 1</span><b class="claim">A stage keeps its shape before anything is drawn, so the page never jumps</b></figcaption>
<div class="stage r-16x9 m-4x3 slot">16 × 9 · becomes 4 × 3 on a phone</div>
<p class="readout">The readout is plain text, updated by the widget and announced to screen readers.</p>
<p class="note">This stage is <code>class="stage r-16x9 m-4x3"</code>.</p>
</figure>

### Shapes

| Class | Shape | Use it for |
|---|---|---|
| `r-1x1` | square | orbits, maps, anything round |
| `r-4x3` | 4 × 3 | a diagram with labels on all sides |
| `r-3x2` | 3 × 2 | a general chart |
| `r-16x9` | 16 × 9 | a scene, a wide chart |
| `r-2x1`, `r-3x1` | wide strips | a series over time |
| `r-8x1` | a thin strip | a timeline scrubber, one bar |

Add `m-1x1`, `m-4x3`, `m-3x2` or `m-2x1` to give the stage a taller shape on a phone. A picture drawn for a desktop strip is unreadable at 360px wide; a taller shape gives the labels room.

### A still picture

An SVG that uses the site's colours is written into the page, so it follows light and dark. An SVG that stands alone, like an article's cover, is a file beside the article.

<figure class="fig" id="fig-still">
<figcaption><span class="no">Fig. 2</span><b class="claim">Each guard clause adds one path; each independent if doubles them</b></figcaption>
<div class="stage r-3x1 m-2x1"><svg class="demo" viewBox="0 0 300 100" role="img" aria-label="One path with four exits beside a tree of eight paths">
<g fill="none" stroke-width="2" stroke-linecap="round"><path class="s-ink" d="M12 50H128"/><path class="s-rule" d="M36 50v22M60 50v22M84 50v22M108 50v22"/><path class="s-red" d="M172 50C190 50 190 30 208 30S226 20 244 20 270 14 288 14M208 30C226 30 226 40 244 40S270 34 288 34M244 20C262 20 270 24 288 24M244 40C262 40 270 44 288 44M172 50C190 50 190 70 208 70S226 60 244 60 270 54 288 54M208 70C226 70 226 80 244 80S270 74 288 74M244 60C262 60 270 64 288 64M244 80C262 80 270 84 288 84"/></g>
<text x="12" y="20">guards · 5 paths</text><text x="172" y="98">ifs · 16 paths</text>
</svg></div>
<p class="note">Written into the page: its strokes are <code>var(--ink)</code> and <code>var(--red)</code>.</p>
</figure>

## Controls

Native inputs, each at least 40px tall, in one row that wraps. The pressed button is the current choice.

<div class="controls" role="group" aria-label="Model"><span>model:</span><button type="button" aria-pressed="false">one circle</button><button type="button" aria-pressed="true">ghost + epicycle</button><button type="button" aria-pressed="false">Sun in the middle</button></div>

<div class="controls" role="group" aria-label="Playback"><button type="button">▶ play</button><button type="button">step ›</button><button type="button">↺ reset</button></div>

<div class="sliders">
<label>n · order-dependent steps <b>4</b><input type="range" min="0" max="12" value="4"></label>
<label>k · unique states <b>16</b><input type="range" min="1" max="64" value="16"></label>
</div>

## Help tips

A small <b>?</b> button opens a tip. <button type="button" class="tipb" popovertarget="tip-npath" aria-label="What is NPath?">?</button> It is a native popover: a tap outside it, the Escape key or its × closes it, and it needs no script. It is a sheet along the bottom edge of the window, on a phone and on a desktop, so it never covers the line being read.

<div class="tip" id="tip-npath" popover><b>NPath</b><p>The number of acyclic execution paths through a function. Roughly, how many test cases it takes to cover it.</p><p>A tip holds a definition or a how-to-read-this. Anything the argument needs belongs in the text.</p><button type="button" class="x" popovertarget="tip-npath" popovertargetaction="hide" aria-label="Close">×</button></div>

## Timelines

A timeline is first a list a reader can read with no script. An era is a row with a tint.

<ol class="timeline">
<li><time>280 BC</time><div><b>Aristarchus</b> sizes the Sun with naked-eye angles and puts it in the middle.</div></li>
<li><time>240 BC</time><div><b>Eratosthenes</b> measures the Earth with a stick, a well and geometry.</div></li>
<li class="era"><time>150 AD</time><div><b>Ptolemy</b> keeps the Earth in the middle and adds circles. The model holds for fourteen centuries.</div></li>
<li><time>1543</time><div><b>Copernicus</b> puts the Sun back, and predicts worse on day one.</div></li>
<li><time>1609</time><div><b>Kepler</b> gives up the circle.</div></li>
</ol>

An interactive timeline is a figure. Its stage is a thin strip (`r-8x1`) or a tall list, and its readout is the entry for the year under the reader's finger. Keep the scale honest: equal distances are equal times, or the figure says where it is compressed. The list above stays in the page as what a reader gets before the script runs.

<p class="eyebrow">Building things</p>

## Charts and widgets

There is no stylesheet for charts. Each one is drawn for what it has to show. These are the rules they share.

<div class="dodont">
<div class="do">

### Do

- **Draw for a 360px phone first.** If the labels do not fit, take a taller shape and lay the picture out again.
- **Keep text at 11px or more on the screen.** An SVG scaled down to a phone scales its text down too. Use HTML for labels when the drawing must shrink.
- **Use the tokens.** One meaning per colour in an article. A canvas reads them with `getComputedStyle` when it draws, so dark mode works.
- **Say it in words.** The readout states what the picture shows now. The title states what it proves.
- **Label the marks themselves.** A legend is a last resort.
- **Start still.** Play on a button. Stop at the end. Stop when scrolled away. Honour reduced motion with a still frame.
- **Work with no script.** Put a still picture or a table in the stage; the widget replaces it.
- **Split the logic from the drawing.** Pure functions in `name.js`, the page code in `name.widget.js`, tests in `name.test.js`, all in the article's folder.

</div>
<div class="dont">

### Don't

- **No box inside a box.** No padded card inside a band.
- **No horizontal padding in an article's CSS.** The linter warns.
- **No figure that scrolls sideways on a phone.** A still frame carried over from an older article is the one exception, and says so.
- **No fact that only shows on hover.** A touch screen has no hover.
- **No animation that loops for ever**, no sound without a press, no scrolling taken over.
- **No raw colours, no third typeface.**
- **No two y-axes.** Two measures are two charts.
- **No number without its unit.**
- **No library by default.** If an article cannot be done without one, its file sits in the article's folder.

</div>
</div>

## An article's folder

Everything an article needs is in one folder. The site's stylesheet and templates are the only things shared.

```
content/articles/npath/
  index.md            the text, and the figures' markup
  cover.svg           the picture the front page shows
  npath.css           styles for this article's figures only
  bugbits.js          a widget's logic: pure functions
  bugbits.widget.js   the same widget's page code
  bugbits.test.js     its tests; not published
```

`npm run check` runs every gate. A change that fails one does not deploy.

| Gate | Tool | Fails on |
|---|---|---|
| JavaScript | ESLint | unused code, implicit globals, a function too tangled to test |
| CSS | Stylelint | a raw colour, an unknown property; warns on horizontal padding in an article |
| Tests | `node --test` with c8 | under 95% of JavaScript lines covered |
| HTML | html-validate | invalid or inaccessible markup in the built pages |
| Links | `zola check` | a dead internal link or anchor |
| Speed and access | Lighthouse | a page under its score for performance, accessibility or best practice |

## Where this comes from

The look is the one the NPath article was written in. Two sites it is measured against, read from their rendered pages (`metrics/data/reference-sites.json`, `node metrics/src/reference_sites.mjs`):

<div class="scroll"><table>
<thead><tr><td></td><th scope="col">Body text</th><th scope="col">Column, desktop</th><th scope="col">Gutter, phone</th><th scope="col">Figures</th></tr></thead>
<tbody>
<tr><th scope="row">gwern.net</th><td>Source Serif 4, 20px on 32px</td><td class="num">895px</td><td class="num">16px</td><td>in the column</td></tr>
<tr><th scope="row">ciechanow.ski</th><td>IBM Plex Sans, 19.2px on 30.7px</td><td class="num">704px</td><td class="num">19px</td><td>450px in a 704px column; 352px, the full column, on a phone</td></tr>
<tr><th scope="row">this site</th><td>IBM Plex Serif, 17px on 27.5px</td><td class="num">68 characters</td><td class="num">16px</td><td>text, wide or full</td></tr>
</tbody></table></div>

Taken from them: one quiet column, pictures that sit in the flow of the argument, and controls directly on the picture. Left out: gwern's side notes, link popups and drop caps. The Ableton page could not be measured by the script.
