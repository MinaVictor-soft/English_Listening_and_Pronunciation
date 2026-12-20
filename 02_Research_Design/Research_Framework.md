# Research Framework

## 1. Approved research question (verbatim — unchanged)
"In what ways do technology-enhanced learning environments (such as computer-assisted language learning) alleviate or complicate language acquisition problems?"

Topic: Technology-Enhanced Learning Environments. This question and the topic are fixed per the Project Brief and Decision Log; nothing below replaces or rewords them. The framework below operationalizes the question for a feasible school-based intervention — it narrows *what is measured*, not *what is asked*.

**Phase 3 note (2026-12-20):** the target participant level is now confirmed as primary (A1) (see Decision_Log.md). This framework's objectives and sub-questions below were written age-neutrally and need no rewording as a result — none of them assume a secondary/tertiary population. Two downstream consequences of the confirmed level are tracked elsewhere, not here: child-assent procedures apply (Methodology_Decisions_for_Confirmation.md, item 9) and the draft instrument items need re-leveling to A1 difficulty (03_Instruments/Vocabulary_Test_PrePost.md, Listening_Test_PrePost.md).

## 2. Research objectives

| # | Objective |
|---|-----------|
| O1 | Review and synthesize literature on how technology-enhanced/CALL environments have been reported to support and to hinder language acquisition. |
| O2 | Design and deploy a responsive web-based learning environment targeting vocabulary acquisition and listening comprehension as the practical instrument of the study. |
| O3 | Examine how learners engage with, access, and use the web-based environment (implementation factors), and how that use relates to vocabulary and listening outcomes. |
| O4 | Examine learners' own perceptions of the environment (usefulness, difficulty, enjoyment, barriers), separately from measured outcomes. |
| O5 | Identify, from the collected evidence, which aspects of the environment plausibly alleviated language-learning problems and which introduced or exposed complications. |

## 3. Sub-questions (feed into, do not replace, the main RQ)

| # | Sub-question | Relates to |
|---|--------------|------------|
| SQ1 | What does existing literature report about technology-enhanced environments alleviating vocabulary or listening acquisition problems? | O1, "alleviate" |
| SQ2 | What does existing literature report about such environments complicating acquisition (e.g. cognitive load, access barriers, superficial engagement)? | O1, "complicate" |
| SQ3 | To what extent do learners in the intervention engage with the web-based environment's vocabulary and listening activities? | O2, O3 |
| SQ4 | Is there an observable association between learners' use of the environment and their vocabulary/listening performance over the intervention period? | O3 |
| SQ5 | What usability issues or access barriers do learners encounter, and how do these relate to their engagement? | O3, O4 |
| SQ6 | How do learners describe the environment's helpfulness or difficulty, and does this align with or diverge from measured outcomes? | O4 |
| SQ7 | Based on the above, in what specific, evidenced ways did the environment appear to alleviate or complicate vocabulary/listening acquisition for this group? | O5, main RQ |

SQ4 is written as an *association*, not a causal claim — see Section 8.

## 4. Covering both "alleviate" and "complicate"

The framework deliberately keeps both sides of the main RQ live rather than defaulting to a benefits-only design:

- **Alleviation side:** immediate feedback, repeatable listening input, self-paced vocabulary practice, multimodal presentation (audio + text + image), learner autonomy.
- **Complication side:** cognitive/attentional load from the interface, unequal access (device/connectivity/digital literacy), superficial or gamified engagement that does not transfer to retention, novelty effects that fade, teacher/classroom-management burden, assessment validity issues (is the app measuring learning or app-specific skill?).

Both sides must be represented in the literature review (Section 1 objective) and in what the instruments and surveys probe (Section 7), so the final document does not quietly collapse into a one-sided "tech helps" narrative.

## 5. Operational definitions

| Concept | Working definition for this project |
|---|---|
| **Technology-enhanced learning environment (TELE)** | Any instructional setting in which digital tools (here, a responsive web application) mediate presentation of material, learner activity, and/or feedback, supplementing or partially substituting for traditional classroom instruction. |
| **Computer-assisted language learning (CALL)** | The subset of TELE specific to language learning: use of computing technology to present, practice, or assess language skills. The web app in this study is a CALL instance. |
| **Vocabulary acquisition** | The process of learning new lexical items (form, meaning, and use) to the point of recognition and/or productive recall, as evidenced by performance on vocabulary measures (not self-report alone). |
| **Listening comprehension** | The ability to process and extract meaning from spoken language input, as evidenced by performance on listening-response tasks (not self-report alone). |
| **Learner engagement** | The degree and manner of a learner's behavioral participation (time on task, completion rates, activity attempts) and reported affective/cognitive investment in the web app's activities. Treated as an implementation/process variable, not an outcome. |
| **Usability** | The ease with which learners can operate the web app to complete intended tasks (navigation, clarity, responsiveness, error recovery), typically assessed via task success, time-on-task, or usability-survey items. |
| **Barriers to technology use** | Any factor that limits a learner's ability to access or benefit from the environment: device/connectivity access, digital literacy, interface complexity, classroom time/scheduling constraints, or affective barriers (anxiety, disengagement). |

These are working definitions for internal consistency across instruments and the final document; they are not presented as the only valid definitions in the literature and should be cross-checked against cited sources during the literature review (Stage 1).

## 6. Conceptual framework (narrative)

The plausible relationships, as currently understood (to be tested/explored, not assumed true):

