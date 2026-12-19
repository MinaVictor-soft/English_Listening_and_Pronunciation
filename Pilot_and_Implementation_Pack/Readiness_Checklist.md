# Readiness Checklist — DRAFT, PENDING APPROVAL

**This is a go/no-go gate.** If any box that applies to this project is
unchecked, the pilot or intervention does not proceed. Nothing on this list
is self-certified by the researcher alone — each item needs the stated
evidence (a signed form, a dated approval letter, a tested device list),
not just a researcher's recollection that it was done.

## 1. Supervisor and institutional approval
- [ ] Supervisor has reviewed and signed off on the final research design,
      instruments, and this pack's protocols (dated sign-off kept on file).
- [ ] University/department ethics approval obtained for the study as a
      whole (see `../05_Ethics/Ethics_and_Safeguarding_Checklist.md`).
- [ ] Any required faculty/committee pilot-specific approval obtained, if
      the institution requires a separate sign-off for pilot work.

## 2. School permission
- [ ] Headteacher/principal (or equivalent) written permission obtained for
      the pilot.
- [ ] Headteacher/principal (or equivalent) written permission obtained for
      the full intervention (may be the same approval if the school signs
      off on both at once — confirm which).
- [ ] Local education authority approval obtained, if applicable **[TBC —
      depends on jurisdiction/school type]**.
- [ ] A named school contact (point of contact for scheduling, IT support,
      and safeguarding) identified and confirmed.

## 3. Participant eligibility
- [ ] Target grade/level confirmed **[TBC]**.
- [ ] Inclusion/exclusion criteria stated in writing (e.g., minimum/maximum
      age, any exclusion for a documented learning difficulty that the
      instruments are not designed to accommodate — confirm with
      supervisor/school SEN lead before excluding anyone).
- [ ] Sample size (pilot and main intervention) confirmed **[TBC]**.
- [ ] Recruitment method confirmed (e.g., whole class, volunteers within a
      class) **[TBC]**.

## 4. Parent/guardian consent and child assent
- [ ] Parent/guardian information sheet finalized and approved (see
      `../05_Ethics/Consent_Assent_Drafts.md`).
- [ ] Signed parent/guardian consent on file for every participating
      student, pilot and intervention alike — no student participates on a
      verbal or assumed consent.
- [ ] Child assent obtained in age-appropriate form for every participating
      student, in addition to (not instead of) parental consent.
- [ ] Withdrawal procedure explained to parents/guardians and students
      before the first session, in plain language.

## 5. Instruments
- [ ] Vocabulary and listening pre/post tests finalized (not just drafted)
      — see `../03_Instruments/Vocabulary_Test_PrePost.md` and
      `Listening_Test_PrePost.md`.
- [ ] Instruments piloted for clarity/timing (see `Pilot_Protocol.md`) —
      not administered to the main sample unrevised.
- [ ] Learner feedback questionnaire and classroom observation checklist
      finalized.
- [ ] Instrument instructions (the exact words read aloud to students)
      written out verbatim, not left to be improvised in the moment.

## 6. Lesson content
- [x] **Decision (confirmed by the team, 2026-12-19):** the vocabulary and
      listening content already in the app (`04_Prototype/app/`) is the
      content that will actually be used — no separate content-development
      task is planned. See `../00_Project_Management/Decision_Log.md`.
- [ ] Content reviewed for cultural appropriateness and alignment with the
      school's own curriculum/policies (still needed even though the
      content itself is not being replaced).
- [ ] Any audio script read aloud by the app's speech synthesis spot-checked
      for correct pronunciation and pacing on the actual device/browser to
      be used.

## 7. Devices
- [ ] Device type and count confirmed (school-provided, BYOD, or
      researcher-provided) **[TBC]**.
- [ ] Devices tested with the actual app build, in the actual room, on the
      actual network, before the first real session — not assumed to work
      from a desk test alone.
- [ ] A spare-device or paper-fallback plan exists for a device failure
      (see `Troubleshooting_Guide.md`).
- [ ] Headphones/earphones available per student (shared audio output in a
      group room undermines both data quality and other students'
      concentration).

## 8. Internet / offline plan
- [ ] Confirmed whether the school's network allows loading the app (any
      content filter/firewall check done in advance, not discovered on the
      day).
- [ ] Offline fallback confirmed: the app is a static page with no backend
      calls once loaded, but confirm whether `04_Prototype/app/` will be
      hosted locally (e.g., `dev-static-server.js` on a laptop acting as a
      local server) or loaded from an external URL, and test that path in
      the actual room.
- [ ] A plan exists for what happens if connectivity fails mid-session
      (see `Troubleshooting_Guide.md`).

## 9. Audio equipment
- [ ] Audio output tested on every device to be used (not just one
      reference device) — browser `speechSynthesis` voice availability and
      volume can vary by device/OS.
- [ ] A volume-check step is included at the start of each session, before
      any scored activity begins.
- [ ] A non-audio fallback or rescheduling plan exists if audio equipment
      fails for a subset of students.

## 10. Room setup
- [ ] Room/lab booked for every planned session, with enough devices/seats
      for the confirmed sample size.
- [ ] Seating arranged to reduce visibility of neighbors' screens (reduces
      copying and peer-influence on individual scores).
- [ ] Noise level considered (a shared room with audio activities may need
      headphones for all, not some, students — see Audio Equipment above).

## 11. Researcher / teacher roles
- [ ] Roles and responsibilities during a session explicitly divided and
      agreed in advance (who manages technical issues, who manages
      behavior/classroom management, who administers paper
      instruments) — not improvised per session.
- [ ] Both researcher and any assisting teacher understand the
      "help with technical issues only, not content answers" rule from
      `../02_Research_Design/School_Fieldwork_Protocol.md`, so engagement
      data reflects actual app use.
- [ ] Safeguarding contact and procedure understood by everyone present,
      per `../05_Ethics/Ethics_and_Safeguarding_Checklist.md` §4.

## Final gate
- [ ] **No real student data has been or will be collected until every
      applicable box above is checked and its evidence is on file.**

## Status
This checklist has not been completed. Every box above is open. Items
marked **[TBC]** require a specific answer from the supervisor and/or school
before they can be checked — they are not to be assumed or filled in by the
researcher alone.
