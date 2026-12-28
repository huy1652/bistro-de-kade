For teams; a learner working alone can delete this file.

# Content and structure

Written by: Huiying

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Dishes: title, description, price, course and photo | What can I eat here, and what does it cost? | The bistro's made-up menu card | Content model and data, in `/admin` | Home, Menu, each dish's page, each allergen's page | written |
| Allergens: name and description, and the dishes that contain each one | Which dishes can I eat with my allergy? | The made-up allergen list for each dish on the menu card | Content model and data, in `/admin` | Allergens, each allergen's page, each dish's page, Menu (filter) | written |
| Evenings with opening hours: day, start time and end time | On which evenings is the bistro open, and until when? | The bistro's made-up opening hours: Wednesday to Sunday | Content model and data, in `/admin` | Home, Reserve, each evening's page, Contact | written |
| Time slots with free tables | At what time is there still a free table? | The made-up number of tables per time slot | Content model and data, in `/admin` | Each evening's page | written |
| Reservations: name, e-mail address, number of guests and a note | Is my table reserved? (for the host: how many guests are coming tonight?) | The reservations users send through the form; test data only | Content model and data, in `/admin` | Each evening's page (free tables), the confirmation page, `/admin` | written |
| Privacy text | What happens to the name and e-mail address I give? | The project's own rules: test data only, no real personal data | Content model and data, in `/admin` | Privacy | written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- The collections evenings, time slots and bookings are the starter's collections under our own labels (recipe R5); dishes and allergens are new. Our teacher confirmed that the renamed starter collections count as collections of our own topic.
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

Evenings, time slots and bookings are the starter's collections, which we renamed and changed
(recipe R5). Dishes and allergens are new collections.

| Collection | Its fields |
| --- | --- |
| `dishes` | title, slug, description, price, course, photo, allergens |
| `allergens` | name, slug, description, dishes (a join field: the dishes that contain this allergen) |
| `clinics`, shown as "Evenings" in `/admin` | name, slug, day, startTime, endTime, summary |
| `timeSlots` | clinic, startsAt, places (the number of tables) |
| `bookings` | timeSlot, name, email, note, groupSize (the number of guests) |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Dishes and allergens | many-to-many |
| Evenings and time slots | one-to-many: each time slot belongs to one evening |
| Time slots and bookings | one-to-many: each booking is for one time slot |

- **Our many-to-many:** dishes and allergens. Each dish's page (`/menu/[slug]`) lists the allergens
  of that dish, and each allergen's page (`/allergens/[slug]`) lists the dishes with that allergen.
- **Our drawing:** ![Our content model](content-model.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what the bistro is and when it is open, and points to reserving and the menu | Menu, Allergens, Reserve, About, Contact |
| Menu | `/menu` | Lists the dishes per course, with a filter by course and "Free from" an allergen | Each dish's page |
| Dish | `/menu/[slug]` | Shows one dish: description, price, photo and its allergens | Each allergen's page, Reserve |
| Allergens | `/allergens` | Lists the allergens | Each allergen's page |
| Allergen | `/allergens/[slug]` | Explains one allergen and lists the dishes with that allergen | Each dish's page |
| Reserve | `/reserve` | Lists the evenings the bistro is open | Each evening's page |
| Evening | `/reserve/[slug]` | Shows the time slots with free tables and the reservation form | The confirmation page |
| About | `/about` | Tells who runs the bistro and what it offers | Reserve, Contact |
| Contact | `/contact` | Gives the address, opening hours and a map | Reserve |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/reserve/[slug]/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any unknown address, such as `/does-not-exist`, shows "page not found" with a link to the home page |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Menu", "Allergens", "Reserve", "About". "Contact" and
  "Privacy" are in the footer.
- **Why users will understand these words:** guests ask for "the menu" and say they want to
  "reserve a table", so we use those words rather than "Dishes" or "Bookings". "Allergens" is the
  word restaurants print on their menus, and a guest with an allergy looks for it. "About" is the
  usual word on a restaurant site for who runs it. We put "Contact" in the footer because guests
  look there for the address and phone number.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Reserve a table

1. On the home page, the user chooses "Reserve" in the menu.
2. The Reserve page lists the evenings the bistro is open. On the "Friday dinner" card, the user
   chooses **Reserve a table**.
3. The evening's page shows its times, each with the number of "tables left", and the reservation
   form. The user chooses a time that still shows tables left.
4. The user fills in a name, an e-mail address and the number of guests, and chooses
   **Reserve this table**.
5. The confirmation page, titled "Table reserved", says: "Your table is reserved. This is a practice
   project: use made-up details; no one will contact you."

**Task 2:** Find a dish free from an allergen

1. On the home page, the user chooses "Menu" in the menu.
2. The Menu page lists the dishes. The user chooses "Main" under **Course** and "Gluten" under
   **Free from**, and chooses **Show dishes**.
3. The Menu page shows only the main courses without gluten. The user opens a dish.
4. The dish's page shows its description, its price and, under **Allergens**, the list of its
   allergens, so the user can see that gluten is not one of them.
