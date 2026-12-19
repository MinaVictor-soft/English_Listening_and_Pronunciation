# GradMind – Claude Code Research & Web Application Prompt Pack
## Version 3 – School-Based Experiment (Primary Route)

This pack is for a graduation research project in English Language Education.

**Approved topic:** Technology-Enhanced Learning Environments

**Research question:** In what ways do technology-enhanced learning environments (such as computer-assisted language learning) alleviate or complicate language acquisition problems?

**Proposed practical focus:** Vocabulary acquisition and listening comprehension. Keep the approved topic and research question unchanged. Treat these two skills as the bounded focus of the practical intervention, not as a replacement for the approved topic.

**Primary plan:** Conduct a real school-based experiment using a small responsive web application as the technology-enhanced learning environment. The web application is the tool used during the school experiment; it is not a separate unrelated deliverable.

**Important unknowns:** School, grade/age, participant count, sample size, intervention duration, number of sessions, school access, permissions, and supervisor requirements have not yet been confirmed. Do not invent or prematurely fix them.

---

## How to use this pack

1. Open the project folder in Claude Code.
2. Save this file in the project root.
3. Run **Prompt 01 only**.
4. Review the output and correct assumptions before running Prompt 02.
5. Run prompts in order. Do not ask Claude to generate the entire research project in one response.
6. Keep a human approval checkpoint before methodology, instruments, school data collection, and final claims.

Use the department's required format if it differs from APA 7. APA 7 is only the working default.

## Non-negotiable academic and ethical rules

- Never invent references, authors, titles, DOI numbers, publication details, quotations, study findings, participant data, scores, or results.
- Never claim that a source was searched or verified unless it was actually accessed.
- Verify sources using the publisher page, DOI resolver, Crossref, ERIC, or another credible scholarly record whenever possible.
- Keep a reference ledger with full bibliographic details, DOI/URL, verification status, and the claims each source supports.
- Distinguish clearly between established evidence, the project's proposed design, and assumptions awaiting supervisor/school confirmation.
- The research must examine both benefits and complications/barriers of technology-enhanced learning, not assume the intervention will be successful.
- If participants are minors, obtain the required institutional/school approval and parent/guardian consent and child assent as applicable. Follow the supervisor's and school's rules.
- Protect student privacy. Use anonymous codes where approved, collect only necessary data, restrict access, and do not publish identifiable student information.
- Use age-appropriate content and accessible activities.
- Do not fabricate or simulate real school results. If no dataset exists, create only blank templates or clearly labelled synthetic examples for testing the analysis workflow.
- A prototype demonstration or usability review alone does not prove improved language acquisition.
- If school access or approval becomes impossible, pause and ask the supervisor whether a literature-based alternative is acceptable. Do not silently change the study design.

---

# Prompt 01 – Research Architect and Project Setup

You are acting as an academic research assistant and project architect for GradMind. Set up a clear, academically responsible project workspace for an English Language Education graduation research project.

Approved topic: **Technology-Enhanced Learning Environments**

Approved research question: **In what ways do technology-enhanced learning environments (such as computer-assisted language learning) alleviate or complicate language acquisition problems?**

The intended project has three connected parts:
1. Academic research and literature review.
2. A school-based practical experiment in which students use a responsive web application as the technology-enhanced learning environment. The practical focus is vocabulary acquisition and listening comprehension.
3. Analysis of genuine collected data and completion of the final research document.

Tasks:
- Create a concise project brief explaining the topic, research question, objectives, scope, deliverables, and current unknowns.
- Propose a sensible folder/file structure for research, sources, instruments, prototype, ethics, raw data, analysis, and final writing.
- Create a project decision log and an assumptions/open-questions register.
- Create a reference ledger template and claim-to-source evidence matrix template.
- Create a research progress checklist covering all stages.
- Keep the original approved topic and research question unchanged. Explain that vocabulary and listening are the operational focus for the practical intervention.
- Record that the school-based experiment is the primary plan, while school access, approvals, grade, participant count, sample size, duration, and session schedule remain unconfirmed.
- Identify decisions that require supervisor approval.

