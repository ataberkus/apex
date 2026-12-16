# Apex

Apex is a Pi package and thin launcher. The current delivery scope is a **native Windows daily-driver**, documented in `WINDOWS_LOCAL.md`; Linux/container benchmark acceptance is deferred, not completed. Phases 0–3 have prior local verification; Phase 4 adds the guarded harness-evolution loop in `evolve/`, with fresh offline CLI/Git/raw-feedback verification. Outside native Windows, every behavioral feature is **off by default**; on native Windows, plain `apex` turns on the `WINDOWS_AUTO` set described below. No benchmark performance gain is claimed; the first live paired comparison against stock Pi is the A/B in `evals/ab/`. Read evolve/README.md for Phase 4, PHASE3_LOCAL.md for daily-driver scope, APEX_BUILD.md for the brief, NOTES.md for source contracts and RESULTS.md for evidence.

Benchmark/API policy remains **offline-only**: MAIN=FAST is **openrouter/meta/muse-spark-1.3-contributor**, xhigh, with the historical $0.997517892 unused OpenRouter budget frozen. The user separately authorized **unlimited Codex OAuth usage**, recorded in `evals/codex-budget.json` with no Apex spending cap; this supersedes the earlier $20 limit without unlocking OpenRouter or a benchmark launch. A real Windows Pi SDK four-tool Sol smoke passed. Current offline units pass; full micro acceptance remains blocked on Unix owned-process proofs. Baselines, held-out outcomes, feature ablations and the two-model definition of done remain pending.

## Native Windows (current scope)

