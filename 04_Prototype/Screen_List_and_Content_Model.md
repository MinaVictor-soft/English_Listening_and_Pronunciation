# Screen List and Content Model (Draft)

## Screen list

| # | Screen | Purpose | Notes |
|---|---|---|---|
| 1 | Session start / code entry | Enter the participant code for the current student/device | No name field exists anywhere |
| 2 | Session home | Shows today's assigned activities (vocabulary/listening) | Content driven by the data model below |
| 3 | Vocabulary activity | Word/phrase card, audio, practice question, feedback | Reuses the existing asset's card pattern, extended with a data-driven source |
| 4 | Listening activity | Passage audio control, comprehension questions, feedback | New relative to the existing asset (passage-level, not sentence-level) |
| 5 | Session complete / progress view | Simple stars/points summary for the learner | No leaderboard, no cross-student comparison shown to students |
| 6 | Test mode (vocabulary/listening) | Delivers the exact pre/post instrument items, no hints | Only exists if PRD Section 6 item 4 is approved; otherwise tests stay paper-based |
| 7 | Feedback questionnaire | Learner_Feedback_Questionnaire.md items | Standard or simplified wording, decision pending |
| 8 | Researcher/teacher view | Lists completion status per participant code | Access-control method TBC |
| 9 | Export screen | Generates the minimal-field CSV/JSON export | Within the researcher/teacher view |
| 10 | Error/offline state (shared component, not a standalone screen) | Visible audio-failure / connectivity messages | Appears over any screen when triggered (User_Flows.md, Flow 7) |

## Content model (data-driven, not hard-coded per item)

### Vocabulary item
```
{
  "id": "string, unique",
  "category": "string (e.g. greetings, colors, animals, classroom) — TBC once grade/curriculum alignment is confirmed",
  "word": "string — the target word/phrase",
  "audio_text": "string passed to the TTS engine, or a path to a pre-recorded audio file if that decision is made",
  "image": "emoji string or image asset reference",
  "l1_gloss": "string — optional first-language gloss, decision pending on whether this is used during practice (it is not used during any test instrument)",
  "practice_question": {
    "prompt": "string",
    "choices": [ { "label": "string", "image": "emoji/asset", "correct": true/false } ]
  },
  "difficulty_level": "string/number — TBC, tied to confirmed grade"
}
```

### Listening item
```
{
  "id": "string, unique",
  "form": "A or B (pretest/posttest) or 'practice'",
  "passage_audio_text": "string passed to the TTS engine, or a path to a pre-recorded audio file",
  "passage_transcript": "string — stored for researcher reference and accessibility, not necessarily shown to the student during the test",
  "questions": [
    {
      "prompt": "string",
      "choices": ["string", "string", "string", "string"],
      "correct_index": "integer — present only in practice mode's data; test-mode scoring is done separately per PRD Section 6/Flow 4"
    }
  ],
  "replay_policy": "e.g. 'once' or 'twice' — TBC, must match Listening_Test_PrePost.md's administration decision"
}
```

### Session/event log record (minimal, see Data_Model_and_Privacy.md for the full privacy rationale)
```
{
  "participant_code": "string, e.g. P01",
  "session_id": "string/number",
  "activity_id": "string, references a vocabulary or listening item/set",
  "event_type": "string, e.g. 'started', 'completed', 'audio_failed', 'answer_submitted'",
  "timestamp": "ISO datetime",
  "is_correct": "boolean, only for practice/test answer events",
  "time_on_task_seconds": "number, optional"
}
```

## What is explicitly NOT in the content model
- No "student name," "email," "photo," "location," or "device ID tied to a person" field anywhere.
- No free-text field that could incidentally capture personal information during an activity (open-ended input is confined to the separate Learner_Feedback_Questionnaire.md flow, where students are instructed not to include personal details, and that instruction should be stated on-screen).
