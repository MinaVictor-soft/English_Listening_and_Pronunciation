# Phase 1 Audit Report — GradMind Project

**Status: Phase 1 of the review requested 2026-12-20. Audit only — nothing else has been rewritten yet.** Per the review's own working method, Phases 2–8 do not start until this report is reviewed and the open decisions below are answered or explicitly deferred.

---

## 1. Inventory of existing materials

### 00_Project_Management/
- `Project_Brief.md` — topic, fixed RQ, scope, objectives, deliverables. Current and authoritative.
- `Decision_Log.md` — chronological record of every decision, 2026-12-19 to 2026-12-20. Current; the single source of truth for "what was decided and why."
- `Assumptions_and_Open_Questions.md` — 14 open questions, 3 working assumptions (A1–A3). Current but **contains the project's most consequential unresolved tension** (see Section 2.1 below).
- `Research_Progress_Checklist.md` — stage-by-stage completion tracker. Current, actively maintained.

### 01_Literature_Review/
- `Search_Protocol.md`, `Screening_Log.md` (+ its blank `_Template.md`), `Reference_Ledger.md` (+ its blank `_Template.md`) — search/verification trail for S1–S6. Current.
- `Literature_Review_Draft.md` — the Chapter 2 draft, 7 sections, 6 sources (S1–S6). Current; explicitly flags its own thin evidence base.
- `Literature_Review_Plan.md` — superseded in practice by `Literature_Review_Draft.md`'s actual execution; kept for the original search plan.
- `Research_Gap_and_Rationale.md`, `Claims_Needing_Stronger_Evidence.md`, `Claim_to_Source_Evidence_Matrix.md` (+ its blank `_Template.md`) — supporting analysis, current.
- `Theoretical_Framework_SLA_Theories.md` — added 2026-12-20, four foundational SLA/learning-science theories (S7–S10), not yet supervisor-reviewed.
- `Sources/README.md` — empty holding folder, no actual source PDFs stored.

### 02_Research_Design/
- `Research_Framework.md` — objectives O1–O5, sub-questions SQ1–SQ7, conceptual framework, Mermaid diagram. Current, authoritative for the project's operational logic.
- `Methodology_Options_and_Recommendation.md` — compares Options A/B/C; recommends A (upgradable to C). Current.
- `Methodology_Chapter_Structure.md` — the Chapter 3 skeleton. Current but contains many `TBC` placeholders by design.
- `School_Fieldwork_Protocol.md` — session-by-session field procedure. Current, not yet executed.
- `Methodology_Decisions_for_Confirmation.md` — not read in detail during this audit pass; appears to consolidate items also tracked in `Assumptions_and_Open_Questions.md` (possible duplication — see Section 2.3).

### 03_Instruments/
- `Vocabulary_Test_PrePost.md`, `Listening_Test_PrePost.md` — draft pre/post tests, placeholder items at **A2/B1 level**, explicitly unpiloted, unvalidated. **Content level conflicts with the app's primary/A1 identity — see Section 2.1.**
- `Learner_Feedback_Questionnaire.md`, `Classroom_Observation_Checklist.md`, `Researcher_Session_Log.md`, `Teacher_Feedback_Form_OPTIONAL.md` — draft instruments, all marked "ALL items for supervisor review."
- `Instrument_to_RQ_Alignment_Table.md` — maps each instrument to objectives/sub-questions; notes teacher-readiness and learner-anxiety as unmeasured constructs.

### 05_Ethics/
- `Ethics_and_Safeguarding_Checklist.md` — the approval/consent gate; unchecked, as expected pre-fieldwork.
- `Consent_Assent_Drafts.md` — parent/guardian sheet, child assent, school-approval letter, optional teacher consent — all drafts, explicitly not approved or distributed.

### 04_Prototype/
- `Product_Requirements_Document.md`, `User_Flows.md`, `Screen_List_and_Content_Model.md`, `Data_Model_and_Privacy.md`, `Acceptance_Criteria.md`, `Technology_Stack_Proposal.md` — the original specification set used to extend the app. Not re-diffed against the shipped app during this audit (that comparison is Phase 5's job, per the review's own plan).
- `README.md` / `README_Setup_and_Run.md` — setup/usage docs, describes 15/15 passing automated tests, the researcher passcode, CSV/JSON export with `session_score_percent`.
- `app/Primary_English_Listening_and_Pronunciation_Pedagogy.html`, `app/research-logic.js`, `app/assets/gradmind-logo.png` — the actual shipped, deployed app.
- `tests/research-logic.test.js` — the automated test suite.
- `Dalil_Al_Tatbiq_Arabic_Guide.docx` — Arabic guide for the committee, built from this spec set.
- **The app's own filename, `Primary_English_Listening_and_Pronunciation_Pedagogy.html`, and its origin (built to serve a teaching practicum at A1/primary level, per `Decision_Log.md`, 2026-12-19) is the strongest single piece of evidence pointing to a primary-level audience.**

