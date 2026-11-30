# Stratos Edge brand

The one place for the current brand. The guide itself is `stratos-brand-guide.pdf`: two US letter pages (1 mark and colour, 2 type and drawings), built from `scripts/guide/guide.html` by `FINAL=1 node scripts/build-guide.mjs`; the page PNGs are in `guide/`. Everything in this folder is built from source by two commands and is kept current here; nothing in it is hand-edited. The earlier ink-era set lives in `../brand-assets/` and `../legacy/`; it is kept as history and is not for use.

**Status (30 November 2026):** palette, type and mark decided 23 November; the wordmark divider is a thin line again as of 30 November. `../guides/Brand-Guide.md` (read live by the company MCP) matches this folder. Not yet on the social accounts or the healthcare slides.

## 1. Palette

Five colours. They carry no meanings; they are the brand colours.

| Name | Hex | Job |
|---|---|---|
| White | `#FFFFFF` | The page. Every screen, document and slide. |
| Charcoal | `#363B3E` | Text, the wordmark on light, the one dark surface (footers, closing pages, a band). Muted text is charcoal at 62 percent; hairlines at 16 percent. No separate greys. |
| Coral | `#FF6B4A` | The hot accent: terminal period, button, eyebrow, top of the mark. One per visible area. Never body text, never a large fill except one cover per deck. Solid, never a gradient. |
| Steel | `#527D98` | The cool accent: links, second data series, headings that sit back, the quote rule, middle of the mark. Large text only; never a surface. |
| Green | `#9EC3B8` | The third colour: tinted bands and cards, tags, chart fills, hover states, image tint, base of the mark. A fill, never a text colour on white. Charcoal type sits on it. |

The page is `stratos-brand-guide.pdf`, page 1. Contrast, WCAG 2 ratios (body needs 4.5, large text and UI 3): on white, charcoal 11.3, steel 4.4, coral 2.8, green 1.9. On charcoal, white 11.3, green 5.9, coral 4.0, steel 2.6. Charcoal on green 5.9.

Retired: ink `#04242D`, teal `#1D6772`, off-white `#F8F8F8`, cream `#F2F0E9`, the coral gradient and tint, and the colour legend (coral / steel / ink standing for People / Productivity / Automation).

CSS, as used in the palette document:

```css
--white:#FFFFFF; --charcoal:#363B3E; --coral:#FF6B4A; --steel:#527D98; --green:#9EC3B8;
--muted:rgb(54 59 62 / .62); --hair:rgb(54 59 62 / .16);
```

## 2. Type

Two typefaces and the drawings, on page 2 of `stratos-brand-guide.pdf`.

| | | |
|---|---|---|
| **Brand font** | Work Sans | 300 for headlines (−.05em), 400 for body, 500–600 for labels and the eyebrow. Everything set in type. |
| **The handwritten look** | Caveat Medium, charcoal at 70% | The asides and the occasional headline, exactly as the website's "Don't beat around the bush." is set. A look, not a second brand font. |
| **Drawings** | Fine liner, one ink, no faces, no colour | The stick figures, the bush, the megaphone and the words they shout. Lettering inside a drawing is drawn with it. |

Retired: Source Sans 3, Source Serif 4 and Instrument Serif italic. Work Sans is vendored in `../scripts/fonts/` with Caveat Medium (the same file the website serves, OFL).

## 3. The mark

One mark in three forms. Use the fullest form that fits: the lockup, then the wordmark, then the S alone. `usage.png` shows every form and where each file goes.

