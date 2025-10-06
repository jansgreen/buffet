# Copilot instructions for this repository

This repository currently contains no source files at the time of inspection. The instructions below are written to help an AI coding agent become productive quickly when files are added, and to provide conservative, repository-specific behaviors until more project files appear.

Goals for the agent
- Avoid large speculative edits. When the workspace is empty or missing build configs, first create small, easily reviewed artifacts.
- Prefer adding complete, runnable examples (minimal HTML/CSS/JS for this project) rather than partial snippets.
- If making structural changes (new directories, package manifests), include a short README or comment explaining motivation.

Repository shape and assumptions
- This workspace appears to be a set of static web pages (folder name: `abogados` / "lawyers" in Spanish). Assume HTML/CSS/JS and static assets unless the repo later adds a framework manifest (`package.json`, `index.html`, `webpack.config`, etc.).
- When you see `package.json`, `gulpfile.js`, `Gruntfile.js`, or `vite.config.*`, switch to the project's build flow and follow its existing scripts.

Safe editing rules
- Never delete files unless explicitly instructed. Prefer adding new files or creating a `migrations/` or `proposals/` folder for large refactors.
- When adding a build or package manifest (e.g., `package.json`), include an explicit short `README.md` entry that documents how to build and run locally.

When you find source files: targeted guidance
- HTML pages: keep structure semantic. For header/footer patterns, follow existing class names and avoid changing IDs used by JS.
- CSS: prefer adding BEM-like class names if the repo uses them; otherwise avoid global resets or changing root variables without search & replace.
- JS: look for inline scripts first. If adding modules, add a clear entry in `index.html` and update build scripts only if present.

Developer workflows (what to add and document)
- If you add a `package.json`, add these scripts where applicable:
  - `build` -> builds static assets
  - `start` -> simple static server (e.g., `serve` or `http-server`) for development
  - `lint` -> optional lint step
  Also add a one-paragraph `README.md` showing the exact commands to run on Windows Powershell.

Integration and dependencies
- Prefer CDN-hosted libraries for small static sites unless a `package.json` indicates local dependency management.
- If integrating analytics, forms, or payment providers, add credentials only as placeholders and document where secrets should be stored (never add secrets to repo).

Examples (what to do with an empty repo)
- Add `index.html`, `styles.css`, and `scripts.js` with a minimal working example and a short `README.md` showing how to open `index.html` locally.
- If the user later requests a build system, prefer adding `package.json` with pinned devDependencies and scripts, and document the commands.

How to ask the human owner
- If you need to make non-trivial architecture or tooling changes, create a `proposals/` markdown file explaining changes and wait for confirmation.
- Ask for preferred frameworks or hosting (Netlify, GitHub Pages, etc.) before introducing build tooling.

If repository contents change
- Re-run these instructions to update guidance. If a `README.md` or `.github/copilot-instructions.md` already exists later, merge preserving explicit build/test commands and the user's README.

Contact and iteration
- After making any non-trivial change, add a short PR description and request review. If unsure about conventions (naming, build tools), politely ask the repo owner in the PR or an issue.

---

If you'd like, I can now:
- Create the suggested minimal starter files (`index.html`, `styles.css`, `scripts.js`, `README.md`) in the repo, or
- Wait for you to supply existing sources to analyze and update these instructions with concrete file examples.
