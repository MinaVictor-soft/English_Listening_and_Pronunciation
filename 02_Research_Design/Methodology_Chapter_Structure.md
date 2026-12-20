# Draft Methodology Chapter Structure

A skeleton for the eventual methodology chapter. Sections marked **TBC** cannot be written until the supervisor/school confirm the relevant logistics (Assumptions_and_Open_Questions.md). Nothing here claims data has been collected or that approval has been granted.

## 3.1 Research design
- States the decided design (Option A, one-group pretest/posttest only — the Option C mid-point-measure upgrade was dropped 2026-12-20 to keep the design simple) and why Option B is not assumed — references Methodology_Options_and_Recommendation.md.
- Explicit statement: this is a bounded, exploratory, non-causal design, consistent with Research_Framework.md Section 10 and the scope-mismatch already flagged in Section 9.

## 3.2 Context and participants — **TBC**
- School name/type, grade/age, participant count, sample size, duration, number of sessions, and schedule — all to be filled in only once confirmed (Assumptions_and_Open_Questions.md items 2–6). Until then this section stays a placeholder with the word "TBC" against each field, not an assumed number.

## 3.3 The web-based learning environment (the intervention)
- Description of the application and how it is used during the intervention (see Section 4 below and School_Fieldwork_Protocol.md for the session-by-session procedure).
- Activity types mapped to the two measured skills: vocabulary (e.g., recognition/recall tasks, possibly spaced repetition or contextualized practice) and listening (e.g., short audio clips with comprehension tasks), exact task design **TBC** pending Instruments stage (03_Instruments).

## 3.4 Measures and instruments
- Vocabulary measure(s): see Section 5.
- Listening measure(s): see Section 5.
- Process/implementation measures: usage logs, usability survey, teacher observation log.
- Perception measures: learner feedback survey/short interview items.
- All instrument specifics (item counts, exact wording, scoring) are **TBC**, to be developed in 03_Instruments and piloted before use.

## 3.5 Procedure
- Baseline assessment → intervention period → post-assessment → learner feedback collection → implementation-challenge observation, in that order (see Section 6 and School_Fieldwork_Protocol.md for the detailed sequence).

## 3.6 Data analysis plan (outline only, not run)
- Descriptive statistics for pre/post vocabulary and listening scores; cautious inferential comparison (e.g., paired-samples test) **only if the final sample size and design support it** — small-sample limitations stated upfront, not discovered after the fact.
- Qualitative/thematic treatment of learner feedback and teacher-reported implementation challenges, to surface both potential benefits and complications (Section 7).
- No analysis has been run; this is a plan only.

## 3.7 Validity and limitations
- Threats to validity addressed explicitly: practice effects, attendance, prior ability, device differences, teacher support variability, small sample size (see Section 8).
- Scope-mismatch restated: findings will speak only to vocabulary/listening in this specific setting, not to "language acquisition problems" broadly (Research_Framework.md Section 9).

## 3.8 Ethics and data management
- Reference to Ethics_and_Safeguarding_Checklist.md and the anonymous-coding approach (Section 9).

## 3.9 Contingency
- Reference to the contingency plan (Section 10) if school access/approval does not materialize.

---

## 4. How the web application will be used during the intervention
- Students access the responsive web app during designated class sessions (number/frequency **TBC**), working through vocabulary and listening activities tied to the course content level (exact content **TBC**, pending instrument design and the confirmed grade/level).
- The teacher (or researcher, depending on what the school permits) introduces each session, supervises device use, and is available to help with technical issues — this role is documented step-by-step in School_Fieldwork_Protocol.md.
- Usage is logged automatically by the app (time on task, activities completed, errors/retries) to supply the process/implementation data described in Research_Framework.md Section 7–8, without requiring extra paperwork from students during sessions.

## 5. Defining and measuring the outcomes
| Outcome | Definition (from Research_Framework.md Section 5) | How it will be measured (design-level, not yet the final instrument) |
|---|---|---|
| Vocabulary acquisition | Recognition and/or recall of target lexical items (form, meaning, use) | A pre/post vocabulary test covering the same or equivalent (counterbalanced) target-word set used in the app's activities; format (multiple-choice, matching, translation, gap-fill) **TBC** at the Instruments stage |
| Listening comprehension | Ability to process and extract meaning from spoken input | A pre/post listening task: short audio passage(s) at an appropriate level, followed by comprehension questions; exact passage source/length/question format **TBC** |
| Process/implementation (not an outcome) | Engagement, usability, barriers encountered | App usage logs; a short usability/barriers questionnaire after the intervention; teacher observation notes during sessions |
| Learner perceptions (not an outcome) | Self-reported usefulness, difficulty, enjoyment | A short learner feedback survey/interview after the intervention, analyzed separately from test-score outcomes (Research_Framework.md Section 7) |

