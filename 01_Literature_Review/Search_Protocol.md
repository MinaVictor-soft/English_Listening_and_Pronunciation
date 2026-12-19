# Literature Search Protocol

Status: protocol only — **no search has been executed under this protocol yet**. No source counts, hit totals, or "systematic review completed" claims appear anywhere in this project until an actual search has been run and logged in the Screening Log. This document defines *how* the search will be done, reproducibly, when it is done.

## 1. Databases and discovery sources

| Source | Type | Why included | Access notes |
|---|---|---|---|
| **ERIC** (eric.ed.gov) | Education-specific index | Core source for education/language-learning research; many open-access full texts | Free; some records link out to paywalled publishers |
| **Google Scholar** | Broad academic discovery | Wide coverage, citation counts, finds grey literature and theses | Not a database of record on its own — use to supplement, not replace, ERIC/publisher searches; always verify the actual source behind a Scholar hit |
| **Crossref** (search.crossref.org / API) | DOI registry / metadata | Verifying DOIs, confirming publication metadata, finding the version of record | Metadata only — does not provide full text itself |
| **DOAJ** (doaj.org) | Open-access journal directory | Confirms a journal is genuinely open-access and peer-reviewed before trusting a free PDF | Useful for journal-quality checks |
| **Publisher platforms** (e.g. Wiley, Taylor & Francis, Elsevier/ScienceDirect, Springer, SAGE) | Publisher-direct | Needed when ERIC/Scholar links to a paywalled article and full text is required | Access may depend on institutional/library subscription |
| **Semantic Scholar** (semanticscholar.org) | Academic search engine | Good for citation graphs and finding related/newer work citing a key source | Secondary/supplementary, same verification rule as Google Scholar |
| University library discovery service / institutional repository (if available) | Aggregator | May provide full-text access not available via public search | To be added once the student's institutional access is confirmed |

**Rule:** a source is only logged as "accessed" in the Screening Log if it was actually opened (at least abstract-level) during this project. A database appearing in this table does not mean it has been searched yet.

## 2. Search strings and keyword combinations

Keywords are grouped into concept blocks; combine blocks with AND, and synonyms within a block with OR. Use database-appropriate syntax (quotation marks for phrases, truncation `*` where supported).

**Block A — Technology-enhanced environment / CALL**
`"technology-enhanced learning"` OR `"technology-enhanced language learning"` OR `"computer-assisted language learning"` OR `CALL` OR `"digital language learning"` OR `"mobile-assisted language learning"` OR `MALL` OR `"e-learning"` OR `"web-based learning"`

**Block B — Target skills**
`"vocabulary acquisition"` OR `"vocabulary learning"` OR `"vocabulary retention"` OR `"listening comprehension"` OR `"listening skills"` OR `"second language listening"`

**Block C — Learner context (do not assume grade — keep broad, filter later)**
`"school learners"` OR `"secondary school"` OR `"primary school"` OR `"K-12"` OR `"EFL learners"` OR `"ESL learners"` OR `"young learners"` OR `"language learners"`

**Block D — Benefits / limitations / barriers**
`benefit*` OR `advantage*` OR `effective*` OR `limitation*` OR `challenge*` OR `barrier*` OR `"digital divide"` OR `"digital access"` OR `drawback*`

**Block E — Engagement / usability**
`"learner engagement"` OR `"student engagement"` OR `usability` OR `"user experience"` OR `motivation`

### Example combined strings
1. `("technology-enhanced language learning" OR "computer-assisted language learning" OR CALL) AND ("vocabulary acquisition" OR "vocabulary learning")`
2. `("technology-enhanced language learning" OR CALL OR "mobile-assisted language learning") AND ("listening comprehension" OR "listening skills")`
3. `(CALL OR "digital language learning") AND (barrier* OR challenge* OR "digital divide")`
4. `(CALL OR "web-based learning") AND ("learner engagement" OR usability)`
5. `("language learners" OR "EFL learners" OR "ESL learners") AND (CALL OR "technology-enhanced learning") AND (vocabulary OR listening)`

Block C terms are included only to keep results relevant to school-age/language-classroom contexts broadly — they are **not** used to pre-select a specific grade, since the grade is not yet confirmed (see Assumptions & Open Questions, item 3).

## 3. Inclusion and exclusion criteria

