# Analysis Plan (Pre-Specified Draft)

**Status: planned before any data exists. Nothing below has been run on real data — this plan exists so analysis choices are not made up after seeing the results.** Written against the design decided in Phase 3 (Option A, one-group pretest/posttest, no comparison group) and the instruments re-leveled in Phase 5.

## 1. What data this plan covers
| Source | File it comes from |
|---|---|
| Vocabulary pre/post scores (/8) | Vocabulary_Test_PrePost.md, scored by hand or from the app's test module if used |
| Listening pre/post scores (/5 per form) | Listening_Test_PrePost.md |
| Baseline question (prior app/website use: yes/no) | Vocabulary_Test_PrePost.md pretest-only item |
| Engagement/implementation data (session_score_percent, time_on_task_seconds, audio_failures, activities_completed) | App export (research-logic.js `toCSV`/`toJSON`, `summarizeBySession`/`summarizeByParticipant`) |
| Learner feedback (3-point scale + open-ended) | Learner_Feedback_Questionnaire.md (simplified version, decided Phase 6) |
| Attendance / incomplete-case flags | Researcher_Session_Log.md |

## 2. Primary outcome analysis — vocabulary and listening scores

**No causal claim is made at any point** — this reports an observed within-group change associated with the intervention period, not proof the app caused it (Research_Framework.md Section 10; this follows directly from the Option A design's own limitations, Methodology_Options_and_Recommendation.md).

1. **Exclude incomplete cases first** (missed pretest or posttest, or missed >25% of sessions — Methodology_Decisions_for_Confirmation.md item 7). Report how many participants were excluded and why, separately from the main results — never silently dropped.
2. **Descriptive statistics** for the remaining cases: pretest mean/median/range, posttest mean/median/range, and the pre→post difference per participant, for vocabulary and listening separately.
3. **Statistical test — decided only once the real sample size is known, not assumed now**: for a small sample (realistically likely, given this is a single-class graduation project), a paired comparison test such as the Wilcoxon signed-rank test is more defensible than a paired t-test, since it does not assume a normal distribution of difference scores and is more robust with few participants. If the eventual sample is large enough to reasonably check normality, a paired t-test with its own normality check (e.g. Shapiro-Wilk on the difference scores) may be used instead — **this choice is made after the actual N is known, not fixed here.**
4. **Effect size**, reported alongside any test, not instead of it: matched-pairs rank-biserial correlation (if Wilcoxon is used) or Cohen's d for paired samples (if a t-test is used). Effect size is reported with its own caveat that a small-N study's effect-size estimate is imprecise — not presented as a settled quantity.
5. **If the sample is too small for any inferential test to be meaningful** (a realistic possibility this project should not pretend not to anticipate), the analysis is descriptive only: report the raw pre/post numbers and individual-participant change, explicitly stating that no inferential test was run and why, rather than running one anyway for the appearance of rigor.

## 3. Baseline question as an exploratory moderator

The single baseline question ("used an English app/website before?") splits participants into two informal subgroups. Given the small expected sample, this is treated as **descriptive only** — compare the two subgroups' mean pre→post change side by side, state the subgroup sizes plainly, and do **not** run a formal interaction/moderation test unless the sample turns out large enough to make that meaningful (unlikely at this project's scale). This directly answers Research_Framework.md Section 11, item 4, without overstating what a handful of participants per subgroup can support.

## 4. Implementation/engagement data

- Descriptive summary per participant and overall: sessions attended, `activities_completed`, `audio_failures`, `total_time_on_task_seconds`, `session_score_percent` (from the app's own `summarizeBySession`/`summarizeByParticipant` output — Section 1 table above).
- **Exploratory only**: a simple scatterplot or correlation between engagement indicators (e.g. time on task) and vocabulary/listening score change, reported as a descriptive pattern, not a confirmatory test — consistent with SQ4 being phrased as an association, not a causal claim (Research_Framework.md Section 3).
- `audio_failures` and other friction indicators are reported as implementation/complication evidence (SQ2, SQ5) regardless of whether outcomes improved — a smooth-looking outcome does not erase a high friction count, and vice versa (Research_Framework.md Section 6's point about not collapsing these categories).

## 5. Learner feedback questionnaire

- **Closed items (3-point scale, decided Phase 6)**: simple frequency counts per item (how many 🙁/😐/🙂), not a mean score — a 3-point scale with faces is ordinal and informal enough that reporting "X of Y students said yes" is more honest than computing an average.
- **Open-ended items**: basic thematic grouping (e.g. group similar free-text answers about "what was hard" into a small number of descriptive categories), reported with illustrative (anonymized, participant-code-only) quotes, not statistically analyzed.
- Feedback is explicitly **triangulated against, not substituted for**, the measured outcome scores (Learner_Feedback_Questionnaire.md, "What this questionnaire does NOT assume") — a student reporting the app was "easy" is not reported as evidence of a vocabulary gain.

## 6. Reporting rules (apply to every result above)
- No individual student is identifiable in any write-up, even indirectly via a unique combination of score + rare device/session detail (Ethics_and_Safeguarding_Checklist.md Section 7).
- Every number is reported with its actual N; no result is described as significant or large without the sample size stated alongside it in the same sentence.
- If a planned analysis turns out not to be possible (too few participants, a missing data field), the final document says so explicitly rather than omitting the section silently.

## 7. Software — not yet decided
Given this project's scale, a spreadsheet (the app's own CSV export, opened in Excel/Google Sheets) may be entirely sufficient for Sections 2–5 above. A statistical package (R, Python/pandas+scipy, jamovi) would only be needed if an inferential test (Section 2, item 3) is actually run. This decision is deferred to when real data exists, not fixed now.

## 8. Decisions for supervisor confirmation (new, from this phase)
1. Is the planned use of a Wilcoxon signed-rank test (over a paired t-test) as the likely primary test, pending actual sample size, acceptable?
2. Is descriptive-only reporting an acceptable fallback if the final sample is too small for any inferential test, rather than requiring a test to be run regardless?
3. Is treating the baseline-question subgroup comparison and the engagement/outcome correlation as exploratory-only (no formal significance test) acceptable, given the expected small sample?

## Status
Phase 6 only. No data has been collected or analyzed. This plan may need revision once the real sample size and any missing-data pattern are known — that revision is expected and should be documented, not treated as a violation of "the plan."
