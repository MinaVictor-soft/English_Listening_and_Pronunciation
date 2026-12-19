/**
 * research-logic.js
 *
 * Pure, DOM-free logic for the research-specific features added to
 * Primary_English_Listening_and_Pronunciation_Pedagogy.html:
 * participant codes, event records, CSV export, and scoring.
 *
 * No DOM access here on purpose, so this file can be loaded both in the
 * browser (via <script src="research-logic.js">) and in plain Node.js for
 * unit tests (tests/research-logic.test.js), without a build step.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ResearchLogic = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Only these fields ever leave the app in an export. Keeping this as an
  // explicit allow-list (not "export everything") is what makes the
  // minimal-data-capture requirement enforceable in code, not just in docs.
  var MINIMAL_EXPORT_FIELDS = [
    "data_mode",
    "participant_code",
    "session_id",
    "activity_id",
    "activity_type",
    "event_type",
    "is_correct",
    "time_on_task_seconds",
    "timestamp"
  ];

  // Same template as MINIMAL_EXPORT_FIELDS (one row per event, so it still
  // pastes straight into the main research spreadsheet the same way), plus
  // one derived column: that row's session's overall score so far. This is
  // computed at export time (from summarizeBySession), never stored on the
  // event record itself, since a session's score isn't final until the
  // session's last answer is recorded.
  var EVENT_EXPORT_COLUMNS = MINIMAL_EXPORT_FIELDS.concat(["session_score_percent"]);

  var VALID_EVENT_TYPES = [
    "session_started",
    "activity_started",
    "activity_completed",
    "answer_submitted",
    "audio_failed",
    "feedback_submitted"
  ];

  // Participant codes are expected to look like P01, P02, P123 ... — see
  // Ethics_and_Safeguarding_Checklist.md. This never accepts a name.
  function isValidParticipantCode(code) {
    if (typeof code !== "string") return false;
    return /^P\d{2,4}$/i.test(code.trim());
  }

  function normalizeParticipantCode(code) {
    return typeof code === "string" ? code.trim().toUpperCase() : code;
  }

  /**
   * Builds one event record. Throws on missing required fields rather than
   * silently recording an incomplete/ambiguous row.
   */
  function createEventRecord(input) {
    input = input || {};
    if (!isValidParticipantCode(input.participantCode)) {
      throw new Error("createEventRecord: invalid or missing participantCode");
    }
    if (VALID_EVENT_TYPES.indexOf(input.eventType) === -1) {
      throw new Error("createEventRecord: unknown eventType '" + input.eventType + "'");
    }
    if (!input.dataMode || (input.dataMode !== "development" && input.dataMode !== "research")) {
      throw new Error("createEventRecord: dataMode must be 'development' or 'research'");
    }

    return {
      data_mode: input.dataMode,
      participant_code: normalizeParticipantCode(input.participantCode),
      session_id: input.sessionId != null ? String(input.sessionId) : "",
      activity_id: input.activityId != null ? String(input.activityId) : "",
      activity_type: input.activityType || "",
      event_type: input.eventType,
      is_correct:
        typeof input.isCorrect === "boolean" ? input.isCorrect : null,
      time_on_task_seconds:
        typeof input.timeOnTaskSeconds === "number" ? input.timeOnTaskSeconds : null,
      timestamp: input.timestamp || new Date().toISOString()
    };
  }

  function csvEscape(value) {
    if (value === null || value === undefined) return "";
    var str = String(value);
    if (/[",\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  /**
   * Converts an array of event records into a CSV string using ONLY the
   * minimal-export field list, in a fixed column order, regardless of what
   * extra properties a record object might carry.
   */
  function toCSV(records) {
    records = Array.isArray(records) ? records : [];
    var sessionScores = sessionScoreLookup(records);
    var lines = [EVENT_EXPORT_COLUMNS.join(",")];
    records.forEach(function (record) {
      var row = EVENT_EXPORT_COLUMNS.map(function (field) {
        if (field === "session_score_percent") {
          return csvEscape(sessionScores[record.session_id]);
        }
        return csvEscape(record[field]);
      });
      lines.push(row.join(","));
    });
    return lines.join("\n");
  }

  /** session_id -> score_percent (or null), for stamping onto the per-event export. */
  function sessionScoreLookup(records) {
    var lookup = {};
    summarizeBySession(records).forEach(function (s) {
      lookup[s.session_id] = s.score_percent;
    });
    return lookup;
  }

  /**
   * Converts an array of event records into a pretty-printed JSON string,
   * restricted to the same minimal-export field list and column order as
   * toCSV, so JSON and CSV exports can never silently diverge in what they
   * reveal.
   */
  function toJSON(records) {
    records = Array.isArray(records) ? records : [];
    var sessionScores = sessionScoreLookup(records);
    var minimal = records.map(function (record) {
      var row = {};
      EVENT_EXPORT_COLUMNS.forEach(function (field) {
        if (field === "session_score_percent") {
          row[field] = sessionScores[record.session_id] !== undefined ? sessionScores[record.session_id] : null;
          return;
        }
        row[field] = record[field] !== undefined ? record[field] : null;
      });
      return row;
    });
    return JSON.stringify(minimal, null, 2);
  }

  // Fixed column order for the per-session score export, same allow-list
  // principle as MINIMAL_EXPORT_FIELDS above.
  var SESSION_SUMMARY_FIELDS = [
    "participant_code",
    "session_id",
    "data_mode",
    "answers_submitted",
    "answers_correct",
    "score_percent",
    "activities_completed",
    "audio_failures",
    "total_time_on_task_seconds",
    "session_started_at",
    "last_event_at"
  ];

  /**
   * Per-session score summary: one row per session_id, with the overall
   * score (answers_correct / answers_submitted) and everything else a
   * researcher would want about that session, computed only from events —
   * never from anything the pupil typed as free text.
   */
  function summarizeBySession(records) {
    records = Array.isArray(records) ? records : [];
    var sessions = {};
    records.forEach(function (record) {
      var sid = record.session_id;
      if (!sid) return;
      if (!sessions[sid]) {
        sessions[sid] = {
          participant_code: record.participant_code || "",
          session_id: sid,
          data_mode: record.data_mode || "",
          answers_submitted: 0,
          answers_correct: 0,
          activities_completed: 0,
          audio_failures: 0,
          total_time_on_task_seconds: 0,
          session_started_at: null,
          last_event_at: null
        };
      }
      var entry = sessions[sid];
      if (record.event_type === "answer_submitted") {
        entry.answers_submitted += 1;
        if (record.is_correct === true) entry.answers_correct += 1;
      }
      if (record.event_type === "activity_completed") {
        entry.activities_completed += 1;
      }
      if (record.event_type === "audio_failed") {
        entry.audio_failures += 1;
      }
      if (typeof record.time_on_task_seconds === "number") {
        entry.total_time_on_task_seconds += record.time_on_task_seconds;
      }
      if (record.event_type === "session_started") {
        entry.session_started_at = record.timestamp;
      }
      if (!entry.last_event_at || record.timestamp > entry.last_event_at) {
        entry.last_event_at = record.timestamp;
      }
    });

    return Object.keys(sessions).map(function (sid) {
      var entry = sessions[sid];
      entry.score_percent = entry.answers_submitted > 0
        ? Math.round((entry.answers_correct / entry.answers_submitted) * 1000) / 10
        : null;
      entry.total_time_on_task_seconds = Math.round(entry.total_time_on_task_seconds * 10) / 10;
      return entry;
    });
  }

  function sessionSummaryToCSV(sessions) {
    sessions = Array.isArray(sessions) ? sessions : [];
    var lines = [SESSION_SUMMARY_FIELDS.join(",")];
    sessions.forEach(function (s) {
      var row = SESSION_SUMMARY_FIELDS.map(function (field) {
        return csvEscape(s[field]);
      });
      lines.push(row.join(","));
    });
    return lines.join("\n");
  }

  function sessionSummaryToJSON(sessions) {
    sessions = Array.isArray(sessions) ? sessions : [];
    var minimal = sessions.map(function (s) {
      var row = {};
      SESSION_SUMMARY_FIELDS.forEach(function (field) {
        row[field] = s[field] !== undefined ? s[field] : null;
      });
      return row;
    });
    return JSON.stringify(minimal, null, 2);
  }

  /**
   * Per-participant-code summary for the researcher/teacher view: sessions
   * touched, activities completed, and the most recent activity timestamp.
   */
  function summarizeByParticipant(records) {
    records = Array.isArray(records) ? records : [];
    var summary = {};
    records.forEach(function (record) {
      var code = record.participant_code;
      if (!code) return;
      if (!summary[code]) {
        summary[code] = {
          participantCode: code,
          sessionIds: [],
          activitiesCompleted: 0,
          audioFailures: 0,
          lastEventAt: null
        };
      }
      var entry = summary[code];
      if (record.session_id && entry.sessionIds.indexOf(record.session_id) === -1) {
        entry.sessionIds.push(record.session_id);
      }
      if (record.event_type === "activity_completed") {
        entry.activitiesCompleted += 1;
      }
      if (record.event_type === "audio_failed") {
        entry.audioFailures += 1;
      }
      if (!entry.lastEventAt || record.timestamp > entry.lastEventAt) {
        entry.lastEventAt = record.timestamp;
      }
    });
    return summary;
  }

  /** Vocabulary practice item scoring: a single multiple-choice answer. */
  function scoreVocabularyAnswer(choice) {
    return !!(choice && choice.correct === true);
  }

  /**
   * Listening passage scoring: compares submitted answer indices against
   * each question's correct_index. Returns {correct, total} — never a
   * single collapsed boolean, so partial performance is never lost.
   */
  function scorePassageAnswers(questions, answerIndices) {
    questions = Array.isArray(questions) ? questions : [];
    answerIndices = Array.isArray(answerIndices) ? answerIndices : [];
    var correct = 0;
    questions.forEach(function (q, i) {
      if (q && answerIndices[i] === q.correct_index) correct += 1;
    });
    return { correct: correct, total: questions.length };
  }

  return {
    MINIMAL_EXPORT_FIELDS: MINIMAL_EXPORT_FIELDS,
    EVENT_EXPORT_COLUMNS: EVENT_EXPORT_COLUMNS,
    SESSION_SUMMARY_FIELDS: SESSION_SUMMARY_FIELDS,
    VALID_EVENT_TYPES: VALID_EVENT_TYPES,
    isValidParticipantCode: isValidParticipantCode,
    normalizeParticipantCode: normalizeParticipantCode,
    createEventRecord: createEventRecord,
    toCSV: toCSV,
    toJSON: toJSON,
    summarizeByParticipant: summarizeByParticipant,
    summarizeBySession: summarizeBySession,
    sessionSummaryToCSV: sessionSummaryToCSV,
    sessionSummaryToJSON: sessionSummaryToJSON,
    scoreVocabularyAnswer: scoreVocabularyAnswer,
    scorePassageAnswers: scorePassageAnswers
  };
});
