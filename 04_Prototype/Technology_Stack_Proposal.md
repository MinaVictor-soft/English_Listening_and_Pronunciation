# Technology Stack Proposal (After Reviewing Constraints)

**Status: proposal only. No implementation has started. To be reviewed by the supervisor alongside the rest of the specification before any code is written.**

## Constraints reviewed first (from the PRD, Section 7)
1. Must run with no native installation, across a school lab desktop, laptop, tablet, and mobile browser.
2. Must tolerate low/intermittent school connectivity.
3. Must be buildable and maintainable by one student for a graduation project (not a production team).
4. Must collect minimal, non-identifying data (Data_Model_and_Privacy.md).
5. Should reuse the already-working patterns in the existing `Primary_English_Listening_and_Pronunciation_Pedagogy.html` asset where sensible, rather than discarding working code.
6. No AI feature is required.

## Proposal
**Front end:** Plain HTML, CSS, and JavaScript (no framework required), directly extending the architecture already demonstrated in the existing asset — a single responsive page (or a small set of pages) that runs entirely in the browser. This keeps the app installable-by-URL only, trivially portable to any device with a modern browser, and consistent with constraint 3 (one student can realistically build and explain this without needing to learn a new framework under time pressure).

- **Audio:** continue using the browser's built-in `speechSynthesis` API for vocabulary/listening audio by default (works without a per-utterance network fetch in many browsers, addressing constraint 2), with pre-recorded audio files as a documented fallback/alternative **if** the supervisor decides synthesized speech is not an acceptable stand-in for natural listening input in the listening test specifically (PRD Section 6, item 2) — this is a content decision, not a technical blocker either way.
- **Local resilience:** use the browser's `localStorage` (or `IndexedDB` for larger logs) to queue session/event data locally, syncing to persistent storage when connectivity allows, addressing constraint 2's offline tolerance (Acceptance_Criteria.md, item 12).
- **Icons/visual assets:** continue using a lightweight icon library (as the existing asset does with Lucide) or emoji, avoiding a heavy asset pipeline.

**Data storage/export:** Given the content model (Data_Model_and_Privacy.md) holds no personal data, a lightweight approach is sufficient and lower-risk than a full backend:
- **Option 1 (simplest):** the app writes session/event data to browser storage, and the researcher/teacher view reads and exports it directly from the device used that session (works entirely offline, no server to secure or maintain, but data must be collected from each device used, not centrally).
- **Option 2 (centralized):** a minimal backend (a small server or a managed backend-as-a-service) aggregates event data from multiple devices into one place, simplifying the researcher's export step but adding a server to build, host, and secure — more capable but more to maintain and more to go wrong on a tight graduation-project timeline.
- **Recommendation:** start with Option 1 for the pilot/first sessions, given constraint 3 and the small expected sample size (a single class, duration TBC); revisit Option 2 only if the confirmed number of devices/sessions makes manual per-device export genuinely impractical.

**Hosting:** a static file host (e.g., the same kind of simple static hosting used for the existing single-file asset) is sufficient — no server-side application logic is required for Option 1.

## Why not a framework or app-store-installed app
- A native/installed app (iOS/Android) would violate the "no native installation" requirement directly.
- A JavaScript framework (React, Vue, etc.) would add build tooling and complexity disproportionate to this app's scope (a handful of screens, no complex state), increasing risk on a graduation-project timeline without a corresponding benefit — plain HTML/CSS/JS already demonstrably handles this scope in the existing asset.

## Why no AI/ML component
Consistent with the PRD's explicit exclusion: nothing in the specified modules (vocabulary practice, listening comprehension, feedback, progress view, codes, export) requires adaptive algorithms, generative content, or automated speech scoring. Adding one would also introduce a new, unstudied variable into a small-sample study whose design is already trying to isolate a simpler set of factors (Research_Framework.md).

## Decision for supervisor confirmation
- Option 1 vs. Option 2 for data storage/export, once session/device logistics are clearer.
- ~~Whether to extend the existing HTML asset directly~~ — **Resolved 2026-12-19: yes, extend `Primary_English_Listening_and_Pronunciation_Pedagogy.html` directly** (confirmed by the student). As the file grows with research-specific features (participant codes, event logging, test mode, export), consider splitting it into separate HTML/CSS/JS files for maintainability — a structural choice that does not change this decision.