Three pieces, top to bottom coral, steel, green: a pill to the right, a dot, a pill to the left. A thin vertical line divides the wordmark (1.05em tall, .035em wide, the letters' colour at 65 percent), as the website sets it. On dark the mark does not change; the letters and the line go white. The one-colour mark is charcoal (or white).

| You need | Use |
|---|---|
| The fullest form, on light | `lockup/lockup-ink.svg` (`.png`), charcoal letters |
| The fullest form, on dark | `lockup/lockup-white.svg` (`.png`) |
| The wordmark alone | `wordmark/wordmark-ink.svg`, `wordmark/wordmark-white.svg` (`.png`, 2400 wide) |
| The bare mark | `mark/element/mark-s-colour.svg`; `mark-s-reversed.svg` is identical and kept for old references; `mark-s-ink.svg` / `mark-s-white.svg` are the one-colour versions |
| The mark's other state (three stacked dots) | `mark/states/dots-stacked-colour.svg` and the other states |
| Browser tab | `icon/favicon.svg` (follows the system theme), `icon/favicon.ico`, `icon/favicon-32.png`, `icon/favicon-16.png` |
| App icon, shortcuts, PWA | `icon/icon-s-{16…1024}.png`, `icon/icon-s.svg`; dark variants `icon-s-dark-*` |
| Apple touch icon | `icon/apple-touch-icon-180.png` |
| Profile picture (LinkedIn, YouTube, Slack) | `icon/avatar-1024.png`, `icon/avatar-dark-1024.png` (square; the platform crops the circle) |
| The canvas alone | `mark/canvas/canvas.svg`, `canvas-dark.svg`, full-bleed versions |

The canvas is a white tile with a fine paper grain and a charcoal hairline edge; the dark canvas is charcoal with a white edge. Only palette colours. File names ending in `-ink` are kept from the earlier set so nothing that references them breaks; their colour is charcoal.

Rules: clear space of one cap height round the wordmark and lockup, one dot round the bare mark (the files include it). The S on its canvas works to 16 px; bare, keep it 20 px or taller; wordmark cap height 14 px or more. Do not outline the pieces, change or reorder the colours, rotate or stretch, put the bare mark on a photo or a mid-tone, set the wordmark in another face, or put anything but the thin line between the words.

## 4. Animation

The S rests, and opens into three stacked dots; it always ends on the S.

- **On a web page:** link `mark/animation/mark.css` and use `<span class="se-mark" role="img" aria-label="Stratos Edge"><i></i><i></i><i></i></span>`. Size with `font-size`. Add `se-mark--reversed` on dark (kept for compatibility; the colours are the same). It opens on hover, also when a link that contains it is hovered, and does not move for people who have asked for reduced motion. Try it in `mark/animation/mark-hover.html`.
- **As a single file:** `mark/animation/mark-dots-to-s.svg` (dots, then the S, then holds), `-reversed` for dark, `mark-loop.svg` (repeating), `icon-dots-to-s.svg` / `-dark` (on the canvas), `icon-loop.svg`, and `icon-dots-to-s.mp4` / `.gif` (on the canvas, on white, for decks, email and video). They play in any current browser, including inside an `<img>`.

## 5. How this folder is built

```
npm run build                       # scripts/build-assets.mjs → mark/, wordmark/, lockup/, icon/, usage.html, usage.png
FINAL=1 node scripts/build-guide.mjs     # scripts/guide/guide.html → guide/ (page PNGs) + stratos-brand-guide.pdf
```

`npm run build` needs ffmpeg and uv on the PATH. Colours are constants at the top of `scripts/build-assets.mjs` and in `:root` of `scripts/guide/guide.html`; change them there and rebuild. Review rounds go to `../review/guide/NN/` and are never deleted. The earlier separate palette and type pages and the seven-page proposal are in `../../Brand-Media Legacy/`.

## 6. Decisions log

- **30 Nov 2026.** The wordmark and lockup go back to a thin line between STRATOS and EDGE; the three-dot divider is retired. The three stacked dots remain only as the mark's moving state. `../guides/Brand-Guide.md` rewritten to this brand.
- **23 Nov 2026, later.** Type locked: Work Sans + the Caveat handwritten look + the drawings; the other three typefaces retired. Palette document cut to one page.
- **23 Nov 2026.** Coral and steel locked in Huemint (website, two accents); its text colour `#363B3E` adopted as charcoal; green `#9EC3B8` chosen by hand as the third colour and the mark's base; black and cream `#FCF1CF` considered and set aside; the colour legend dropped ("I just need them to be our site colours"). Mark rebuilt in coral, steel, green; this folder started.
- **10 Nov 2026.** The S mark adopted in coral, steel, ink (`../brand-assets/`).

## 7. Still to do

LinkedIn and YouTube avatars and banners; the sharing image; the healthcare intro slides; promoting the website from staging to live. Each needs its own go.
