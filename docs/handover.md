# Hand-over

Written by: Enes

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** https://bistro-de-kade.vercel.app
- **Repository:** https://github.com/huy1652/bistro-de-kade
- **Admin screen:** https://bistro-de-kade.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | the account `huy1652` (Huiying) |
| Vercel | the live site and its settings | Huiying's Vercel account (Hobby plan) |
| Neon | the database (connected through Vercel) | the same Vercel account |
| Vercel Blob | the images | the same Vercel account |

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | the content model and data role (Oscar) | all team members, as editors in `/admin` | 28 December 2026: time slots and the privacy page were changed in `/admin` |
| Access | the releases role (Huiying) | only Huiying can add people in GitHub and Vercel; editors in `/admin` are added by any editor in **Users** | never |
| Updates | No role yet. Gap: nobody applies security updates to the software (npm packages) after the course. | nobody yet | never |
| Monitoring | the releases role (Huiying): checks that CI is green and the Vercel deployment is Ready; the reservation with the team code and `/api/course-check` are done before each hand-in | Huiying, in GitHub and Vercel | 28 December 2026 |
| Backup and restore | No role yet. Gap: Neon keeps the database, but nobody has made a copy or tried to put one back. | nobody yet | never |
| Ownership | the releases role (Huiying). Gap: the accounts belong to one team member and must be transferred to the bistro before she leaves. | Huiying | never |

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** the editors (all team members) edit the evenings and time
  slots, the dishes and allergens, the pages (Home, About, Contact, Privacy) and Site facts; the
  bookings can be read there.
- **How a new editor gets an account:** an existing editor makes it in `/admin` → **Users**.
- **What needs a developer:** a new field, a new collection or a new page: code, a migration and a pull
  request.

## Left out, and in which order

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list of everything that is not built: your ideas, the findings in
`docs/test-report.md` that are still open, and the requirements that still say "not yet" in
`docs/requirements.md`. Put first what users and the organisation lose most without, and add a line
for each item. Under the list, say what does not work yet, was never tested or could break, and what
to do about it.

**Example:** 1. A waiting list for full events: today a user who meets a full event cannot hear that
a seat came free. Not tested: nobody has tried the reservation form with a screen reader on a phone.
Test it before the library announces the site.

</td></tr></table>

1. Finding 1 of `docs/test-report.md` (not fixed yet): on a phone, the "Reserve a table" button on the
   home page is hard to find; users go through the menu instead.
2. The items under "Not in this version" in `docs/brief.md`: online payment, a waiting list for full
   evenings, and a confirmation e-mail. The brief gives the reason for each, and when to look at it
   again.

There are no requirements with "not yet" in `docs/requirements.md`.

- **What does not work yet, or could break:** the time slots on the live site end on 6 February 2027;
  after that no time can be reserved until an editor adds new ones.
- **What to do about it:** add new time slots in `/admin` before then.

## How you will know it works

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write two or three measures, one list item each. Each measure says what is counted,
where it is read, and the number that would make the owner act. Write that number in figures.

**Example:** Seats reserved per event, read in `/admin` every week. With 0 reservations 3 days
before an event, do the reservation task yourself on the live site.

</td></tr></table>

- Reservations per evening, read in `/admin` → **Bookings** every Monday. With 0 reservations 2 days
  before an evening, do the reservation task yourself on the live site.
- Mobile Largest Contentful Paint, read on pagespeed.web.dev once a month (0.8 s on 28 December 2026).
  Above 2.5 s, look at the image sizes.

How to run, change and deploy the site safely:

<table width="100%"><tr></tr><tr><td>

**Guidance.** The lines below hold the starter's own rules and the course's default steps. Keep the
two steps "How a change goes live" and "How we go back", or change them to your own steps: who
merges, the checks that must pass, and how you go back to the version before. Vercel's **Instant
Rollback** runs no build, so go back with **Revert**.

**Example of a step of your own:** A change to the reservation form is merged only after a second
member has tried it on the preview.

</td></tr></table>

- On your own computer: `docs/guides/local-setup.md`.
- Nothing different.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.
