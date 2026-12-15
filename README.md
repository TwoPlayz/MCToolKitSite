# MCToolKit website

The GitHub Pages site for [MCToolKit](https://github.com/TwoPlayz/MCToolKit): downloads, user guide and file format notes. Built with [VitePress](https://vitepress.dev).

```
npm install
npm run dev      # live preview
npm run build    # output in docs/.vitepress/dist
```

- Pages are Markdown files in `docs/`. The sidebar is in `docs/.vitepress/config.mjs`.
- The download button asks GitHub for the latest release, so new releases need no site change.
- To publish: push to `main`, and in the repository set **Settings → Pages → Source** to **GitHub Actions**.
