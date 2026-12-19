# Troubleshooting Guide — DRAFT

Field-use companion to `../04_Prototype/README_Setup_and_Run.md`. Keep a
printed copy in the room during every pilot/intervention session. Log every
issue used from this guide, however minor, in
`Unexpected_Difficulties_Log.md` or `Attendance_and_Fidelity_Log.md`'s
fidelity row for that session — do not fix something silently and move on
without a record.

## Before every session: a 2-minute pre-check (do this every time)

1. Open the app's URL on **every** device to be used that session.
2. On each device, confirm the home page loads and the GradMind logo and
   team names are visible (confirms the page loaded correctly, not a cached
   error).
3. Click through to the participant-code gate, enter a throwaway test code
   (e.g., `P00`, not an assigned participant code), and confirm a test
   sound plays (any audio-based activity) at an audible volume.
4. Clear the throwaway test session's data afterward (see
   `Data_Handling_Plan.md` — test data must never be exported or mixed with
   real participant data).
5. Only once all devices pass this check, seat students and begin.

## Device problems

| Symptom | First thing to try | If that fails |
|---|---|---|
| Device won't turn on / frozen | Restart the device | Swap to a spare device (see `Readiness_Checklist.md` §7); log which participant code was affected and for how long |
| Page won't load at all | Reload the page; check Wi-Fi indicator | Switch that device to the offline/local-server fallback (see Connectivity below); if still failing, move that student to a spare device or a paper-based fallback activity confirmed in advance with the supervisor |
| Touch/keyboard input not registering | Reload the page | Swap device; note the issue — do not continue a session on a device with unreliable input, since it affects scored responses |

## Browser problems

| Symptom | First thing to try | If that fails |
|---|---|---|
| Blank page / script error visible | Hard-refresh (clear cache for that page) | Try the alternate supported browser on that device, if one exists; log the browser/version that failed |
| Page loads but looks broken (overlapping text, missing images) | Confirm the browser is up to date | Note the browser/OS/version so it can be checked later; do not try to "work around" layout issues live — move the student to a working device |
| Researcher portal/export button does nothing | Confirm the researcher passcode was entered correctly | Reload and retry; if still failing, export can be done later from the same device/browser as long as `localStorage` was not cleared — do not clear site data to "fix" it |

## Audio problems

| Symptom | First thing to try | If that fails |
|---|---|---|
| No sound at all | Check device volume and that headphones/speaker are connected; check the browser tab is not muted | Try a different browser (speech-synthesis voice availability varies by browser/OS); if still silent, flag that device as audio-unavailable for this session and use the non-audio fallback agreed in `Readiness_Checklist.md` §9 |
| Sound plays but garbled/wrong voice/too fast | Use the app's "slow" narration toggle if available | Try a different browser; log which device/browser combination had the issue |
| One student's headphones not working | Swap headphones | Reseat that student at a working audio station; do not have them share another student's headphones mid-activity without a hygiene consideration agreed with the school |

## Connectivity problems

| Symptom | First thing to try | If that fails |
|---|---|---|
| Page was already loaded, then Wi-Fi drops | Nothing needed immediately — the app is a static page with no backend calls once loaded, so an already-open session should keep working locally | If the student needs to reload (e.g., after closing the tab by accident), connectivity must be restored first, or the device must switch to the offline/local-server fallback |
| Wi-Fi unavailable from the start | Switch to the offline/local-server fallback: run `dev-static-server.js` on a researcher laptop acting as a local server on the same local network, and point devices at that laptop's address instead of the internet URL | If no local network is possible either, that device sits out until connectivity is restored; do not substitute a different, untested activity without supervisor sign-off |

## Login / participant-code problems

| Symptom | First thing to try | If that fails |
|---|---|---|
| Code rejected as invalid format | Confirm the code matches the assigned format (e.g., `P01`) exactly, no extra spaces | Check the student's assigned code against the consent/code-assignment record; never assign a new code on the spot without updating that record |
| Student forgot/does not know their code | Check the code-assignment record (kept separately per `Data_Handling_Plan.md`) | If the record cannot be checked immediately, that student waits rather than being assigned an improvised code that would break the code-to-consent link |
| Session appears to start under the wrong code | Stop immediately; do not let the student continue | Clear that session's data for the device (per `Data_Handling_Plan.md`'s test/error-data handling), restart under the correct code, and log the near-miss in `Unexpected_Difficulties_Log.md` |
| Researcher portal passcode not accepted | Re-check for typos (passcode is case-sensitive) | Confirm the current passcode in `../04_Prototype/README_Setup_and_Run.md` has not been changed since this guide was last updated |

## General rule for every issue

1. Try the single first fix listed above.
2. If it does not resolve the issue within a reasonable time (so the
   session is not derailed), apply the stated fallback.
3. Log the issue — what happened, which participant code(s)/device(s) were
   affected, what fix worked — in `Unexpected_Difficulties_Log.md` or the
   fidelity row for that session, every time, even when the fix was quick.
4. Never invent a new, untested workaround live in the room that changes
   what is actually being measured (e.g., swapping in a different activity)
   without prior supervisor sign-off — see
   `../02_Research_Design/School_Fieldwork_Protocol.md`'s own
   troubleshooting table for the same principle at the research-design
   level.

## Status
This is a reference guide for use during real sessions. It does not itself
record that any issue has occurred — issues are recorded in
`Unexpected_Difficulties_Log.md` and `Attendance_and_Fidelity_Log.md`.