### Pilot_and_Implementation_Pack/ (cross-cutting, not a numbered thesis stage)
- `Readiness_Checklist.md`, `Pilot_Protocol.md`, `Pilot_Session_Sheet.md` (+ Word version), `Session_Implementation_Guide.md`, `Attendance_and_Fidelity_Log.md`, `Troubleshooting_Guide.md`, `Unexpected_Difficulties_Log.md`, `Data_Handling_Plan.md`, `ملخص_سريع_للفريق.md` (+ Word version) — operational pack for the pilot/intervention; internally consistent with each other and with `05_Ethics/` and `02_Research_Design/School_Fieldwork_Protocol.md`.

### 06_Raw_Data/, 07_Analysis/ — empty (placeholder `README.md` only). Correct state: no data exists yet.

### 08_Final_Writing/
- `Abstract_Limitations_References_Draft.md` — Abstract (AR/EN), limitations, APA references, sample-size justification. **Contains the explicit "primary-level English language learners" claim discussed in Section 2.1.**
- `مسودة_البحث_الاولية_للفريق.docx` — the compiled team-review draft (cover → abstract → Ch.1–3 → theoretical framework → limitations → references; Ch.4–5 explicit placeholders). Internal-review only, highlighted to show draft-only vs. still-incomplete content.

### Root level
- `GradMind_Claude_Code_Research_Prompt_Pack_v3_School_Experiment(1) (1).md` — appears to be the original comprehensive instruction/spec document used to initialize this entire project structure. Not re-read line-by-line in this audit pass (it predates and likely underlies most of the above); flagged here only so it isn't mistaken for an abandoned stray file — if it still contains instructions not yet executed, that should be checked explicitly before Phase 2, since otherwise this audit could miss something it already specifies.
- `index.html` — GitHub Pages redirect into `04_Prototype/app/`. Deployment artifact, not a research document.

**No duplicate or conflicting *document* was found at the "latest version" level** — each thesis-stage folder has one current file per topic, not several competing drafts. The one real duplication risk is `Methodology_Decisions_for_Confirmation.md` vs. `Assumptions_and_Open_Questions.md`, flagged in Section 2.3 for a Phase 3 merge-or-clarify decision rather than assumed resolved here.

---

## 2. Contradictions and inconsistencies identified

### 2.1 Primary-level vs. secondary/tertiary learner — RESOLVED 2026-12-20

**Student confirmed: the target level band is primary (A1).** `Assumptions_and_Open_Questions.md` and `Decision_Log.md` have been updated accordingly, and the two instrument files whose placeholder items were pitched at A2/B1 (too advanced for A1) have been flagged for re-leveling in the instruments-review phase. The exact grade within primary, the specific school, and the sample size remain open — only the level **band** is now settled. Original audit text, kept below for traceability:
Three places disagree about who the participants actually are:
- The app itself is named and was originally built for **A1/primary-level** pedagogy (`Decision_Log.md`, 2026-12-19).
- The committed **Abstract** (`08_Final_Writing/Abstract_Limitations_References_Draft.md`) already states the study is "among **primary-level** English language learners" — a specific claim, not a placeholder.
- The **working assumption A1** in `Assumptions_and_Open_Questions.md` instead guesses participants are "likely **secondary or tertiary**… not young children."
- The draft **vocabulary/listening test items** use **A2/B1-level** general vocabulary (*enormous, exhausted, reluctant, postpone*) — language pitched well above typical A1/primary difficulty.

This is exactly the kind of silent-assumption-presented-as-fact the review was asked to catch. **No participant grade/level has actually been confirmed by any school or supervisor.** The abstract should not state "primary-level" as if settled; it should read as a placeholder-level claim pending confirmation, consistent with how `Methodology_Chapter_Structure.md` and `Research_Progress_Checklist.md` correctly keep grade/level as `TBC`. This is the first item that needs a decision before Phase 2 literature work proceeds, because it determines which age-banded studies are actually relevant.

