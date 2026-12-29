# AGENTS.md

The rules of this repository live in **`CLAUDE.md`** at the root. Read it first: without it a
finding here will be a median opinion, not a defect of this project.

## What this repository is

Sift is a **product design pipeline** and a clickable prototype, not an application: no server, no data.
Markdown sources under `<stage>/docs/` and the html pages that make them visible, stage by stage. The product
is the colour screens in `design/`, built from `design/system/`. The prototype has a few small scripts
(`design/_*.js`, `design/system/threads.js`). The checks are in `scripts/` and need Node and Playwright;
`bash scripts/check.sh` runs them all. A screen is accepted in a browser, not by reading its file.

## Hard rules

1. **Audit is read-only.** Findings come back as a list, each with a `file:line` proof. Edits are
   made by the repository owner after an explicit go. Do not edit files unless asked in plain words.
2. **A finding without proof is not a finding.** Every claim quotes a line that really exists in the
   file. If it does not survive a re-read, it is not submitted.
3. **General advice is noise.** "Add examples", "structure it better", "consider automating" are not
   wanted. Only falsifiable discrepancies: a quote that contradicts another quote, a promise with no
   executor, a step number that does not match its heading, a link that does not resolve.
4. **Deliberate decisions of this project are not defects.** The list below is decided, not
   overlooked. When in doubt, read `CLAUDE.md` and `docs/decisions.md`; the reason is there.
   - **Wireframes are history.** `wireframes/` stays grey and frozen: do not report it and do not start from it.
     A new screen or state is written in IA first (`ia/docs/`), then built in colour in `design/`.
   - The meaning of `index.html` and `overview.html`, the sidebar drawn from `/_nav.js`, the registries with
     their own names and the place of status: `CLAUDE.md`, "Folders and navigation" and "Where a thing is written".
   - **`[?]` is an answer.** A number or an emotion with no source is marked, not invented.
   - What is known and still open: `design/kit/docs/backlog.md`.
5. **No em dash in any output file; internal markdown is English.** `CLAUDE.md`, "How we work", "Language".
