# Sawl

A class planner for college. A static site: no server, no build step, no account.

## Features
- English and Persian (فارسی), with full right-to-left layout. Choose on first visit, change in Settings
- A + button on every page to add homework, an exam, a note or a class
- Short forms with "More options", compact schedule and history, two columns on a computer
- Live clock with Gregorian and Persian dates
- Status card for the current and next class, with a progress bar
- Weekly timetable (weeks start on Saturday)
- Postpone or move a single class session, with clash warning and undo
- Attendance and reminders for unmarked classes
- Absence tracker per class: used, limit, remaining, warnings near and at the limit
- Exams and homework: countdown, Done tick, study checklist and resources
- Notes with or without a class, pinned notes, search
- Long text folds with "Show more"
- Class colors, university website button, semester dates, holidays
- Reminders before classes and events, and the day before exams and homework
- Calendar export (`.ics`) and backup export/import
- Light and dark glass design, installable, works offline

## Absence limit
The default is **3** per class (change it in Settings or per class). When you add a class, the app shows:
- your formula, `3/16 × units`
- `3/16` of all sessions in a 16-week term (for example 32 sessions → 6)

These are only suggestions. You choose the number. Check your own university's rule.

## Deploy on GitHub Pages
1. Upload **all** of these to the root of the repository: `index.html`, `fa.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`.
2. **Settings → Pages → Deploy from a branch**, choose `main` and `/ (root)`, then save.

## Install
- Android or desktop Chrome: browser menu → **Install app** / **Add to Home screen**.
- iPhone: Safari → **Share** → **Add to Home Screen**.

Open the site once while online before using it offline.

## Backup and moving devices
**Settings → Export backup**, send the file to the other device, then **Settings → Import backup**. Importing replaces the data there. There is no automatic sync.

## Editing translations
All visible text in `index.html` goes through `t('English text')`. The Persian text is in `fa.js`, using the same English text as the key.

## Limits
- No automatic sync between devices (use backup export/import).
- Resources are links and text; files cannot be attached.
- The browser's own date and time pickers may stay Gregorian and English.

## Privacy
- `index.html` contains a built-in setup (the `HELAS` block): class names, professors, times, class links and the university link. **Anyone who can see the site or repository can read them.** Choosing "Start fresh" does not hide them.
- Your notes and attendance stay in your browser. Never commit backup or calendar files.
- Notifications work only while the app is open or running in the background (there is no server). Phones may pause background apps, so use the calendar export for anything important. Turn them on in **Settings**. On iPhone, install the app first (iOS 16.4 or later).