1. The **web-based learning environment** (its design, content, and activities) is the input condition.
2. Learners' **access and usability** experience of the environment shapes their **engagement** with it.
3. **Engagement** (and the activities themselves) plausibly relates to **learning outcomes** (vocabulary and listening performance).
4. **Barriers to technology use** can suppress access/usability and therefore engagement, independent of the environment's instructional design quality.
5. **Learner perceptions** (how learners describe the experience) are influenced by the same chain but are measured separately from actual performance outcomes — perception and outcome can diverge and both are of interest (SQ6).
6. The overall pattern across 1–5 is what is interpreted, cautiously, as "alleviating" or "complicating" factors in answer to the main RQ.

### Mermaid diagram (editable)

```mermaid
flowchart LR
    A["Web-based learning environment\n(design, content, activities)"] --> B["Access & Usability"]
    B --> C["Learner Engagement"]
    A --> C
    B -->|barrier| D["Barriers to technology use"]
    D -.->|suppresses| B
    D -.->|suppresses| C
    C --> E["Learning Outcomes\n(vocabulary, listening performance)"]
    A --> F["Learner Perceptions\n(usefulness, difficulty, enjoyment)"]
    C --> F
    E -.->|measured separately from| F
```

This diagram shows plausible associations only. Dotted lines mark relationships that are especially uncertain or likely bidirectional; no arrow should be read as a confirmed causal path.

## 7. Distinguishing outcomes, implementation factors, and perceptions

| Category | Examples | Role in design |
|---|---|---|
| **Learning outcomes** | Vocabulary test scores, listening comprehension task scores, pre/post gain | The dependent measures tied most directly to the main RQ. |
| **Implementation factors (process)** | Engagement/usage data, usability issues, barriers encountered, session attendance | Explain *how* the environment was actually used — needed to interpret outcomes honestly, not to be confused with outcomes themselves. |
| **Learner perceptions** | Self-reported helpfulness, difficulty, enjoyment, perceived learning | Important but subjective; analyzed alongside, not substituted for, measured outcomes. |

Keeping these three categories distinct prevents, for example, high "engagement" or positive "perception" being reported as if it were proof of a vocabulary/listening gain.

## 8. Possible variables and indicators (illustrative, not a final design)

| Type | Candidate variable | Candidate indicator(s) |
|---|---|---|
| Outcome | Vocabulary acquisition | Pre/post vocabulary test score; number of target items recalled/recognized |
| Outcome | Listening comprehension | Pre/post listening task score; comprehension-question accuracy |
| Process/implementation | Engagement | Time on task, number of activities completed, login frequency |
| Process/implementation | Usability | Task completion rate, errors encountered, usability-survey score |
| Process/implementation | Barriers | Reported access issues, device/connectivity problems, observed dropout |
| Perception | Perceived usefulness/difficulty | Likert-survey items, short interview/open-response items |
| Context/moderator (candidate) | Prior proficiency level, prior tech familiarity | Placement/proficiency measure, brief tech-use questionnaire |

No variable here is confirmed as part of a final instrument set; this table exists to make sure nothing important is forgotten once the actual research design (Stage 2 of the checklist) is chosen.

## 9. Scope mismatch — flagged explicitly

The **main RQ is broad**: it asks about language acquisition problems in general, across technology-enhanced environments broadly construed (CALL is given only as one example). The **practical intervention is narrow**: one web app, one or a few classes, vocabulary and listening only, over a limited time window. This is a real, acknowledged scope mismatch:

- The study **cannot** fully answer the main RQ for "language acquisition" in general — only for vocabulary and listening, in one setting, under one implementation.
- Any findings must be framed as a **bounded case/contribution** toward the broader RQ, not a complete answer to it.
- The final document must say this explicitly (e.g., in a limitations section) rather than quietly generalizing from a narrow intervention to the full RQ.

This mismatch was already anticipated when vocabulary/listening was chosen as the operational focus (see Decision Log, 2026-12-19); this section makes the resulting limitation explicit in the framework itself rather than leaving it implicit.

## 10. No causal claims yet

Nothing in this framework assumes or asserts a causal relationship between using the web app and learning gains. Sub-questions are phrased as associations/observations (SQ4) pending the methodology decision (Stage 2 of the Research Progress Checklist, e.g. choice of pre/post design, control group, or otherwise). Causal language should not appear in literature synthesis, objectives, or the final document until a methodology capable of supporting it has been selected and approved.

## 11. Questions requiring supervisor approval

Items 1, 2, 4, and 5 were given a working decision by the student on 2026-12-20, to keep the design simple — all still pending formal supervisor sign-off, not supervisor-approved.

1. **Decided: yes, O1–O5 and SQ1–SQ7 stand as written**, no rewording — they were already age-neutral and needed no change for the confirmed primary/A1 level (see Phase3_Research_Design_Review.md).
2. **Decided: the scope-mismatch framing in Section 9 is sufficient; the main RQ's wording is not revisited** — the student's brief fixes it, and this project treats that as final.
3. Still open — whether the working definitions in Section 5 should be formally aligned with a named framework. (The project has since added `Theoretical_Framework_SLA_Theories.md`, covering Krashen, Cognitive Load Theory, Mayer, and Nation; the supervisor should confirm whether this satisfies the alignment this question asks about.)
4. **Decided: yes, add a short baseline proficiency check**, folded into the pretest itself rather than a separate instrument (see Methodology_Decisions_for_Confirmation.md, item 4).
5. **Decided: keep all three — outcomes, implementation factors, and learner perceptions.** The separate, optional Teacher Feedback Form is dropped from scope (see Methodology_Decisions_for_Confirmation.md, item 5), but the student-facing perception questionnaire stays.
6. Still open — Section 8's variable list has not been revisited this pass.

## Status
This is a framework, not a finalized research design. Methodology (design type, control/comparison, sample, instruments) remains open per the Assumptions & Open Questions Register and must be decided in Stage 2 of the Research Progress Checklist before any instrument is built or data collected.
