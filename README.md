# Planet 1.9.2 Developer Preview

Drag projects and tasks to reorder them. Switch between calendar icons and detailed task names. Choose from 10 planet icons, 20 colours and a light or dark theme.

## Upgrading on Windows

Close Planet and run the installer. On first launch Planet backs up the existing project list to `%APPDATA%\Mineth Planner\Planet Backups` before migration. Click the Planet logo in the top left, then choose Restore pre-update backup to recover your projects. Undo last restore returns to the state saved immediately before restoring. Use the same Windows account. On first launch, saved milestones and their subtasks become individual tasks, retaining dates and completion status. Standalone tasks appear under Personal. Check your projects before removing the backup.

Web browser storage is separate. This preview is unsigned.

## Windows x64 installer

Open Actions, select a successful Windows installer run, and download the Planet-Setup artifact while signed into GitHub. Extract the ZIP before launching Planet-Setup-1.9.0.exe. The artifact includes SHA256.txt.

## Development

Install Node.js 22 and NSIS. Run `npm ci` and then `npm start` for the offline desktop app. Run `npm run dist` to package the installer into dist/. To preview the static web app, run `python -m http.server 8080` and open http://localhost:8080/.
