# Session Implementation Guide — DRAFT, PENDING APPROVAL

This is the day-to-day operational guide a researcher/teacher follows during
the actual intervention, once `Readiness_Checklist.md` is fully checked. It
sits alongside, and does not replace,
`../02_Research_Design/School_Fieldwork_Protocol.md` (the research-design
rationale for each phase) — this guide is the room-by-room run sheet.

## Placeholders pending confirmation

| Item | Placeholder | Confirmed? |
|---|---|---|
| Number of intervention sessions | **[TBC — e.g., 6, 8, 10 sessions]** | No |
| Session duration | **[TBC — e.g., 30, 40, 45 minutes]** | No |
| Sessions per week | **[TBC]** | No |
| Total intervention duration (weeks) | **[TBC]** | No |
| Baseline session(s) | **[TBC — likely 1 session before Session 1]** | No |
| Post-intervention session(s) | **[TBC — likely 1 session after the last intervention session]** | No |
| Delayed follow-up (if used) | **[TBC — interval, e.g., 2–4 weeks post]** | No |
| Attrition/incomplete-case threshold | **[TBC — e.g., missed more than N sessions]** | No |

Do not fill these in from assumption. Update this table only once the
supervisor and school confirm each value, and note the confirmation date.

## Before every session (every single time, not just the first)

1. Arrive early enough to set up devices and confirm network/app access
   before students enter the room.
2. Run the **device/audio pre-check** from `Troubleshooting_Guide.md` on
   every device that will be used that session — not a sample of them.
3. Confirm the day's participant list against the consent/assent records;
   do not seat a student who lacks on-file consent.
4. Have `Attendance_and_Fidelity_Log.md` and
   `Unexpected_Difficulties_Log.md` open/printed and ready before students
   arrive, not created after the session from memory.

## Session type: Baseline (pre-intervention)

1. Welcome students; explain the activity in neutral terms (avoid implying
   a "right" amount of effort/help is expected).
2. Administer the vocabulary pretest, then the listening pretest (order
   **[TBC — consider counterbalancing]**).
3. Collect responses using the participant code only.
4. Complete the attendance log and note session duration actually taken.

## Session type: Intervention (repeat per confirmed schedule)

1. Brief orientation to that session's planned activities (per the
   confirmed content plan for that session number).
2. Students work through the app's activities for the planned duration.
   The researcher/teacher is present throughout, helping only with
   **technical** issues (device, login, audio) — never giving content
   answers, so engagement data reflects actual app use.
3. During the session, log (not just at the end):
   - any device/connectivity/audio/login issue, however minor
     (`Troubleshooting_Guide.md` + `Unexpected_Difficulties_Log.md`);
   - implementation fidelity — did the session cover the planned
     activities in the planned time, or was something skipped/shortened
     (`Attendance_and_Fidelity_Log.md`).
4. At session end, spot-check that the app's own event log captured that
   session's activity (open the researcher portal, confirm recent events
   exist for today's participant codes) — do not just assume it worked.
5. Export the day's data (CSV/JSON, per
   `../04_Prototype/README_Setup_and_Run.md`) before leaving the room, and
   store it per `Data_Handling_Plan.md`.

## Session type: Post-intervention

1. Administer the vocabulary posttest, then the listening posttest (the
   equivalent, not identical, form to the pretest where one exists).
2. Administer the learner feedback questionnaire **after** the posttest,
   not before, so feedback does not prime test performance.
3. Collect all materials using the participant code only.
4. Note any student who missed enough sessions to be flagged against the
   attrition threshold above, once confirmed.

## Session type: Delayed follow-up (only if confirmed as part of the design)

1. Repeat the post-assessment procedure at the agreed interval.
2. Explicitly log attrition (present at post but not at follow-up) rather
   than silently dropping those cases from the total.

## After every session

- [ ] Attendance and fidelity log entries completed.
- [ ] Any unexpected difficulty logged, however minor.
- [ ] Data exported and stored per `Data_Handling_Plan.md`.
- [ ] Devices/room left as found (confirm with school contact if the room
      is shared).

## Status
No intervention session has been run. This guide is a procedure to follow
once `Readiness_Checklist.md` is fully satisfied and the placeholders above
are confirmed — not a record of sessions that have occurred.