No WSL, Docker, Python or Harbor is required for the native launcher and Windows-specific gates. Install [Bun](https://bun.sh) >=1.4.3 (`powershell -c "irm bun.sh/install.ps1 | iex"`), Git for Windows, pinned Pi, and `rg.exe`/`fd.exe` on the PATH the launcher inherits (for example `%LOCALAPPDATA%\Apex\bin` added to the user PATH; a workspace `.tools/bin` does not count). Node is not needed: `bin/apex`, the dashboard and every Pi child run on Bun. Secure storage additionally requires Windows PowerShell/.NET Framework with permission to run the bundled helper. In this source folder:

```powershell
bun install --frozen-lockfile --ignore-scripts
bun run preflight:windows
bun run check:windows
bun run test:windows
bun run micro:windows
bun run smoke:windows-package
```

The Windows micro report is separate from the original full gate. It tests native tools and **offline** feature composition on the Windows default model. Live model compliance is covered separately by `bun evals/micro/windows-live.mjs --run-id ID` (Claude OAuth, Opus 5.5 at medium, guarded by `evals/claude-budget.json`; latest run `windows-claude-live-001` passed all 24 checks, before the switch to Bun) and interactive acceptances in the PowerShell console and the dashboard (`validation/windows-terminal-acceptance.json`, `validation/windows-dashboard-acceptance.json`). The package smoke performs a fresh, locked offline Bun installation of the Pi peer and Apex runtime dependency trees from Bun's package cache, tests Bun's actual `apex.exe` shim from PowerShell, cmd and Git Bash and packaged output recovery, and removes its temporary prefix. No dependency junction or online fallback is used.

On native Windows, plain `apex` (no Apex selection options) runs Claude Opus 5.5 (`anthropic/claude-opus-5-5`, Claude Pro/Max login) at medium thinking with only features that add no prompt sections, tools or continuations: context `cache`; core `correct` (cwd-confined paths, edit pre-checks, and a confirmation before catastrophic shell commands: the TUI asks, an RPC client such as the dashboard asks with a 15 s timeout, and print, JSON, eval or other runs with nobody to ask block them); features `cost,plan,report,resume,autocompact` (compaction past 300k context tokens; `--autocompact-tokens N` sets another threshold), plus `checkpoints` when the folder is a Git repository root. They still reach the model in three ways: `correct` changes the result of a refused or repaired tool call, checkpoints leave an `.apex/` folder in the workspace, and autocompact summarizes the context. On Windows `.apex/` carries its own `.gitignore` (`*`), so `git status` and `git add -A` skip it; `ls` still shows it. Every other supported feature (context `shape`, `mask`, `compact`, `read`, `search`, `edit`, `patch`, `lazy`; core `snapshot`, `entrypoints`, `headless`, `contract`, `todo`, `verify`, `loops`, `time`, `diagnostics`, `subagents`; features `review`, `remember`, `skills`, `safety`) and `--apex-pair` are opt-in. The earlier everything-supported default cost ×2.1 and took ×2.3 the wall time of stock Pi with no pass-rate gain (ab-002 in `DECISIONS.md`). Under `--profile headless` the ab-006 default also added core `headless`, and cost ×1.12 (CI ×1.01–×1.23) at ×1.15 the wall time, both arms at 36/36. That flag's prompt section was the gap and changed no measured behavior (ab-008–ab-010), so `--profile headless` no longer adds it. Any explicit `--apex-target/--apex-context/--apex-core/--apex-features/--apex-eval` replaces the defaults; an explicit context/core/features selection stays on the Windows target unless it names a Muse model. `apex --apex-off ...` runs stock Pi, which a Claude subscription refuses; `apex --apex-target windows` is the plain agent there. Other platforms are unchanged.

Inspect an explicit selection without starting inference:

```powershell
bun bin/apex --apex-dry-run --apex-target windows --profile headless --apex-context "read,search,edit,shape" --apex-features "cost,checkpoints,plan,report" "Task"
```

This native-only target selects exact Claude Opus 5.5 at medium by default without changing the frozen benchmark policy. With an explicit `--provider openai-codex|anthropic|opencode-go` and a plain catalog `--model` id it runs that signed-in model instead. Thinking defaults to medium and `--thinking` can pick any level, except that eval isolation and the auto route stay at xhigh; fallback lists, `:thinking` suffixes and `--api-key` are refused. It rejects bg/max/recovery and Muse-specific route/output; choose explicit flags instead of all. `--apex-pair PLAN,BUILD` instead plans each request on one model and builds on another, each at its own thinking level, for example `--apex-pair anthropic/claude-opus-5-5:high,anthropic/claude-sonnet-5-5:medium` (see `WINDOWS_LOCAL.md`). Auxiliary model work and automatic resume remain denied. The target is not a credential validator. Daily use has no Apex dollar cap; scripted live acceptance on Claude is capped and recorded in `evals/claude-budget.json`, and every automated live test needs bounded scope and operational limits. See `WINDOWS_LOCAL.md` for support limits, private storage and the remaining gaps.

## Releases

Every push to `main` runs [`.github/workflows/release.yml`](.github/workflows/release.yml): `check:windows` and `test:windows` on a Windows runner, then, if they pass, a GitHub release with the next patch tag, the package tarball, the Windows setup program `apex-setup-<version>.exe`, a `SHA256SUMS` covering both and the commit list as notes. A Linux job picks the version and packs the tarball, a Windows job builds the installer from the same commit with that version (`bun run build:installer <version>`, Inno Setup), and a last job writes `SHA256SUMS` and publishes. The version lives only in the tag; `package.json` stays `0.0.0` in Git and is stamped for the tarball and the installer. Put `[skip ci]` in a commit message to push without releasing, or run the Release workflow by hand from the Actions tab to choose a minor or major bump. Pull requests run the same steps, building the installer too, without publishing; re-running a commit that already has a release tag builds and publishes nothing. The gate is offline: Python/Harbor tests and micro-evals are not part of it.

`apex-setup-<version>.exe` installs Apex for the current user, without administrator rights, in `%LOCALAPPDATA%\Programs\Apex`: the packed package with its locked `node_modules` (pinned Pi and the desktop app's Electron included, so no `bun install`), `bin\apex.cmd` and `dashboard.bat`. It creates an **Apex Desktop** desktop shortcut (a task, on by default) and Start menu entries **Apex Desktop** (the dashboard in its own window, see `desktop/README.md`), **Apex Dashboard** (the same dashboard in your browser) and **Apex**, which runs terminal Apex in your user folder (`%USERPROFILE%`) rather than the install folder. Apex Desktop shows its version in the title bar and the tray menu, checks GitHub for a newer release each time it starts and offers to install it; closing its window keeps it running in the notification area. The unchecked task **Add the "apex" command to my PATH** appends `<install>\bin` to the user PATH the same way `install-apex.bat` does. Bun is not bundled: install Bun >=1.4.3, Git for Windows and `rg.exe`/`fd.exe` yourself (see Native Windows above). Setup warns when `bun` is not on PATH and its last page points to `bun run preflight:windows` in the install folder. Installing a newer version upgrades in place: it keeps the install folder and the chosen tasks, replaces only the program folders, and leaves settings, shortcuts, the PATH entry and the dashboard's state alone; uninstalling (Settings > Apps, or **Uninstall Apex** in the Start menu) removes the files, the shortcuts and exactly that PATH entry, and keeps the dashboard's state in `%LOCALAPPDATA%\Apex`. The installer is not code-signed, so SmartScreen warns on first start (More info > Run anyway); check its hash against `SHA256SUMS`. To build it locally, install Inno Setup 6 (`choco install innosetup`, or set `ISCC` to an `ISCC.exe`), then `bun run build:installer 1.2.3` writes `dist\apex-setup-1.2.3.exe`.

**Updating.** `apex update` (or `bun "<install>\bin\apex" update` without the PATH entry) lists the releases of `ataberkus/apex` through the GitHub API, and when one is newer than the installed version it downloads that release's `apex-setup-<version>.exe` to a temporary folder, checks its SHA-256 against the release's `SHA256SUMS` (a missing line, a mismatch or a short download deletes it and stops), and starts it detached with `/SILENT /SUPPRESSMSGBOXES /NORESTART /CLOSEAPPLICATIONS` over the registered install in `%LOCALAPPDATA%\Programs\Apex`. Nothing is uninstalled first. Close the dashboard beforehand: it serves files from the install folder, and `apex update` refuses to start while something listens on the dashboard port. `apex update --check` only prints the installed and latest versions. Self-update replaces only the setup program's install: a Git checkout (`package.json` version `0.0.0`), a copy outside the registered folder and non-Windows systems are refused. Interactive `apex` and the dashboard check for a newer release at most once every 24 hours (3 s timeout, network errors ignored, printed after Pi exits or in the dashboard window) and never install anything; `apex update --skip` hides the notice for the current latest release and `APEX_NO_UPDATE_CHECK=1` turns the check off. The check makes no model request; its time and the skipped version live in `%LOCALAPPDATA%\Apex\update.json`, which upgrades keep.

## Full evaluation/development toolchain

Requirements: Bun >=1.4.3, Python >=3.12, uv, Git, Bash, ripgrep and fd/fdfind. Pi on native Windows uses Git Bash. The pinned local Pi/Harbor installation, native launcher help, SDK tool execution and Windows private output spills are verified. Windows shaping requires Windows PowerShell/.NET Framework with permission to run `extensions/apex-context/private-spill.ps1`; failures preserve raw output and report the missing prerequisite. Existing public `.apex`/`out` directories are rejected, not silently permission-modified. SETUP_FREE.md describes the still-unverified WSL2/Linux-container setup, requiring no paid sandbox subscription.

In Bash/WSL, inside this folder:

```bash
bun install --frozen-lockfile --ignore-scripts
UV_TOOL_DIR="$PWD/.tools/uv" UV_TOOL_BIN_DIR="$PWD/.tools/bin" UV_CACHE_DIR="$PWD/.cache/uv" \
  uv tool install --with socksio==1.0.0 \
  git+https://github.com/harbor-framework/harbor@99218a4611e3bd76e49ce3b5f977e8c8134ad3ac
bun run check
bun run test
bun run micro
bun run preflight
```

Install fd/fdfind and ripgrep through their official distribution instructions before micro-evals. These tools are test dependencies, not bundled into Apex. On the build workspace, fd 10.3.0 was installed under workspace tooling after Pi's automatic extraction failed on ownership changes.

For native PowerShell, set the tool directories before the same uv installation:

```powershell
$env:UV_TOOL_DIR = Join-Path $PWD ".tools/uv"
$env:UV_TOOL_BIN_DIR = Join-Path $PWD ".tools/bin"
$env:UV_CACHE_DIR = Join-Path $PWD ".cache/uv"
uv tool install --with socksio==1.0.0 git+https://github.com/harbor-framework/harbor@99218a4611e3bd76e49ce3b5f977e8c8134ad3ac
bun install --frozen-lockfile --ignore-scripts
bun run check
bun run test
bun run micro
bun run preflight
```

The Bun scripts select the workspace Harbor Python when available. Otherwise set APEX_PYTHON to the absolute Python executable containing this exact Harbor commit. The published PyPI 0.23.0 wheel is different despite the same version number; `bun run check` validates direct_url commit metadata. Do not substitute a plain global Harbor installation. Preflight is a read-only tooling check: JSON, exit 2 when blocked, no installs, image pulls, containers or model calls. It uses only the explicit local Docker endpoint with an empty temporary config, ignoring inherited remote contexts and credentials. No engine is available in this build workspace.

`bun run micro` also checks forced native compaction and fresh SDK transcript restoration with a deterministic fixture summary and blocked transport, then a synthetic ingest→normalize→report CLI pipeline. These are free mechanics/accounting checks, not model solve-rate evidence. JSON evidence is saved under validation/. Torn-tail recovery skips corrupt fragments; it does not reconstruct them or prove power-loss durability.

## Final validation

`evals/final-validation.json` and the existing Harbor planner prepare **12 metadata-only plans**: two exact models × stock Pi/default-off Apex × dev/heldout/full, xhigh, five attempts. No default-on ablations exist. Run:

```bash
python -m evals.harbor.final_validation --apex-package /absolute/path/to/apex.tgz --output runs/final-validation-plan.json
```

The CLI exits 2 while blocked and emits no executable Harbor argv. Required: reviewed complete benchmark scope/budget, a real harness source revision, trusted Linux containers and resolved image digests, real baseline data, and private container credential provisioning. Host Sol OAuth login is not Harbor provisioning; the pinned stock Pi adapter does not forward Codex OAuth, and Apex's current configuration directory is inside logs. Credentials stay outside this repository and all packages.

On Windows, `bun run micro` exercises every reachable native contract, retains the unsupported Unix background proof as `FAIL`/`SKIP`, records overall `BLOCKED`, and exits 2. It does not claim a complete micro pass. `validation/offline-micro.json`, `validation/final-unit-verified.log` and `runs/model-smoke/sol-oauth-001/summary.json` distinguish offline/synthetic evidence from the real local OAuth access smoke.


## Launcher

```bash
bun bin/apex --apex-help
bun bin/apex --apex-dry-run --profile headless --model provider/model "Task"
bun bin/apex --version
```

These commands perform no model inference. A normal task invocation will use Pi's configured credentials and can incur provider charges; benchmark tasks remain blocked pending a container host; see RESULTS.md for the live synthetic smoke.

Apex's own output (`--apex-help`, `apex report SESSION` and its error messages) uses color and a framed report layout on a color terminal. Piped or redirected output, `NO_COLOR` and `TERM=dumb` give plain text with no escape codes or box drawing; `apex report SESSION --json` and `--apex-dry-run` always print raw JSON.

Apex options occupy the prefix, before all Pi arguments. default forwards Pi arguments unchanged; headless ensures --print --mode json. Pi option values and literal task text are preserved. Use -- to end option parsing for tasks beginning with a dash. Equals-mode arguments are unsupported by pinned Pi; use --mode json. With no --apex-context prefix, no extra prompt, tools, environment snapshot or thinking policy is injected.

The package declares host Pi as a peer and pins local development Pi 1.10.0 (exact devDependency; bun.lock pins every transitive dependency by integrity, so install with `bun install --frozen-lockfile`). Pi ships no npm-shrinkwrap (since 1.3.0), so a host or global Pi install outside this lock resolves Pi's third-party dependencies at install time. The package declares three inert-by-default context, core and daily-driver extensions. Installing it registers selection flags but adds no model-visible resource until enabled. Virtual apex/auto is a separate explicit extension loaded by the route option before model selection.

## Dashboard

```bash
bun run dashboard
```

`bun run dashboard` opens the dashboard in your default browser automatically once the server is listening, using the authenticated startup-token URL. The URL is also printed as a fallback (the token changes on every start; set `APEX_DASH_PORT` to move the port). To start without opening a browser, use `bun dashboard/server.mjs`. Add project folders with Add workspace (type a path or browse), then start or resume sessions under each one. Every session is its own `apex --mode rpc` process (run by the same Bun as the dashboard) streamed live to the browser. A workspace whose folder was moved or deleted cannot start a session: the dashboard says the folder does not exist instead. Clicking a saved or archived session shows its transcript read-only, straight from the session file, without starting an agent; **Resume** in that view opens the resume dialog. The left column groups sessions by workspace and lists any that need you (an approval, a finished turn, an error) at the top. **Delete** next to a saved or archived session removes its transcript file from disk after you confirm; end a running session first. Drag a workspace by its grip (⠿) to reorder the list, or use **Move up** / **Move down** under **More**; the order is saved for every tab and survives a restart. The right column shows the agent's todos, acceptance criteria and changed files, token and context usage, and the slash commands it exposes (type `/` in the message box). Edits render as unified or split diff cards, and the safety feature's approval questions appear above the message box.

On Windows, double-click `dashboard.bat` in the repository root (or run it from any terminal) to run `bun run dashboard`; `start.bat dashboard` still does the same. Double-clicking `start.bat` runs terminal Apex (`bun bin/apex`) on the checkout folder, and any arguments are passed to `bun bin/apex` unchanged (for example `start.bat --apex-help`). Both need Bun on PATH; if Bun is missing or the command fails, a double-clicked window stays open so the error is readable.

To type `apex` in cmd from any folder, run `install-apex.bat` once. It adds the checkout's `bin` folder, which holds the `apex.cmd` shim, to your user PATH (skipping it if already there; existing entries and `%VAR%` references are kept). Then open a new cmd window, `cd` into a project and type `apex`: terminal Apex starts in that console and works on that folder. Arguments pass through unchanged (`apex --apex-help`, `apex --session <id>`). To undo, remove that `bin` entry from the user PATH (Settings, "Edit environment variables for your account").

Chat messages support Markdown: headings, emphasis, lists, task lists, tables, quotes, links and fenced code blocks with a Copy button. Formatting updates during streaming and works in resumed history. Raw HTML is displayed as text; external Markdown images load only when you click **Load image**.

For models that accept images, use **Add images**, paste an image into the message box, or drag images onto the conversation. Preview and remove attachments before sending; click any image preview to enlarge it. PNG, JPEG, WebP and GIF are supported, with up to 4 images per message, 5 MB each and 10 MB total. Image-only messages and image steering during a running turn are supported. Model capabilities are read from Pi's catalog and the live agent; unsupported models disable uploads, and the server also rejects image input for them. Draft text and attachments stay with their session and are retained if sending fails. Attachments travel as Pi image content blocks and remain visible in saved chat history; they are not written to browser localStorage.

**✨** beside Add images (or Ctrl+Shift+E in the message box) improves the draft with project context, using the modes of [prompt-enhancer](https://github.com/ataberkus/prompt-enhancer). Pick the mode in the selector next to ✨: **Fast** fills essential gaps without adding features; **Full** (the default) covers the whole workflow, including affected callers and error recovery; **Max** goes beyond Full with distinctive features and tougher quality checks, within your scope; **Video** plans a code-driven film or animation with consistent art direction, timed shots and motion; **Design** shapes a web or mobile interface around a clear visual hierarchy and accessible interactions; **Game** builds an original game around a decision that rewards practice; **Polish** smooths out a rough edge in existing work while keeping its identity and behaviour; **3D** plans a model, scene or interactive 3D experience that holds up from multiple angles. The browser remembers the choice. Every mode keeps your verb, language, values and exclusions (a question stays a question), and either leaves a complete draft as it is, appends only the missing outcomes and checks, or rewrites the prompt. Its checks line asks for the repository's existing checks, no new tests and no smoke runs unless your draft asks for them; `PROMPT_ENHANCER_TESTS`, `PROMPT_ENHANCER_SMOKE` and `PROMPT_ENHANCER_VIDEO_REVIEW` set to `1` in the dashboard's environment change those defaults. It runs one read-only `--print` agent in the session's folder through the same launcher, on the session's model and thinking level (a pair's build model and level), with only Pi's `read`, `grep`, `find` and `ls` tools, at most 6 lookups in Fast, 9 in Full and 12 in the other modes (asked in the prompt; nothing enforces it), no skills or saved session, and no extensions beyond the Windows target's Claude request patch. Its own system prompt replaces Pi's default one; the project's AGENTS.md or CLAUDE.md still load. The draft goes in on stdin with the last six conversation turns (a run of replies counts as its last one), the latest reply cut to its first and last 3,000 characters and the others to their first and last 750, and a note of how many images are attached; the images themselves are not passed. While it runs the draft is read-only, Send waits, the status line shows the mode and each lookup, and the button turns into **Cancel**. A run keeps the mode it started with, even if you change the selection meanwhile. The result replaces the draft without sending it; Undo in the notice or Ctrl+Z restores the original, and a draft the mode keeps as it is stays untouched with a notice. A result for another session waits until you return to it, and if the draft changed meanwhile the notice offers the result instead of replacing your edit. Empty drafts and drafts starting with `/` or `!` can't be enhanced (the server refuses them too), nor can drafts over 20,000 characters. A run stops after 270 seconds in Fast and Full and 510 seconds in the other modes, and at most three run at once. A failed, timed-out or cut-off rewrite leaves the draft unchanged and shows why.

The sidebar lists three logins: **Codex** (ChatGPT subscription, OAuth), **Claude** (Claude Pro or Max subscription, OAuth) and **OpenCode Go** (API key). Sign in from the sidebar, the New session dialog or the unsigned-session banner. For Codex, Apex opens the provider's browser login and uses Pi's native PKCE/callback flow. For Claude, Apex runs oh-my-pi's own sign-in (`@oh-my-pi/pi-ai`: PKCE with a separate random state, a `localhost:54545` callback, the token exchange at `api.anthropic.com`, the account/organization identity hook and Claude Code's refresh headers) in place of Pi's. oh-my-pi ships Bun-only TypeScript, so the dashboard runs it in a short-lived [Bun](https://bun.sh) process (`dashboard/omp-sidecar.mjs`); Claude sign-in, refresh and usage need `bun` on `PATH`. After you complete sign-in, Pi saves the OAuth credentials in `auth.json` inside `PI_CODING_AGENT_DIR` (by default `%LOCALAPPDATA%\Apex\sol-oauth`); later dashboard and agent sessions reuse that login and Pi refreshes it when needed (agent sessions use Pi's own Claude refresh). Tokens are never returned to the dashboard page or stored in browser localStorage. If automatic return fails, expand **Browser did not return?** and paste the full callback URL (`http://localhost:1455/auth/callback?...` for Codex, `http://localhost:54545/callback?...` for Claude) or, for Claude, the `code#state` it shows; either must belong to the current sign-in attempt. Cancel does not remove a previously saved login; **Manage → Sign out** does. OpenCode Go has no OAuth in Pi: paste the key once and Pi saves it in the same `auth.json` (an `OPENCODE_API_KEY` in the dashboard's environment also works). Unsigned sessions show a sign-in action and refuse prompts before any model request; after sign-in, send or retry your message. Anthropic's consumer terms may restrict using a Pro/Max login outside its own apps; check them before relying on Claude OAuth here.

The New session dialog lists every Apex feature (context, success-rate and daily-driver groups) with a plain-language summary and its limits. It starts on Claude Opus 5.5 at medium and the **Default** preset, the set plain `apex` gets on native Windows, with checkpoints only when the workspace is a Git repository root. **All features** selects everything the model can run, and **Plain agent** runs no Apex feature: the bare `--apex-target windows` on a signed-in model (a Claude subscription refuses stock Pi), stock Pi (`--apex-off`) on Muse. A remembered choice of the earlier default, All features, falls back to Default once. Muse Spark 1.3 needs `OPENROUTER_API_KEY` in the environment that started the dashboard. The model list is read from Pi's installed catalog for each login provider (the same catalog the agent resolves), so new models appear with Pi upgrades. Start with one model or a Plan + build pair, star favorites, and change models in a running session from the strip above the message box (see `WINDOWS_LOCAL.md`). On native Windows, every Codex, Claude and OpenCode Go model runs features through the same `--apex-target windows` selection as `bin/apex`, at the thinking level you pick (medium by default; eval isolation and the auto route stay at xhigh); the dialog disables route, output, bg, max and recovery for them. The server builds the same prefix flags as `bin/apex` and validates them with the launcher's own steps, so policy refusals read as errors in the dialog. Features that need paid execution (max, recovery) are blocked, and background processes, subagents and review carry their own limits. Selected safety shows each confirmation as an Allow/Deny dialog, with **Allow all in this session** and an **Auto-approve** toggle (catastrophic commands still ask). Codex, Claude and OpenCode Go use the `PI_CODING_AGENT_DIR` logins (default `%LOCALAPPDATA%\Apex\sol-oauth`). Sessions are normal Pi session files, so they also resume in the terminal UI; do not open the same session in both at once. The server binds loopback only, requires the startup token cookie, a loopback Host and a same-origin Origin for writes, and runs agents with your user's permissions. Per-session costs are catalog estimates. There is no Apex spending cap for dashboard sessions. The sidebar footer and the Usage tab show subscription usage for signed-in Claude and Codex logins from oh-my-pi's usage providers, the same 5-hour/7-day windows and resets omp's `/usage` shows; it refreshes at most once a minute.

With **Autocompact** checked, the dialog shows a context-token threshold field, prefilled with 300000 (or your last launch's value), with **300k** and **500k** quick picks; any other whole number can be typed. The server passes it as `--autocompact-tokens`, the same option `bin/apex` takes; it must be a whole number from 1 to 100000000. A running session with Autocompact shows an **Autocompact** chip beside its models; click it to set another threshold without ending the session. The server sends the agent `/autocompact N` (the same command you can type), which applies from the next finished run and lasts until that agent process exits, across `/tree` and forks; resuming takes the dialog's value again. Eval-isolation sessions keep their launch threshold. The field warns when the threshold is at or above the model's context window, where autocompact never runs.

## Phase 1 experiments

Features: cache, shape, mask, compact, read, search, edit, patch, lazy, route, output. Each defaults off and has add/remove ablations in evals/phase1-ablations.json. PHASE1_DESIGN.md and PHASE1_LOCAL.md describe behavior, evidence and limitations.

```bash
bun bin/apex --apex-dry-run --apex-context read,search,edit,shape --profile headless "Task"
bun bin/apex --apex-dry-run --apex-context all --profile headless "Task"
```

Dry-run resolves flags without starting Pi or inference. Actual task execution can incur provider charges and is not authorized by the free-only build work. Original feature invocations without `--apex-target windows` select only the allowed Muse physical model, at xhigh unless `--thinking` picks another level. route resolves apex/auto back to that same model; continuation/retry pairs stay fixed. The route and eval isolation stay at xhigh, and cross-model routing is unavailable under this selection.

read defaults to 80 lines; outline uses an existing ctags executable when available and otherwise labels its symbol hints approximate. Unchanged reads deduplicate only while their original unmasked observation is on the active branch. edit exposes old_string/new_string and delegates Pi's native multi-edit/whitespace/queue; a failed match names the closest window's similarity, line and first differing line. With read and edit both selected, an edit whose replaced lines no read showed for that exact file version is refused (up to 40 short lines are shown in the error so a retry can proceed); without a read of the current version there is no guard. search caps grep at 20 matches per file (200 for a single file) and pages files with `skip`, and adds `ast_grep` (structural code search through `@oh-my-pi/pi-natives`, cwd-confined, 80 lines per page). apply_patch supports a strict plain unified patch to one existing file; creates/deletes/multifile/git-envelope patches fail before writing. lazy defers apply_patch and ast_grep; codemode/tool_search are native Pi capabilities with model classification disabled.

shape spills actual hook-visible text under .apex/out with accurate native full-output provenance; it preserves unknown structured schemas. mask batches persisted context edits and protects recent/latest reads, errors, nested batches and observations without recovery logs; a read that a newer complete read of the same file and range supersedes is elided without a recovery log, and a dedup pointer never supersedes or loses its original. compact currently cancels before auth/inference: free policy does not authorize summaries. Its separately tested completion path preserves exact state and usage, but is not live billing-validated. cache records prefix hashes and native cache counters outside model context. output contributes a stable short section and lowers only a recognized existing Muse cap on routine turns.

browser adds a `browser` tool that drives the installed Google Chrome (falling back to Microsoft Edge) headless through `playwright-core`, with a temporary profile; it never downloads a browser, and `playwright-core` loads only on the first browser call. Actions are navigate (http/https only), snapshot (at most 8 KiB of visible text and 100 interactive elements tagged with refs such as `e3`, reporting `truncated`), click and type (a ref or Playwright selector), press, screenshot (viewport PNG as image content), console (new warnings, errors, page errors and failed requests since the last read; `level: "all"` adds log/info/debug; 200 buffered, 50 entries or 8 KiB per read), back and close. The browser is closed on session shutdown and before every session start, tree switch or fork re-initialises the extension. `all` includes browser.

computer adds a `computer` tool that sees and controls the real desktop on native Windows through one hidden Windows PowerShell 5.1 host (`System.Drawing` capture and `user32` `SetCursorPos`/`SendInput` compiled with `Add-Type`, DPI aware); it adds no npm dependency, installs nothing, and starts the host only on the first computer call. Actions are screenshot, cursor_position, move, click, double_click, drag, scroll, type and key (combos such as `Control+C`). Only the primary monitor is supported. Screenshots are PNG image content downscaled to fit 1280x800 and report the scale and real screen size; coordinates the agent sends are in that screenshot space, are checked against its bounds and are mapped back to real pixels. A locked or non-interactive desktop, another platform or missing PowerShell fails with one error naming the cause. The host is closed on session shutdown and before every re-initialisation. `all` includes computer, so an `all` run drives the real mouse and keyboard.

Pi includes cwd/project context in requests and some provider adapters fold deltas into the initial prefix. Full across-task cache reuse is unverified. Deferred MCP visibility does not defer connection startup; Apex registers no MCP server. External ctags and real model solve-rate/cost remain unmeasured here; native Windows tooling is covered by the separate Windows milestone above. No local fixture reduction is a dollars-per-solved or pass-rate result.

For future authorized Harbor variants add --context-flags read,shape to evals.harbor.plan with --agent apex. It writes the distinct configuration and context_flags agent option; it cannot execute or bypass free-policy/budget checks. Existing stock controls stay unchanged.

## Prepare a baseline without launching it

evals/config.json records the exact model selection, xhigh thinking, historical cap and offline-only policy. No API key is needed for preparation. The model allowlist rejects plans for other models. A Harbor run still needs a configured container environment, a frozen dataset manifest, a whole-run estimate, and current spend/reservations from evals/spend.json. Paid execution is disabled; the unset container host also blocks benchmark plans. Secret values never belong in source, command-line arguments or archived logs.

```bash
python -m evals.harbor.plan --run-id pilot --estimate-usd WHOLE_RUN_ESTIMATE \
  --spent-usd CONFIRMED_SPEND --reserved-usd CURRENT_RESERVATIONS \
  --harness-commit FULL_GIT_COMMIT --output validation/pilot-plan.json
```

Replace the amount placeholders with numbers from the actual forecast and ledger, and FULL_GIT_COMMIT with the full local harness commit. The command only writes a reviewable plan and exits 2 when blocked. It has no execute flag and makes no spend reservation. It is an estimate preflight, not a provider-side billing cap. Recheck actual spend and concurrent reservations before any authorized launch.

For stock Pi, the plan uses Harbor's built-in pi agent with version=1.10.0. Both stock and Apex receive --agent-kwarg thinking=xhigh from the configured level. For Apex, create a local tarball with `bun pm pack --ignore-scripts` and add --agent apex --apex-package ABSOLUTE_TARBALL.tgz. The adapter's import path is evals.harbor.apex:ApexAgent; run Harbor from this project so the module is importable. The adapter reuses native JSON sessions and parent provider/accounting behavior, installs Bun 1.4.3 (official installer pinned to `bun-v1.4.3`) and then the exact Pi 1.4.0 peer plus the Apex tarball with `bun add --global --exact --ignore-scripts`, and uses the headless launcher. MCP is unsupported in this Phase 0 adapter because the parent bridge targets a different Pi version range (Harbor accepts MCP only for Pi >=0.84.1,<0.86.0). Harbor's stock Pi still installs in the container with `npm install -g @earendil-works/pi-coding-agent@1.4.0`; neither container install is governed by this repository's lockfile.

Run generated argv using the **source-pinned workspace Harbor executable**, or explicitly put its bin directory first on PATH after `bun run check`. Plans name harbor for portability, so a different PATH entry would defeat the source pin. No task timeout, resources, verifier, retries, upload or cloud launch options are changed by the plan. Model/provider IDs are restricted to safe identifiers because the parent Pi adapter interpolates them into a shell command.

The supplied evals/datasets/terminal-bench-2.0/ snapshot contains all 89 tasks from the pinned Harbor registry, each at an immutable Git revision. Its manifest freezes 18 prospective dev tasks and 20 held-out tasks; 51 remain outside those subsets. Task contents, verifier code, tests and trajectories were not fetched. Container image digests are unresolved. The dev sample remains prospective until stock Pi outcomes identify discriminating tasks; keep held-out membership fixed while tuning.

```bash
python -m evals.harbor.datasets verify evals/datasets/terminal-bench-2.0/manifest.json \
  --dataset terminal-bench@2.0 --split dev
```

Run plans default to the dev split. Use --split heldout or --split full explicitly. Every ready plan supplies Harbor's --registry-path and includes exact task-name filters for subsets, plus the manifest/registry hashes and planned trial count. Revalidate those files before any authorized launch. The plan remains a review artifact and has no execution or reservation side effects. The snapshot flow accepts absent/empty custom metrics only. Case-insensitive task-name collisions are rejected because Windows Harbor filtering folds case. .gitattributes preserves LF bytes for frozen metadata and shell launchers during Git checkout.

The dataset metadata capture also confirms SWE variants. Terminal-Bench 2.1 is present as terminal-bench/terminal-bench-2-1; do not invent an unverified legacy @2.1 alias or reuse the 2.0 snapshot for it. Freeze a separate immutable manifest before planning another dataset.

## Preserve and analyze results

Raw ingestion accepts native Pi session JSONL, including interrupted logs, and never overwrites an attempt. Example after an authorized run:

```bash
python -m evals.analysis.trace_store --source NATIVE_SESSION.jsonl \
  --run-id pilot --task-id TASK_NAME --attempt 1 --split dev \
  --harness-commit FULL_GIT_COMMIT
python -m evals.analysis.normalize runs/pilot/TASK_NAME/attempt-1 \
  --result HARBOR_RESULT.json --configuration-id STOCK_PI_MODEL_SETTINGS \
  --output validation/task-metrics.json
```

normalize reads the final Harbor reward/timing artifact, not verifier code or tests. It emits measurements without raw task text, preserving run and available Harbor trial identities. Trace/result association is caller-supplied and is not independently verified by a task-name match. Binary rewards must be scored and match the task; unscored/error outcomes must be retained and given an explicit reporting policy, never silently dropped. Keep the raw session, filtered CLI log, resolved config, result and ATIF together; ATIF omits some native Pi usage/context data.

Collect normalized records for **one configuration** into a JSON array, then:

```bash
python -m evals.analysis.report METRICS_ARRAY.json \
  --output validation/report.json --markdown validation/report.md
python -m evals.analysis.failures runs/pilot/TASK_NAME/attempt-1
```

The report includes equal-task pass rate and task-cluster bootstrap confidence intervals. Duplicate run/task/attempt, trial UUID or result-hash identities are rejected instead of counted twice; missing identities produce a provenance warning. Every attempt's cost contributes; primary dollars per solved task use successful trials, not a best-of-N selection. Small-sample intervals and unknown/incomplete usage are explicitly labeled. Thinking is a subset of output. Prices are exact provider/model snapshots with machine-checked scope bounds; absent rates do not mean free tokens. Costs are token dollars, not full invoice totals or container charges.

Failure analysis is dev-only. Suggestions are provisional; confirm with --label and concrete --evidence to write a classification. Held-out/full raw traces are rejected before their content is loaded. A future proposer additionally needs separate filesystem access controls; this guard is not an OS sandbox. Exact input-category attribution and physical peak context are still unavailable from arbitrary session traces alone.

## Upgrade and next phase

```bash
scripts/upgrade-pi.sh NEW_VERSION FULL_UPSTREAM_SOURCE_COMMIT
# PowerShell/native equivalent:
bun scripts/upgrade-pi.mjs NEW_VERSION FULL_UPSTREAM_SOURCE_COMMIT
```

Read the new Pi source first. The script pins the dependency, refreshes runtime pin references, then runs check → tests → offline micro-evals. API/schema tests remain intentional adoption gates; a compatible upgrade may still need reviewed test expectations and source notes. No paid micro-eval or core patch is attempted automatically.

Phase 0 ends only after real dev/held-out baselines, failed-trace priorities and token attribution exist (full runs if budget permits). Do not enable Phase 1 features before that evidence. The user's latest instruction supersedes the earlier paid-testing authorization: only free offline work continues. Container-host setup and renewed model-execution authorization are required before Harbor baselines.

## Explicit live micro-test

The provider smoke is never part of `bun run test` or `bun run micro`. Under the current offline-only policy it refuses execution before key lookup, SDK initialization or run-directory creation. Earlier paid runs required an explicit run ID, full harness commit and active unique reservation; model, xhigh, output/payload size, physical sends and time were bounded. --dry-run initializes the pinned SDK without inference. A future paid run needs renewed authorization and a consistent ledger before its gate can pass. Credentials must remain transient; the runner removes them before tools start and redacts credential echoes before native session persistence.

## Phase 2 opt-in success-rate harness

Fourteen flags are available through `--apex-core`: snapshot, entrypoints, headless, contract, todo, verify, loops, bg, time, correct, diagnostics, subagents, max, recovery. All default off. See PHASE2_LOCAL.md for verified scope and limits, and evals/phase2-ablations.json for separate add/remove variants with unmeasured performance effects.

Resolve a configuration without starting Pi:

```bash
bun bin/apex --apex-dry-run --profile headless \
  --apex-context read,route --apex-core snapshot,entrypoints,headless,todo,verify,bg,time \
  --time-budget 600 --provider openrouter --model meta/muse-spark-1.3-contributor --thinking xhigh
```

Apex options must precede Pi arguments and task text. Time notes require an explicit effective deadline; the Harbor adapter never changes the evaluator timeout. A task containing option-like text cannot change the launcher prefix.

The manual `contract` and `todo` tools, confined artifact checks, two-continuation verification gate, argument correction, local checkers and authenticated background manager work locally. correct asks before catastrophic shell commands (TUI confirm; RPC confirm with a 15 s timeout) and blocks them when nobody can answer (print, JSON, eval, `--headless`, no TTY). diagnostics also checks the file an apply_patch targets. explore takes one `task` or up to four `tasks`, run in parallel in fresh contexts and reported per task. Contract extraction and explore/verify inference are denied before provider access under the current free-only policy. Max orchestration and recovery settings have tested future seams, but current max/recovery launches refuse before allocation. Repository copies and installed diagnostics are not an OS sandbox. Unix background processes must remain in their owned foreground process group; Windows is explicitly unsupported.

All model-backed paths require the selected physical Muse model and xhigh; MAIN and FAST are the same model. No benchmark improvement or default promotion follows from offline tests.

## Phase 3 daily-driver features

Flags: cost,checkpoints,review,plan,remember,skills,safety,report,resume. Select with an Apex prefix; all default off. Each has add/remove variants with unmeasured effects in evals/phase3-ablations.json. Examples below only inspect or construct local commands:

```bash
bun bin/apex --apex-dry-run --apex-features cost,checkpoints,plan,skills --profile headless "Task"
bun bin/apex report /absolute/session.jsonl --json
bun bin/apex resume /absolute/completed-session.jsonl --apex-dry-run
```

Selected native commands are `/cost`, `/undo [turn-ID]`, `/plan TASK`, `/plan save LITERAL-MARKDOWN`, `/plan cancel`, `/review [requirements]`, `/report`, `/resume-info [session-file]`, and `/autocompact [tokens]` (shows the threshold, or sets it for the rest of this process). `/cost` uses native usage, explicit task/session totals, cache-hit/context percentages and current model; estimates are not invoices. Unknown or partial costs stay unknown. Standalone report labels token categories as UTF-8 bytes/4 proxies and never prints raw task/tool content.

Checkpoints use private shadow Git and preserve staged, dirty and untracked source without changing the user's Git index. Undo only offers completed checkpoints from the active branch and refuses manual post-turn conflicts. Limits: local `.git` or `version-control` directory, regular files, 64 MiB per snapshot and 256 MiB stored budget. Files over 8 MiB, and the largest files once a snapshot would pass 64 MiB, are left out and never touched by undo. Only the newest 50 turns that changed files are kept: older records are dropped instead of blocking, and turns that change nothing leave no record. External worktree pointers, empty-directory lifecycle, cross-process locking and automatic recovery of interrupted restore transactions are unsupported. A failed capture blocks its mutation.

Plan mode enforces read/grep/find/ls at the tool-call boundary, including nested/deferred calls. `/plan` itself starts no model request: your next message runs as an ordinary turn with read-only tools, its final answer is saved to exact PLAN.md (checkpointed, so `/undo` removes it) with a "Plan saved to PLAN.md" notice, and prior tools are restored on finish/cancel/error/shutdown. `/plan save` accepts literal user Markdown instead. Independent `/review` remains blocked before model work. Native completed-session restoration is tested; unresolved tool calls and torn tails refuse automatic CLI resume, and no in-flight tool replay is provided. The optional pi-durable integration is unverified and no new package is installed.

The deferred `remember` tool explicitly appends bounded project facts to `.apex/LEARNINGS.md`; selected facts join native context files. `--apex-eval` disables all learnings registration/load/write before access. Harbor feature variants always pass that explicit mode. Selected safety adds bounded per-call confirmations in the TUI and dashboard (RPC) sessions; the TUI offers Allow once, Allow this tool (write or exec tier) for the session, or Deny. Catastrophic shell commands always ask per call and are never covered by a session grant. Headless/eval has no dialogs and blocks catastrophic commands. Tool annotation hints do not provide an OS sandbox.

Ten selected skills advertise short metadata and load full bodies only on demand. Their `scripts/probe.mjs --cwd PATH` commands read bounded public source and produce static domain facts without project execution, network or database calls. Mechanical descriptions/probes are tested; model skill-routing accuracy is unmeasured. Templates stay internal to plan/review commands.

## Phase 4 self-improvement

```bash
bun run micro:evolve
bun run evolve -- --help
bun run evolve -- plan --campaign evolve/campaigns/search --estimate-usd 0.10
```

The offline CLI exports every prior runtime version and exact dev raw traces, guards one proposed patch in private Git, compares complete dev/held-out measurements beyond noise and persists an aggregate variant leaderboard. `run` implements authorized OCI proposer → offline verification → pinned Harbor dev/held-out evaluation, but current policy denies it before credentials or allocation. Iteration/spend guards retain unknown bills; synthetic decisions never promote a variant.

Fresh Phase 4 evidence: 49 passing checks, two privilege skips, 14 actual CLI smoke checks and 12 retained-history commits exported. Pinned dependencies and native Windows gates have since been restored (see the Windows milestone above). Native proposer/container execution and benchmark acceptance remain unverified; the original full micro scope retains its Unix process blocker. See evolve/README.md, RESULTS.md and validation/phase4-local.json for prerequisites, protocol, guard ceilings and evidence.

