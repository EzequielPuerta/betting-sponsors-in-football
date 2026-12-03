# How this story was made

**La camiseta no se mancha** looks at betting sponsors on football shirts. This document explains where its data comes from, the tooling built to produce it and how that tooling changed as the questions changed.

## In short

- The starting question was simple: how many football shirts carry a betting company, where, and since when?
- No ready-made dataset answered it, so one was built from shirt photos: 20 countries, their top two divisions, 2000 to 2026.
- Software finds and reads the logos. It gets many things wrong, so a **review dashboard** was built to audit and correct the data.
- Small scripts then turn the reviewed data into the exact files the article loads.

Work on the data started on 12 November 2026; the dashboard, the article and the data grew together over the following weeks.

## The pipeline

The data project (code name `football-kits`) is separate from this repository. It is written in Python (scraping, detection and outputs) with a SvelteKit dashboard on top. Everything is stored as plain CSV files and images for convenience.

```mermaid
flowchart LR
  A[Football Kit Archive<br/>shirt photos] --> C[(CSV files<br/>and images)]
  B[Transfermarkt<br/>who played each season] --> C
  C --> D[Detection<br/>logos + OCR]
  D --> C
  C --> R[Second pass<br/>rotated OCR]
  R --> C
  C <--> E[Dashboard<br/>review and fix]
  C --> F[Output scripts]
  G[Opta fixture feed<br/>Argentine matches] --> F
  F --> H[Article<br/>static JSON and images]
```

### Scrapers

| Script                           | What it does                                                                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `scrapers/footballkitarchive.py` | Downloads one shirt per team and season, preferring the home kit and falling back to others. It can be stopped and resumed.         |
| `scrapers/browser.py`            | The kit site is behind Cloudflare, so its pages are loaded with a real Chrome (SeleniumBase), one league at a time and with pauses. |
| `scrapers/transfermarkt.py`      | Lists the teams that played each league and season, to check the shirts against. Pages are cached.                                  |

Seasons are labelled differently across countries (`2024` or `2024-25`), so everything is compared by starting year.

### Detection

For every photo:

1. **`rembg`** cuts out the shirt, to tell the torso from the sleeves.
2. **OWLv2**, an open-vocabulary object detector, finds logos, with or without text.
3. **EasyOCR** reads the text.
4. A matcher names what was read, using what is known about that shirt (sponsor, maker and club) and, for logos without text, their position.

Each detection keeps its box and its zone: chest, upper chest, collar, sleeve or lower part.

### A second pass: turning the shirts

After the first round of review, two blind spots showed up. Some logos had been swallowed by a larger box (a sponsor next to its neighbours) or ignored, and the logos that run **vertically**, mostly on sleeves and collars, were barely read at all: OCR expects horizontal text. A search for betting brands that had been missed in a single club (Patronato) found about a hundred more, so the same hunt was repeated across all 20 countries.

