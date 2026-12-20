# Literature Review (Draft V2) — Technology-Enhanced Learning Environments

**Status: quality-improvement pass over `Literature_Review_Draft.md`, 2026-12-20.** This is a revision, not a rewrite from scratch: the underlying findings and sources are unchanged (no new search was run for this pass — see `Literature_Evidence_Matrix.md` and `Reference_Ledger.md` for the full source list, now S1–S6 and S11–S18). What changed here is (a) every finding now carries an explicit verification-tier note so abstract-level evidence is never read as a full-study review (see `Literature_Review_Quality_Audit.md` for the full audit), (b) a dedicated section ties the literature explicitly to the approved research question, (c) the study comparisons argue similarities/differences/implications instead of listing results side by side, and (d) the research gap section is restructured around what is established, what is uncertain, and what this specific study can realistically add. The original `Literature_Review_Draft.md` is preserved unchanged.

The target participant level is confirmed as primary (A1) (Decision_Log.md, 2026-12-20); every source below is flagged for whether its population matches that level.

---

## 0. Connection to the research question

This review exists to inform one fixed question: **"In what ways do technology-enhanced learning environments (such as computer-assisted language learning) alleviate or complicate language acquisition problems?"** — narrowed, for this project's practical intervention, to vocabulary acquisition and listening comprehension among primary-level EFL learners.

Framed against that question, the sources below split cleanly into two columns, which Section 5 and the comparison in Section 6 keep deliberately separate rather than blending into one "technology is good/bad" conclusion:

