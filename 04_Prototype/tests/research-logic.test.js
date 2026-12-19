/**
 * Unit tests for research-logic.js.
 * Run with: node --test 04_Prototype/tests/research-logic.test.js
 * (Node's built-in test runner — no npm install needed.)
 *
 * research-logic.js lives in 04_Prototype/app/, next to the deployed HTML
 * app (Primary_English_Listening_and_Pronunciation_Pedagogy.html), so its
 * <script src="research-logic.js"> resolves as a same-directory file.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const RL = require("../app/research-logic.js");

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
  assert.ok(csv.startsWith(RL.EVENT_EXPORT_COLUMNS.join(",")), "header must match the fixed field order");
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
  assert.deepEqual(Object.keys(parsed[0]).sort(), [...RL.EVENT_EXPORT_COLUMNS].sort());
  assert.ok(!json.includes("Sara Ahmed"), "a field outside the allow-list must never reach the export");
});

test("toCSV/toJSON stamp each event row with its session's overall score", () => {
  const dataMode = "research";
  const records = [
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "answer_submitted", isCorrect: true, dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "answer_submitted", isCorrect: false, dataMode })
  ];
  const csv = RL.toCSV(records);
  const lines = csv.split("\n");
  assert.ok(lines[0].endsWith("session_score_percent"));
  assert.ok(lines[1].endsWith("50"), "both rows of session s1 carry that session's 50% score");
  assert.ok(lines[2].endsWith("50"));

  const parsed = JSON.parse(RL.toJSON(records));
  assert.equal(parsed[0].session_score_percent, 50);
  assert.equal(parsed[1].session_score_percent, 50);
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

test("summarizeBySession computes a per-session score from answer_submitted events", () => {
  const dataMode = "research";
  const records = [
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "session_started", dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "answer_submitted", isCorrect: true, dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "answer_submitted", isCorrect: false, dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "activity_completed", timeOnTaskSeconds: 10, dataMode }),
    RL.createEventRecord({ participantCode: "P01", sessionId: "s2", eventType: "answer_submitted", isCorrect: true, dataMode })
  ];
  const sessions = RL.summarizeBySession(records);
  const s1 = sessions.find((s) => s.session_id === "s1");
  assert.equal(s1.answers_submitted, 2);
  assert.equal(s1.answers_correct, 1);
  assert.equal(s1.score_percent, 50);
  assert.equal(s1.activities_completed, 1);
  assert.equal(s1.total_time_on_task_seconds, 10);
  const s2 = sessions.find((s) => s.session_id === "s2");
  assert.equal(s2.score_percent, 100);
});

test("sessionSummaryToCSV only includes the fixed session-summary columns", () => {
  const sessions = RL.summarizeBySession([
    RL.createEventRecord({ participantCode: "P01", sessionId: "s1", eventType: "answer_submitted", isCorrect: true, dataMode: "research" })
  ]);
  const csv = RL.sessionSummaryToCSV(sessions);
  assert.ok(csv.startsWith(RL.SESSION_SUMMARY_FIELDS.join(",")));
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
