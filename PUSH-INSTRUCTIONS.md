# Publishing this repo (one step, after Roy approves)

This repository is committed locally and ready. Nothing has been pushed;
creating the public GitHub repo is Roy's call.

When Roy approves, publishing is:

```bash
cd ~/workspace/goals/japan-job-search-and-freelance-preparation/files/monetization-30d/skill-sprint/react-ds
gh repo create roy-ds --public --source=. --remote=origin --push
# or, without gh:
git remote add origin https://github.com/rainmanx2023-spec/roy-ds.git
git push -u origin main
```

Then deploy Storybook to GitHub Pages (agent task, no Roy time):
`npm run build-storybook` and publish `storybook-static/` via the repo's
Pages settings or a `gh-pages` branch. The portfolio case-study page links
to the repo and the Storybook URL once both exist.

Pre-push checklist (already done):
- [x] README states the AI pair-programming boundary in plain language
- [x] No credentials, tokens, or personal data in the tree (checked: only
      design tokens, component code, docs, evidence logs and screenshots)
- [x] `npm run verify` green from a clean state
- [x] node_modules, dist, storybook-static excluded via .gitignore
