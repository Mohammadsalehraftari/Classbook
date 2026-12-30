# Sawl

A class planner for college. A static site: no server, no build step, no account.

## Features
- Live clock with Gregorian and Persian dates
- Status card for the current and next class, with a progress bar
- Weekly timetable (weeks start on Saturday)
- Postpone or move a single class session, with clash warning and undo
- Attendance, reminders for unmarked classes, absence limits
- Exams and homework countdown
- Notes (Persian and English), class colors, university website button
- Semester dates and holidays
- Reminders before classes and events (5 to 60 minutes), and the day before exams and homework
- Calendar export (`.ics`) and backup export/import
- Light and dark glass design, installable, works offline

## Deploy on GitHub Pages
1. Upload **all** of these to the root of the repository: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`.
2. **Settings → Pages → Deploy from a branch**, choose `main` and `/ (root)`, then save.

## Install
- Android or desktop Chrome: browser menu → **Install app** / **Add to Home screen**.
- iPhone: Safari → **Share** → **Add to Home Screen**.

Open the site once while online before using it offline.

## Backup and moving devices
**Settings → Export backup**, send the file to the other device, then **Settings → Import backup**. Importing replaces the data there. There is no automatic sync.

## Privacy
- `index.html` contains a built-in setup (the `HELAS` block): class names, professors, times, class links and the university link. **Anyone who can see the site or repository can read them.** Choosing "Start fresh" does not hide them.
- Your notes and attendance stay in your browser. Never commit backup or calendar files.
- Notifications work only while the app is open or running in the background (there is no server). Phones may pause background apps, so use the calendar export for anything important. Turn them on in **Settings**. On iPhone, install the app first (iOS 16.4 or later).
