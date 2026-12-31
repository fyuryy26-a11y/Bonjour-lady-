# Bonjour Chérie

A progressive French-learning web app, built from A1 foundations with a **mastery before progression** approach.

## Learning design
- Arabic explanations with short French examples.
- 26 learning units across A1 (10 units), A2 (8 units), and B1 (8 units).
- A1 foundations, A2 past tenses and everyday communication, and B1 opinion, narration, professional communication, job interviews, and laboratory French.
- Recognition and guided practice before independent production.
- Units unlock sequentially; completion requires at least 80% on the checkpoint.
- Progress is stored in the browser using localStorage.
- The app shell is cached for offline use after the first successful visit.

## Run locally
Open `index.html` through a local static server. For installation and offline features, use HTTPS (GitHub Pages provides HTTPS).

## Publish with GitHub Pages
In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/(root)**, then Save. Wait for GitHub Pages to publish the site.

## Important notes
- Progress is saved locally on the device/browser. It does not automatically sync across devices.
- The optional pronunciation button uses the browser's French speech synthesis voice when available.
- External Google Fonts are an enhancement; the interface falls back to system fonts when offline.
