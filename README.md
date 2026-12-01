# Nunuk Ragang — AR Storybook (Grup 14)

Web AR storybook built with **three.js (r132) + MindAR**, using only the assets in this folder.
Structure mirrors the reference site (`sungai-tanaki-AR`): landing page → AR scanning → 3D preview,
plus language switching, gallery, quiz and certificate.

## Run it

XAMPP: start **Apache**, then open <http://localhost/Grup14/>.

The camera needs a secure context: `localhost` is fine, but a phone opening the PC's LAN IP
(`http://192.168.x.x/Grup14/`) will be blocked. For phone testing use HTTPS
(`ngrok http 80`) or host the folder on GitHub Pages.

> If you publish to GitHub Pages, the repo name must also be `Grup14`, because the scripts
> reference `/Grup14/libs/...`. Otherwise update the `importmap` in `ar.html` / `viewer.html`
> and the DRACO decoder path in `ar.html`.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Landing page: story, language tabs + audio samples, characters, timeline, 12-page gallery (opens 3D in a modal), quiz (10 questions) → certificate download |
| `ar.html` | Camera AR: scan a printed page → the matching GLB appears on the page + narration |
| `viewer.html` | Standalone 3D viewer (no book needed). `viewer.html?page=5&lang=bm` |
| `config.js` | **Single source of truth**: book data, languages, target order, page titles/texts, all UI strings, quiz questions |
| `styles.css` | Landing page styles |
| `assets/pages/` | `cover.jpg` + `page1..page12.jpg` (from the scanned `pageN.jpeg`) |
| `assets/models/` | `page1..page12.glb` |
| `assets/targets/` | `target1.mind` — 12 targets, compiled in page order |
| `assets/audio/` | `en/MSn-BI.mp3`, `bm/MSn-BM.mp3`, `ds/MSn-BD.mp3` |
| `coding/` | Old MindAR prototype (kept, not used by the new pages) |
| `libs/` | three.js r132 + MindAR (offline copies) |

## Editing content

Everything text-related lives in `config.js`:

- `languages` — folder/suffix per language (`en`/`bm`/`dsn`).
- `pages[]` — `title` and `text` in three languages, `model`, `scale`, `position`.
- `targetMap` — `[1..12]`, i.e. target *i* shows `page[i+1]`. **Must match the order the targets
  were compiled in** when `target1.mind` was built.
- `ui.en / ui.bm / ui.dsn` — every interface string. Quiz questions are under `ui.*.quiz`.

Swapping a page illustration: overwrite `assets/pages/pageN.jpg`, and update `cover.jpg` if needed.

## Notes / limitations

- Each page's GLB loads only when that page is recognised; at most 2 models stay in memory,
  because the models total ~390 MB (`page7.glb` alone is ~83 MB). First scan of a page can take a
  while on a phone — that is file size, not a bug.
- `page3.glb` uses Draco compression; the decoder is loaded from `libs/three.js-r132/.../draco/gltf/`.
- Marker detection needs a printed page with enough contrast; glossy screens and reflections hurt
  tracking. `ar.html?debug=1` shows a small debug panel (found page, model size, rotation, zoom).
- Kadazandusun strings and quiz items were drafted from the page texts and still deserve a
  native-speaker pass; the certificate is drawn on a canvas (no official template was supplied).
