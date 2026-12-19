# Acceptance Criteria (Draft)

These describe what "done and ready for piloting" would look like once the specification is approved and implementation happens. **None of this has been built or tested yet.**

## Functional
1. The app loads and is usable in a current version of at least one major browser (Chrome, Safari, Edge, or Firefox) on: a school lab desktop, a laptop, a tablet, and a phone-sized mobile browser — with no installation step.
2. A participant code can be entered/selected before any activity begins; no activity is reachable without one.
3. The vocabulary module plays audio pronunciation on demand, at normal and slow speed, and records a completion event per item.
4. The listening module plays a passage, presents its comprehension questions, and records a completion event per item.
5. Practice-mode feedback appears immediately after an answer and does not reveal the correct answer before the student has responded.
6. The progress/score view updates after each completed activity and shows no cross-student comparison.
7. If Test mode (Flow 4) is approved and built: it presents the approved instrument's exact items, in fixed order, with no feedback/hints, and stores raw responses without auto-scoring.
8. The feedback questionnaire presents the approved wording version and stores responses tied only to the participant code.
9. The researcher/teacher view lists, per participant code, session/activity completion status, and supports exporting only the minimal fields defined in Data_Model_and_Privacy.md.
10. No screen, field, or exported file contains a student's name, photo, location, or other directly identifying data.

## Reliability / offline
11. If audio fails to load or play, the app shows a visible message rather than silently proceeding as if nothing happened.
12. If connectivity drops mid-session, the app shows a visible indicator and does not silently lose already-completed progress (to the extent the chosen technology makes this feasible — see Technology_Stack_Proposal.md).
13. The app behaves identically in content and sequence across repeated uses with the same configuration (no unintended randomization that would break "the same intervention content and process can be delivered consistently").

## Accessibility and age-appropriateness
14. Text is legible at a reasonable default zoom on a small tablet/phone screen without horizontal scrolling.
15. Interactive elements (buttons/cards) are large enough for a primary-age student to tap reliably (no small, closely packed controls).
16. Navigation between activities follows one clear path per session — no deep menu nesting a young learner could get lost in.
17. Color contrast is sufficient for on-screen text against its background (a basic contrast check, not a full WCAG audit, unless the supervisor wants to formally scope one).

## Research-integrity specific
18. The app does not auto-advance, auto-correct, or hide a student's non-response, failed audio, or prolonged idle time from the logged event data (User_Flows.md, Flow 7) — friction stays visible for Classroom_Observation_Checklist.md and the event log.
19. Content (word lists, passages, questions) is stored in the editable data model (Screen_List_and_Content_Model.md), not hard-coded per item in a way that would require a rebuild to adjust for the confirmed grade/level.
20. No feature in the app requires, calls, or depends on any AI/ML service.

## Explicitly not required for acceptance
- Formal psychometric validation of any instrument delivered through the app (that is a separate, 03_Instruments-level consideration, not a software acceptance criterion).
- Cross-browser pixel-perfect visual parity — functional usability across the listed contexts matters more than identical appearance everywhere.
- Any analytics, tracking, or telemetry beyond the minimal research event log already specified.
