# Test report

Written by: Huiying

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- **Task:** "Reserve a table for two people on Friday evening at 20:00 on this website. Use made-up details."
- **Who took part:** a fellow learner who had never seen our site.
- **Success:** the table is reserved without help, and the confirmation "Your table is reserved." is shown.
- **Version of the site:** the live site, https://bistro-de-kade.vercel.app
- **Device and browser:** iPhone 18 Pro, Safari.
- **Place:** at home in Lokeren.
- **Date of the test:** 28 December 2026.
- **Note:** the 20:00 time showed "3 tables left", because our own test reservation was already on it.

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On the home page the user said "Hmm, where can I reserve… oh yes, here, I see it" and then used "Reserve" in the main menu, not the "Reserve a table" button on the home page. | On a phone, the site's name and the menu links take up the top of the screen, so the button on the home page is not seen at once. | Whether the user did not see the button, or simply always uses the menu. |
| 2 | On /reserve the user scrolled down and pressed "Reserve a table" on the Friday dinner card, chose 20:00 and typed made-up details without trouble. After pressing "Reserve this table", the user saw "Your table is reserved." without help: the task succeeded. | Choosing the evening and the time is clear. | None noted. |
| 3 | At the field "Note" the user asked "Do I have to write something in the note?", got no answer, and left it empty. | The word "(optional)" and the hint under the field did not make clear that the field may stay empty; the hint also said "for example" twice. | Whether other users have the same doubt. |

## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

- **Finding:** 3
- **Fixed or not fixed:** fixed, because it needed only a small change of words and it made the user hesitate.
- **What we changed:** the hint under "Note" now says "You can leave this empty. Use it only for wishes, for example an allergy or a high chair. At most 500 characters."
- **Pull request:** #4

- **Finding:** 1
- **Fixed or not fixed:** not fixed yet: it is our named follow-up (see the release check).

**Retest:** 28 December 2026, a family member who had never seen the site, on an iPhone 16, on the
live site, with the same task. She did not hesitate at "Note" and reserved the table without help.
She also found the button to reserve hard to find at first on the home page, the same as finding 1.

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** a laptop with Chrome, and the same site at 390 px wide in Chrome's responsive view.
- **What we found with the keyboard only, and at phone width:** both tasks (reserve a table, and find
  the main dishes free from Gluten on /menu) work with the keyboard only, with the focus ring always
  visible. The times are one group of choices: Tab enters it and the arrow keys move between the
  times, as in every radio group. At 390 px no page scrolls sideways.
- **Our decision:** release with a named follow-up. Follow-up: make the "Reserve a table" button
  easier to find on the home page on a phone (finding 1, seen with two users).

## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested | What could go wrong because of it |
| --- | --- |
| A screen reader on a phone | A user may not hear that a time is full, or that the form was not saved. |
| A user with a food allergy using the "Free from" filter on /menu | We tested only the reservation task with users, so we do not know yet whether the filter's words are clear. |
