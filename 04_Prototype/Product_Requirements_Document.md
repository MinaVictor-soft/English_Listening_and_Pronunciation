# Product Requirements Document (PRD) — Intervention Web Application

**Status: specification only. No implementation has started. Do not build until this document is reviewed by the supervisor, per the request that created it.**

## 0. Relevant existing asset found in the project folder
A file named `Primary_English_Listening_and_Pronunciation_Pedagogy.html` already exists at the project root (not previously tracked in this workspace's folders). It is a self-contained, single-file HTML/CSS/JS web app titled "مغامرة الاستماع والنطق الذكية" ("Smart Listening and Pronunciation Adventure"), built for **primary-level (A1) pupils**, with:
- A pupil portal: a phonics/minimal-pairs explorer, a rhythm/music lab, a 3-step "Listen → Repeat → Use" vocabulary routine (categories: greetings, colors, animals, classroom commands), and two gamified quiz modes.
- A student-teacher practicum portal: an academic overview, lesson-plan templates, a classroom-activities guide, and printable worksheets — labeled on its own page as serving both "graduation project" and "field teaching practicum" purposes.
- Technically: vanilla HTML/CSS/JS, one external dependency (the Lucide icon library via CDN), the browser's built-in `speechSynthesis` API for spoken audio (no pre-recorded audio files), the Web Audio API for simple tones/rhythm cues, and **no microphone/recording access anywhere** (the "Repeat" step is a self-paced timer with a learner self-confirmation button, not actual voice capture) and **no `localStorage`/backend** (progress resets each session).

**This is treated as a design precedent and a source of reusable pedagogical content and technique, not as the finished research instrument.** It already demonstrates: the target level (A1/primary), a working no-install, no-microphone, no-backend technical pattern, and a vocabulary data structure (word, phrase, Arabic gloss, emoji/image, multiple-choice "use" question) directly compatible with this project's vocabulary module. It does **not** yet have: participant/session codes, any data logging or export, listening-passage comprehension (its "listening" content is single-sentence/word matching, not the short-passage comprehension this project's Listening_Test_PrePost.md requires), or configurable difficulty tied to a confirmed grade.

**Confirmed by the student (2026-12-19): this file IS this project's prototype base.** The intervention app will be built by extending this file directly, not by starting a new codebase. The supervisor should still be informed, since the file's own page also labels it as field-teaching-practicum material — the research-specific additions below (participant codes, event logging, export, passage-level listening) are what turn it from a general teaching tool into this project's research instrument.

## 1. Purpose
This web application **is** this project's research instrument, not a separate product — every feature exists to deliver the intervention described in Methodology_Chapter_Structure.md and to generate the data described in Research_Framework.md Sections 7–8, nothing more.

## 2. Scope
### In scope
- Vocabulary activities (words, images/emoji, synthesized audio pronunciation, practice questions).
- Listening activities (short audio passages + comprehension questions) — **new relative to the existing asset**, since that file's listening content is word/sentence-level, not passage-level.
- Clear, non-evaluative feedback/hints during practice (not during the pre/post test instruments, which must match Vocabulary_Test_PrePost.md / Listening_Test_PrePost.md exactly and not be "helped" by the app).
- A simple progress/score view for the learner.
- An anonymous session/participant code system (no names collected in the app).
- A researcher/teacher view to review activity completion and export the minimum necessary data, if and only if approved.

