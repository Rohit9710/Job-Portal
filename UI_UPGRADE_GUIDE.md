# JobNest UI upgrade: how to put it on GitHub

Only the `frontend/` folder changed. The backend is untouched.

## 1. Replace the files
1. Unzip `jobnest-ui-upgrade.zip`.
2. In your project, delete the old `frontend/src` folder and `frontend/tailwind.config.js`, `frontend/index.html`.
3. Copy these from the zip into your project's `frontend/` folder (overwrite when asked):
   - `src/` (whole folder)
   - `tailwind.config.js`
   - `index.html`
   - `package.json` and `package-lock.json` (adds the `lucide-react` icon library)

## 2. Run locally
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 (the backend must be running).

## 3. Push to GitHub
```bash
git add .
git commit -m "Redesign UI: new home page, dashboard drawer, application tracker, toasts"
git push
```
Render redeploys the frontend automatically. No environment variable changes are needed.

## What's new
- New home page with search, an animated application-status card, live latest jobs and sign-up paths
- Browse jobs: search as you type, job-type filter chips, pagination, loading skeletons, empty states
- Job details: sticky apply panel that shows "You applied" and your status after applying
- Recruiter dashboard: totals, close/reopen jobs, applicants drawer with cover letter, resume link and one-click status buttons
- Post job: live preview of the job card while typing
- My applications: Applied > Shortlisted > Hired tracker for every application
- Profile: completeness meter and checklist
- Login/Register: split layout, role cards, show/hide password
- Toast notifications, mobile menu, keyboard focus styles, reduced-motion support, 404 page
