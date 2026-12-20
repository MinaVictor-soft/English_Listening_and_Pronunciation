# Literature Review Quality Audit

Built 2026-12-20 in response to the "focused quality-improvement pass" request. Audits every source currently cited in the literature review for its actual verification level, and audits citation/reference consistency. This file does not add new findings — it is a check on how confidently the existing findings can be stated, and it is the basis for the wording changes made in `Literature_Review_Draft_V2.md`.

**Addendum, later the same day:** the student subsequently decided to remove S4 and S16 from the project entirely (see Decision_Log.md) — the tables below are left as the historical audit record of how they were verified before that removal, not as a statement that they are still cited sources. `Literature_Review_Draft_V2.md` and `Reference_Ledger.md` reflect the removal; this file does not.

## 1. Verification-level audit — every cited source

Four tiers, defined precisely so "abstract-level" is never mistaken for "full study reviewed":

- **Full-text verified**: the article's methods, results, and limitations sections were actually read, not just its abstract.
- **Abstract-only verified (direct)**: the abstract was read from the primary source itself — a fetched publisher/journal page, the publisher's own full-text page, or a screenshot of the live page supplied by the student. High confidence in exact wording.
- **Abstract-only verified (indirect / search-synthesized)**: the abstract-level claims came from a web-search engine's synthesized answer across indexed snippets, not from directly opening the primary page. Bibliographic fields (DOI, journal, authors) were cross-checked for internal consistency, but the exact content was not independently confirmed by this project from a single authoritative source.
- **Partially verified**: some bibliographic fields confirmed, others (commonly the DOI) unresolved or in conflict across sources, and the primary page itself could not be opened.

| ID | Source | Tier | Basis |
|---|---|---|---|
| S1 | Yu & Trainin (2022) | Abstract-only, **direct** | Fetched from the Cambridge Core (ReCALL) page itself |
| S2 | Zhang et al. (2023) | Abstract-only, **indirect** | Confirmed via a web-search engine's synthesized answer, not a direct fetch — the full PDF is still blocked by a Cloudflare bot-check on every route tried |
| S3 | Egbert & Yang (2004) | Abstract-only, **direct** | Fetched from the Cambridge Core page itself |
| S4 | Kaiser & Ivancheva (2022) | Abstract-only, **direct**, but **caveated** | Repository abstract read + DOI cross-checked via Crossref API; published in a non-education, apparently low-scrutiny venue — see Reference_Ledger.md |
| S5 | Hwang et al. (2024) | Abstract-only, **direct** | Fetched from the Cambridge Core page itself |
| S6 | Liu et al. (2023) | **Full-text (substantial)** | Most of the article was read verbatim from PMC, including most of the Results section; the authors' own stated Limitations were not independently confirmed verbatim |
| S11 | Yowaboot & Sukying (2022) | Abstract-only, **indirect** | Search-engine synthesis across RePEc/IDEAS/Bohrium listings, not a direct fetch of the journal page |
| S12 | Ishaq et al. (2021) | Abstract-only, **indirect** | Search-engine synthesis (PeerJ/PMC/PubMed listings agree) |
| S13 | Rahimi & Sayyadi (2019) | Abstract-only, **indirect** | Search-engine synthesis only |
| S14 | Teymouri (2024) | Abstract-only, **indirect** | Search-engine synthesis only |
| S15 | Dong et al. (2022) | Abstract-only, **direct** | Search engine resolved and quoted directly from the Frontiers full-text page itself, not just a snippet |
| S16 | Krishna Radi & Md Zabit (2025) | **Partially verified** | Title/authors/journal/pages consistent across two independent listings, but the DOI conflicts across sources (two different version strings) and the article page returned a bot-protection challenge on the one fetch attempt — **lowest-confidence source in this review** |
| S17 | El Tawab (2025) | Abstract-only, **direct** | The student opened the live journal page themselves and supplied a screenshot of it; the abstract text, DOI, author, journal, volume, issue, and pages were read directly from that screenshot |
| S18 | Sharaf (2024) | Abstract-only, **direct** | Same method as S17 |

**Summary: 1 of 14 cited sources is full-text (substantially) verified. The other 13 are abstract-level only** — 7 confirmed directly from a primary-source page or screenshot, 5 confirmed only indirectly through search-engine synthesis, and 1 (S16) only partially verified. **No source in this review should be described in prose as having been "reviewed" or "read" in full except S6.** Everywhere else, the review must say "the abstract reports..." or similar, not "the study found...", to avoid implying methods/results/limitations were checked when they were not.

### Finding: the existing draft sometimes blurs this distinction
A pass over `Literature_Review_Draft.md` found places where abstract-level findings are stated in plain declarative sentences ("The authors report that...", "found that...") without a parenthetical reminder that only the abstract was read. This is not factually wrong — the findings are genuinely what the abstracts say — but it reads more confidently than the actual verification level supports. `Literature_Review_Draft_V2.md` adds a verification-tier parenthetical the first time each source is introduced, and keeps the existing "What is not yet established" gap statements, which already modeled the right level of caution.

## 2. Citation / reference consistency audit (APA 7)

- **Reference list order**: the current `Literature_Review_Draft.md` reference list is **not alphabetized** (it runs Egbert → Hwang → Kaiser → Liu → Yu → Dong → Ishaq → Krishna Radi → Rahimi → Teymouri → Yowaboot → Zhang) — sources were appended in the order they were added across three passes rather than re-sorted. **Fixed in V2**: alphabetical by first author surname, with S17/S18 inserted in their correct alphabetical positions (El Tawab under E; Sharaf under S).
- **In-text vs. reference-list match**: every in-text citation (author, year) was checked against its reference-list entry; all match. No orphaned in-text citations (cited but not listed) or orphaned reference entries (listed but not cited) were found among S1–S16.
- **S16's missing DOI**: the reference entry correctly shows "[DOI unresolved — see Reference_Ledger.md]" rather than inventing or guessing a DOI. This is intentional, not an oversight, and is preserved in V2.
- **No bibliographic detail has been invented.** Where a field was not confirmed (e.g., S1's exact end page for some sub-citations, S16's DOI), the text says so rather than filling a plausible-looking value.

## 3. What this audit does NOT cover
This audit does not re-verify the underlying findings themselves (that work is in `Reference_Ledger.md` and `Screening_Log.md`); it only classifies *how* each finding was verified and checks citation mechanics. It also does not evaluate whether the chosen sources are individually high-quality research (S4's venue problem is a separate, already-logged concern) — only how much of each source this project has actually read.