Do not write the full research paper yet. Do not invent sources or participant details. Finish by showing the files created, key decisions still open, and the exact recommended next step.

---

# Prompt 02 – Research Questions, Scope, and Conceptual Framework

Using the approved project brief, develop a coherent research framework.

Tasks:
- Preserve the approved main research question exactly.
- Propose a small set of aligned research objectives and sub-questions.
- Ensure the framework covers both ways technology may alleviate language-learning problems and ways it may complicate learning.
- Define the practical focus on vocabulary acquisition and listening comprehension, and justify why these skills are suitable for a manageable school intervention.
- Define key concepts such as technology-enhanced learning environments, computer-assisted language learning, vocabulary acquisition, listening comprehension, learner engagement, usability, and barriers to technology use.
- Suggest a conceptual framework showing plausible relationships between the web-based learning environment, learning activities, learner engagement/access/usability, and learning outcomes.
- Distinguish learning outcomes from implementation factors and learner perceptions.
- Identify possible variables and indicators without assuming the final research design.
- Flag any scope mismatch between the broad approved question and the narrower practical intervention.

Deliver:
- Research framework document.
- Draft objectives and sub-questions.
- Operational definitions.
- Conceptual framework description (and a simple editable Mermaid diagram if useful).
- Questions requiring supervisor approval.

Do not claim causal effects before the methodology is selected. Do not change the approved title or main research question.

---

# Prompt 03 – Transparent Literature Search Plan

Develop a reproducible literature-search strategy for this topic.

Tasks:
- Identify relevant scholarly databases and trusted discovery sources, such as ERIC, Google Scholar, Crossref, DOAJ, and publisher platforms. Do not claim to have accessed any source unless you actually did.
- Create search strings and keyword combinations covering technology-enhanced language learning, CALL, vocabulary learning, listening comprehension, primary/secondary school learners as appropriate (but do not assume the grade), benefits, limitations, barriers, digital access, learner engagement, and usability.
- Define inclusion and exclusion criteria suitable for a graduation research project.
- Prioritize peer-reviewed studies, systematic reviews, meta-analyses, and authoritative academic books/reports where relevant.
- Suggest a practical date range, but explain why older foundational sources may still be included.
- Create a literature screening log with fields for title, author/year, source, population/context, method, skills, key findings, limitations, relevance, DOI/URL, and verification status.
- Explain how to avoid relying on abstracts alone when full text is available.
- Identify gaps where evidence is mixed or context-dependent.

Deliver a search protocol and blank screening log. Do not fabricate search counts or claim that a systematic review was completed if it was not.

---

# Prompt 04 – Source Verification and Evidence Extraction

Work only with sources that are actually available to you or supplied in the project.

For each candidate source:
- Verify title, authors, year, journal/publisher, volume/issue/pages where applicable, and DOI or stable URL.
- Prefer the publisher's page, DOI resolver, Crossref, ERIC, or another authoritative record for verification.
- Mark each item as verified, partially verified, or unverified, and explain what remains uncertain.
- Extract the research context, participants, design, intervention, measures, findings, limitations, and relevance to this project.
- Separate the authors' actual findings from your interpretation.
- Record whether the source relates to vocabulary, listening, broader language learning, technology barriers, or learner experience.
- Capture useful page numbers for quotations or precise claims when the full text is available.
- Never fill missing bibliographic details by guessing.

Update the reference ledger and evidence matrix. Flag weak, irrelevant, duplicate, or unverifiable sources for review. Do not cite unverified sources as established facts in the final paper.

---

# Prompt 05 – Critical Literature Review and Research Gap

Using only verified sources in the reference ledger, draft a critical literature review plan and then a structured literature review.

