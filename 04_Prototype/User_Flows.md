# User Flows (Draft)

Specification only — no screens have been built. Each flow lists steps, not implementation.

## Flow 1 — Learner session (intervention activity)
1. Teacher/researcher opens the app on the classroom device and selects "Start session."
2. Teacher/researcher (not the student, to avoid code-entry errors by young children — decision pending) enters/selects the participant code for the student now using this device.
3. App shows that session's assigned activity set (vocabulary and/or listening, per the day's plan — content source: the data file described in Data_Model_and_Privacy.md).
4. Student works through the vocabulary module and/or listening module for that session (see Flow 2 and Flow 3).
5. On completion, the app shows the simple progress/score view (Section 3.4 of the PRD) and a short "session complete" screen.
6. The app logs session-completion and activity events against the participant code (Section 6 of the PRD) — no further action needed from the student.
7. Teacher/researcher confirms the device is ready for the next student (if devices are shared) or ends the session.

## Flow 2 — Vocabulary activity (within a session)
1. App displays a word/phrase card: image/emoji, written word, and an audio-play button.
2. Student taps play to hear the pronunciation (normal or slow speed toggle, per the existing asset's pattern); can replay.
3. App presents a practice question (e.g., "which picture matches this word?").
4. Student selects an answer.
5. App shows immediate, non-judgmental feedback and either moves to the next item or allows a retry, per the confirmed feedback design (PRD Section 3.3).
6. After the set number of items, the app returns to Flow 1, step 5.

## Flow 3 — Listening activity (within a session)
1. App displays a "play passage" control with a clear visual state (ready / playing / finished) — no silent failure if audio cannot load (PRD Section 3.2).
2. Student plays the passage (replay policy TBC — Section 7 of this document and PRD Section 6).
3. App presents comprehension questions (multiple-choice, matching Listening_Test_PrePost.md's format).
4. Student answers each question.
5. App shows feedback in practice mode only, or no feedback if this is a "test mode" instance (decision pending — PRD Section 6, item 4).
6. After all questions, returns to Flow 1, step 5.

## Flow 4 — Pre/post test administration (if delivered via the app, pending the decision in PRD Section 6)
1. Teacher/researcher selects "Test mode" and the correct form (Form A pretest or Form B posttest) matching Vocabulary_Test_PrePost.md / Listening_Test_PrePost.md.
2. Student enters/has entered their participant code.
3. App presents the exact items from the approved instrument, in a fixed, non-adaptive order, with **no hints or feedback during the test**.
4. On completion, the app stores raw responses tagged to the participant code and test form — scoring against the answer key happens separately (by the researcher, per the instrument's scoring rubric), not automatically inside the app, to avoid an unverified auto-scoring implementation being trusted as correct without review.
5. If this flow is not approved/used, pre/post tests are administered on paper instead, and this flow does not exist in the built app.

## Flow 5 — Learner feedback questionnaire (post-intervention)
1. Teacher/researcher selects "Feedback" after the posttest is complete.
2. Student answers the questionnaire items (matching Learner_Feedback_Questionnaire.md), in the standard or simplified wording version as decided.
3. Responses are stored tagged to the participant code only.

## Flow 6 — Researcher/teacher review and export
1. Researcher/teacher opens the "Researcher view" (access-control method TBC — PRD Section 6, item 3).
2. View lists participant codes with session-completion and activity-completion status (and practice scores, if approved).
3. Researcher selects "Export" to produce a CSV/JSON file containing only the minimum fields listed in Data_Model_and_Privacy.md.
4. Exported file is handled per School_Fieldwork_Protocol.md's data-handling rules (stored in an access-restricted location, never on an open/shared surface).

## Flow 7 — Error/friction states (must remain visible, not hidden)
1. Audio fails to load/play → app shows a visible "Audio didn't play — try again" message and logs the event (for the Classroom_Observation_Checklist.md and the app's own event log) rather than silently skipping ahead.
2. Device/connectivity drops mid-activity → app shows a visible offline/connection-issue indicator; any locally completed progress before the drop is preserved if technically feasible (decision pending on local caching — PRD/Technology_Stack_Proposal.md), rather than silently lost without the user knowing.
3. Student is idle/inactive for an extended period → app does not auto-advance or auto-complete the activity on their behalf (this would hide a disengagement signal the research needs) — it simply waits, and the researcher/teacher can note this in Classroom_Observation_Checklist.md.
