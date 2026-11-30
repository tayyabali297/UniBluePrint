# Website new look

What changed
- 18 pages rebuilt in the new look (home, about, three pillars, Campus and Course Connect, Course Compass, download, businesses, universities, contact, FAQs, waitlist, placements, safety, Weekly Blueprint, parents, press).
- New footer, trial banner and nav link for academic placements. Sitemap updated.
- Kept as before: pricing, join, budgeting, blog, help, how it works, free trial, partners, sign in and dashboards.
- Old page files are still in the repo, so any page can be switched back in `src/App.jsx`.

Forms (no database change needed)
- Waitlist: `early_access_signups`, source tag in the `source` column.
- Placement applications: `team_applications`.
- College calls: `partnership_enquiries`.
- Contact, university and business forms use their existing tables.

Known limits
- The new look is light only. Dark mode is not on the website yet.
- Legal pages still show the old registered office. The footer no longer does.
