# Mohammed Nisam & Sana Shaikh — Wedding Invitation

Static, animated wedding invitation (HTML + CSS + JS). No build step, no dependencies.

## Files
| Path | Purpose |
|---|---|
| `index.html` | Page content |
| `style.css` | All styling and animations |
| `script.js` | Loader, envelope, calendar, venue tabs, petals |
| `assets/` | Stamp card, envelope, flower image, floral background, favicon |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |
| `404.html` | Redirects unknown URLs to the invitation |

## Deploy on GitHub Pages
1. Create a new repository on GitHub (for example `wedding-invitation`).
2. Upload everything in this folder to the repository root (keep the `assets` folder and `.nojekyll`).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select branch **main** and folder **/ (root)**, then **Save**.
5. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Test locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes
- Fonts load from Google Fonts, so the page needs an internet connection.
- To show a picture when the link is shared on WhatsApp, add an image to the repo and add this inside `<head>` in `index.html` (use your real address):
  `<meta property="og:image" content="https://<your-username>.github.io/<repository-name>/assets/preview.jpg">`
- Event details live in `index.html`. The countdown and calendar logic are in `script.js`.