Requirements:
- Organize by themes, not one paragraph per article.
- Cover how technology-enhanced environments may support vocabulary learning and listening comprehension.
- Cover possible complications: distraction, unequal device/internet access, usability problems, audio quality, learner anxiety, teacher readiness, time constraints, and over-reliance on technology where supported by evidence.
- Compare study contexts, age groups, interventions, methods, and findings.
- Discuss conflicting findings and limitations rather than presenting technology as universally effective.
- Identify what is not yet established and how the proposed school intervention can contribute within its limited scope.
- Support every substantive factual claim with a verified source from the ledger.
- Use APA 7 in-text citations and references unless the department specifies another style.
- Do not overstate the novelty or claim that no previous research exists without evidence.

Deliver:
- Thematic literature review draft.
- Research gap and rationale.
- Updated claim-to-source matrix.
- List of claims that still need stronger evidence.

---

# Prompt 06 – School-Based Methodology and Ethics Plan

The primary intended route is a real school-based experiment using the web application. Develop a feasible methodology, but leave unknown logistics open until confirmed.

Tasks:
- Compare feasible designs, such as a one-group pre-test/post-test intervention or a quasi-experimental design if a suitable comparison group is genuinely available. Explain strengths and limitations of each.
- Recommend the most defensible manageable design based on the information currently known. Do not assume a comparison group exists.
- Keep school name, grade/age, sample size, participant count, duration, number of sessions, and schedule as **TBC** until the supervisor and school confirm them.
- Explain how the web application will be used during the intervention.
- Define the learning outcomes and how vocabulary and listening will be measured.
- Consider baseline assessment, intervention activities, post-assessment, learner feedback, and observation of implementation challenges.
- Explain how the study can investigate both potential benefits and complications.
- Address threats to validity, such as practice effects, attendance, prior ability, device differences, teacher support, and small sample size.
- Create an ethical and safeguarding checklist. If children/minors participate, specify that required school/institutional approval, parent/guardian consent, and child assent must be obtained as applicable before data collection.
- Minimize personal data and propose anonymous participant codes.
- Prepare a fieldwork procedure that a teacher/researcher can follow consistently.
- Include a contingency plan only if school access or approval fails: stop and seek supervisor approval for a literature-based alternative. Do not present that alternative as equivalent empirical evidence.

Deliver:
- Methodology options and recommendation.
- Draft methodology chapter structure.
- School fieldwork protocol.
- Ethics and permissions checklist.
- List of decisions for supervisor/school confirmation.

Do not begin collecting data or claim approval has been granted.

---

# Prompt 07 – Research Instruments

Design draft research instruments that align with the approved research question, selected skills, and methodology.

Potential instruments:
- Vocabulary pre-test and post-test.
- Listening comprehension pre-test and post-test.
- Learner feedback questionnaire using age-appropriate wording.
- Classroom observation checklist for engagement, usability, access, distraction, audio/device issues, and teacher support.
- Researcher session log.
- Optional teacher feedback form if approved and relevant.

Requirements:
- Ensure each instrument measures a clearly stated construct.
- Align test difficulty, instructions, content, and scoring across pre/post versions while avoiding simply repeating identical questions if that would create a practice effect.
- Provide answer keys, scoring rubrics, and administration instructions.
- Keep language appropriate to the participants' eventual grade and proficiency; leave exact wording adjustable until the grade is known.
- Avoid leading questions that assume students liked or benefited from technology.
- Include neutral questions about difficulties and barriers.
- Explain how instrument quality, content validity, and a small pilot review could be considered.
- Do not claim an instrument is validated unless there is evidence.
- Add consent/assent materials only as drafts for supervisor/school review.

Deliver editable instrument drafts and an instrument-to-research-question alignment table. Mark all items requiring supervisor/teacher review.

---

# Prompt 08 – Web Application Product Specification and UX

Specify the web application that will be used as the intervention tool in the school experiment.

The application is part of the research methodology, not a separate unrelated product.