Vocabulary and listening measures should ideally use **different but equivalent forms** at pre- and post-test (not the identical test twice) to reduce the practice-effect threat in Section 8 — exact equivalence approach **TBC** at the Instruments stage.

## 6. Procedure sequence
1. **Baseline assessment** — vocabulary + listening pretest, administered before any app use; also where a basic prior-proficiency/background measure would be collected if the supervisor wants one (open question, Research_Framework.md Section 11, item 4).
2. **Intervention activities** — students use the web app across the confirmed number of sessions; usage logged automatically; teacher/researcher follows School_Fieldwork_Protocol.md each session.
3. **Post-assessment** — vocabulary + listening posttest (equivalent form to the pretest), administered at the end of the intervention period.
4. **Learner feedback** — short survey/interview on usability, perceived helpfulness/difficulty, and enjoyment, collected after the post-assessment so it does not influence test performance.
5. **Observation of implementation challenges** — teacher/researcher notes (device issues, connectivity, time pressure, disengagement, confusion) recorded throughout, not only at the end, so they are not lost to recall bias.
6. *(If feasible and confirmed)* a **delayed follow-up measure**, matching the fade/reversal pattern discussed in the literature review (S6), to see whether any post-test gain persists — timing **TBC**.

## 7. Investigating both benefits and complications
- **Benefits side:** pre→post gains in vocabulary/listening scores; positive engagement/usage patterns; positive learner-feedback themes.
- **Complications side:** any flat or negative pre→post change; usability problems or device/access barriers logged or reported; negative or mixed learner-feedback themes; teacher-reported implementation difficulties (time pressure, technical issues, need for extra support).
- Both sides are collected through the *same* instruments and procedure (Sections 5–6) rather than through a design that only looks for benefits — consistent with Research_Framework.md Section 4 (covering both "alleviate" and "complicate").
- The final document must report both sides even if one is more prominent than the other in the actual data, consistent with the literature review's refusal to present technology as universally effective (Literature_Review_Draft.md Section 7).

## 8. Threats to validity and how each will be addressed (plan-level, not yet executed)
| Threat | Risk | Planned mitigation (subject to final design confirmation) |
|---|---|---|
| Practice effects | Scoring higher on the posttest simply from having taken a similar test before | Use equivalent, not identical, pre/post forms where feasible; report this as a limitation regardless |
| Attendance/attrition | Missing sessions or missing pre/post data reduces usable sample and may bias who completes the study | Track attendance per session; report completion rates transparently; do not silently drop incomplete cases without noting it |
| Prior ability | Pre-existing differences in language proficiency could explain post-test performance regardless of the app | Collect baseline score itself as a covariate/control reference point; avoid claiming uniform starting ability |
| Device differences | Students using different devices (phone/tablet/desktop/shared school device) may have unequal access/experience | Log device type where feasible; report any observed device-related usability issues as part of the complications analysis, not hidden |
| Teacher support | Variation in how much a teacher scaffolds or assists could affect outcomes independent of the app itself | Document teacher involvement per session in the observation log; treat teacher support as an implementation factor, not ignore it |
| Small sample size | A single class (or two) limits statistical power and generalizability | State this limitation upfront in the chapter plan (Section 3.6–3.7), favor descriptive over strong inferential claims, and avoid overgeneralizing findings beyond this bounded case (Research_Framework.md Section 9) |

## 9. Ethics and anonymous coding (summary — full checklist in Ethics_and_Safeguarding_Checklist.md)
- No data collection begins before required institutional/school approval, parental/guardian consent, and (if applicable) child assent are obtained.
- Personal data is minimized: participants are assigned an anonymous participant code (e.g., `P01`, `P02`, …) at the point of consent; no names, photos, or other directly identifying data are stored with test scores, logs, or feedback.
- Full checklist: Ethics_and_Safeguarding_Checklist.md.

## 10. Contingency plan
**If school access or ethics/institutional approval does not materialize:** stop. Do not substitute an unapproved school, an informal arrangement, or self-collected data from unapproved participants. Return to the supervisor and request approval for a **literature-based alternative** (e.g., an expanded, more exhaustive literature synthesis in place of primary data collection). If adopted, that alternative must be explicitly presented in the final document as a **different kind of contribution** — a synthesis of existing evidence — and must **never be presented as equivalent to empirical data from this project's own intervention**. This contingency is not a fallback to be used instead of effort; it only activates on an actual access/approval failure which has not occurred and is not assumed.
