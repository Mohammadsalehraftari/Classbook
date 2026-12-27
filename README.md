# Classbook

A simple class planner for college, built as a single static HTML page. No install, no build step, no server.

## Features

- **Today:** what's on today, with one-tap attendance
- **Schedule:** the next 14 days, with one-time and repeating events (daily, weekly, every 2 weeks, monthly)
- **Classes:** professor, room, times, meeting link and passcode, course materials and description
- **History:** logged sessions and what was covered
- **Notes:** search, pin and filter by class
- **Calendar export:** an `.ics` file for Google Calendar or your phone
- **Backup:** export and import your data between devices
- Dark mode and a phone-friendly layout

## Run it

Open `index.html` in a browser.

## Deploy on GitHub Pages

1. Upload `index.html` and `README.md` to a repository (it must be public on a free account).
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site will appear at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Move data to another device

1. Open **Classes** and select **Export backup**.
2. Send the `.json` file to the other device.
3. Open the site there, go to **Classes**, select **Import backup** and choose the file.

Importing replaces the data on that device. It does not merge.

## Privacy and limits

- Data is stored in your browser (`localStorage`). Clearing site data deletes it, so export backups regularly.
- Backup and calendar files can contain meeting links and passcodes. **Do not commit them to the repository.**
- There is no automatic sync between devices.
- The app does not send notifications. Use the calendar export for reminders. It is a one-time copy, and re-importing may create duplicates.
- Fonts load from Google Fonts. Without a connection, system fonts are used.
