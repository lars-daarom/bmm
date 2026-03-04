# Blue Monkey Media – GitHub Pages build (Vite + React + Tailwind)

## 1) Install & run lokaal
```bash
npm install
npm run dev
```

## 2) Build
```bash
npm run build
npm run preview
```

## 3) Deploy naar GitHub Pages (aanbevolen: via Actions)
1. Maak een nieuwe GitHub repo (bijv. `blue-monkey-media`).
2. Zet dit project in die repo (commit + push naar `main`).
3. **Pas de `base` aan** in `vite.config.js`:
   - repo: `https://github.com/<user>/<REPO_NAME>`
   - base moet zijn: `'/<REPO_NAME>/'`

   Voorbeeld:
   ```js
   base: '/blue-monkey-media/'
   ```

4. GitHub → **Settings → Pages**
   - Source: **GitHub Actions**

5. Push naar `main` → de workflow publiceert automatisch.

> Tip: Als je op een custom domain host (zonder repo-subpath), zet `base: '/'`.

## Wat zit erin?
- Vite + React 18
- TailwindCSS
- Lucide icons
- GitHub Actions workflow: `.github/workflows/deploy.yml`
