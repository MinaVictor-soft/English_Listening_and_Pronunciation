# Data Handling Plan — DRAFT, PENDING APPROVAL

This plan governs every file this pack and the app produce once real
sessions begin. It operationalizes (does not replace)
`../05_Ethics/Ethics_and_Safeguarding_Checklist.md` §3 and §5 (data
minimization, storage and security) and must be confirmed against the
institution's own retention/deletion requirements before use — the
specific retention period below is a placeholder, not a decision.

## No real data before approval

**No file described in this plan may contain real student data until every
item in `Readiness_Checklist.md` is checked.** Before that point, this
folder and `06_Raw_Data/` should contain only templates, test exports made
with throwaway codes (e.g., `P00`), and this plan itself.

## File naming convention

| File type | Naming pattern | Example |
|---|---|---|
| Per-event CSV/JSON export (from the app's researcher portal) | `gradmind-events-YYYY-MM-DD.csv` / `.json` | `gradmind-events-2026-12-19.csv` |
| Per-session score export | `gradmind-session-scores-YYYY-MM-DD.csv` / `.json` | `gradmind-session-scores-2026-12-19.csv` |
| Attendance/fidelity log (if exported from the template to a per-week file) | `attendance-fidelity-week-N.md` (or `.xlsx` if converted) | `attendance-fidelity-week-1.md` |
| Unexpected-difficulties log export | `unexpected-difficulties-week-N.md` | `unexpected-difficulties-week-1.md` |
| Name-to-code mapping (consent-linked — see Access restriction below) | `code-mapping-CONFIDENTIAL.xlsx` (or equivalent), **never** committed to this git repository | kept only in the restricted location described below |

Never include a student's name, initials, or any other identifying detail
in a filename.

## Access restriction

- The **name-to-code mapping** (which real student corresponds to which
  `P01`-style code) is the single most sensitive file in this project. It
  is stored **separately** from every other research file — a different
  folder, ideally a different, access-restricted storage location (e.g.,
  an encrypted file or a restricted institutional drive), accessible only
  to the researcher and, if institutionally required, the school's
  designated contact for consent verification.
- The name-to-code mapping is **never** committed to this project's git
  repository, emailed as a plain attachment, or stored in any
  general-purpose cloud folder without institution-approved encryption.
- All other research files (event exports, session-score exports,
  attendance/fidelity logs, instrument responses) use the participant code
  only and may be stored in this project's normal working folders, but
  still in an access-limited location (not a shared/open drive), per the
  Ethics checklist.

## Backup

- After each session, the day's export(s) are copied to at least one backup
  location separate from the primary device used in the room (e.g., a
  second drive or the researcher's primary machine, not just left on the
  classroom device's `localStorage`).
- `localStorage` on any shared/school-owned device is treated as temporary,
  not a backup — export and copy off that device promptly; a shared device
  may be reset, updated, or used by someone else between sessions.
- Backups follow the same access-restriction rules as the primary files —
  a backup is not an exception to who may access the data.

## De-identification

- Every file leaving a session uses the participant code only — this is
  enforced in the app itself (`MINIMAL_EXPORT_FIELDS` /
  `EVENT_EXPORT_COLUMNS` in `../04_Prototype/app/research-logic.js` is an
  explicit allow-list; no name, device identifier, or free-text field is
  ever included in an export).
- Paper instruments (pre/post tests, feedback forms) are labeled with the
  participant code at the point of administration, not labeled with a name
  and recoded later — recoding after the fact is where accidental
  re-identification risk is highest.
- If a name is ever accidentally recorded (e.g., a student writes their name
  on a paper form out of habit), it is redacted/removed before the file is
  stored or analyzed, and the occurrence is logged in
  `Unexpected_Difficulties_Log.md`.
- Before any aggregate reporting, check that no combination of
  code + rare score + rare device/session detail could indirectly identify
  an individual student in a small sample, per the Ethics checklist §7.

## Retention and deletion — student's working default (2026-12-20), not yet institutionally confirmed

| Item | Working default | Confirmed? |
|---|---|---|
| How long de-identified research data (exports, logs) is retained after the study concludes | **Up to 2 years after the thesis defense, then securely deleted** — this is the student's own reasonable default (Decision_Log.md, 2026-12-20), not a confirmed institutional requirement | No |
| How long the name-to-code mapping is retained | Only as long as needed to honor a withdrawal request, then securely deleted, per Ethics checklist §3 (unchanged) | No |
| Deletion method | Secure deletion, not just moving to a recycle bin, especially for the name-to-code mapping (unchanged) | No |
| Who is responsible for executing deletion at the end of the retention period | **[TBC — researcher, supervisor, or institutional records office]** | No |

The "2 years" figure replaces the earlier open placeholder as this
project's working assumption; it must still be checked against
Tanta University's/the school's actual records-retention policy
before being treated as final.

## Status
No real data exists yet under this plan. This document describes the rules
to follow once data collection begins, not a record that they have been
applied.