### Out of scope (explicitly)
- Any AI feature (adaptive difficulty via ML, chatbots, generative content, AI-based pronunciation scoring). **Not required for this prototype and not to be added.**
- Any audio/video recording of students (consistent with Ethics_and_Safeguarding_Checklist.md's current assumption).
- Any collection of name, photo, location, contact details, or device-identifying profile beyond what is strictly necessary to run the session.
- Native app installation of any kind — browser-only, on a school computer lab PC, a laptop, a tablet, or a mobile browser.
- Design that hides friction from the research: the app must not auto-retry/auto-correct away every usability problem, audio failure, or confusing moment — these need to remain visible to the Classroom_Observation_Checklist.md and the app's own event log, consistent with "do not design the app in a way that hides all friction from the research."

## 3. Core modules

### 3.1 Vocabulary module
- Presents a target word/phrase with an image (emoji-based, per the existing asset's working pattern, or simple icon/illustration if the supervisor prefers) and synthesized audio pronunciation (normal and slow speed, reusing the existing asset's speed-toggle pattern).
- Practice question(s) per item (e.g., "which picture matches this word/phrase?"), with clear, immediate, non-judgmental feedback ("Not quite — try again" / "Well done"), not scored toward the research outcome measure.
- Word lists and difficulty are **data-driven** (see Data_Model_and_Privacy.md) so content can be swapped once grade/level is confirmed, without rebuilding the app.

### 3.2 Listening module
- Presents a short spoken passage (synthesized or pre-recorded — decision pending, see Section 7) followed by comprehension questions, structurally matching Listening_Test_PrePost.md (not the existing asset's single-sentence matching).
- A visible, working audio control (play, and — decision pending with supervisor — replay limited or unlimited number of times) with a clear "audio failed to play" fallback message rather than silent failure, so audio/device issues are observable, not hidden (Methodology_Chapter_Structure.md Section 8).

### 3.3 Feedback/hints
- Practice-mode feedback only (not during pre/post test administration, which must be delivered through the unmodified instruments in 03_Instruments, on paper or via a separate "test mode" with no hints, decision pending).
- Feedback is simple, encouraging, and content-specific ("Listen again — focus on the first word"), never shaming, age-appropriate.

### 3.4 Progress/score view (learner-facing)
- A simple, non-comparative view (no leaderboard, to avoid introducing a social-comparison confound not part of this study's design): stars/points for completed activities, consistent with the existing asset's "⭐ stars" pattern, but scoped to this project's own activities.

### 3.5 Session/participant code system
- At the start of each session, the learner (or, more likely, the teacher/researcher) enters a pre-assigned anonymous code (e.g., `P01`), per Ethics_and_Safeguarding_Checklist.md. No name, email, or other identifying field exists anywhere in the app.
- The code ties that session's activity data together without identifying the student; the name-to-code mapping lives only in the separate, access-restricted file described in School_Fieldwork_Protocol.md — never inside the app itself.

### 3.6 Researcher/teacher view
- A separate, access-controlled (decision pending: simple shared passcode vs. none, given no sensitive data is stored — see Section 6) view listing, per participant code: sessions completed, activities attempted/completed, and (if approved) practice-mode scores.
- An export function (CSV/JSON) producing only the minimum necessary fields (participant code, session, activity, timestamp, completion status, score where applicable) — **no export of anything resembling a personal profile.**
- This view does **not** show or export pre/post test instrument scores (those are administered and scored separately per 03_Instruments, to keep the test instruments' integrity independent of the app).

## 4. Research requirements addressed
- **Configurable content/difficulty:** word lists, passage scripts, and question sets are stored as editable data (not hard-coded per item in the page markup, unlike parts of the existing asset), so they can be finalized once grade/level is confirmed without a rebuild.
- **Consistent delivery:** every participant using the app on a given day gets the same content/sequence — no randomization of which words/passages a given session shows, unless explicitly designed as a counterbalancing feature (decision pending).
- **Minimal event logging:** only what Section 6/Data_Model_and_Privacy.md specifies — no keystroke logging, no background tracking beyond the activity events needed for the engagement/usability research questions.
- **No unnecessary personal data:** enforced by having no fields for name, contact, or location anywhere in the UI or data model.
- **Offline/low-connectivity consideration:** the app must function on a school network with limited or intermittent connectivity (Section 7) — audio playback must not silently fail if connectivity drops.
- **Accessible, age-appropriate design:** large tap targets, high-contrast readable typography, simple one-path navigation (no deep menus), consistent with the existing asset's general style, adjusted for a research context (fewer decorative distractions than a full gamified product, to avoid the "over-reliance/distraction" complication theme becoming a confound the app itself introduces).

## 5. Explicit non-requirement
**No AI feature is required or to be added** — no adaptive algorithms, no generative content, no AI-driven speech scoring. The existing asset's `speechSynthesis` use is **text-to-speech output**, a standard browser API, not an AI feature in the sense this brief means to exclude (e.g., no machine-learning personalization or chatbot).

## 6. Open decisions this PRD surfaces (see also Decisions document)
1. ~~Whether this app is built as a direct extension of `Primary_English_Listening_and_Pronunciation_Pedagogy.html`~~ — **Resolved 2026-12-19: yes, extend this file directly.**
2. Pre-recorded human audio vs. continued use of `speechSynthesis` for the listening passages specifically (comprehension of synthesized speech may differ from natural speech — a validity consideration for Listening_Test_PrePost.md).
3. Whether the researcher/teacher view needs any access control at all, given it holds no personal data — or whether a simple shared passcode is still wanted as a precaution.
4. Whether pre/post test instruments are administered inside the app (as a distinct, hint-free "test mode") or only on paper, with the app used solely for the intervention activities.

## 7. Constraints driving the technology choice (reviewed before any stack proposal)
- Must run in a school computer lab, on laptops, tablets, and mobile browsers, **without native installation**.
- Must tolerate **low/intermittent connectivity** — a computer lab or school Wi-Fi cannot be assumed reliable.
- Must be simple enough for one student researcher to build, maintain, and explain in a graduation project defense.
- Must not collect or transmit more data than necessary (Section 3.6, 3.5).
- Should, where possible, reuse the already-built, already-functional patterns in `Primary_English_Listening_and_Pronunciation_Pedagogy.html` rather than reinventing them.
See Technology_Stack_Proposal.md for the resulting recommendation.
