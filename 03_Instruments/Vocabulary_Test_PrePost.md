# Vocabulary Test — Pre/Post (Editable Draft)

**Status: draft, not validated, not piloted. Not to be administered until reviewed by the supervisor.**

## Construct measured
Vocabulary acquisition, defined per Research_Framework.md Section 5 as recognition and/or recall of target lexical items (form, meaning, use). This instrument measures **recognition**, not fluency or spontaneous speaking vocabulary.

## Design notes
- **Re-leveled 2026-12-20 using the app's actual vocabulary content** (`04_Prototype/app/Primary_English_Listening_and_Pronunciation_Pedagogy.html`, the `ROUTINE_ITEMS` array), found during the Phase 5 application audit. The app currently teaches exactly **8 vocabulary items**, across 4 categories (greetings, colors, animals/size, classroom phrases): *Hello!, Good morning., Red, Blue, Big, Small, It is on the table., Can you help me?* The items below use these 8 words/phrases directly — not invented A1 vocabulary, and not the earlier A2/B1 placeholder words (*enormous, exhausted, reluctant…*), which are now fully removed.
- **Design change this pass: one form only, used at both pretest and posttest — not two parallel forms.** The app currently has only 8 real vocabulary items total, which is too few to split into two non-overlapping parallel forms (4 and 4) without either reusing items across forms anyway or inventing extra words the app does not teach. Using the same 8 items pre/post is a real, acknowledged practice-effect risk (a student may remember the test itself, not just the words) — this is a known limitation of one-group pretest/posttest designs generally (Methodology_Options_and_Recommendation.md, Option A) and is not hidden here.
- **Consequence for the app's teaching content, not just the test:** if the school/supervisor wants two genuinely different test forms, the app's vocabulary set itself would need to grow beyond 8 items first — that is a scope decision for the app (Phase 5/Prototype), not something this instrument file can resolve by itself.
- **Format (decided 2026-12-20, Methodology_Decisions_for_Confirmation.md item 3): multiple-choice and matching only**, no open-ended written production — appropriate for A1/primary and fully machine-scorable.
- 8 items total (5 multiple-choice + 3 matching), one per app vocabulary item.

## Test form — DRAFT items (used at both pretest and posttest)

**Instructions to read aloud/display to students:** "This is not a graded exam — it helps us understand what words you know. Choose the best answer. If you are not sure, you can guess."

### Part 1 — Multiple choice (meaning recognition)
1. You see your friend in the morning at school. What do you say? a) Goodbye b) Hello! c) Sorry d) Thank you
2. Your teacher says "Good morning" to the class. When does she say this? a) at night b) at the start of the day c) at lunchtime d) when she is angry
3. Which one is **red**? a) 🔵 b) 🔴 c) 🟡 d) 🟢
4. Which one is **blue**? a) 🔴 b) 🟢 c) 🔵 d) 🟡
5. A mouse 🐭 is small. An elephant 🐘 is: a) small b) big c) blue d) on the table

### Part 2 — Matching (word/phrase to picture or meaning)
Match each item (6–8) to its meaning (A–C).
6. Small — A) 🐱 (a small cat)
7. It is on the table. — B) 📖🪑 (a book is on the table)
8. Can you help me? — C) 🙋 asking someone for help

### Baseline question (pretest administration only — decided 2026-12-20)
A single additional question, asked only at pretest, not scored as part of the vocabulary total: *"Have you used an English learning app or website before? (yes / no)"* — a simple, low-burden stand-in for a prior-exposure/baseline control variable (Research_Framework.md Section 11, item 4; Methodology_Decisions_for_Confirmation.md, item 4), rather than a separate validated proficiency instrument. Recorded against the participant code, analyzed as a possible moderator, not part of the pre/post score.

## Answer key
| Item | Answer |
|---|---|
| 1 | b |
| 2 | b |
| 3 | b |
| 4 | c |
| 5 | b |
| 6 | A |
| 7 | B |
| 8 | C |

## Scoring rubric
- Part 1 (items 1–5): 1 point per correct answer = 5 points.
- Part 2 (items 6–8): 1 point per correct match = 3 points.
- **Total: 8 points per administration.** Fully machine-scorable.
- The baseline question is recorded but not scored into this total.
- Score the pretest and posttest using the same form/rubric; report both the raw score and the pre→post change per participant code.

## Administration instructions (draft)
1. Administer on paper or via the web app's own test module (decision pending — see Methodology_Decisions_for_Confirmation.md).
2. Allow a fixed, stated time limit (suggested 10–15 minutes for 8 items — adjust after piloting).
3. Read the instructions aloud in addition to any written version, for lower-literacy or younger groups.
4. Collect responses using the participant code only (Ethics_and_Safeguarding_Checklist.md).
5. Do not provide hints on specific items during administration; general procedural questions ("where do I write my answer?") may be clarified.

## Validity and piloting — what is and is not claimed
- **This instrument is not validated.** No reliability or validity statistics exist for it yet.
- Content validity is now directly grounded in the app's own taught vocabulary (not an external word list), which is the strongest content-validity link this instrument can have at this project's scale — but a supervisor read-through for clarity and absence of cultural/regional bias is still needed.
- A small pilot (a handful of students *not* in the main study sample, if available) is recommended before main administration, to check timing and clarity of wording — not to produce psychometric statistics, which this project's scale cannot support.
- **Decided 2026-12-20 (student's working decision, given this project's scope and the app's current content): 8 items is accepted as the pre/post measure, and the single-form/practice-effect tradeoff is accepted** — the app's current vocabulary set is the ceiling this project can test against without changing the app itself, and growing it is out of scope for this pass. Scoring weights (Section "Scoring rubric" above) are likewise accepted as final. All of this remains open to the supervisor overriding it; it is not yet formal sign-off. If the app's vocabulary content grows later, this instrument should be re-synced with it.
