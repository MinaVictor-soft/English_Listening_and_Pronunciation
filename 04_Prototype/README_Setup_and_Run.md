# GradMind Prototype — Setup, Configuration & Run Guide

Status: **first working implementation, not yet field-tested.** See
`Known_Limitations` at the end before any school use.

## 1. What this is

A single HTML file — `app/Primary_English_Listening_and_Pronunciation_Pedagogy.html`
— plus one small supporting script, `app/research-logic.js` (same
folder). No build step, no framework, no install step, no AI. Opening
the HTML file (served over `http://`, not `file://` — see §3) in a
browser runs the whole app.

It is a research tool only, built around:
- A **listening comprehension module** (`LISTENING_PASSAGES` data +
  "فهم المسموع" section) using the browser's built-in `speechSynthesis`
  for audio, set to a slower/clearer default rate for primary-age
  learners — no audio files, no microphone/recording access.
- A **vocabulary practice routine** ("استمع، كرّر، واستخدم"), plus two
  scored games (the 8-question quiz and the "Hurrah/Boo" game), each
  showing a running score and a final "X out of Y" result.
- A **minimal research-data layer**: anonymous participant codes,
  event logging to `localStorage`, a passcode-gated researcher view,
  and CSV/JSON export — one single data environment (no separate
  "test" vs "real" mode to mix up).

The earlier student-teacher practicum portal (lesson plans, classroom
activities, worksheets) and the music/rhythm mini-games have been
removed — they were not needed for the research purpose and added
complexity the app doesn't need.

## 2. Configuring content (per grade / per class)

Everything a teacher or researcher would plausibly need to change
before a session is in plain `const` arrays near the top of the main
`<script>` block, separate from the application logic:

| What | Where | Notes |
|---|---|---|
| Vocabulary items | `MINIMAL_PAIRS`, `ECHO_ROUNDS`, `QUIZ_QUESTIONS`, `HURRAH_ITEMS` | unchanged from the original prototype |
| Listening passages & questions | `LISTENING_PASSAGES` | **currently one sample passage only** — clearly commented as placeholder/sample content, not the approved instrument. Add more objects to the array in the same shape to add passages. |
| Narration speed | `appState.speechSpeed` default (`0.85`) | Already set slower/clearer than normal speech for primary-age listeners; the in-app speed button toggles between this and an even slower `0.65` for extra practice. |
| Researcher passcode | `const RESEARCH_PASSCODE = 'gradmind2026';` | Local-only soft gate (keeps pupils from wandering into the data view by accident). It is **not** a security boundary — anyone with the file can read this constant. Do not rely on it to protect sensitive data; combine with controlling who has access to the device/export file. |

## 3. Running it locally for testing

Opening the HTML file directly via `file://` works for the cosmetic
UI, but **`research-logic.js` will not load** (browsers restrict
script loading across the `file:` scheme in some contexts), which
breaks participant-code validation, logging, and export — so always
serve it over plain HTTP. A zero-dependency static server is included
at the project root:

```powershell
node dev-static-server.js
```

This serves the whole project at `http://localhost:8743/` — opening
that root URL loads the app directly (`04_Prototype/app/Primary_...html`).
(`dev-static-server.js` is a developer convenience, not part of the
deployed app.)

## 4. Deploying for an actual session

Copy the `04_Prototype/app/` folder (including its assets) to wherever
it will be hosted — anything that can serve plain static files works:
- `Primary_English_Listening_and_Pronunciation_Pedagogy.html`
- `research-logic.js`
- `assets/`

Options, roughly in order of simplicity for a school setting:
- A folder shared/opened from a USB drive or local network share,
  served by any lightweight static server (e.g. the included
  `dev-static-server.js`, or any static host).
- A free static host (GitHub Pages, Netlify, etc.) if internet access
  at the school is reliable — the app itself needs no server-side
  logic or database.

For GitHub Pages, set **Settings > Pages > Source** to **GitHub Actions**.
The deployment workflow publishes the root redirect and app folder on pushes
to `main`, or can be run manually from the Actions tab. The site URL is
<https://minavictor-soft.github.io/English_Listening_and_Pronunciation/>.

The app does not require an internet connection once loaded, except
that `speechSynthesis` (built into the browser) and the one Lucide
icon CDN `<script>` tag need to have loaded at least once; on a
fully offline device, icons may not render (cosmetic only) and
first-load should be tested on the actual network it will run on.

## 5. Running a session (teacher / researcher steps)

1. Open the app URL on the pupil's device. A standalone **home page**
   appears first (faculty/department identity, the project team, the
   GradMind logo, and a link to the official site) — no popup, no
   header bar, and no participant-code prompt yet.
2. The pupil presses **"🚀 ابدأ استخدام التطبيق"**. The
   **participant-code gate** then appears, before anything else in the
   app is usable. Enter the pre-assigned anonymous code (format `P01`,
   `P02`, …) and press Enter or the button. No names are ever
   entered. Only after a valid code is submitted does the app itself
   open (hero/activities/quizzes/researcher portal), now with its
   header bar visible; clicking the header's GradMind logo at any time
   returns to the home page.
