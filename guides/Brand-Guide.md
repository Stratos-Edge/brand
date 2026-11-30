# Brand Guide

The Stratos Edge visual identity: five colours, one typeface and a handwritten look, the drawings, and one mark in three forms.

This file is the written brand guide. The designed version is `brand/stratos-brand-guide.pdf` (two pages), and every file named here is in `brand/` in this repo.

> **Status, 30 November 2026.** This is the current brand, decided 23 November 2026. It replaces everything before it: the ink and teal palette, cream and off-white, the coral gradient, Lora, Source Sans 3, Source Serif 4, the three-dot wordmark and the colour legend. If a page, deck or account still shows any of those, it is out of date and this guide is right.

---

## Color

Five colours. Use only these. They carry no meanings; they are the brand colours.

| Name | Hex | Job |
|---|---|---|
| **WHITE** | `#FFFFFF` | The page. Every screen, document and slide. |
| **CHARCOAL** | `#363B3E` | Text, the wordmark on light, and the one dark surface (footers, closing pages, a band). |
| **CORAL** | `#FF6B4A` | The hot accent: the terminal period, a button, an eyebrow, the top of the mark. |
| **STEEL** | `#527D98` | The cool accent: links, a second data series, headings that sit back, the quote rule, the middle of the mark. |
| **GREEN** | `#9EC3B8` | The third colour: tinted bands and cards, tags, chart fills, hover states, image tint, the base of the mark. |

### Rules

- **Muted text and hairlines come from charcoal.** Muted text is charcoal at 62 percent; hairlines are charcoal at 16 percent. There are no separate greys.
- **Coral is one per visible area.** Never body text. Never a large fill, except one cover slide per deck. Always solid, never a gradient.
- **Steel is for large text and accents.** Never a surface.
- **Green is a fill, never a text colour on white.** Charcoal type sits on it.
- **Charcoal is the only dark surface.** On it, text is white.

### Contrast

WCAG 2 ratios. Body text needs 4.5; large text and interface elements need 3.

| Surface | Charcoal | White | Steel | Coral | Green |
|---|---|---|---|---|---|
| On white | 11.3 | | 4.4 | 2.8 | 1.9 |
| On charcoal | | 11.3 | 2.6 | 4.0 | 5.9 |
| On green | 5.9 | | | | |

### CSS

```css
--white:#FFFFFF; --charcoal:#363B3E; --coral:#FF6B4A; --steel:#527D98; --green:#9EC3B8;
--muted:rgb(54 59 62 / .62); --hair:rgb(54 59 62 / .16);
```

### Do not use

Retired, and not to be used anywhere:

- Ink `#04242D`, teal `#1D6772` and the dark canvas `#0B3441`.
- Off-white `#F8F8F8`, cream `#F2F0E9`, the canvas off-white `#FDFCFA` and the coral tint `#FFF8F5`.
- The coral gradient.
- The status greens and ambers (`#0F9D6E`, `#E6A61C`).
- The colour legend. Coral, steel and the third colour no longer stand for People, Productivity and Automation.

---

## Typography

One typeface, one handwritten look, and the drawings.

### Work Sans, the brand font

Everything set in type is Work Sans.

| Use | Weight | Notes |
|---|---|---|
| Headlines | 300 | Letter-spacing `-0.05em`. |
| Body | 400 | |
| Labels and the eyebrow | 500–600 | The eyebrow is uppercase, tracked out, coral. |

Fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### The handwritten look

Caveat Medium, in charcoal at 70 percent. It is used for asides and the occasional headline, exactly as the website sets "Don't beat around the bush." It is a look, not a second brand font: never body copy, never a label.

### Drawings

Fine liner, one ink, no faces, no colour: the stick figures, the bush, the megaphone and the words they shout. Lettering inside a drawing is drawn with the drawing, not set in a font.

### Retired

Lora, Source Sans 3, Source Serif 4 and Instrument Serif italic.

Work Sans and Caveat Medium are both open-licensed and are vendored in `scripts/fonts/`.

---

## The coral period

A headline may end with its terminal punctuation in coral.

> Not a silver bullet. Just strategy<span style="color:#FF6B4A">.</span>