Core learning scope:
1. Vocabulary acquisition.
2. Listening comprehension.

Propose a simple, reliable, responsive web app that can run in a school computer lab, laptop, tablet, or mobile browser without requiring native installation.

Core modules:
- Vocabulary activities using words, images, audio pronunciation, and practice questions.
- Listening activities using short audio passages and comprehension questions.
- Clear feedback or hints appropriate to the learning activity.
- A simple progress/score view.
- A session or participant code that avoids collecting names or sensitive personal information, subject to school approval.
- A researcher/teacher view for reviewing activity completion and exporting the minimum necessary study data, if appropriate and approved.

Research requirements:
- Keep content and difficulty configurable once grade and learner level are confirmed.
- Ensure the same intervention content and process can be delivered consistently.
- Record only necessary events and scores.
- Avoid collecting unnecessary personal data, location, contact details, or identifiable profiles.
- Consider offline/low-connectivity constraints and audio playback reliability.
- Include accessible controls, readable typography, clear navigation, and age-appropriate design.
- Include potential barriers in the evaluation plan; do not design the app in a way that hides all friction from the research.
- Do not add unnecessary AI features. AI is not required for this prototype.

Deliver:
- Product requirements document.
- User flows.
- Screen list and content model.
- Data model and privacy considerations.
- Acceptance criteria.
- Proposed technology stack only after reviewing project constraints.

Do not start implementation until the specification is reviewed.

---

# Prompt 09 – Build and Test the Web Prototype

Implement the approved web application specification in the current project.

Before coding:
- Inspect the existing repository and summarize its current structure and stack.
- Reuse existing conventions and avoid replacing working code without a reason.
- Identify any missing decisions that block implementation. Ask only essential questions.

Implementation goals:
- Build the vocabulary and listening learning activities.
- Make the experience responsive for school computers, laptops, tablets, and phones.
- Provide clear instructions, feedback, scoring, and a simple progress view.
- Support anonymous participant/session codes if approved in the design.
- Implement minimal, privacy-conscious data capture and a safe export process if required.
- Keep learning content separate from application logic so it can be adjusted for the selected grade.
- Include loading, empty, error, and audio-unavailable states.
- Do not add AI features or unnecessary complexity.

Quality:
- Add appropriate unit/integration tests.
- Test scoring and data recording.
- Test responsive layouts and keyboard/accessibility basics.
- Test audio playback and failure handling.
- Document setup, configuration, deployment, and how a teacher/researcher runs a session.
- Use sample data only for development and label it clearly as test data.
- Never mix test data with real research data.

At the end, report what was implemented, tests run and their results, known limitations, and steps needed before school use. Do not claim the app is field-ready until it has been reviewed and tested in the intended environment.

---

# Prompt 10 – Pilot Preparation and School Fieldwork Readiness

Prepare the project for a controlled pilot and the eventual school intervention.

Tasks:
- Create a readiness checklist covering supervisor approval, school permission, participant eligibility, parent/guardian consent and child assent where applicable, instruments, lesson content, devices, internet/offline plan, audio equipment, room setup, and researcher/teacher roles.
- Create a pilot protocol to check clarity, timing, technical reliability, content suitability, and instrument instructions. A pilot is not automatically part of the final dataset; explain how pilot data will be treated and confirm this with the supervisor.
- Create a session-by-session implementation guide with placeholders for duration and number of sessions until confirmed.
- Prepare attendance and implementation-fidelity logs using anonymous codes.
- Prepare a troubleshooting guide for device, browser, audio, connectivity, and login/session-code problems.
- Prepare a neutral process for recording unexpected difficulties without pressuring students.
- Create a data-handling plan: file naming, access restriction, backup, de-identification, and retention/deletion according to institutional requirements.
- Confirm that no real student data should be collected before required approvals are in place.

Deliver a school-ready pack of checklists, draft scripts, logs, and session procedures. Clearly label all documents as drafts pending approval where appropriate.

