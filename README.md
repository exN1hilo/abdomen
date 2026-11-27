# abdomen — personal portfolio

Bold & colorful personal CV / portfolio site built with **React + Vite**, deployed to **GitHub Pages** by GitHub Actions.

## Editing content

All text lives in [`src/data.js`](src/data.js) — name, role, about, experience, projects, skills, contacts.
Replace everything marked `TODO`. To offer a CV download, put `cv.pdf` into `public/` and set `cvFile: 'cv.pdf'`.

## Publishing (no local tools needed)

1. Upload **all** files from this folder to the `abdomen` repo on the `main` branch
   (include the hidden `.github` folder — it contains the deploy workflow).
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Each push to `main` builds and publishes the site at
   `https://<your-username>.github.io/abdomen/`.

## Running locally (optional)

Requires Node.js 18+.

```bash
npm install
npm run dev      # http://localhost:5173/abdomen/
npm run build    # production build into dist/
```

> If you rename the repository, update `base` in `vite.config.js` to match.
