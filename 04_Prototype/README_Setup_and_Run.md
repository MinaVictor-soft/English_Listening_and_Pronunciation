# GradMind Prototype — Setup, Configuration & Run Guide

Status: **first working implementation, not yet field-tested.** See
`Known_Limitations` at the end before any school use.

## 1. What this is

A single HTML file — `Primary_English_Listening_and_Pronunciation_Pedagogy.html`
(project root) — plus one small supporting script,
`research-logic.js` (same folder). No build step, no framework, no
install step. Opening the HTML file (served over `http://`, not
`file://` — see §3) in a browser runs the whole app.

It extends the existing phonics/vocabulary prototype with:
- A **listening comprehension module** (`LISTENING_PASSAGES` data +
  "فهم المسموع" section) using the browser's built-in `speechSynthesis`
  for audio — no audio files, no microphone/recording access.
- A **minimal research-data layer**: anonymous participant codes,
  event logging to `localStorage`, a passcode-gated researcher view,
  and CSV export.
- A permanent **data-mode ribbon** so development/test data can never
  be mistaken for real research data.

## 2. Configuring content (per grade / per class)

Everything a teacher or researcher would plausibly need to change
before a session is in plain `const` arrays near the top of the main
`<script>` block, separate from the application logic:

| What | Where | Notes |
|---|---|---|
| Vocabulary items | `MINIMAL_PAIRS`, `ECHO_ROUNDS`, etc. (existing arrays) | unchanged from the original prototype |
| Listening passages & questions | `LISTENING_PASSAGES` | **currently one sample passage only** — clearly commented as placeholder/sample content, not the approved instrument. Add more objects to the array in the same shape to add passages. |
| Data mode | `const DATA_MODE = 'development';` | Set to `'research'` before real data collection. This changes the storage key, the ribbon color/text, and the `data_mode` field stamped on every record. **Never switch this back to `'development'` once real data exists for a session** — the two are stored under different keys and are never merged. |
| Researcher passcode | `const RESEARCH_PASSCODE = 'gradmind2026';` | Local-only soft gate (keeps pupils from wandering into the data view by accident). It is **not** a security boundary — anyone with the file can read this constant. Do not rely on it to protect sensitive data; combine with controlling who has access to the device/export file. |

## 3. Running it locally for testing

Opening the HTML file directly via `file://` works for the cosmetic
UI, but **`research-logic.js` will not load** (browsers restrict
script loading across the `file:` scheme in some contexts), which
breaks participant-code validation, logging, and export — so always
serve it over plain HTTP. A zero-dependency static server is included:

```powershell
node dev-static-server.js
```

This serves the project root at `http://localhost:8743/`. Open
`http://localhost:8743/Primary_English_Listening_and_Pronunciation_Pedagogy.html`.
(`dev-static-server.js` is a developer convenience, not part of the
deployed app.)

## 4. Deploying for an actual session

Copy these two files together to wherever they will be hosted —
anything that can serve plain static files works:
- `Primary_English_Listening_and_Pronunciation_Pedagogy.html`
- `research-logic.js`

Options, roughly in order of simplicity for a school setting:
- A folder shared/opened from a USB drive or local network share,
  served by any lightweight static server (e.g. the included
  `dev-static-server.js`, or any static host).
- A free static host (GitHub Pages, Netlify, etc.) if internet access
  at the school is reliable — the app itself needs no server-side
  logic or database.

The app does not require an internet connection once loaded, except
that `speechSynthesis` (built into the browser) and the one Lucide
icon CDN `<script>` tag need to have loaded at least once; on a
fully offline device, icons may not render (cosmetic only) and
first-load should be tested on the actual network it will run on.

## 5. Running a session (teacher / researcher steps)

1. Open the app URL on the pupil's device.
2. The **participant code gate** appears before anything else is
   usable. Enter the pre-assigned anonymous code (format `P01`,
   `P02`, …) and press Enter or the button. No names are ever
   entered.
3. The pupil works through the activities as normal. A small ribbon
   at the top always shows whether this is development/test data or
   real research data.
4. To view or export collected data: click the third tab,
   **"📊 بوابة بيانات الباحث"**, enter the researcher passcode, then:
   - **تصدير CSV** downloads all currently stored events as a CSV
     file (only the minimal fields in `MINIMAL_EXPORT_FIELDS` —
     participant code, session id, activity id/type, event type,
     correctness, time-on-task, timestamp, data mode). No names, no
     device identifiers, no free text.
   - **مسح بيانات التجربة (Dev فقط)** clears stored data, but is
     disabled whenever `DATA_MODE` is `'research'` — it can only
     ever delete development/test data, by design, so a researcher
     cannot accidentally wipe real session data from this button.
5. Data lives in the browser's `localStorage`, scoped to that
   device/browser. **Export after every session** — there is no
   automatic sync between devices or to any server.

## 6. Testing performed

- **Automated:** `node --test 04_Prototype/tests/research-logic.test.js`
  — 11/11 unit tests pass, covering participant-code validation,
  event-record creation (including rejecting a missing/invalid
  `data_mode` or event type), CSV export (field allow-list enforced,
  comma/quote escaping), per-participant summarization, and both
  scoring functions.
- **Manual, in the built-in browser pane** (this session, served over
  real HTTP, not a file snapshot):
  - Participant code gate blocks all interaction until a valid code
    is entered, by mouse click and by keyboard (Enter key); focus
    starts on the code field on load.
  - Vocabulary "use it" step logs an `answer_submitted` event and an
    `activity_completed` event on first mastery, visible immediately
    in the researcher table.
  - Listening module: passage renders, answer selection updates
    visibly, submitting with an unanswered question is rejected with
    a message instead of scoring, submitting all three correct
    answers shows the 3/3 result and awards a star.
  - Audio failure path: with `speechSynthesis.speak` made to fail,
    the on-screen "تعذّر التشغيل" banner appears and an `audio_failed`
    event is logged — confirmed by reading `localStorage` directly.
  - Researcher view: passcode gate, per-participant summary table,
    and CSV export all produced correct results against the actual
    events recorded during the manual test above.
  - Responsive: reflows correctly at a 375×812 mobile viewport
    (code gate, hero, cards all readable, no horizontal overflow
    observed in the sections checked).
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
  simply reset each load). Only the new research-data layer was given
  an independent `localStorage` fallback, because that was the part
  this task required to work outside the authoring environment.
- **This has not been reviewed by the supervisor or piloted with
  real pupils.** It should not be treated as field-ready until that
  review and a real pilot happen, per the project's own research
  integrity rules.
