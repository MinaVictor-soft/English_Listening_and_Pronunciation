# Phase 2 Completion Report — Literature Review Strengthening

Covers both rounds of Phase 2 work done 2026-12-20: the initial source-expansion pass and this follow-up pass focused on age-matched evidence, listening specifically, and the remaining complication themes. Phase 3 (research design) has not started; nothing beyond the literature files has been touched.

## 1. New verified sources (this pass)

| ID | Source | What it adds | Verification tier |
|---|---|---|---|
| S15 | Dong, Mohammed, Abdel-Al Ibrahim & Rezai (2022), *Frontiers in Psychology* | First source directly measuring **learner anxiety** as a CALL/MALL outcome | Fully verified — confirmed on the publisher's own page |
| S16 | Krishna Radi & Md Zabit (2025), *Jurnal Pendidikan Bitara UPSI* | First population-matched source for **teacher readiness** (252 primary English teachers, Malaysia) | **Partially verified only** — DOI unresolved (two conflicting strings seen), article page blocked by a bot-check on the one fetch attempt. Flagged in every file that cites it; needs a human to open the page directly to confirm |

(The first Phase 2 pass, committed earlier today, had already added S11–S14 and upgraded S2/Zhang et al. to abstract-level-confirmed — see the earlier commit and `Reference_Ledger.md` for those.)

## 2. Sources found but rejected / not usable, and why

| Candidate | Why not used |
|---|---|
| 2025 AI-based vocabulary study, grade 4, Luxor, Egypt (`ssj.journals.ekb.eg`) | Directly on-topic (Egyptian, primary, vocabulary, technology) but both the article page and PDF failed with a dropped connection (ECONNRESET) on two attempts each |
| Sharaf (2024), mobile-AR vocabulary study, Dakahlia, Egypt (Journal of the Faculty of Education, Mansoura University) | Directly on-topic (Egyptian, primary, vocabulary) but no DOI found anywhere and the page was not fetched |
| Budianto et al. (2024), digital vs. printed book, listening + pronunciation, grade 4, Indonesia | Age/skill-matched, but its PDF returned only unreadable binary content on fetch, and its printed DOI-like identifier does not match standard DOI formatting — not independently confirmed |
| NCCU (Taiwan) master's thesis on anxiety, 5th graders | Age-matched but is a thesis with no DOI; not fetched |
| Porta Linguarum anxiety/CALL study | General EFL population, not young-learner-specific; weaker fit than S15, not pursued further given S15 was already confirmed |
| Egyptian digital-stories listening study, Grade 5, Sharqia (found in the first Phase 2 pass) | Still unresolved from the earlier pass — author attribution ambiguous, both page and PDF failed to load |

**None of these is claimed to not exist or to be low-quality** — each failed on access/verification grounds specific to this project's tools, not on relevance. This is stated explicitly rather than left implicit, per the project's standing rule against silently treating "I couldn't verify it" as "it doesn't support the claim."

## 3. Remaining evidence gaps (explicit, not glossed over)

- **No verified source combines the confirmed primary/A1 level with the listening skill specifically.** This remains the single biggest gap; S11 matches the level but not the skill (vocabulary), S2/Zhang matches the skill but not a confirmed age-specific finding.
- **No verified source is set in Egypt or a comparable Arabic-speaking EFL context** — despite directly relevant Egyptian studies being found, every one was blocked by what looks like a platform-level access barrier on `journals.ekb.eg` (see Section 4).
- **Audio quality and time constraints** still have zero verified sources addressing them.
- **On-screen/device distraction specifically** still has no verified source (the cognitive-load finding, S13, is related but not the same claim).
- S16 (teacher readiness) sits at a lower verification tier than every other source in this review and needs a human to resolve its DOI before the final document relies on it.

## 4. A tooling limitation worth naming explicitly

Every attempt this pass to open a page or PDF hosted on the Egyptian Knowledge Bank platform (`journals.ekb.eg` and its subdomains) failed with a dropped connection (ECONNRESET) — 3 different articles, 2 attempts each, 100% failure rate. The same pattern blocked an Egyptian source in the previous Phase 2 pass, and Zhang et al. (2023)'s full text remains blocked by a similar but distinct barrier (Cloudflare bot-check on a Hawaii repository). **This means the apparent thinness of Egyptian-context and full-text listening evidence in this review reflects tool access limits, not an absence of relevant research.** A person opening these specific URLs in an ordinary browser would likely succeed where this project's automated search/fetch tools could not — this is a concrete, actionable next step, not a dead end.

## 5. Changes made to the literature review

- `Literature_Review_Draft.md`: added paragraphs for S15 (anxiety, Theme 5) and S16 (teacher readiness, Theme 5, with its lower-tier caveat stated in-line); added a line to Theme 2 reporting the Indonesian listening/pronunciation study that could not be verified; added an explicit "structural access barrier" note replacing what would otherwise read as a content gap; updated the comparison table (Section 6), the status line (now 12 sources), and the references list.
- `Reference_Ledger.md`: added full verified rows for S15 and S16.
- `Screening_Log.md`: added the third-pass summary, including every rejected/unverified candidate and the EKB access-barrier finding.
- `Literature_Evidence_Matrix.md`: updated the complication-theme table (anxiety and teacher readiness now partially filled), updated Section C (age/level-matched evidence) with the access-barrier explanation, and added the new rejected candidates to Section D.
- `Decision_Log.md`: logged both the S15/S16 addition and the EKB access-barrier finding as separate entries, with explicit "needs supervisor/human action" notes.
- `Research_Progress_Checklist.md`: not yet updated for this specific follow-up pass (still reflects the first Phase 2 pass only) — flagged here so it isn't missed.

**Nothing claims the literature gaps are resolved.** The review still explicitly states, in multiple places, which complication themes have zero verified sources and which age/context combination (primary + listening + Egypt) remains unsupported.

## 6. Decisions still requiring supervisor confirmation

1. Whether S16 (teacher readiness) is usable given its lower verification tier, once its DOI is resolved — or whether it should be dropped if the DOI cannot be confirmed.
2. Whether to invest time in manually (non-automated) retrieving the Egyptian sources blocked by the EKB access barrier, since they are the most contextually relevant sources found so far and were blocked by tooling, not by irrelevance.
3. Whether Kaiser & Ivancheva (2022) should still be kept (carried over from the first Phase 2 pass — unchanged by this pass; no stronger alternative for its specific claim was found).
4. Whether the four still-fully-unsupported themes (audio quality, time constraints, on-screen distraction, and the Egypt/Arab-context + listening + primary-level combination) should be marked as acknowledged limitations in the final document, or whether further search time should be invested before writing Chapter 2 for submission.

## Status
Phase 2 only. Literature files updated and committed; no methodology, instrument, ethics, application, or document-assembly work has begun. Awaiting direction before Phase 3.
