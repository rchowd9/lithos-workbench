# Lithos Workbench

Lithos is a dependency-free browser field guide for studying minerals and rocks. It includes a searchable archive, a specimen inspector, a Mohs hardness benchmark, and a short identification quiz.

## Features

- Filter specimens by name, formula, luster, category, or search text
- Browse mineral, igneous, sedimentary, and metamorphic specimens
- View hardness, streak, acid-test result, and descriptive data
- Compare a selected specimen against the ten-point Mohs scale
- Track studied specimens in browser local storage
- Test identification knowledge with an instant-feedback quiz
- Share a specimen by URL hash
- Responsive layout and keyboard-accessible specimen controls

## Run locally

Lithos uses browser ES modules and JSON fetches, so serve the project from a local HTTP server rather than opening `index.html` directly.

From this directory:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

With Node.js:

```powershell
npx serve .
```

## Deploy

The project is a static site and can be deployed on Netlify or any static host.

For Netlify:

1. Set the publish directory to `lithos-workbench`.
2. Deploy from this directory or from the repository root.
3. The included `netlify.toml` publishes `.` and adds JSON and JavaScript cache headers.

## Project structure

```text
index.html                 Application shell
styles/                    Design tokens and workbench styles
src/app.js                 Bootstrapping and application mode
src/state/store.js         Small reactive state store and progress persistence
src/features/catalog/      Search, category tabs, and specimen index
src/features/inspector/    Selected specimen dossier
src/features/mohsLab/      Mohs scale comparison
src/features/quiz/         Quiz interaction and scoring
data/specimens.json        Specimen records
data/quiz.json             Quiz questions
netlify.toml               Netlify static hosting configuration
```

## Adding specimens

Add a record to `data/specimens.json`:

```json
{
  "id": "unique-id",
  "name": "Specimen name",
  "category": "mineral",
  "formula": "Formula or composition",
  "hardness": 7,
  "luster": "Vitreous",
  "streak": "White",
  "acidTest": "No reaction",
  "swatch": "linear-gradient(135deg,#ffffff,#94a3b8)",
  "description": "A short field description."
}
```

Supported category values are `mineral`, `igneous`, `sedimentary`, and `metamorphic`. Add matching quiz records to `data/quiz.json` with a zero-based `answer` index.

## Browser storage

Studied specimen IDs are saved under `lithos.studied.v1` in `localStorage`. Clearing site data resets progress.
