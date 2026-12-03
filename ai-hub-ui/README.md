# DEEPCRAFT AI Hub – Web UI

This folder contains the source code of the DEEPCRAFT AI Hub web page. It builds a static site into
`../docs/`, which GitHub Pages serves. The build reads the catalog and images from the repository
root, so this folder does not depend on any other folder.

```
deepcraft-ai-hub/
├── ai-hub-ui/          ← you are here (source code)
│   ├── src/            React + TypeScript app
│   ├── public/         files copied as-is into the site (.nojekyll)
│   ├── scripts/        build check and local preview server
│   └── webpack.config.cjs
├── docs/               ← build output (what GitHub Pages publishes)
├── master_dev.json     ← catalog shown on the page (development)
├── images/             ← images referenced by the catalog
└── ai-hub-default-images/  ← fallback images (used only if not in images/)
```

## 1. Prerequisites

- **Node.js 20 or newer** (includes `npm`). Check with `node -v`.
- A terminal opened in this folder (`ai-hub-ui`).

## 2. Setup (first time only)

```bash
npm install
```

This downloads the dependencies into `node_modules/`. That folder is git-ignored and is never pushed.

**Optional – cookie banner:** copy the example file and fill in the OneTrust domain ID:

```bash
# Windows PowerShell
Copy-Item .env.example .env
# macOS / Linux
cp .env.example .env
```

If `.env` is missing or empty, the page still works; only the cookie consent banner is not loaded.

## 3. Build the site

```bash
npm run build
```

This creates the site in `../docs/` and then checks it. The check fails the build if:

- `master.json` is missing or not valid JSON,
- a required file (`index.html`, `.nojekyll`, favicon) is missing,
- an image referenced by the catalog is not found (the check is case-sensitive, like GitHub Pages).

Run the build again after any change to the source code, `master_dev.json`, or the images.
The `docs/` folder is cleared and rebuilt on every run, so do not edit files in it by hand.
A `CNAME` file in `docs/` is kept if you use a custom domain.

### Use the production catalog

```bash
# Windows PowerShell
$env:DATA_FILE = "master_prod.json"; npm run build

# Windows cmd
set DATA_FILE=master_prod.json && npm run build

# macOS / Linux
DATA_FILE=master_prod.json npm run build
```

The file name is relative to the repository root. The default is `master_dev.json`.

## 4. Run the page locally

Build first (step 3), then start the preview server:

```bash
npm run preview
```

Open the address shown in the terminal:

```
http://localhost:8080/deepcraft-ai-hub/
```

The path matches the GitHub Pages project URL, so links and images behave the same as online.
Press `Ctrl+C` to stop the server.

### Preview options

The preview server can also be started directly:

```bash
node scripts/preview.mjs [--port 8081] [--base /] [--dir <folder>]
```

| Option | Default | Purpose |
|---|---|---|
| `--port` | `8080` | Port to listen on |
| `--base` | `/deepcraft-ai-hub/` | URL path the site is served under (use `/` to test a custom domain) |
| `--dir` | `../docs` | Folder to serve |

The server only serves files; it does not rebuild anything.

## 5. Publish to GitHub Pages

Only the `docs/` folder is needed online.

1. Build the site (step 3).
2. Commit and push `docs/` (and `ai-hub-ui/` if you want the source in the repo). Do not commit `node_modules/` or `.env`.
   ```bash
   git add docs ai-hub-ui
   git commit -m "Update AI Hub web page"
   git push
   ```
   Do not use `git add -A`, which may pick up unrelated folders.
3. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **`main`** and the folder **`/docs`**, then save.
4. After a minute or two the site is live at `https://<owner>.github.io/deepcraft-ai-hub/`.

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| `npm: command not found` | Node.js is not installed. Install Node.js 20+ and open a new terminal. |
| `Build verification FAILED: image referenced ... but not found` | The image is missing from `images/` and `ai-hub-default-images/`. Add it, or correct the file name in the catalog (case matters). |
| `Data file not found` | The `DATA_FILE` name is wrong, or the file is not in the repository root. |
| `EADDRINUSE` / port already in use | Another program uses the port. Run `node scripts/preview.mjs --port 8081`. |
| Page is blank after a change | Run `npm run build` again; the preview serves the last build only. |
| Deep links such as `/models/...` do not work | Use the hash form (`#/models/...`). The app uses `HashRouter` on purpose, because GitHub Pages cannot route unknown paths. |
| Cookie banner does not appear | Expected if `.env` is missing or the ID is a test ID. Google Analytics still loads. |