3. The pupil works through the activities as normal — vocabulary
   routine, the two scored games, and the listening module. Each
   quiz/game shows its own live score and a final "X / Y" result.
4. To view or export collected data: click the second tab,
   **"📊 بوابة بيانات الباحث"**, enter the researcher passcode (default
   `gradmind2026`), then:
   - **تصدير الأحداث CSV/JSON** downloads every recorded event (only
     the minimal fields in `MINIMAL_EXPORT_FIELDS` — participant code,
     session id, activity id/type, event type, correctness,
     time-on-task, timestamp, data mode — plus one added column,
     `session_score_percent`, giving that row's session's overall
     score, so this file is still the same template researchers
     already paste into the main research spreadsheet). No names, no
     device identifiers, no free text.
   - **تصدير نتائج الجلسات CSV/JSON** downloads a separate, one-row-
     per-session rollup (`SESSION_SUMMARY_FIELDS`) with the full
     score/time/activities-completed breakdown, for a quicker
     per-session overview.
5. Data lives in the browser's `localStorage`, scoped to that
   device/browser, under one single key (`gradmind_events`) — there is
   no "test mode" vs "real mode" switch to confuse. **Export after
   every session** — there is no automatic sync between devices or to
   any server. (Data recorded by an earlier build of this app, under
   an older per-mode key, is picked up and merged in automatically the
   first time the researcher view is opened after updating.)

## 6. Testing performed

- **Automated:** `node --test 04_Prototype/tests/research-logic.test.js`
  — 15/15 unit tests pass, covering participant-code validation,
  event-record creation (including rejecting a missing/invalid
  `data_mode` or event type), CSV and JSON export (field allow-list
  enforced, comma/quote escaping, the added `session_score_percent`
  column), per-participant and per-session summarization, and both
  scoring functions.
- **Manual, in the built-in browser pane**, served over real HTTP, not
  a file snapshot:
  - Participant code gate blocks all interaction until a valid code
    is entered, by mouse click and by keyboard (Enter key); focus
    starts on the code field on load.
  - Vocabulary "use it" step, the 8-question quiz, and the Hurrah/Boo
    game all log `answer_submitted` per question and
    `activity_completed` with the final score; the quiz and Hurrah
    game both show a proper "X out of Y" final screen with a replay
    button, matching the listening module's scoring.
  - Listening module: passage renders, answer selection updates
    visibly, submitting with an unanswered question is rejected with
    a message instead of scoring, submitting all correct answers shows
    the right score and awards a star; time-on-task is recorded
    automatically between an activity's start and completion.
  - Audio failure path: with `speechSynthesis.speak` made to fail,
    the on-screen "تعذّر التشغيل" banner appears and an `audio_failed`
    event is logged — confirmed by reading `localStorage` directly.
  - Researcher view: passcode gate, per-participant summary table, and
    both CSV and JSON export all produced correct results against the
    actual events recorded during manual testing; legacy per-mode
    storage keys from an earlier build are migrated in correctly.
  - Responsive: reflows correctly at a 375×812 mobile viewport,
    including the toast/warning banner (previously could overflow the
    screen with a long message — fixed to wrap within the viewport).
  - This was exploratory, manual verification in a Chromium-based
    pane, not an automated end-to-end suite and not a cross-browser
    or cross-device matrix.

## 7. Known limitations (read before field use)

- **Only one sample listening passage exists.** Real passages aligned
  to the approved listening instrument still need to be written in
  `LISTENING_PASSAGES` before a real session.
- **Not tested on actual school hardware/network** — only in this
  development environment's browser pane. Older/low-spec tablets,
  shared school Wi-Fi, and specific browser versions used at the
  school are all untested variables.
- **`speechSynthesis` voice/quality varies by device and OS** and
  was not evaluated across multiple real devices; this was flagged
  as an open question in `Assumptions_and_Open_Questions.md`.
- **No automated end-to-end or cross-browser test suite** — only
  Node unit tests for the pure logic module, plus the manual checks
  in §6.
- **The researcher passcode is not real access control** — it is a
  deterrent against accidental access, not a security boundary.
- **Pre/post test instruments remain paper-based.** This
  implementation pass covers only the vocabulary/listening *practice*
  activities named in the approved spec, not digital delivery of the
  graded pre/post tests in `03_Instruments/`; that was intentionally
  treated as out of scope here and would need its own specification
  and supervisor sign-off if it is ever wanted.
- **The original cosmetic app state** (stars, completed items, etc.)
  still persists via `window.notebookAppApi`, which only exists
  inside the claude.ai preview host — in a standalone deployment that
  part of the app will not remember progress between visits (it will
  simply reset each load). Only the research-data layer was given an
  independent `localStorage` fallback, because that was the part this
  task required to work outside the authoring environment.
- **The phonics mastery tracker and vocabulary routine** show ongoing
  progress counts (e.g. "mastered X / 8") but not a single bounded
  "quiz" score the way the 8-question quiz, Hurrah game, and listening
  module do — by design, since they're continuous practice activities
  rather than a one-shot test.
- **This has not been reviewed by the supervisor or piloted with
  real pupils.** It should not be treated as field-ready until that
  review and a real pilot happen, per the project's own research
  integrity rules.