The headline is charcoal (or white on charcoal); only the last `.`, `?` or `!` turns coral. It keeps the headline's size and weight.

```html
Just strategy<span style="color:#FF6B4A">.</span>
```

- One per headline, always at the end.
- Headlines only, never body paragraphs.
- It counts as the coral for that area: do not put a second coral element beside it.

---

## Marks

One mark in three forms. Use the fullest form that fits the space: the lockup, then the wordmark, then the S alone. `brand/usage.png` shows every form and where each file goes.

### The mark, the S

Three rounded pieces, top to bottom coral, steel, green: a pill to the right, a dot, a pill to the left. Together they read as an S. The colours are the same on light and on dark. The one-colour mark is charcoal, or white on dark.

As an icon (favicon, profile picture, app icon) the S sits on its canvas: a white rounded tile with a fine paper grain and a charcoal hairline edge. The dark canvas is charcoal with a white edge.

The mark has a second state, three stacked dots, used only where it moves. See Animation.

### Wordmark, `STRATOS | EDGE`

![Wordmark](../brand/wordmark/wordmark-ink.svg)

Work Sans. `STRATOS` at weight 500, letter-spacing `0.18em`. `EDGE` at weight 300, letter-spacing `0.14em`, 85 percent opacity. Between the two words is a thin vertical line: 1.05em tall, 0.035em wide, in the colour of the letters at 65 percent, with 0.42em of space on either side. The three-dot divider is retired.

Letters and line are charcoal on light and white on dark.

### Lockup, the mark with the wordmark

![Lockup](../brand/lockup/lockup-ink.svg)

The fullest form: the S, 1.06em tall, then the wordmark. Where there is room, this is how we appear.

### Files

| You need | Use |
|---|---|
| The fullest form, on light | `brand/lockup/lockup-ink.svg` (`.png`) |
| The fullest form, on dark | `brand/lockup/lockup-white.svg` (`.png`) |
| The wordmark alone | `brand/wordmark/wordmark-ink.svg`, `wordmark-white.svg` (`.png`, 2400 wide) |
| The bare mark | `brand/mark/element/mark-s-colour.svg`; one colour: `mark-s-ink.svg`, `mark-s-white.svg` |
| Browser tab | `brand/icon/favicon.svg` (follows the system theme), `favicon.ico`, `favicon-32.png`, `favicon-16.png` |
| App icon | `brand/icon/icon-s-{16…1024}.png`, `icon-s.svg`; dark: `icon-s-dark-*` |
| Apple touch icon | `brand/icon/apple-touch-icon-180.png` |
| Profile picture | `brand/icon/avatar-1024.png`, `avatar-dark-1024.png` |

File names ending in `-ink` are kept from the earlier set so nothing that references them breaks. Their colour is charcoal.

### Rules

- **Clear space.** Round the wordmark and the lockup, the height of the capitals on all sides. Round the bare mark, one dot (the mark files already include it).
- **Smallest size.** The S on its canvas works down to 16px. Bare, keep it 20px or taller. The wordmark's capitals should be 14px or taller.
- **Do not** outline the pieces, change or reorder the colours, rotate or stretch anything, put the bare mark on a photo or a mid-tone (use the canvas), set the wordmark in another typeface, or put anything but the thin line between the words.

---

## Animation

The S rests, and opens into three stacked dots. It always ends on the S.

- **On a web page:** link `brand/mark/animation/mark.css` and use `<span class="se-mark" role="img" aria-label="Stratos Edge"><i></i><i></i><i></i></span>`. Size it with `font-size`. It opens on hover and does not move for people who have asked for reduced motion.
- **As a single file:** `brand/mark/animation/mark-dots-to-s.svg`, `mark-loop.svg`, `icon-dots-to-s.svg`, and `icon-dots-to-s.mp4` / `.gif` for decks, email and video.

---

## Backgrounds

The page is white. The one dark surface is charcoal, used for footers, closing pages and an occasional band, with white text. Green may tint a band or a card, with charcoal text on it. There are no other background colours.

---

## What this guide is not

This is visual identity only. The earlier Document Guide (`legacy/guides/Document-Guide.md`) describes document layouts in the retired fonts and colours and has not been rewritten for this brand; do not take colours or typefaces from it.
