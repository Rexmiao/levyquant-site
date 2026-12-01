# Lévy Quant hub: project status

Last updated: 2026-11-29 (America/New_York). Written by the Claude session "Lévy Quant 总站主页" for whoever opens this project next (Codex or Claude); the user is handing the hub over to Codex. Everything below was checked on the date given unless marked otherwise.

## Handoff summary (2026-11-29)

- **Current live version**: `main` at `b806972`; <https://levyquant.ai/> serves it, and the live `index.html`, `site.css`, `site.js`, `hero.js` and `orbits.js` were compared byte for byte with this folder. No push is pending; this handoff summary was committed as `a486633` (status file only, the website is unchanged).
- **Today's hub commits**: `eeb1a1e` (status files public), `9505fed` (English-by-default language rule and EN | 中 slider), `b806972` ("What the Name Means" with the orbits animation). Other sessions pushed in between (for example `cdacfa4`), so always fetch and check the parent before committing.
- **Cross-project rules added today** (with the user's consent) to `D:\Dropbox\Agent-Coordinator\AGENTS.md`: (1) every Lévy Quant page opens in English on every new visit; Chinese lasts only for the tab's visit (`sessionStorage`), and old permanent keys are cleared; (2) every Lévy Quant product uses the hub's `docs/assets/favicon.svg` copied byte for byte as its tab icon (the personal site keeps its T-rex).
- **Rollout across sites**: this session checked the language rule live, with a close-and-reopen test, on the hub, Research Desk, Daily, Trading Reflections, PCR, the Trading demo and Alpha Lab. It also checked the icon on the hub, Research Desk, Alpha Lab, Daily, PCR and the Volatility page on rexy. The coordinator's `STATUS.md` reports the Volatility Lab on HF and the Trading System icon as finished and verified as well. Alpha Lab's slider was changed to EN on the left at the user's request (Alpha Lab commit `9c2c723`, HF Space `92f3af0`), and this session checked it live on alphalab.levyquant.ai and rexy.levyquant.ai/alpha-trading-lab/.
- **Forwarded, not done here**: the user asked for the Research Desk ticker chips to become a search box; that went to the Research Desk session. The coordinator's `STATUS.md` now lists in-site search on research.levyquant.ai; check there rather than here.
- **Not tested on the hub**: the reduced-motion still frame of `orbits.js`, and real CPU use of the two animations. For the detailed rules, read `SPEC.md` (Chinese).

## Codex takeover and read-only security review (2026-11-29 13:19 New York)

- **Handoff accepted**: Codex read the coordinator rules, this handoff, publishing pitfalls and the Chinese SPEC. There are no authorized website changes or pending website releases. The user's new request was a security review; no source, DNS, WAF, hosting, deployment or access-policy changes were performed.
- **Checked versions**: GitHub `main` is `a486633bbc5484aa17fab7c69fbe09c9724dfeb4`; relative to `b806972`, only `PROJECT_STATUS.md` changed. Pages is built from `main` `/docs`, with `levyquant.ai` and HTTPS enforced. Run `46293690692` succeeded. All six served files (HTML, CSS, three JS files and favicon) matched this folder byte for byte; their Git blobs also matched the complete, untruncated remote tree.
- **Review coverage**: inspected all 14 tracked files, including a full manual read of the three current JS files, CSS, SVG and the HTML resource/event-handler surface; checked the file changes of all 23 commits in the main history and scanned added source for execution/exfiltration patterns. No custom workflow files, package manifests, install scripts, executable binaries, submodules, symlinks or extra local files were found.
- **Finding**: no concrete malicious implant, hidden upload endpoint, credential-reading, dynamic-code execution, miner, forced redirect or source-level country-blocking logic was found in this scope. `site.js` handles language/theme state; `hero.js` and `orbits.js` draw Canvas illustrations. Their Canvas content is not exported. This is a bounded review, not proof about every past runtime or other projects/software.
- **External resources and hardening**: the only automatic third-party resource declared in HTML is the Google Fonts stylesheet for IBM Plex. Its inspected response referenced only `fonts.gstatic.com`. It is an explicit design dependency, not evidence of a hidden reporting service. The HTML response did not send a CSP header; no exploitable injection entry point was identified and no hardening change was applied.
- **Access restriction**: the user forbids blocking or redirecting visitors by country or region, specifically mainland China. Keep the prohibition already recorded in SPEC; never reinterpret an availability check as permission to restrict access. No geolocation/WAF policy was changed or tested in this review.
- **Limits and follow-up**: no browser or animation-CPU benchmark was run. The optional reduced-motion still-frame/animation CPU checks remain unperformed and require a separate user request. Other product repositories, machine-wide programs, credentials and Cloudflare administrative security rules were outside this review. Do not claim the entire machine or all agents' past actions have been audited.
- **Local documentation only**: this review and the existing handoff corrections remain uncommitted. They may accompany a later user-approved commit; this review did not push, deploy or publish anything.

## What this is

A single bilingual landing page for Lévy Quant, an open, non-commercial quantitative research platform run by one person. It lives at the root domain <https://levyquant.ai/> and only introduces the platform and links out; every product keeps its own subdomain. The personal academic site (`rexy.levyquant.ai`, source in `../site-source`) is a different project maintained elsewhere and is not covered here.

## Live setup (verified 2026-11-28)

- **Site**: <https://levyquant.ai/> returns 200. `http://levyquant.ai/` and `https://www.levyquant.ai/` redirect (301) to `https://levyquant.ai/`.
- **Repository**: public `Rexmiao/levyquant-site`, branch `main`. Codex checked `a486633` on 2026-11-29 (handoff-only commit); the website assets are still the `b806972` version.
- **GitHub Pages**: deploy from branch `main`, folder `/docs`; custom domain `levyquant.ai`; certificate issued; Enforce HTTPS on; status `built`. `docs/CNAME` contains `levyquant.ai`, `docs/.nojekyll` disables Jekyll.
- **Cloudflare DNS (zone `levyquant.ai`, all DNS only, not proxied)**:
  - four `A` records for the apex: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `CNAME www` → `rexmiao.github.io`
  - other records in the same zone belong to other projects: `rexy` → `rexmiao.github.io`; `daily`, `alphalab`, `volatility`, `trading`, `option-chain-watcher`, `research` → `hf.space`
- **Licences**: code MIT (`LICENSE`), written content CC BY-NC 4.0 (`LICENSE-CONTENT.md`); the footer states both.

## What the page contains

Sections in order: hero (with animation), "Why Lévy Quant" (Paul Lévy, Lévy processes and the Lévy–Itô decomposition, Lévy-based models in finance, link to the Volatility Lab; fact-checked against standard references), "Five Kinds of Work" (Research, Strategies, Learn, Systems, Notes), Systems, Investment Research, How We Publish, About, News. Navigation follows the same order and ends with About and News.

Systems cards and where they link (all returned 200 on 2026-11-28):

| Card | Link | Tag |
| --- | --- | --- |
| Daily Brief | `https://daily.levyquant.ai/` | Live |
| Alpha Lab | `https://alphalab.levyquant.ai/` | Simulated |
| Lévy Quant Trading System | `https://github.com/Rexmiao/levyquant-trading` and `https://trading.levyquant.ai/` (order desk and terminal demo) | Paper Only |
| Lévy Volatility Lab | `https://volatility.levyquant.ai/` | Live |
| PCR Market Watch | `https://option-chain-watcher.levyquant.ai/` | Live |

On 2026-11-29, at the user's request, the Research Desk card moved out of Systems into a new **Investment Research (投研)** section placed after Systems and before How We Publish (navigation follows). Its cards:

| Card | Link | Tag |
| --- | --- | --- |
| Research Desk | `https://research.levyquant.ai/` | Live |
| Earnings and Sector Research | `https://research.levyquant.ai/#equity` and `https://github.com/Rexmiao/equity-research` | Live |
| Alpha Lab Research Index | `https://github.com/Rexmiao/alpha-trading-lab/blob/main/docs/research/README.md` | Research Records |

The News section (last on the page) starts with the 2026-11-29 Research Desk launch (with earnings and sector research), then the 2026-11-28 open-source release of the Trading System, then trade notes and research articles hosted on `rexy.levyquant.ai`.

## Done on 2026-11-28

- Built the page, created the repository, enabled Pages from `/docs`, bound `levyquant.ai`, added the Cloudflare records, waited for the certificate, enabled Enforce HTTPS.
- Ran a four-angle review (facts, bilingual copy, accessibility and layout, publish readiness) with independent verification; fixed the 21 confirmed findings.
- Added the hero animation adapted from the personal site's `quant-hero.js`: Lévy–OU path and Rips complex in a bottom strip, rotating torus beside the copy.
- Added the Trading System card, then its GitHub link, its demo link, and the move of its demo to `trading.levyquant.ai`; switched PCR to `option-chain-watcher.levyquant.ai`.
- Applied the user's style decisions: brand written "Lévy Quant" (two words) in all display text, both words in the accent colour; English headings and labels in title case; every new visit opens in dark mode; release news at the bottom of the page instead of the hero.
- Added the "Why Lévy Quant" section after the hero (commit `0a7a7c8`); its claims were checked by four independent reviewers (history, mathematics, finance, Chinese wording) and corrected, e.g. the only continuous Lévy process is Brownian motion with drift.
- Every other Lévy Quant site now links back to `https://levyquant.ai/` (personal site, Volatility Lab, daily brief, Alpha Lab, PCR, trading demo). Those changes were made in their own sessions; this session checked each one live.

## Done on 2026-11-29

- Language follows the user's cross-project rule (in `D:\Dropbox\Agent-Coordinator\AGENTS.md`): every new visit opens in English regardless of browser language; Chinese lasts only for the current tab's visit (`sessionStorage`), so closing the tab and returning shows English; the old permanent `localStorage` key is cleared on load. The 中文 text button became an EN | 中 slider (`role="switch"`), as the cross-project slider rule requires.

- Added "What the Name Means" at the end of "Why Lévy Quant": a gravity-orbits animation with heavy-tailed radial jumps (`docs/assets/orbits.js`, host `[data-orbits]`) and three cards on the surname Lévy, the Genesis story of Levi, and "volatility" from Latin *volare* meeting Mandelbrot's "Lévy flights". The copy was checked by three independent reviewers (Hebrew/Bible, Latin/maths, Chinese wording plus an adversarial pass) and corrected: Leviathan's origin is uncertain and only linked by wording, Levites got towns but no tribal territory, the é marks vowel quality, not stress. Keep those hedges if editing.

## Done on 2026-11-30

- At the user's request (relayed by the coordinator session), refreshed the page against what is live, after a five-way check of the live sites and public repositories: the Trading System card (first full paper session on 2026-11-30 and the features added that day, as recorded in the public `docs/VALIDATION.md`; still paper only), Alpha Lab repositioned as a research workbench with eight studies, the Daily Brief's market calendar, PCR's event calendar, and the Research Desk card (company snapshots, AVGO preview, Treasury and credit notes, three free skills). Added a third hero button to Research Desk. News: four merged items on top; older items are left as they are (user: News is dated, do not rewrite it).

## Done on 2026-12-01

- Strategies card now links two notes: the GEX and Max Pain method note and the Kelly sizing note (commit `f4b70dd`).
- At the user's request, merged "Why Lévy Quant" and "What the Name Means" into one section: intro, the orbits figure (now spanning the whole frame), three short equal-length cards in one row (the name, what a Lévy process is, volatility and Lévy flights), the formula strip and the closing paragraph. The user found six cards too long for background; keep it short. Asset versions: `site.css` at `20261201b`, `orbits.js` at `20261201a`.
- The Lévy–Itô formula is set in a math font (`.formula .math`), written Xₜ = bt + σWₜ + Jₜ, because subscripts in the monospace italic crowded the letters.

## Open items

- **"Learn" card**: done 2026-11-28, now points to the training guide inside the Research Lab, `https://alphalab.levyquant.ai/?view=guide`.
- **Strategies card**: links to a method note (GEX and Max Pain), not a full strategy write-up with results and parameters. The card text says so honestly. A real strategy page does not exist yet.
- **Single page only**: the user decided the hub stays one page for now. No static-site generator is set up.

## Next steps

1. If the user wants more than one page later, add pages only for content that has no other home (most likely Strategies and Learn).

## Key files

- `docs/index.html`: the whole page. Every visible string is a pair of `<span lang="en">` and `<span lang="zh">`.
- `docs/assets/site.css`: palette tokens, layout, animation hosts, title-case-independent styles.
- `docs/assets/site.js`: language slider (EN | 中; `sessionStorage` key `lq-lang`, also `?lang=zh`; clears the old `localStorage` key `lq-lang`) and theme switch (`sessionStorage` key `lq-theme`; clears the old `localStorage` key `quant-theme`).
- `docs/assets/orbits.js`: the orbits-and-jumps figure in "What the Name Means".
- `docs/assets/hero.js`: canvas animation. Hosts are elements with `data-backdrop="hero"` or `"torus"`.
- `SPEC.md`: rules and decisions (domain table, wording rules, design rules).

## How to publish

There is no build step. `git` is not on PATH on this machine, and the folder is in Dropbox, so `.git` is kept out of it:

1. Clone or reuse a checkout outside Dropbox (the last one was in a temporary scratch folder and may be gone).
2. Copy the tracked files from this folder into it: `docs/`, `SPEC.md`, `README.md`, `LICENSE`, `LICENSE-CONTENT.md`, `PROJECT_STATUS.md`, `AGENTS.md` (the last two are public in the repository since 2026-11-28, at the user's request).
3. Commit with GitHub Desktop's bundled git, using a message file (`commit -F file`): PowerShell 5.1 breaks commit messages that contain double quotes when passed with `-m`.
4. Push with the GitHub CLI credential helper:
   `git -c credential.helper= -c "credential.helper=!'C:/Program Files/GitHub CLI/gh.exe' auth git-credential" push origin main`
5. Wait about 30 seconds, then compare the live `https://levyquant.ai/` and changed assets with the local files, and check the page in a browser (both languages, both themes, phone width).

The GitHub CLI token is a fine-grained token limited to selected repositories. It can push contents to this repository but could not create repositories or change Pages settings; those were done on the signed-in github.com settings pages.

## Pitfalls

- **Asset versions**: `index.html` loads CSS/JS with `?v=` suffixes (now `20261129b`; `orbits.js` is `20261129c`). Bump the suffix whenever any of the three files changes; otherwise returning visitors get new HTML with old CSS for up to 10 minutes (GitHub Pages cache).
- **Language rule and buttons**: the CSS that hides the other language excludes `button` (the old text button carried a `lang` attribute and vanished without it). Do not put `lang` on the slider's "EN" / "中" labels, or that rule hides them.
- **Language persistence**: never store the language in `localStorage`, cookies or anywhere that outlives the tab; the user wants English on every new visit.
- **Card grid specificity**: `.grid` is defined after `.systems-grid`; the systems rule is written `.grid.systems-grid` so it wins.
- **Light-mode animation**: `hero.js` draws at strength 1.7 in light mode; lower values are hard to see on the light background.
- **Hidden browser pane**: when the in-app browser pane is hidden, the page reports a 0 px window, fake horizontal overflow (246 px) and half-finished entrance animations. Re-check at a real width before treating these as bugs.
- **Name section**: keep its mathematics exact if edited (definition starts at zero with independent stationary increments; the formula's J is the pure-jump part with small jumps compensated; finance models are "Lévy-based").
- **Wording**: Trading System text must stay "paper trading only, live trading not implemented"; do not call it live, hosted, production-ready or profitable, and do not add a CI badge unless its CI passes. The demo uses made-up prices and is not a trading record. Write "open, non-commercial", not "non-profit organization".
- **Brand**: display text "Lévy Quant" (two words, accented é); ASCII `levyquant` only in URLs, domains, repository names and code.
- **PCR domain**: `option-chain-watcher.levyquant.ai`, not `pcr.` or `optionwatch.`.
- **Other sites**: the products and the personal site are maintained in their own sessions or projects. Ask there instead of editing them from here.
- **Access from mainland China**: never block or redirect visitors by country or region (user, 2026-11-29). Screen-reader, mainland-China and Investment Research light-theme acceptance are not open items; the user asked not to raise them again.
- **CPU**: keep the machine's CPU below 95%; close preview servers and animated tabs after checks.
