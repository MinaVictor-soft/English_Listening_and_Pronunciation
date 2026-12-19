# Data Model and Privacy Considerations

## Guiding rule
Everything stored by the app must be traceable to a specific research need in Research_Framework.md or the instruments in 03_Instruments. If a piece of data does not serve a stated construct (engagement, usability, access, vocabulary/listening outcomes, perceptions), it is not collected.

## What is collected
| Data | Purpose | Tied to construct |
|---|---|---|
| Participant code | Links a session's activity to the right (anonymous) individual over time | Required for any within-subject pre/post comparison |
| Session ID, activity ID, timestamps | Builds the engagement/usage picture (time on task, completion) | Research_Framework.md Section 8 — "Engagement" indicator |
| Event type (started/completed/audio_failed/answer_submitted) | Captures implementation friction, not just success | Research_Framework.md Section 8 — "Usability"/"Barriers" indicators |
| Practice-mode correctness | Internal only — informs on-screen feedback; not a research outcome measure on its own (the real outcome measure is the separately administered/scored pre/post instrument) | Supports engagement analysis, not the primary vocabulary/listening outcome |
| Test-mode raw responses (if Flow 4 is approved) | Raw answers to be scored against Vocabulary_Test_PrePost.md / Listening_Test_PrePost.md answer keys | Direct outcome measure |
| Feedback questionnaire responses | Learner perceptions | Research_Framework.md Section 7 — "Learner perceptions" |

## What is explicitly NOT collected
- Name, email, phone number, home address, or any other directly identifying field.
- Photos or video of any student.
- Audio recordings of any student's voice (the app only plays audio to students; it does not capture audio from them — consistent with the existing asset's design, which also has no microphone access).
- Precise location data (GPS or similar) — not needed and not requested by the browser.
- Any device fingerprinting beyond what is incidentally visible in a basic browser user-agent string, which itself should not be logged unless a specific, approved research reason emerges (none currently exists).
- Free-text fields that invite personal disclosure, other than the feedback questionnaire's limited open-ended items, which carry an on-screen reminder not to include personal details.

## Where data lives
- **During a session:** held in the browser (in-memory, and — decision pending — possibly a local offline cache keyed only by participant code, to tolerate connectivity drops per PRD Section 7).
- **After a session:** synced to wherever the researcher/teacher view reads from (exact storage mechanism is a Technology_Stack_Proposal.md decision — could be a simple append-only file/database with no personal fields, given the content model above contains none).
- **Never:** alongside the name-to-code mapping, which stays outside the app entirely, per School_Fieldwork_Protocol.md.

## Minimization in practice
- The export function (User_Flows.md, Flow 6) only ever produces the fields listed in the "session/event log record" model (Screen_List_and_Content_Model.md) — never a dump of "everything," which would risk over-collection creeping in through a convenient but unminimized export.
- If the app is ever used beyond this study (e.g., kept by the school afterward), the research-specific logging (event-level data tied to codes) should be the first thing removed, since it exists for this project's data needs, not for the app's ongoing classroom use.

## Offline/low-connectivity considerations
- Audio playback should not depend on a live network connection beyond the initial page load, if feasible — the existing asset's use of the browser's built-in `speechSynthesis` already works this way in many browsers (no network fetch per utterance), which is one reason to consider continuing that approach rather than switching to streamed pre-recorded audio files without first confirming reliable connectivity (PRD Section 6, item 2).
- If pre-recorded audio files are used instead (for voice-quality or content-control reasons), they should be bundled with the app/cached on first load, not streamed per-play, to tolerate an unreliable school network.
- Event data generated while offline should queue locally and sync when connectivity returns, rather than being silently lost — exact mechanism is a technology-stack decision.

## Security/access
- The researcher/teacher view and export function should not be reachable by students navigating the ordinary session flow.
- Given the data model contains no personal information, the main security goal is **integrity** (preventing accidental data loss/corruption) more than confidentiality of the app's own stored data — but the separate name-to-code mapping file (outside the app) does need confidentiality protection, per Ethics_and_Safeguarding_Checklist.md.

## Status
This is a specification, not an implemented schema. No database or storage has been built.
