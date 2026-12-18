# MCToolKit website

The GitHub Pages site for [MCToolKit](https://github.com/TwoPlayz/MCToolKit): downloads, user guide and file format notes. Built with [VitePress](https://vitepress.dev).

```
npm install
npm run dev      # live preview
npm run build    # output in docs/.vitepress/dist
```

- Pages are Markdown files in `docs/`. The sidebar is in `docs/.vitepress/config.mjs`.
- The download button asks GitHub for the latest release, so new releases need no site change. It picks the file for the visitor's system (Windows 32 or 64-bit, Linux, macOS Apple silicon or Intel) by file name: windows-x64.zip, win32-x86.zip, linux-x64.tar.gz, macos-arm64.tar.gz, macos-x64.tar.gz. A new build needs a line in BUILDS in docs/.vitepress/theme/Downloads.vue. **Other downloads** lists every file in case the guess is wrong.
- To publish: push to `main`, and in the repository set **Settings → Pages → Source** to **GitHub Actions**.
