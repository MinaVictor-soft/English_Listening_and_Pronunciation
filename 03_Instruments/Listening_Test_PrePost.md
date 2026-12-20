# Listening Comprehension Test — Pre/Post (Editable Draft)

**Status: draft, not validated, not piloted. Not to be administered until reviewed by the supervisor.**

**Audio decided 2026-12-20 (student's working decision): use the app's own existing browser text-to-speech (`speechSynthesis`/`SpeechSynthesisUtterance`, already implemented in `Primary_English_Listening_and_Pronunciation_Pedagogy.html`) to read the passage scripts aloud, instead of producing separately recorded human-voice audio.** This removes the earlier "audio must be produced/recorded" blocker — the test can use the same narration mechanism students already hear elsewhere in the app, which also keeps voice/pace consistent between the app's teaching content and this test. A real human-voice recording was considered but is not pursued, since it would need equipment and a voice actor this project does not need to add when a working mechanism already exists in the app.

## Construct measured
Listening comprehension, defined per Research_Framework.md Section 5 as the ability to process and extract meaning from spoken language input. This instrument measures comprehension of short spoken passages, not listening speed, note-taking, or dictation accuracy.

## Design notes
- Two equivalent forms (Form A = pretest, Form B = posttest): same structure, topic type, approximate passage length, and question types, but different specific content, to reduce practice effects.
- **Audio production resolved (see decision above): the app's existing text-to-speech engine reads the scripts below directly** — no separate recording step is needed. The scripts remain the source text the TTS engine will read.
- Passage topics below are placeholder/generic (everyday, non-technical topics) to avoid assuming background knowledge.
- **Re-leveled 2026-12-20**, found during the Phase 5 application audit: the app's own `LISTENING_PASSAGES` array (`Primary_English_Listening_and_Pronunciation_Pedagogy.html`) contains one placeholder training passage (~45 words, simple past tense, concrete everyday content — e.g. "On Saturday morning, Lina woke up early and fed her cat…"), explicitly commented in the app's own code as deliberately different from this test's content so practicing in the app cannot "teach to the test." The passages below are rewritten shorter and simpler (down from ~100–130 words to ~55–65 words, simpler sentence structure) to match that same A1 difficulty level, while still being different in topic/specific content from the app's own training passage, consistent with that existing design intent.
- **Format decision (2026-12-20, Methodology_Decisions_for_Confirmation.md item 3): this instrument's multiple-choice-only format already matches the simplified design** (no open-ended written responses) — no structural change was needed here.

## Form A (Pretest) — DRAFT script and items

**Instructions to read aloud/display:** "You will hear a short recording twice. Then answer the questions. This is not a graded exam — it helps us understand your listening before we start."

### Passage A (script, ~55–65 words, placeholder topic: "A visit to grandma")
> "On Friday, Mona went to see her grandma. She took a small bag with a book and an apple. Her grandma lives in a little house near a park. They sat in the garden and ate orange juice and cake. Mona's grandma gave her a red hat. Mona said 'Thank you!' and gave her grandma a big hug before going home."

### Comprehension questions (Form A)
1. What did Mona take in her small bag? (a) a toy and a ball (b) a book and an apple (c) a hat and shoes (d) a pencil and a cup
2. Where does Mona's grandma live? (a) near a school (b) near a park (c) near a beach (d) near a shop
3. What did they eat in the garden? (a) bread and soup (b) orange juice and cake (c) fish and rice (d) nothing
4. What did grandma give Mona? (a) a book (b) a ball (c) a red hat (d) an apple
5. What did Mona do before going home? (a) she cried (b) she gave her grandma a big hug (c) she went to sleep (d) she played in the park

## Form B (Posttest) — DRAFT script and items (different content, same structure)

### Passage B (script, ~55–65 words, placeholder topic: "A day at the zoo")
> "On Sunday, Adam went to the zoo with his dad. First, they saw a big elephant and a small monkey. Adam liked the monkey best. At lunchtime, they ate sandwiches near the lions. Adam's dad bought him a blue balloon. Before leaving, Adam waved goodbye to the elephant and said, 'See you next time!'"

### Comprehension questions (Form B)
1. Who did Adam go to the zoo with? (a) his mum (b) his dad (c) his friend (d) his teacher
2. Which animals did they see first? (a) a big elephant and a small monkey (b) two lions (c) a cat and a dog (d) birds
3. Which animal did Adam like best? (a) the elephant (b) the lion (c) the monkey (d) the bird
4. Where did they eat lunch? (a) near the elephant (b) near the lions (c) near the monkey (d) at home
5. What did Adam's dad buy him? (a) a red hat (b) a book (c) a blue balloon (d) an apple

## Answer key
| Item | Form A | Form B |
|---|---|---|
| 1 | b | b |
| 2 | b | a |
| 3 | b | c |
| 4 | c | b |
| 5 | b | c |

## Scoring rubric
- 1 point per correct answer, 5 points total per form.
- Report raw score and pre→post change per participant code.
- No partial credit on multiple-choice items (kept simple and objective for consistent scoring by a teacher/researcher who is not a trained rater).

## Administration instructions (draft)
1. No separate audio production is needed (the app's text-to-speech reads the script directly), but TTS playback quality should still be checked on the actual classroom equipment **before** use — a device/audio-quality check is part of the fieldwork protocol's pre-session checklist (School_Fieldwork_Protocol.md), since TTS voice availability/quality can vary by device and browser.
2. **Decided: students hear the passage twice**, identically at pretest and posttest.
3. **Decided: questions are shown only after both listens**, not before — so the task measures listening comprehension, not reading-ahead/scanning.
4. Collect responses using the participant code only.

## Validity and piloting — what is and is not claimed
- **This instrument is not validated.** No reliability or validity statistics exist for it yet.
- Content validity should be checked against: (a) the actual listening content/level used in the web app, and (b) a supervisor or subject-expert review of script difficulty, vocabulary load, and cultural neutrality.
- A small pilot (non-sample students, if available) is recommended to check audio clarity, timing, and whether any question can be answered without actually listening (a common listening-test design flaw) — not to produce psychometric statistics.
- **Decided 2026-12-20 (student's working decision): the re-leveled passages (Section "Form A/B") are accepted as the final draft**, calibrated against the app's own training-passage difficulty (Section "Design notes" above) — this is as close to a grounded A1 check as this project can do without an external rater. **Also decided: students hear the passage twice, and see the questions only after listening** (not before), to keep the task a genuine listening-comprehension check rather than a scanning/reading task; 5 items per form is accepted as sufficient for this project's scale. All of this remains open to the supervisor overriding it; it is not yet formal sign-off.