### Inclusion
- Peer-reviewed journal articles, systematic reviews, or meta-analyses.
- Academic books, book chapters, or reports from recognized academic/institutional publishers.
- Directly addresses technology-enhanced/CALL environments AND at least one of: vocabulary acquisition, listening comprehension, learner engagement, usability, or barriers to technology use in language learning.
- Published in English (or Arabic, if the student can read and accurately cite Arabic-language sources — confirm with supervisor if this extends the scope).
- Full text accessible (open access, institutional access, or available on request).

### Exclusion
- Non-academic blog posts, marketing material from EdTech vendors, or opinion pieces without empirical or scholarly grounding.
- Sources that cannot be verified (broken/unconfirmed DOI or URL, unclear authorship, predatory-journal indicators — cross-check against DOAJ or publisher legitimacy).
- Studies on technology-enhanced learning entirely outside language education (e.g. pure STEM e-learning) unless they provide a foundational engagement/usability concept directly reused in Section 5 of the Research Framework.
- Duplicate records already logged (check by DOI/title before adding a new row).
- Abstract-only sources where full text cannot be obtained and the abstract alone is insufficient to assess method/findings reliably (log as "unverified / excluded — no full text" rather than quietly dropping).

## 4. Priority order for source types

1. Systematic reviews and meta-analyses (highest priority — synthesize multiple studies).
2. Peer-reviewed empirical studies (primary evidence).
3. Authoritative academic books/edited volumes and institutional/government reports.
4. Theses/dissertations and conference papers (secondary — use cautiously, note peer-review status).
5. Non-peer-reviewed sources: not used as evidence, only as leads to find better sources (e.g. following their reference lists).

## 5. Date range

**Practical range: approximately 2010–present (2026), with an open exception for foundational sources.**

Rationale:
- 2010 onward captures the period in which mobile/web-based CALL tools, broadband classroom access, and app-based vocabulary/listening tools became common — most directly relevant to a *web application* intervention.
- **Older foundational sources may still be included** when they established a theory or model still actively cited in current literature (e.g. foundational vocabulary-acquisition models, listening-comprehension process models, or early CALL/engagement theory). These are included for conceptual grounding (Research Framework Section 5–6), not as evidence about current technology, and should be labeled as such in the Reference Ledger's relevance note.
- Any source older than ~2010 included in the final review must have an explicit one-line justification in the Screening Log's relevance column (e.g. "foundational model, still cited by [newer source]").

## 6. Avoiding abstract-only reliance

- When full text is accessible (open access, institutional login, or request to author), it must be read in full, or at minimum skimmed for method and findings sections, before the Screening Log's "Method," "Key findings," and "Limitations" fields are filled in from anything beyond the abstract.
- If only the abstract is accessible: log the source with Verification Status = "abstract-only — full text not obtained," and do not transfer abstract-level claims into the Claim-to-Source Evidence Matrix as if they were verified from full text. Mark such claims "abstract-level only" wherever they are used.
- Before relying on an abstract's claim, check whether the full article is available through: the publisher page, DOAJ (if open access), the institution's library discovery service, the author's institutional repository, or a direct request to the author (e.g. via ResearchGate/email) — in that order.
- Never paraphrase a finding from a secondary summary (e.g. another paper's literature review, or an AI-generated summary) as if it were read from the original — always trace back to the primary source before logging it as verified.

## 7. Where evidence is likely mixed or context-dependent (expected gaps to watch for)

These are **expectations to verify**, not findings — flag explicitly once the actual search is run:

- Vocabulary-app effectiveness may vary strongly by learner proficiency level and L1-L2 pairing — findings from one linguistic context may not transfer.
- Listening-comprehension gains from app-based input may depend heavily on whether input is comprehensible/level-appropriate, which varies by study design.
- "Engagement" is often measured inconsistently across studies (self-report vs. logged usage data) — comparing studies' engagement findings directly may not be valid.
- Barrier/access findings are highly context-dependent (country, school resourcing, device availability) — a finding from a well-resourced setting may not generalize to the eventual study's actual school context (not yet confirmed).
- Short-intervention studies (a few weeks) may show different patterns than longer-term studies — relevant since this project's own duration is still unconfirmed (Assumptions & Open Questions, item 5).

Each of these should be revisited and either confirmed or revised once actual sources are screened — do not present them as established in the final document without evidence logged in the Screening Log/Evidence Matrix.

## 8. Reproducibility note

Every actual search run (once performed) should be recorded with: database, exact string used, date run, and number of raw hits, in a "Search Run Log" table to be added to this document at that time. None of that has happened yet — this file currently contains the *plan* only.
