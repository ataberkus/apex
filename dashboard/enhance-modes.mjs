// ✨ enhance modes: the prompt composition of github.com/ataberkus/prompt-enhancer at 747fdc4 (core/enhance.mjs `modes`,
// `promptMode`, `checks` and the mode briefs). enhancer/*.md are that commit's core/*.md; the only change is principle.md's
// tool sentence: Pi's read/grep/find/ls instead of read/grep/glob, plus the rules prompt-enhancer's guard.mjs enforces
// (lookup limit, repository-only paths, no .env), because Apex runs the enhancer with --no-extensions and so has no guard.
import {readFileSync} from 'node:fs';

const part = name => readFileSync(new URL(`./enhancer/${name}.md`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const text = Object.fromEntries(['principle', 'coding', 'reach', 'product', 'system', 'system-fast', 'system-max', 'system-video',
  'system-design', 'system-game', 'system-polish', 'system-3d', 'visual-design', 'interaction-design', 'creative-direction',
  'cinematography', 'motion', 'video-quality', 'video-review'].map(name => [name, part(name)]));

// Fills every {{name}}; a placeholder without a part fails the enhance instead of reaching the model.
function fill(prompt, parts) {
  return prompt.replace(/\{\{([a-z]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(parts, key)) throw new Error(`Unknown prompt placeholder {{${key}}} in the enhancer prompt.`);
    return parts[key];
  });
}

// Tests and app smoke runs apply to every mode; only Video can ask for extra preview renders. Off unless the environment
// that started the dashboard turns them on, as for prompt-enhancer's own hosts.
const CHECK_ENV = {tests: 'PROMPT_ENHANCER_TESTS', smoke: 'PROMPT_ENHANCER_SMOKE', videoReview: 'PROMPT_ENHANCER_VIDEO_REVIEW'};
export const checkOptions = (env = process.env) => Object.fromEntries(Object.entries(CHECK_ENV).map(([key, name]) => [key, /^(1|true|yes|on)$/i.test(String(env[name] ?? '').trim())]));
function checks({tests = false, smoke = false} = {}) {
  return [
    '- the repository\'s existing automated checks pass: ask for the applicable commands you found;',
    tests
      ? '- the agent adds tests for the new behaviour, and a regression test for a bug fix, where a test setup exists; otherwise use the build, not a new framework;'
      : '- no new tests unless the draft asks for them, regression tests included; fix only tests broken by the change;',
    smoke
      ? '- after checks the agent may run the app once to verify the result and layout, then stop what it started.'
      : '- no smoke runs unless the draft asks for one. This overrides normal requirements for browsers, servers, emulators and watchers. Summarize as “no smoke runs, even if normally required”.',
  ].join('\n');
}

// Control lines the model answers with instead of a rewrite; cleanEnhanced in server.mjs resolves them against the draft.
export const KEEP_DRAFT = '<keep-draft/>', APPEND_DRAFT = '<append-to-draft/>';

const codingBrief = {
  wrapper: 'coding',
  goal: 'an open product',
  detail: "For bounded work lead with the highest-risk omission. Use one short contrast per independent risk, often one to three sentences total. Don't turn edge cases into new features.",
};
const productBrief = {...codingBrief, parts: ['reach', 'product']};
const videoBrief = {
  parts: {creative: 'creative-direction', cinematography: 'cinematography', motion: 'motion', quality: 'video-quality'},
  goal: 'the viewer’s experience in an open creative brief',
  detail: 'Give an open piece room for a vivid sequence. Keep targeted edits brief and local.',
  review: ({videoReview}) => videoReview ? text['video-review'].trimEnd()
    : 'Use the requested output or an allowed smoke run for review. Only ask for extra preview renders if the user requests them.',
};
const designBrief = {
  parts: {visual: 'visual-design', interaction: 'interaction-design'},
  goal: 'the usability and visual identity of an open design',
  detail: 'Describe one coherent design direction for open work. Keep a local correction brief and specific.',
  review: ({smoke}) => smoke
    ? 'For UI changes, use the single permitted smoke run to inspect the most demanding layout and interaction state. Check the result against the visual brief, correct issues and stop what was started.'
    : 'For UI changes, use static layout and style checks. Only request a live visual check or screenshots if the user explicitly asks for them.',
};
const gameBrief = {
  goal: 'the player’s decisions and the feel of an open game',
  detail: 'Lead with the playable idea and show a consequential choice. Keep a targeted change local.',
  review: ({smoke}) => smoke
    ? 'For a playable change, use the single permitted playtest to check the critical action, its consequence and recovery, then stop what was started.'
    : 'For a playable change, trace the rules statically. Only request a playtest if the user explicitly asks for one.',
};
const polishBrief = {
  goal: 'the finish of existing work within the requested scope',
  detail: 'Lead with the most important friction and its observable improvement. Keep a small refinement short.',
  review: ({smoke}) => smoke
    ? 'For app changes, use the single permitted comparison run to check the affected state against existing evidence, then stop what was started. Do not launch a second baseline build.'
    : 'For changes, compare statically against available source and supplied evidence. Only request live inspection if the user explicitly asks for it.',
};
const sceneBrief = {
  goal: 'the form, spatial coherence and material quality of an open 3D brief',
  detail: 'State what should be delivered and what makes the subject read in three dimensions. Keep a local edit narrow.',
  review: ({smoke}) => smoke
    ? 'For an interactive deliverable, use the single permitted viewer run to inspect the critical angle and interaction, then stop what was started.'
    : 'For scene changes, use static scene checks and the requested outputs. Only request a live viewer check if the user explicitly asks for it.',
};

function promptMode(file, lookups, brief = codingBrief, seconds = 240) {
  return {
    lookups, seconds,
    prompt(opts = checkOptions()) {
      const parts = Array.isArray(brief.parts) ? Object.fromEntries(brief.parts.map(name => [name, name])) : brief.parts ?? {};
      const fragments = Object.fromEntries(Object.entries(parts).map(([key, name]) => [key, text[name].trimEnd()]));
      if (brief.review) fragments.review = brief.review(opts);
      const mode = fill(text[file], fragments).trimEnd();
      return fill(text.principle, {
        goal: brief.goal, detail: brief.detail,
        guidance: brief.wrapper ? fill(text[brief.wrapper], {mode}).trimEnd() : mode,
        lookups: String(lookups), keep: KEEP_DRAFT, append: APPEND_DRAFT, checks: checks(opts),
      });
    },
  };
}

// In the composer's order. `seconds` is prompt-enhancer's model limit per mode; Pi has no --max-time, so the dashboard's
// watchdog stops a run 30 s after it, like prompt-enhancer's own parent timer.
export const ENHANCE_MODES = {
  fast: {label: 'Fast', ...promptMode('system-fast', 6)},
  full: {label: 'Full', ...promptMode('system', 9, productBrief)},
  max: {label: 'Max', ...promptMode('system-max', 12, productBrief, 480)},
  video: {label: 'Video', ...promptMode('system-video', 12, videoBrief, 480)},
  design: {label: 'Design', ...promptMode('system-design', 12, designBrief, 480)},
  game: {label: 'Game', ...promptMode('system-game', 12, gameBrief, 480)},
  polish: {label: 'Polish', ...promptMode('system-polish', 12, polishBrief, 480)},
  '3d': {label: '3D', ...promptMode('system-3d', 12, sceneBrief, 480)},
};
// Every mode's prompt must compose: a missing part fails the dashboard at startup, not a user's first run.
for (const mode of Object.values(ENHANCE_MODES)) mode.prompt();
