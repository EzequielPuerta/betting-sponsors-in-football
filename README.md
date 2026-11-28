# betting-sponsors-in-football

Data stories about betting-company sponsors on football shirts. The first piece, **La camiseta no se mancha** (working title), is an interactive scrollytelling article built with SvelteKit.

The project is not tied to one country or season: the first story uses the Argentine Liga Profesional, and more leagues, seasons and stories will be added over time.

## First story: Argentine Liga Profesional

Readers pick six matches from the 240 played in the first phase of the tournament, then see how many featured betting sponsors on the shirts. The story then zooms out to the whole season:

- A per-match **betting impact index**: 0 if neither team has a betting sponsor, 0.5 if one does, 1 if both do.
- The index by round, and the season average.
- The ten clubs with a betting sponsor, and the zone of the shirt where each one appears.
- The industries behind every club's main sponsor.

Shirt photos mostly show the front, so only the visible zones (chest, upper chest, collar, sleeve and lower part) are analysed.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) 2 and Svelte 5 (runes), TypeScript
- Tailwind CSS 4 and daisyUI 5 (custom `journal-dark` / `journal-light` themes)
- [`@fundar/data-scrolly-telling`](https://www.npmjs.com/package/@fundar/data-scrolly-telling) and [`@fundar/data-chart-telling`](https://www.npmjs.com/package/@fundar/data-chart-telling) for the scrollytelling and the charts
- Python 3 (standard library only) to build the static data

## Getting started

```sh
pnpm install
pnpm dev
```

Other scripts:

```sh
pnpm build      # production build
pnpm preview    # preview the production build
pnpm check      # svelte-check
pnpm lint       # prettier + eslint
pnpm format     # prettier --write
```

## Data

The page loads static files from `static/data`, `static/crests` and `static/kits`. They are generated in the
`football-kits` project, by `notebooks/outputs.ipynb` (code in `src/football_kits/outputs/`). The notebook writes
to `outputs/` at the root of that project, with the same layout as `static/`; copy what changed by hand.

| File                              | Content                                                                   |
| --------------------------------- | ------------------------------------------------------------------------- |
| `static/data/matches.json`        | Matches with round, date, kick-off time, venue, score and betting impact  |
| `static/data/teams.json`          | Teams with crest, kit and detected sponsors (and which ones are betting)  |
| `static/data/sponsors.csv`        | One row per team and sponsor: industry, shirt zone, main sponsor, betting |
| `static/data/industries.json`     | Main sponsor of each club grouped by industry, ready for the wheel chart  |
| `static/data/global.json`         | International overview of the first section                               |
| `static/data/argentina_kits.json` | Top-flight shirts of every year, with the brands detected on each         |
| `static/evolution/`               | Their thumbnails and photos                                               |
| `static/examples/`                | Sample shirts of the first section                                        |

Link previews (the card shown when hovering a source) are kept by hand in `src/routes/1_intro/previews.ts`.

Sources:

- **Matches, results, kick-off times and venues:** the public Opta feed that powers the fixture widget on [ligaprofesional.ar](https://www.ligaprofesional.ar/).
- **Kits and sponsors:** the `football-kits` project, which detects logos on kit images (OCR plus a logo detector), reviewed by hand. `DATA_DIR` must point to its processed CSVs and images.

Kits are matched per team using the 2026 home shirt, so each team's sponsors are the same in all its matches. This is an approximation: a team may play in a different shirt.

## Project structure

```
src/
  lib/
    components/   shared components (hero, footer, scrolly wrappers, tooltips)
    i18n/         active locale and shared texts
    constants/    shared constants (colors, chart settings, impact levels)
    registry/     static data files and how they are parsed
    stores/       data loading, picks, device
    types/        shared types
    utils/        pure helpers (impact stats, formatting, point positions)
  routes/
    1_intro/      first block: international overview
    2_argentina/  second block: the Argentine league
      content/    its text (es.md, en.md)
      components/ everything that is not a chart: maradona/ pick/ result/ impact/ story/ (steps)
      charts/     the charts and their states: pick/ impact/ evolution/
    3_ley/        third block: timeline of the gambling addiction law
scripts/          hero video
static/           generated data, crests and kits
```

Each block of the story has its own numbered folder. Inside, each section has its main component and a `components/` folder with the pieces only it uses. The `$lib` alias points to `src/lib`.

## Texts and languages

The page is in Spanish and English. Each block of the story is a folder (`src/routes/1_intro/`,
`src/routes/2_argentina/`) with one component that renders `content/es.md` or `content/en.md`, written like a blog
post ([mdsvex](https://mdsvex.com/), configured in `vite.config.ts`). Only what frames the page (hero, section
covers, footer, language selector) and values from the data are in `src/lib/i18n/`.

Each markdown file holds everything of its language:

- The header between `---` has the labels of components and charts (YAML). Braces such as `{n}` are filled by the
  component.
- Below goes the running text. A blank line separates paragraphs, `###` is a heading, `**bold**` is bold.
- A chart, photo or scrolly is a component, imported in the `<script>` at the top: `<Regulations />`,
  `<Figure src="news/x.webp" alt="…" caption="…" />`. Leave a blank line around markdown written inside a component.
- Figures from the data go as `{v.name}` (`content/values.ts` in the intro, `values.ts` in Argentina). Because of
  this, a literal `{` or `<` in the text has to be written as `&lbrace;` or `&lt;`.
- Nothing checks that both languages say the same: when editing one, edit the other.

**Intro:** the container gets the classes `story column` (`src/app.css`). Links go as `[text][name]` with
`[name]: https://…` at the bottom; for a hover preview, add the URL to `1_intro/previews.ts`. `<Cards>` holds
`<Card title="…">` blocks.

**Law:** `<Timeline>` holds one `<Event date="…" title="…">` per fact, in order (`highlight` for the decisive
ones). Sources and previews work as in the intro, with `3_ley/previews.ts`.

**Argentina:** `<Pick>` and `<Impact>` are the scrollytelling scenes, and each `<Step view="…">` inside is one step
of its text (`view` is the state of the chart; `refresh` on the first step; `height` to make it last longer).
`<Mark color="one">` highlights with the chart's color and `<Note>` is small print. `{#if}` / `{:else}` /
`{/if}` must be on their own lines, never inside a paragraph.

## Notes

- The code is released under the [MIT License](LICENSE).
- The original texts and charts of the article are released under [Creative Commons Attribution-ShareAlike 4.0](LICENSE-CONTENT) (CC BY-SA 4.0), a copyleft license: reuse them with attribution and share what you derive under the same terms.
- Neither license covers third-party material. Match data, crests, kit images, photos, videos, screenshots and trademarks belong to their respective owners (leagues, clubs, brands, media and the Football Kit Archive) and are not relicensed here.