### 2.2 Audio source — tracked, not hidden, but still open
`Listening_Test_PrePost.md` assumes recorded/sourced audio (human voice, not yet produced); the shipped app uses browser `speechSynthesis` instead. This is already logged as open question #14 in `Assumptions_and_Open_Questions.md` — not a silent inconsistency, but it is still unresolved and affects both the test instrument and the app audit (Phase 5).

### 2.3 Possible duplicate decision-tracking file
`Methodology_Decisions_for_Confirmation.md` (02_Research_Design) was not read in full during this pass; based on its title it likely overlaps with `Assumptions_and_Open_Questions.md`'s open-questions table. Recommend confirming in Phase 3 whether one should be retired or they serve genuinely distinct purposes (e.g., one methodology-specific, one project-wide).

### 2.4 No other factual contradictions found
Everything else checked (design option choice, S4/S6 source caveats, no-audio/video-recording assumption, content-reuse decision, Kaiser & Ivancheva's caveated status) is stated consistently across every file that references it.

---

## 3. Missing information (consolidated from existing trackers, not newly invented)

Already tracked in `Assumptions_and_Open_Questions.md` and `Research_Progress_Checklist.md`; restated here only for a single consolidated view:
- School, grade/age band, sample size, intervention duration, session count/schedule — all unconfirmed.
- Whether a comparison class exists (determines Option A vs. B).
- Institutional/school ethics process specifics.
- Who owns/hosts participant data long-term.
- Recorded human audio vs. continued `speechSynthesis` use.
- Zhang et al. (2023) full-text findings — bibliographically confirmed only; content not yet read (literature gap, addressed further in Section 4).
- Six named complication themes (distraction, audio quality, anxiety, teacher readiness, time constraints, over-reliance) — no verified source yet for any of them.
- Whether the app's existing content (vocabulary/listening level, culture) has had the cultural/level-appropriateness review that `Readiness_Checklist.md` §6 still lists as outstanding.

---

## 4. Prioritized improvement plan

1. **Resolve the primary vs. secondary/tertiary contradiction (Section 2.1)** before any further literature search, since it determines which age-banded studies to prioritize in Phase 2. This is a decision for the student/supervisor, not something to infer from existing files.
2. **Phase 2 — Literature:** read Zhang et al. (2023) in full; search for additional verified sources specifically on (a) technology-assisted listening instruction, (b) vocabulary acquisition in children/target age band, (c) the six currently-unsupported complication themes; re-evaluate Kaiser & Ivancheva against any stronger alternative found; build the full source-evidence matrix.
3. **Phase 3 — Research design:** reconcile `Methodology_Decisions_for_Confirmation.md` with `Assumptions_and_Open_Questions.md`; tighten objectives/sub-questions against the (resolved) age band.
4. **Phase 4 — Instruments & ethics:** rebuild vocabulary/listening test item banks at the confirmed level once known; add the item-blueprint and validation plan the review calls for.
5. **Phase 5 — Application audit:** verify the shipped app against `Data_Model_and_Privacy.md`/`Acceptance_Criteria.md`, check export integrity, confirm no accidental PII in exports.
6. **Phase 6 — Analysis plan:** paired-samples t-test vs. Wilcoxon decision criteria, template with no invented values.
7. **Phase 7 — Document assembly:** Research_Draft_V2, keeping the existing drafts intact as the review requires.
8. **Phase 8 — Final cross-check.**

---

## 5. Decisions requiring supervisor (or student, where it is the student's own project call) confirmation before Phase 2

1. ~~Participant level: primary, secondary, or tertiary?~~ — **RESOLVED 2026-12-20: primary (A1).**
2. Target school, exact grade within primary, sample size, duration, session schedule (all still TBC).
3. Whether a comparison class is genuinely available (Option A vs. B).
4. Recorded human audio vs. continued browser-synthesized speech.
5. Whether `Methodology_Decisions_for_Confirmation.md` should be merged into `Assumptions_and_Open_Questions.md` or kept separate.
6. Whether the root-level prompt-pack file still contains unexecuted instructions that should be checked before Phase 2 literature work begins.

## Status
Phase 1 complete; item 1 of Section 5 resolved 2026-12-20 (level band = primary/A1). Awaiting direction on the remaining five items before Phase 2 (literature expansion) begins.
