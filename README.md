# GradMind — Technology-Enhanced Learning Environments

Academic graduation research project (English Language Education). Fixed research question:

> In what ways do technology-enhanced learning environments (such as computer-assisted language
> learning) alleviate or complicate language acquisition problems?

The practical intervention narrows this to **vocabulary acquisition and listening comprehension**
for primary-stage pupils, delivered through a single web app used in a school-based experiment.

## What's in this repository

| Folder | Contents |
|---|---|
| `00_Project_Management/` | Project brief, decision log, assumptions register, progress checklist |
| `01_Literature_Review/` | Search protocol, screening log, reference ledger, literature review draft |
| `02_Research_Design/` | Research framework, methodology options, fieldwork protocol |
| `03_Instruments/` | Pre/post tests, questionnaires, observation checklist, consent/assent drafts |
| `04_Prototype/` | The web app's specification, setup guide, and tests |
| `05_Ethics/` | Ethics/safeguarding checklist, consent/assent drafts |
| `06_Raw_Data/`, `07_Analysis/`, `08_Final_Writing/` | Reserved for later project stages |
| `Primary_English_Listening_and_Pronunciation_Pedagogy.html` | **The app itself** — open this file (served over HTTP, see below) |
| `research-logic.js` | The app's testable data-handling logic (participant codes, event records, export, scoring) |

## Running the app

See **[04_Prototype/README_Setup_and_Run.md](04_Prototype/README_Setup_and_Run.md)** for full
setup, configuration, and how to run a real session (participant codes, data export, researcher
passcode). In short:

```powershell
node dev-static-server.js
```

Then open `http://localhost:8743/Primary_English_Listening_and_Pronunciation_Pedagogy.html`.

## Status

First working implementation of the app — **not yet reviewed by the supervisor, not field-tested**.
See `00_Project_Management/Research_Progress_Checklist.md` for what is confirmed vs. still open.

## Data handling

All participant data uses anonymous codes only (e.g. `P01`) — no names, photos, or recordings are
ever collected. Exported event files (`gradmind-events-*.csv` / `.json`) are excluded from this
repository by default (see `.gitignore`); real research data should be stored and shared only
through channels approved by the supervisor/institution, not committed to a public repository
unless that has been explicitly decided.