---

# Prompt 11 – Analyze Real Data and Draft Results

Use this prompt only after the school experiment has been conducted and a genuine dataset has been supplied.

First inspect the dataset and report:
- Which files and variables are present.
- Whether participant codes are anonymous.
- Missing values, duplicates, inconsistent entries, and data-quality concerns.
- Whether the dataset matches the approved methodology and instruments.

Then:
- Clean data transparently without silently changing original values.
- Preserve an untouched copy of the raw data.
- Calculate appropriate descriptive statistics.
- Compare pre-test and post-test scores using methods suitable for the sample and design.
- If inferential tests are appropriate, explain assumptions and limitations. Do not force statistical significance testing on an unsuitable or very small dataset.
- Analyze learner feedback and observation notes thematically where available.
- Examine both learning outcomes and implementation challenges.
- Report effect sizes or confidence intervals only when appropriate and correctly calculated.
- Use tables/figures that accurately represent the supplied data.
- Distinguish statistical results, practical interpretation, and limitations.
- Never invent missing values, participant responses, scores, or positive outcomes.

If no real dataset has been supplied:
- Do not write a Results section as if the experiment happened.
- Create only a blank analysis template and explain what data will be needed.
- Synthetic data may be used solely to test code or demonstrate a workflow, and must be clearly labelled synthetic and excluded from the research findings.

Deliver a reproducible analysis script/notebook if suitable, an analysis log, tables/figures, and a cautious Results draft based only on genuine data.

---

# Prompt 12 – Final Research Document Assembly and Academic Audit

Assemble the final research document using the approved project decisions, verified literature, approved methodology, instruments, and genuine results if available.

Possible structure (adapt to the department's requirements):
1. Title page.
2. Abstract (write only when the study and findings are complete).
3. Introduction and background.
4. Statement of the problem.
5. Research question, objectives, and significance.
6. Literature review and theoretical/conceptual framework.
7. Methodology.
8. Description of the web-based learning environment and intervention.
9. Results (only if genuine data has been collected and analyzed).
10. Discussion.
11. Limitations.
12. Conclusion and recommendations.
13. References.
14. Appendices: instruments, consent/assent documents as approved, lesson materials, screenshots, and other relevant supporting documents.

Academic audit:
- Check alignment between title, research question, objectives, methodology, instruments, analysis, and conclusions.
- Verify every in-text citation against the reference list and the reference ledger.
- Flag any source that is unverified or incomplete.
- Check APA 7 formatting unless another department style is required.
- Check that claims do not exceed the evidence.
- Check that benefits and complications/barriers are both discussed.
- Ensure no fabricated data, references, permissions, or results appear.
- Ensure the school, grade, sample, duration, and procedures match the actually approved and conducted study.
- Ensure limitations and deviations from the original plan are reported honestly.
- If the school experiment did not take place, do not imply that it did. Only use a literature-based alternative if the supervisor explicitly approves it, and clearly label the project design accordingly.

Deliver:
- Final editable research document.
- Final reference list.
- Appendices.
- Academic integrity and consistency audit report.
- A short list of unresolved items requiring student/supervisor action.

Do not create a graduation presentation; it is not part of the requested deliverables.

---

## Recommended execution order

Run prompts in this order, one at a time:

01 Research Architect and Project Setup  
02 Research Questions, Scope, and Conceptual Framework  
03 Transparent Literature Search Plan  
04 Source Verification and Evidence Extraction  
05 Critical Literature Review and Research Gap  
06 School-Based Methodology and Ethics Plan  
07 Research Instruments  
08 Web Application Product Specification and UX  
09 Build and Test the Web Prototype  
10 Pilot Preparation and School Fieldwork Readiness  
11 Analyze Real Data and Draft Results  
12 Final Research Document Assembly and Academic Audit

**Start now with Prompt 01 only.** Do not proceed to Prompt 02 until the project setup has been reviewed and approved.
