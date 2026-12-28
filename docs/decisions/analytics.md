# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Do we measure how the site is used, and with which tool?
- **The need or requirement behind it:** Our two tasks, reserve a table and find dishes free from an
  allergen (docs/brief.md, The two tasks). For now we need no numbers about them; later the bistro
  may want to know how many users start a reservation and give up.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing is measured or sent, and nothing is stored on the user's device: `track()` in `src/lib/analytics.ts` sends nothing while `NEXT_PUBLIC_ANALYTICS` is empty. No cookie banner and no extra account. | We cannot see how many users start a reservation and give up. |
| Vercel Web Analytics | Page views of the site, switched on with `NEXT_PUBLIC_ANALYTICS=vercel` (the starter has it built in). | An extra account, and on the free Hobby plan it records page views only, not our two task events (`filter_used` and `booking_saved`). |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** no analytics.
- **What we installed, and where its settings are:** nothing. `NEXT_PUBLIC_ANALYTICS` stays empty in
  Vercel's settings (checked in Vercel on 28 December 2026), so `track()` in `src/lib/analytics.ts`
  sends nothing.
- **How we checked that it does what we expected:** on 28 December 2026, on
  https://bistro-de-kade.vercel.app, the browser's Network tab filtered on "insights" showed no
  analytics request after a reload.
- **Who took part in the decision:** Berk, Enes, Martha, Huiying, Ayoub and Oscar.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** We need no numbers yet for our two tasks (reserve a table; find dishes free
  from an allergen). No analytics needs no cookie banner and no extra account. On the free Hobby plan,
  Vercel Web Analytics records page views only, not our two task events: we read this on Vercel's
  limits and pricing page, and `src/lib/analytics.ts` says the same.
- **What this evidence cannot tell us:** how many users start a reservation and give up.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** nothing: no tool is installed.
- **Who maintains it:** nobody needs to: there is no tool, only the empty setting `NEXT_PUBLIC_ANALYTICS`.
- **What we give up:** we cannot learn how many users start a reservation and give up.
- **How we could leave the tool later:** there is no tool to leave. To switch analytics on later,
  follow the steps in `docs/decisions/README.md` and `src/lib/analytics.ts`: set
  `NEXT_PUBLIC_ANALYTICS` to `vercel` and build again. Then the privacy page must say so.
- **The data it collects about our users, and whether it needs a cookie banner:** none, so no cookie
  banner is needed.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics: limits and pricing | https://vercel.com/docs/analytics/limits-and-pricing | 28 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We review it when the bistro wants to know how many users give up while reserving.
