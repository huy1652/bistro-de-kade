# Requirements

Written by: Enes

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A user can reserve a table for an evening time that still has a free table, with a name, an e-mail address and the number of guests, and sees a confirmation that says the table is reserved. | Task 1, "Reserve a table for an evening and time that still has a free table" (docs/brief.md, The two tasks). A local diner "reserves a table for a Friday evening" (brief, Its users). When it fails, "the kitchen does not know how many guests are coming" (brief, task 1). | On https://bistro-de-kade.vercel.app/reserve, open "Friday dinner". Choose a time that shows "tables left", type the name "Test T02-BFYF", the e-mail address test@example.com and 2 as the number of guests, and press **Reserve this table**. A page titled "Table reserved" opens, with a box that says "Your table is reserved. This is a practice project: use made-up details; no one will contact you." and, under "Your reservation", the evening and the time you chose. | passed on 28 December 2026 on the live site |
| R2 | A user cannot reserve a time that has no free table left, and sees that the time is full. | Task 1: the outcome must be "an honest confirmation" for a time "that still has a free table" (brief, task 1). The kitchen must never get more guests than it has tables (brief, The promise). | In https://bistro-de-kade.vercel.app/admin, open Time Slots and set the Places of the time 5 Feb 2027, 20:00 (Friday dinner) to the number of bookings it already has. Then on https://bistro-de-kade.vercel.app/reserve, open "Friday dinner": that time says "Full" in words and cannot be chosen, and no new booking appears in /admin. Afterwards, set Places back to 4. | passed on 28 December 2026 on the live site |
| R3 | A user can see only the dishes of one course (starter, main or dessert). | Task 2, "Find dishes on the menu for a course" (brief, The two tasks): a guest who checks the menu before coming wants to see one course at a time (brief, Its users). | On https://bistro-de-kade.vercel.app/menu, choose "Starter" under **Course** and press **Show dishes**. The address contains `course=starter`, the line above the dishes says "· Starter", and every dish card says "Starter · €" with its price. Do the same with "Main" and "Dessert": each card then says "Main" or "Dessert". | passed on 28 December 2026 on the live site |
| R4 | A user can find the dishes of a course that are free from an allergen they choose. | Task 2, "Find dishes on the menu for a course that are free from a specific allergen" (brief, The two tasks): "a guest with a food allergy who checks the menu before coming" (brief, Its users). When it fails, "a user with an allergy must call the bistro" (brief, task 2). | On https://bistro-de-kade.vercel.app/menu, choose "Main" under **Course** and "Gluten" under **Free from**, and press **Show dishes**. The line above the dishes says "· Main · free from Gluten", every card says "Main", and no card has "Gluten" in its line "Allergens: …". Choose **Free from** "Any" again and press **Show dishes**: the main dishes with gluten are back. | passed on 28 December 2026 on the live site |
| R5 | A user can see which allergens a dish contains, and for each allergen which dishes contain it. | Task 2: a guest with a food allergy must be sure of what is in a dish before coming (brief, Its users and task 2), and wants to see at once which dishes to avoid. | On https://bistro-de-kade.vercel.app/menu, click the title of a dish. Its page has the heading "Allergens" with each allergen as a link (or "No listed allergens"). Click one allergen: its page has the heading "Dishes that contain <that allergen>", and the dish you came from is in that list as a link. | passed on 28 December 2026 on the live site |
| R6 | A user can do both tasks with the keyboard only, and always sees where the focus is. | Both tasks must work for every user, also for users who cannot use a mouse (the course's accessibility requirement; brief, The two tasks). | On https://bistro-de-kade.vercel.app/, put the mouse away. Press Tab: "Skip to main content" appears first. With Tab, Shift+Tab, the arrow keys, Space and Enter only, do the check of R1 (Reserve in the menu, "Friday dinner", a time, the fields, **Reserve this table**) and then the check of R4 on /menu. Both reach the same result as with a mouse, and at every step a clearly visible green ring shows around the link, button, choice or field that has the focus. | passed on 28 December 2026 on the live site |
| R7 | A user on a phone 390 px wide can use every main page without scrolling sideways. | The local diner and the guest with an allergy check the site before they come (brief, Its users), and we expect most of them to do so on a phone. The brief does not prove the phone yet: we will ask the restaurant owner we will talk to in the next two weeks (brief, What we do not know yet) how their guests reserve. | In a browser's developer tools, switch to the responsive view at 390 px wide. Open https://bistro-de-kade.vercel.app/, /menu, a dish's page, /allergens, an allergen's page, /reserve, an evening's page, /about and /contact. On none of them is there a horizontal scrollbar, and the page cannot be moved sideways; all text, buttons and form fields fit inside the width. | passed on 28 December 2026 on the live site |
| R8 | A user knows before reserving which details are stored and that this is a practice site with made-up details. | The project's constraint "Test data only: made-up names, e-mail addresses and bookings, never real personal data" (brief, Constraints); a user who gives a name and an e-mail address must know what happens to them. | On an evening's page of https://bistro-de-kade.vercel.app/reserve, the form shows, above the **Reserve this table** button, the box "This is a practice project: use made-up details; no one will contact you." Then click **Privacy** in the footer: /privacy opens and says which details the form stores (the name, the e-mail address, the number of guests and the note). | passed on 28 December 2026 on the live site |
| R9 | A user on a phone sees the home page's main content quickly: Largest Contentful Paint under 2.5 s. | The guest who checks the site before coming (brief, Its users) wants an answer at once; when the site fails them, "a user with an allergy must call the bistro" (brief, task 2). We measure on Mobile because we expect most guests to use a phone (see R7). | On https://pagespeed.web.dev, enter https://bistro-de-kade.vercel.app/ and press **Analyze**. On the **Mobile** tab, the value of **Largest Contentful Paint** is under 2.5 s. | passed on 28 December 2026: Largest Contentful Paint 0.8 s on PageSpeed Insights, Mobile |