- **Alleviation evidence** (technology helping): S1 (vocabulary, pooled, K–12 smaller effect than college), S11/S17/S18 (vocabulary, primary-level, three different technologies — flashcards, AI tools, AR), S2 (listening, abstract-level, mixed populations), S15 (anxiety reduced under CALL/MALL vs. face-to-face).
- **Complication evidence** (technology hindering or constraining): S3/S4 (access/digital-divide, conceptual and caveated), S13 (cognitive load specific to listening), S12 (gamification's role, not clearly positive or negative), S16 (teacher readiness, population-matched but low verification tier).

**No source answers the question for this project's exact combination** (primary-level, Egyptian/Arab EFL context, vocabulary *and* listening, web-app delivery) — this is the gap Section 7 addresses directly, not a weakness to paper over.

## 1. Technology-assisted vocabulary learning: effectiveness and moderators

A meta-analysis pooling 34 studies and 2,511 participants reports a moderate overall benefit of technology-assisted L2 vocabulary learning, *d* = 0.64 (Yu & Trainin, 2022 — *abstract-only, verified directly from the publisher page*). Read against this project's research question, this is alleviation evidence at the broadest possible grain: it says technology helps vocabulary learning *in general*, not that it will help *this* population.

The same source immediately complicates that general claim through its own moderator analysis: incidental learning outperformed intentional/explicit instruction, mobile outperformed computer-assisted, and — most relevant here — **college learners gained more than K–12 learners**. Taken at face value, this moderator is a caution against this project's school-based design, not an endorsement of it. (The exact sub-statistics behind this moderator — standard errors, confidence intervals, Table 3's breakdown — were not independently confirmed; only the abstract's directional claim is used.)

Three sources now directly contradict that caution with primary-level-specific evidence, and the contradiction is worth stating plainly rather than resolving by preference: Yowaboot and Sukying (2022, Thailand, grade 6, N=120, experimental/control — *abstract-only, indirect: confirmed via search-engine synthesis, not an opened page*) found digital flashcards effective for primary vocabulary; El Tawab (2025, Egypt/Luxor, grade 4, N=50, **one-group, no control** — *abstract-only, direct: read from the student's own screenshot of the journal page*) found AI-based tools improved vocabulary scores; Sharaf (2024, Egypt/Dakahlia, N=60, **two-group, intact classes** — *same direct verification method*) found AR apps outperformed a control group.

**How these four sources relate, not just what each found:** S1's K-12-smaller-effect moderator is a pooled average across many unspecified studies; S11/S17/S18 are three individual studies, two of them (S17, S18) in this project's own national context. A pooled average and three single studies are not in direct statistical tension — S1 does not claim every K–12 study shows a weak effect, only that the average is weaker than college samples — but the three primary-level studies do suggest this project's own context is not an outlier case where technology-assisted vocabulary learning fails to work; if anything, two different technology types (AI tools, AR) both showed gains in Egyptian primary samples specifically. The important limitation is methodological, not population-level: El Tawab's design has no control group, so "significant improvement" could partly reflect practice effects or maturation rather than the AI tool itself; Sharaf's two-group design is stronger but uses intact classes (not randomized individuals), a common and acceptable constraint in school-based research but one that leaves pre-existing class differences as an alternative explanation.

A tangential fourth data point, Liu et al. (2023, China, primary pupils, N=48 — *full-text (substantial), verified*), measured **first-language, not L2,** lexical development comparing mobile vs. paper materials, so it cannot answer this project's L2 question directly. It is retained only as a design observation: the mobile group's advantage reversed between one month and two months, and the authors' own abstract ("no difference" at the delayed posttest) is inconsistent with their own reported group means (which still favor paper) — an unresolved tension in the source itself, reported here rather than smoothed over, and a concrete reason this project should not assume a single posttest timing will capture the true effect of its own intervention.

**What is not yet established:** no source — verified at any tier — reports vocabulary-acquisition effectiveness in a *web-application* format, with a *primary-level* sample, measuring *listening-integrated* vocabulary tasks, in an *Egyptian or comparable Arabic-speaking* EFL context. El Tawab (2025) and Sharaf (2024) close the country/level gap for vocabulary technology generally; neither used a web app specifically (AI tools and AR apps, respectively), and neither integrated listening.

## 2. Technology-enhanced listening comprehension

This is the skill the Phase 2 reviews have repeatedly flagged as the thinnest part of the evidence base, and it remains the thinnest part after this pass — stated directly rather than implied to be resolved.

Zhang et al. (2023, *Language Learning & Technology* — *abstract-only, indirect: confirmed via search-engine synthesis, full PDF still blocked by a Cloudflare bot-check on every route tried*) is a systematic review of 46 Web of Science articles (2000–2022, PRISMA method) identifying 13 technology types and 19 task types for technology-enhanced listening development, reporting effectiveness for both listening skills and learner emotion. Because this source's content is confirmed only indirectly, and its own age/level breakdown has never been read, it should be cited in this project's final document as "a systematic review reports..." rather than "research shows...": the review aggregates unknown populations, and nothing here licenses extending its finding to primary-level learners specifically.

Rahimi and Sayyadi (2019, *abstract-only, indirect*) adds a mechanism rather than an outcome: cognitive-based listening instruction is linked to cognitive load and working-memory demand, consistent with (though not itself proof of) the common claim that listening is unusually demanding on working memory compared with other skills. This is useful for explaining *why* listening might be harder to support with technology than vocabulary is, but it does not itself demonstrate that any particular technology helps.

**Three studies that looked directly relevant to primary-level listening were searched for and found, but none could be verified, and this review does not pretend otherwise:** an Egyptian Grade-5 digital-stories listening study (Sharqia governorate) failed to load on every attempt (ECONNRESET) and has ambiguous author attribution; an Indonesian Grade-4 study comparing digital vs. printed books on listening and pronunciation returned only unreadable binary content when its PDF was fetched, and its printed identifier does not match standard DOI formatting. Both remain logged as unverified candidates in `Screening_Log.md`, not cited as evidence here.

**What is not yet established, stated without euphemism:** this project has **zero verified sources** reporting a listening-specific technology intervention with a primary-level EFL sample in any country, let alone an Egyptian/Arab one. Vocabulary now has three primary-level sources (S11, S17, S18); listening has none. This asymmetry should shape how the final document frames its own contribution (see Section 7): this study's listening component is testing something closer to genuinely open ground than its vocabulary component is.

## 3. Access, the digital divide, and classroom-level barriers

Egbert and Yang (2004, *abstract-only, direct* — a pre-2010 foundational source, retained under the Search Protocol's exception) argue that the CALL "digital divide" is as much about *how* available technology is used in task design as about hardware access itself. This is a conceptual claim, not an empirical finding, and is used here only as a framing device for distinguishing access from usage in this project's own conceptual framework (Research_Framework.md, Section 6) — it says nothing evidence-based about this project's specific barriers.

Kaiser and Ivancheva (2022, *abstract-only, direct, but explicitly caveated*) report, from seven practitioner interviews and an accompanying review, that socio-economic and intersectional inequality shapes learner autonomy and engagement in technology-enhanced language learning. The caveat is substantive, not a formality: this paper is published in a journal whose stated scope is biomedical and environmental science, not education, and it has zero recorded citations since 2022. Its argument is reported here as one practitioner-informed perspective that happens to align with wider CALL-equity literature, not as field-vetted evidence equal in standing to the other sources in this review.

**What is not yet established:** no source, at any verification tier, reports direct quantitative evidence of device/internet access gaps, audio-quality problems, or classroom time constraints specific to a vocabulary/listening web-app intervention. Section 5 below lists these as explicit, unresolved gaps rather than inferring them from the general CALL-equity literature above.

## 4. Engagement, usability, and sustained use

Hwang et al. (2024, *abstract-only, direct*, N=3,670) found that higher technology acceptance among adult, self-directed MALL users was associated with more durable, frequent app use and fewer dropouts (UTAUT survey + usage-log survival analysis). This is the clearest available support for this project's conceptual framework's access→engagement→outcome pathway (Research_Framework.md, Section 6) — but the population mismatch is severe: **adult, voluntary, self-directed users are close to the opposite of this project's school-age, required, classroom-assigned users.** The direction of that mismatch is genuinely unclear in either direction (compelled use could depress the engagement Hwang et al. observed, or classroom/teacher structure could sustain engagement an unsupported adult learner would not maintain) — this review does not resolve that uncertainty, because nothing in the verified literature settles it.

Ishaq et al. (2021, *abstract-only, indirect*, 67 studies synthesized) proposes a MALL/gamification taxonomy and names future-research challenges, supporting the general plausibility that gamification sustains engagement without being specific to this project's age group, context, or even direction of effect (the review does not claim gamification is unambiguously beneficial — only that it is widely studied).

**What is not yet established:** no source addresses engagement or usability specifically for school-age learners in a *required* (non-voluntary) classroom web application — the exact usage condition this project's own intervention will create.

## 5. Complications named in the research brief — explicit status of each

The research brief asks this review to address distraction, unequal device/internet access, usability problems, audio quality, learner anxiety, teacher readiness, time constraints, and over-reliance on technology, where evidence supports it. Status after this and the prior Phase 2 passes, with nothing claimed resolved that isn't:

| Theme | Status | Source(s) | Caveat |
|---|---|---|---|
| Unequal device/internet access | Conceptual only | S3, S4 (caveated) | No quantitative evidence for this project's intervention type |
| Usability problems | Conceptual only | S3, S4 (caveated) | Same |
| Cognitive/attentional load (adjacent to distraction) | Supported | S13 | Mechanism for listening specifically, not a direct "distraction" claim |
| On-screen/device distraction specifically | **Unsupported** | — | No verified source |
| Over-reliance on technology / gamification | Partially supported | S12 | Describes how gamification is used, not a claim about over-reliance |
| Learner anxiety | Supported | S15 | First source measuring anxiety as a CALL/MALL outcome; population not confirmed primary-level |
| Teacher readiness | Supported, **lowest-confidence source in this review** | S16 | Population-matched (primary English teachers) but DOI unresolved and the article page itself was never opened — see Quality_Audit |
| Audio quality | **Unsupported** | — | No verified source |
| Time constraints | **Unsupported** | — | No verified source |

This project does **not** claim that no research exists on the unsupported themes — the Search Protocol's own expected-gaps section anticipated several of them — only that no source addressing them has been verified and logged. A structural note, not a content gap: multiple directly relevant Egyptian studies on these themes exist but could not be read because every attempt to open a `journals.ekb.eg`-hosted page failed at the network level (confirmed independently via both an automated fetch tool and the built-in browser pane, even after site-access approval was granted) — two of these studies (S17, S18) were eventually verified only because the student opened them personally and supplied screenshots. This is worth naming explicitly so "no verified source" is never misread as "no research exists."

## 6. Comparison across verified sources — similarities, differences, and what they imply

Rather than listing studies side by side, the comparisons below are organized around what distinguishes them in ways that matter for this project's own design choices.

**Age/level match is the single most important axis for this project**, and it splits the evidence cleanly: S11, S17, and S18 match the confirmed primary/A1 level (vocabulary only); S16 matches on teacher population only, at a lower verification tier; everything else — S1 (pooled, mixed), S2 (mixed), S4 (adult practitioners), S5 (adult users), S12/S14 (not age-specific), S15 (not confirmed primary) — does not match and must be used, if at all, with an explicit population-mismatch caveat. S6 matches on age but not on language (L1, not L2).

**Design rigor varies in ways that affect how much weight each finding can bear.** S1 and S2 are the strongest designs in principle (meta-analysis, systematic review) but are also the least age-specific and, for S2, the least independently verified. Among the primary-level vocabulary studies, S11 and S18 use experimental/control designs (stronger) while S17 uses a one-group pre/post design with no control (weaker — vulnerable to maturation and practice effects). This means S17's "significant improvement" finding, while genuinely reported by its authors, carries less inferential weight than S11's or S18's control-group findings, even though all three point the same direction.

**Context (country/curriculum) is the axis where this project's own contribution is clearest.** S11 is Thai; S17 and S18 are Egyptian but neither uses a web app nor integrates listening; no verified source anywhere in this review is both Egyptian/Arab *and* about listening *or* about a web-app delivery format specifically. The comparison does not show this project's design failing to match existing evidence — it shows existing evidence simply has not yet covered this exact combination, which is this project's actual contribution (Section 7).

**Internal inconsistencies are reported, not resolved**, consistent with this project's standing rule against silently picking a side: S6's own abstract conflicts with its own reported results; S1's pooled K–12-weaker-effect finding sits in tension with S11/S17/S18's positive primary-level findings without either side being wrong (different grain of evidence, not a contradiction to adjudicate); S4's substantive argument is weakened by, but not disproven by, its publication venue.

| Source | Context | Age/population match | Verification tier | Design strength (relative) |
|---|---|---|---|---|
| S1 Yu & Trainin (2022) | Pooled, 34 studies | Mixed (K–12 + college, moderator) | Abstract, direct | Strong (meta-analysis) but not population-specific |
| S2 Zhang et al. (2023) | Pooled, 46 studies | Mixed, unconfirmed | Abstract, **indirect** | Strong in principle, weakest verification in this review |
| S3 Egbert & Yang (2004) | Conceptual | N/A | Abstract, direct | Framework paper, not empirical |
| S4 Kaiser & Ivancheva (2022) | Europe, 7 interviews | Adult practitioners | Abstract, direct, **caveated venue** | Weak (qualitative, low-credibility venue) |
| S5 Hwang et al. (2024) | Not specified | Adult (N=3,670) | Abstract, direct | Moderate (survey + usage logs) but population mismatch |
| S6 Liu et al. (2023) | China | Primary, age ~7–8 (N=48) | **Full-text, substantial** | Moderate (quasi-experimental); L1 not L2 |
| S11 Yowaboot & Sukying (2022) | Thailand | **Primary, grade 6 (N=120)** | Abstract, indirect | Strong (experimental/control) |
| S12 Ishaq et al. (2021) | Pooled, 67 studies | Not age-specific | Abstract, indirect | Strong in principle (review), not population-specific |
| S13 Rahimi & Sayyadi (2019) | Not confirmed | Not confirmed | Abstract, indirect | Moderate (quasi-experimental) |
| S14 Teymouri (2024) | Pooled (mini-review) | Not age-specific | Abstract, indirect | Review, not primary evidence |
| S15 Dong et al. (2022) | Iran (N=90) | Not confirmed primary | Abstract, direct | Strong (3-group experimental) but population mismatch |
| S16 Krishna Radi & Md Zabit (2025) | Malaysia (N=252) | **Primary teachers** | **Partially verified** | Moderate (correlational survey), lowest confidence source |
| S17 El Tawab (2025) | **Egypt (Luxor)** | **Primary, grade 4 (N=50)** | Abstract, direct | Weak (one-group, no control) |
| S18 Sharaf (2024) | **Egypt (Dakahlia)** | **Primary stage (N=60)** | Abstract, direct | Moderate (two-group, intact classes) |

No pooled or averaged claim is made across this table — it exists to make the heterogeneity, and each source's actual evidentiary weight, visible rather than flattened into a single "literature says X" sentence.

## 7. Research gap: what this review establishes, what this study can add

**What previous research has established:** technology-assisted vocabulary instruction shows a real, moderate, but age-moderated benefit in general (S1), and three individual studies now show the same direction of benefit specifically among primary-level EFL learners using three different technologies (S11 Thailand, S17/S18 Egypt). Technology-enhanced listening instruction is reported, at the review level, as generally effective for building listening skills and supporting learner emotion (S2), with a plausible cognitive-load mechanism for why listening specifically may be harder to support than vocabulary (S13). Several complication themes — access/equity (S3, S4), engagement/gamification (S5, S12), anxiety (S15), and teacher readiness (S16) — have at least one relevant source, several with explicit caveats about population mismatch or verification confidence.

**What remains genuinely uncertain, not just unverified by this project:** whether these findings transfer to a *required*, classroom-assigned, web-app-delivered intervention rather than the voluntary/adult (S5), pooled/unspecified (S1, S2), or non-Egyptian primary (S11) contexts most of this evidence comes from; whether a *listening* intervention specifically will show the same benefit pattern as the vocabulary studies, given zero verified primary-level listening sources exist to compare against; and whether the complication themes with no evidence at all (audio quality, time constraints, on-screen distraction) will matter in practice or not — this review genuinely does not know, and says so rather than assuming either answer.

**Why this school-based study is worth conducting, given that gap:** the vocabulary half of this project's intervention sits on somewhat firmer ground than the listening half — three primary-level studies point the same direction, two of them in this project's own country. The listening half sits on genuinely open ground: this review found zero verified sources testing a listening-specific technology intervention with a primary-level EFL sample anywhere, let alone in Egypt. A study that measures both skills in the same intervention, with the same population, is positioned to say something neither half of the existing literature currently can on its own — specifically whether a *combined* vocabulary-and-listening web app produces the same pattern of benefit across both skills, or whether they diverge, which no existing source (verified or not) has tested.

**What this study can realistically contribute, stated without overclaiming:** given its planned sample size, single-school setting, and non-randomized (likely intact-class) design — consistent with S17's and S18's own designs, not a stronger standard than the existing Egyptian evidence — this study can contribute a **descriptive, context-specific data point** for primary-level Egyptian EFL learners using a listening-integrated vocabulary web app, not a generalizable causal claim about technology-enhanced learning as a category. It can also, by design, report directly on complication themes (engagement, perceived difficulty, teacher experience) that the existing literature has either not measured at all (audio quality, time constraints) or measured only in mismatched populations (anxiety in Iranian EFL learners, not confirmed primary-level; teacher readiness in Malaysia, not Egypt). This is a modest but real and currently-missing contribution, not a claim that this study will resolve the literature's open questions.

## References (APA 7)

Dong, L., Mohammed, S. J., Abdel-Al Ibrahim, K. A., & Rezai, A. (2022). Fostering EFL learners' motivation, anxiety, and self-efficacy through computer-assisted language learning- and mobile-assisted language learning-based instructions. *Frontiers in Psychology, 13*, Article 899557. https://doi.org/10.3389/fpsyg.2022.899557

Egbert, J., & Yang, Y.-F. (2004). Mediating the digital divide in CALL classrooms: Promoting effective language tasks in limited technology contexts. *ReCALL, 16*(2), 280–291. https://doi.org/10.1017/S0958344004000321

El Tawab, S. M. I. (2025). The effect of artificial intelligence (AI) approach to develop EFL vocabulary among primary pupils. *العلوم التربوية [Educational Sciences], 33*(2), 55–73. https://doi.org/10.21608/SSJ.2025.443758

Hwang, H.-B., Coss, M. D., Loewen, S., & Tagarelli, K. M. (2024). Acceptance and engagement patterns of mobile-assisted language learning among non-conventional adult L2 learners: A survival analysis. *Studies in Second Language Acquisition, 46*(4), 969–995. https://doi.org/10.1017/S0272263124000354

Ishaq, K., Mat Zin, N. A., Rosdi, F., Jehanghir, M., Ishaq, S., & Abid, A. (2021). Mobile-assisted and gamification-based language learning: A systematic literature review. *PeerJ Computer Science, 7*, e496. https://doi.org/10.7717/peerj-cs.496

Kaiser, E. B., & Ivancheva, M. (2022). Transcending motivation barriers in technology enhanced language learning: A social inequalities perspective. *Journal of Biomedical Research & Environmental Sciences, 3*(3), 227–235. https://doi.org/10.37871/jbres1427

Krishna Radi, T., & Md Zabit, M. N. (2025). Assessing primary educators' needs for effective technology integration in English Language Instruction. *Jurnal Pendidikan Bitara UPSI, 18*(1), 52–62. [DOI unresolved — see Reference_Ledger.md]

Liu, X., Ni, C., & Liu, Y. (2023). Effects of mobile-assisted reading materials on children's L1 lexical development. *Frontiers in Psychology, 14*, Article 1144427. https://doi.org/10.3389/fpsyg.2023.1144427

Rahimi, M., & Sayyadi, A. (2019). The effect of cognitive-based listening instruction on EFL learners' listening comprehension and cognitive load. *Indonesian Journal of Applied Linguistics, 9*(2), 382–394. https://doi.org/10.17509/ijal.v9i2.20236

Sharaf, S. A. I. (2024). Using mobile augmented reality applications to develop EFL vocabulary learning of primary stage pupils and their interest in learning it. *Journal of the Faculty of Education, Mansoura University, 127*(4), 203–221. https://doi.org/10.21608/MAED.2024.409537

Teymouri, Z. (2024). Digital flashcards in mobile-assisted vocabulary learning: A mini review. *Frontiers in Education, 9*, Article 1496578. https://doi.org/10.3389/feduc.2024.1496578

Yowaboot, C., & Sukying, A. (2022). Using digital flashcards to enhance Thai EFL primary school students' vocabulary knowledge. *English Language Teaching, 15*(7), 61. https://doi.org/10.5539/elt.v15n7p61

Yu, A., & Trainin, G. (2022). A meta-analysis examining technology-assisted L2 vocabulary learning. *ReCALL, 34*(2), 235–252. https://doi.org/10.1017/S0958344021000239

Zhang, R., Zou, D., & Cheng, G. (2023). A systematic review of technology-enhanced L2 listening development since 2000. *Language Learning & Technology, 27*(3), 41–64. https://doi.org/10.64152/10125/73531

*Verification tiers for every source above are detailed in `Literature_Review_Quality_Audit.md`; nothing here is presented as more thoroughly reviewed than that audit states.*