1. **RapidOCR** replaced EasyOCR for this pass. It reads stylised and tilted lettering much better and runs on the GPU.
2. Every one of the 15,995 shirts was read **three times**: upright, rotated 90° and rotated 270°. A vertical logo becomes horizontal in one of the two rotations, and the box found is mapped back onto the original photo.
3. Each text was compared with the known betting brands (and with generic patterns such as "bet" or "casino"), which left 949 candidates for 126 brands. Lookalikes (a sports drink, a sportswear maker, a league patch of the competition's own sponsor) were set aside.
4. The candidates were checked by eye on contact sheets of crops, and 152 shirt-and-brand pairs (186 boxes) were loaded into the dashboard as hand-drawn boxes with their brand. That is what moved the totals: 209 betting brands, 1,329 shirts and Uruguay out of the countries with none.

The pass only finds names that are already known or follow a recognisable pattern, so an unfamiliar brand inside a big merged box can still slip through.

### Notebooks

The scripts are driven from four Jupyter notebooks, which are also where results were first inspected:

| Notebook              | Used to                                                                        |
| --------------------- | ------------------------------------------------------------------------------ |
| `scraper-test.ipynb`  | Choose leagues and download shirts from football kit archive                   |
| `seasons.ipynb`       | Download the participants of each season from transfermarkt                    |
| `brands-reader.ipynb` | Run detection, redo only the matching, and export detections for the dashboard |
| `outputs.ipynb`       | Generate the files the article uses                                            |

## The dashboard

The dashboard exists because automatic detection was not good enough on its own. Its interface is in Spanish. What is typed there is saved in separate files, so running detection again never overwrites manual work.

### Scraping: is anything missing?

![Scraping status by country and league](images/dashboard-scraping.jpg)

One row per country and league: teams, seasons, shirts downloaded, how many used a fallback kit and how many are missing. It separates what can be fixed by running again (errors, blocks) from what cannot (the site does not have that shirt), and lists the leagues to run again.

### Audit: do these shirts belong here?

![Audit heatmap of teams by season](images/dashboard-audit.jpg)

It compares the shirts with Transfermarkt's participants. Each cell of the team-by-year grid says whether the team played and has a shirt, played without one, has a shirt but did not play, or has more than one. Team names rarely match between the two sources, so they are paired automatically and the doubtful ones are fixed by hand. A shirt can also be replaced by a better photo, or discarded.

Clicking a cell opens everything known about that team and season, and the ways to fix it:

![A cell of the audit: Transfermarkt's entry, the shirt and the available actions](images/dashboard-audit-cell.jpg)

- **Status** of the cell, here "played and has a shirt".
- **Transfermarkt:** the team as listed that season and the competitions it played, with a link to check.
- **Shirts:** the photos on file, with their origin. A shirt can be discarded: it stops counting but is not deleted, so the scraper does not download it again. When there is more than one, the one to keep is chosen here.
- **Replace the shirt:** upload a file or paste an image link. The new photo takes the old one's place.
- **Name equivalence:** which Transfermarkt team each name on the kit site stands for, how confident the automatic pairing was, and the option to change it or say there is none.

### Unmatched: what did the software read?

![Detected texts waiting to be matched](images/dashboard-unmatched.jpg)

Each shirt with numbered boxes over what was found, next to a crop of each one. A text can be linked to an existing brand or club, turned into a new one, or ignored as noise. When a logo was missed, a box can be drawn by hand. A filter by zone made it possible to resolve the chest first, which matters most.

### Industries: what does each brand sell?

![Brands with their logos and industry](images/dashboard-industries.jpg)

Every brand with the logos detected for it, the seasons and countries where it appears, and its industry. Seeing the crops together makes wrong matches stand out. From here brands are renamed, merged or sent back to "unmatched".

### Teams: one club, several names

![Possible duplicate teams](images/dashboard-teams.jpg)

The same club can be listed under different names in different years. The dashboard suggests likely duplicates (similar names that never appear in the same year) and groups them under an alias, keeping the original names in the data.

### Analysis: asking questions before drawing anything

![Industries by season heatmap](images/dashboard-analysis.jpg)

Filters by country, division, league and zone, industries by season, the most used brands per year and the path of a single brand. Most ideas for the article were tried here first.

## Working with AI

The tools and the article were built with Claude Code as a coding assistant. It also helped with the data: reading unresolved logos and classifying brands into industries, using the images, the OCR text and web searches, with the instruction to leave blank what it was not sure about. It also wrote and ran the rotated second pass and prepared the contact sheets of candidates; what was doubtful was shown to the author, who decided what to load and what to discard. The article's questions, choices, conclusions and design are the author's.

## Figures and limits

At the time of writing:

- 20 countries and 40 leagues, 2000 to 2026
- 15,995 shirts used in the analysis
- about 134,000 raw detections
- about 6,000 matching decisions taken during review (by hand or with AI help) and some 400 hand-drawn boxes
- about 4,400 brands, of which some 3,900 are classified into 29 industries

Not everything was reviewed: thousands of texts, mostly small or secondary, remain unmatched. About two out of three competitions are complete. Only the front of the shirt is analyzed, so sponsors on the back or on other garments are missed and sleeves are undercounted.

_Screenshots include third-party shirt photos and trademarks, which belong to their owners and are not covered by this repository's licenses._
