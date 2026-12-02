# Project brief

Written by: Martha

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** Bistro De Kade helps local diners to reserve a table online and check allergen-friendly dishes in advance, so that the kitchen knows how many guests are coming each evening.
- **Who runs it:** Bistro De Kade is a neighbourhood bistro on the quay in Ghent, run by a small team.
- **What it offers:** Dinners from Wednesday to Sunday.
- **Real or made up:** Made up.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A local diner | Reserves a table for a Friday evening | A saved reservation and an honest confirmation of the evening, time and number of guests |
| A guest with a food allergy | Checks the menu before coming | The dishes of a course that are free from their allergen |
| The bistro's host | Opens the reservations of an evening in /admin to plan the tables | The number of reservations and guests for that evening |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://www.thefork.be | 2026-12-02 | It shows free times as buttons before asking for any details. |
| https://www.opentable.com | 2026-12-02 | It asks for the number of guests first. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| How many guests come without a reservation | We will ask a restaurant owner we know during the next two weeks. |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Reserve a table for an evening and time that still has a free table.
   - **Type:** Transactional
   - **Outcome:** The reservation is saved and the user sees an honest confirmation.
   - **When it fails:** The kitchen does not know how many guests are coming.
2. **Task 2:** Find dishes on the menu for a course that are free from a specific allergen.
   - **Type:** Informational
   - **Outcome:** The user knows which dishes of that course they can eat.
   - **When it fails:** A user with an allergy must call the bistro.

**Why task 1 must work first:** Reservations are the only way the kitchen learns how many guests are coming each evening, and that is what the bistro needs from the site. When task 2 fails, a user with an allergy can still call the bistro, but nothing replaces a reservation that was lost.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The team has six students and about ten weeks; no budget.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payment | The project allows no payments, and guests pay at the table. | Guests who reserve and do not come cost the bistro more than one table a week. |
| A waiting list for full evenings | We found no need for one yet. | Evenings are fully booked more than a week ahead. |
| A confirmation e-mail | The confirmation on screen is enough for now, and sending e-mail needs a mail service. | Task 1 works and users in our tests say they need the details of their reservation afterwards. |
