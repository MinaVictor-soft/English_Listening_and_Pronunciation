# Phase 5 Application Audit — GradMind Project

Covers Phase 5: audit the built prototype (`04_Prototype/app/`) against the project's own data-privacy decisions and the research instruments, and re-level the instruments using the app's real content where the earlier phases could not.

## 1. What was reviewed
- `04_Prototype/app/research-logic.js` (the pure data-handling/export logic, unit-tested).
- `04_Prototype/app/Primary_English_Listening_and_Pronunciation_Pedagogy.html` (the app itself): the vocabulary module (`ROUTINE_ITEMS`), the listening module (`LISTENING_PASSAGES`), and a search for any name/email input field.
- `04_Prototype/Data_Model_and_Privacy.md` (the specification) against the actual code.

## 2. Data-privacy check: app matches the Phase 3/4 decisions

**Confirmed, not just claimed in docs — checked in the actual code:**
- `research-logic.js` enforces an explicit `MINIMAL_EXPORT_FIELDS` allow-list for every export (CSV and JSON); nothing outside that list can leave the app through the export function.
- Participant codes are validated against `/^P\d{2,4}$/i` — a name typed into that field would be rejected, not silently stored.
- No `is_correct`/event data field carries free text; the only free-text channel is the feedback questionnaire, which is outside this app file (a separate instrument).
- A search of the app's HTML found no name or email input field anywhere.

This matches the 2026-12-20 ethics decision ("the app must not log or export any directly identifying field") — the Phase 4 checklist item marked this a "Phase 5 check, not yet done"; **it is now done, and passes.**

## 3. Instrument re-leveling: now possible, using the app's real content

Phases 2–4 repeatedly flagged that the vocabulary/listening test items could not be re-leveled to A1 because this project's files did not contain the app's actual word/content list. That was true of the planning documents, but the actual list exists in the app's own code, not checked until this phase.

- **Vocabulary**: the app currently teaches exactly 8 items (`ROUTINE_ITEMS`): *Hello!, Good morning., Red, Blue, Big, Small, It is on the table., Can you help me?* `Vocabulary_Test_PrePost.md` is rewritten to test these 8 items directly, replacing the old A2/B1 placeholder words entirely.
- **Consequence surfaced, not hidden**: 8 items is too few to build two non-overlapping parallel forms (the original design). The instrument now uses **one form, administered at both pretest and posttest** — a real, acknowledged practice-effect tradeoff, not a silent simplification. If the supervisor wants two forms, the app's vocabulary set needs to grow past 8 items first; that is a Prototype/scope decision, not something the instrument file can fix alone.
- **Listening**: the app's `LISTENING_PASSAGES` array holds one placeholder *training* passage (~45 words, simple past tense, concrete content), explicitly commented in the app's own code as deliberately different from the test content (so practice cannot "teach to the test"). `Listening_Test_PrePost.md`'s two passages are rewritten shorter and simpler (from ~100–130 words down to ~55–65 words) to match that same difficulty level, while keeping different topics from the app's training passage, per that existing design intent. Two forms remain feasible here since the test content is independent of the app's own (single) training passage by design.

## 4. What this phase did NOT change
- No audio was recorded — `Listening_Test_PrePost.md` is still a text script.
- The app itself was not modified in this phase — only the instrument files were updated to match what the app already contains.
- Whether 8 vocabulary items is an adequate pre/post measure, and whether the single-form practice-effect tradeoff is acceptable, are left for the supervisor (Section 5).
- The app was not tested on real devices/school network or with real pupils — unchanged, still open per Research_Progress_Checklist.md.

## 5. Decisions for supervisor confirmation (new, from this phase)
1. Is 8 vocabulary items (the app's entire current set) a sufficient pre/post vocabulary measure, or should the app's vocabulary content be expanded before fieldwork?
2. Is the single-form (same items pre/post) practice-effect tradeoff acceptable for the vocabulary test, or should two forms be required — which would mean growing the app's vocabulary set first?
3. Do the re-leveled listening passages (Section 3 above) read as genuinely A1-appropriate, or do they still need adjustment?

## Status
Phase 5 only. App code audited and confirmed privacy-compliant; both instruments re-leveled using the app's real content where that was previously blocked. No app code changed, no audio produced, no fieldwork conducted.
