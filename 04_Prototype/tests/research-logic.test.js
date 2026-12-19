/**
 * Unit tests for research-logic.js.
 * Run with: node --test 04_Prototype/tests/research-logic.test.js
 * (Node's built-in test runner — no npm install needed.)
 *
 * research-logic.js itself lives at the project root, next to the deployed
 * HTML app (Primary_English_Listening_and_Pronunciation_Pedagogy.html), so
 * its <script src="research-logic.js"> resolves as a same-directory file.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const RL = require("../../research-logic.js");

test("isValidParticipantCode accepts P01-style codes only", () => {
  assert.equal(RL.isValidParticipantCode("P01"), true);
  assert.equal(RL.isValidParticipantCode("p123"), true);
  assert.equal(RL.isValidParticipantCode("Sara"), false, "a name must never pass as a code");
  assert.equal(RL.isValidParticipantCode(""), false);
  assert.equal(RL.isValidParticipantCode(null), false);
  assert.equal(RL.isValidParticipantCode("P1"), false, "needs at least 2 digits");
});

test("createEventRecord rejects an invalid participant code", () => {
  assert.throws(() => {
    RL.createEventRecord({
      participantCode: "Sara Ahmed",
      eventType: "activity_completed",
      dataMode: "development"
    });
  });
});

test("createEventRecord rejects an unknown event type", () => {
  assert.throws(() => {
    RL.createEventRecord({
      participantCode: "P01",
      eventType: "totally_made_up_event",
      dataMode: "development"
    });
  });
});

test("createEventRecord requires an explicit data_mode", () => {
  assert.throws(() => {
    RL.createEventRecord({ participantCode: "P01", eventType: "activity_completed" });
  });
});

test("createEventRecord produces only the fields the export allow-list expects", () => {
  const record = RL.createEventRecord({
    participantCode: "p02",
    sessionId: 3,
    activityId: "vocab-hello",
    activityType: "vocabulary",
    eventType: "answer_submitted",
    isCorrect: true,
    timeOnTaskSeconds: 12.5,
    dataMode: "development"
  });
  assert.equal(record.participant_code, "P02", "code is normalized to uppercase");
  assert.equal(record.is_correct, true);
  assert.equal(record.data_mode, "development");
  assert.ok(record.timestamp, "a timestamp is always set");
  const keys = Object.keys(record).sort();
  assert.deepEqual(keys, [...RL.MINIMAL_EXPORT_FIELDS].sort());
});

test("toCSV never includes a column outside the minimal export field list", () => {
  const record = RL.createEventRecord({
    participantCode: "P01",
    eventType: "activity_completed",
    dataMode: "development"
  });
  // Simulate an accidental extra property (e.g. a future bug adding a name field).
  record.student_name = "Sara Ahmed";
  const csv = RL.toCSV([record]);
  assert.ok(!csv.includes("Sara Ahmed"), "a field outside the allow-list must never reach the export");
  assert.ok(csv.startsWith(RL.MINIMAL_EXPORT_FIELDS.join(",")), "header must match the fixed field order");
});

test("toCSV escapes commas and quotes safely", () => {
  const csv = RL.toCSV([
    { participant_code: 'P01, "weird"', data_mode: "development" }
  ]);
  assert.ok(csv.includes('"P01, ""weird"""'));
});

test("toJSON never includes a field outside the minimal export field list", () => {
  const record = RL.createEventRecord({
    participantCode: "P01",
    eventType: "activity_completed",
    dataMode: "development"
  });
  record.student_name = "Sara Ahmed"; // simulate an accidental extra property
  const json = RL.toJSON([record]);
  const parsed = JSON.parse(json);
  assert.equal(parsed.length, 1);
  assert.deepEqual(Object.keys(parsed[0]).sort(), [...RL.MINIMAL_EXPORT_FIELDS].sort());
  assert.ok(!json.includes("Sara Ahmed"), "a field outside the allow-list must never reach the export");
});

test("summarizeByParticipant counts sessions and completions per code, not globally", () => {
  const dataMode = "development";
  const records = [
    RL.createEventRecord({ participantCode: "P01", sessionId: 1, eventType: "activity_completed", dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: 1, eventType: "audio_failed", dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: 2, eventType: "activity_completed", dataMode }),
    RL.createEventRecord({ participantCode: "P02", sessionId: 1, eventType: "activity_completed", dataMode })
  ];
  const summary = RL.summarizeByParticipant(records);
  assert.equal(summary.P01.activitiesCompleted, 2);
  assert.equal(summary.P01.audioFailures, 1);
  assert.equal(summary.P01.sessionIds.length, 2);
  assert.equal(summary.P02.activitiesCompleted, 1);
});

test("scoreVocabularyAnswer only trusts an explicit correct:true", () => {
  assert.equal(RL.scoreVocabularyAnswer({ correct: true }), true);
  assert.equal(RL.scoreVocabularyAnswer({ correct: false }), false);
  assert.equal(RL.scoreVocabularyAnswer({}), false);
  assert.equal(RL.scoreVocabularyAnswer(null), false);
});

test("scorePassageAnswers counts correct answers without losing partial scores", () => {
  const questions = [{ correct_index: 1 }, { correct_index: 0 }, { correct_index: 2 }];
  const result = RL.scorePassageAnswers(questions, [1, 0, 0]);
  assert.deepEqual(result, { correct: 2, total: 3 });
});

test("scorePassageAnswers handles a missing/unanswered item as incorrect, not a crash", () => {
  const questions = [{ correct_index: 1 }, { correct_index: 0 }];
  const result = RL.scorePassageAnswers(questions, [1]);
  assert.deepEqual(result, { correct: 1, total: 2 });
});
