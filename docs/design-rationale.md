For teams; a learner working alone can delete this file.

# Design rationale

Written by: Martha

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:**

  ![Home page sketched at phone width](sketch-home-phone.jpg)

  ![Home page sketched at laptop width](sketch-home-laptop.jpg)

- **What we changed between them:** In the sketches the heading was "Welcome to Bistro de Kade"; on
  the site the heading is just "Bistro De Kade" with a short intro, so the page is shorter and the
  name is read first. In the laptop sketch the menu sat above the name in its own row; on the site
  the name with a small plate icon and the menu share one row, which saves space so the buttons
  "Reserve a table" and "See the menu" are visible without scrolling.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-forest`: `#1b4332` (forest green) | The main colour. `--color-link`, `--color-focus` and `--color-brand` all point at it: links, the keyboard focus ring, the solid offset behind framed items, and the marker on the page you are on. Buttons turn forest green when you hover over them. |
| `--color-page`: `#faf7f2` (warm cream) | The page background (`html`, and shadcn's `--color-background`). |
| `--color-canvas`: `#ffffff` (white) | Cards, form fields, time choices and other surfaces on the page, and the text on dark buttons. |
| `--color-ink`: `#1f2937` (dark grey) | All running text, headings, frames, and the background of the main buttons. |
| `--color-ink-soft`: `#4b5563` (grey) | Quieter text: "(required)" and "(optional)", hints, "2 tables left", and a full time. |
| `--color-line`: `#d9d3c7` (warm grey) | Thin lines: the line under the header, and the frame around the map. |
| `--color-blue-tint`: `#e6efe9` (light green; the name is the starter's) | The footer, the hover of menu links and secondary buttons, and info boxes (`--color-info-wash`). |
| `--color-mint`: `#33dfc8` | The "success" state colour, and the mint offset of cards. Never text. |
| `--color-mint-tint`: `#b5ebe4` | Selected text, and the mint badge. |
| `--color-mint-wash`: `#e4fbf8` | The background of the home page's hero and of page titles, a chosen time, and "Saved" boxes. |
| `--color-purple`: `#705bfe` | The purple offset behind framed items. Never text. |
| `--color-purple-tint`: `#ccc2ff` | The purple badge. |
| `--color-purple-wash`: `#f1eeff` | A purple page-title background (from the starter; not used on our pages yet). |
| `--color-coral`: `#ff6868` | The "error" state colour, and the coral offset of the evening cards and the reservation form. Never text. |
| `--color-coral-tint`: `#ffb5b5` | The coral badge. |
| `--color-coral-wash`: `#fff0f0` | The background of error boxes and of a field with a problem. |
| `--color-yellow`: `#ffcf11` | The "warning" state colour. Never text. |
| `--color-yellow-tint`: `#ffeeac` | The square behind the plate icon in the header. |
| `--color-yellow-wash`: `#fff9df` | The background of warning boxes, such as "No dish matches this filter.". |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#1F2937` (ink, all text) | `#FAF7F2` (page) | 13.73:1, passes AA and AAA (normal and large text) | WebAIM Contrast Checker |
| `#FFFFFF` (canvas, text on a hovered button) | `#1B4332` (forest) | 11.07:1, passes AA and AAA (normal and large text) | WebAIM Contrast Checker |
| `#1B4332` (forest, links) | `#FAF7F2` (page) | 10.36:1, passes AA and AAA (normal and large text) | WebAIM Contrast Checker |

- **Our fonts and sizes:** One font, Hanken Grotesk (SIL Open Font Licence), for headings and text;
  if it cannot load, the browser's system font. Headings are very heavy (850, the `h1` 900). The sizes
  in `globals.css`: `--text-sm` 0.875rem, `--text-base` 1.0625rem (17 px, line height 1.65) for
  running text, `--text-lg` 1.25rem, `--text-xl` 1.5rem, `--text-2xl` 1.875rem, and two sizes that
  grow with the window: `--text-3xl` from 2.125rem to 3rem (page titles) and `--text-4xl` from
  2.625rem to 4.5rem (the home page's title). Lines of text stop at about 68 letters
  (`--container-reading: 68ch`).
- **Why these colours and fonts fit our users:** Our guests look at the site on a phone, often
  outside or in a dim room before going out to eat, and some check allergens with care. Dark grey on
  warm cream reads at 13.73:1, far above what is needed, without the hard glare of black on white.
  Cream and forest green feel like a bistro on the quay rather than an app: warm, calm and a little
  green like the water side. A body size of 17 px with wide lines keeps a menu description or an
  allergen list easy to read on a small screen, and the heavy headings let a guest find "Allergens"
  or "Reserve a table" at a glance.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | The name with the plate icon is on the first row; the five menu links wrap onto the rows below it. Then the mint hero: the tagline, the title "Bistro De Kade", the intro, and the two large buttons "Reserve a table" and "See the menu", which go onto a second line when they do not fit side by side. | The name and the menu share one row. The hero has two columns, but the home page has no photo, so the tagline, title, intro and the two buttons side by side fill the left column and the right column is empty. |
| Menu (`/menu`) | The title panel, then the filter: "Course", "Free from" and the "Show dishes" button wrap under each other. The line "5 dishes" (with the chosen course and allergen), then one column of dish cards: title as a link, course and price, and the allergens. | The two drop-downs and "Show dishes" sit in one row. The cards stay one column, at most 48rem wide, so the lines stay short. |
| Dish (`/menu/<slug>`) | "Menu ›" above the title panel. When the dish has a photo, it comes under the title. Then "Main · €14.50" with the description, then the "Allergens" list of links (or "No listed allergens"). | The same order; with a photo, the title is on the left and the photo on the right of the title panel (from 768 px). The text is at most 48rem wide. |
| Allergens (`/allergens` and `/allergens/<slug>`) | The title panel with the short explanation, then one column of links, one allergen per line. An allergen's page: "Allergens ›", its name and description, then "Dishes that contain <name>" with a link per dish. | The same single column, at most 48rem wide: a list of names reads best from top to bottom. |
| Reserve, an evening's page (`/reserve/<slug>`) | "Reserve ›" and the evening's name. Then first the "At a glance" box (When, Place, and "No deposit: you pay at the restaurant."), then "About the evening", then the reservation form. The times are one column of large choices, and the form's fields are under each other. | Two columns (from 1024 px): "About the evening" and the form on the left, "At a glance" in a 22rem column on the right. The times are two in a row. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Each time says how many tables are left ("2 tables left", "1 table left"). While the form is sent, the button says "Saving your reservation…" and cannot be pressed again. The menu says how many dishes the filter left. | The time choices and the button on each evening's page (`/reserve/<slug>`); the line above the dish cards on `/menu`. |
| Error prevention | A full time cannot be chosen: its radio button is switched off. The server also checks again, so two guests cannot take the last table at the same moment. | The time choices on each evening's page. |
| Fitts's Law | The main actions are large buttons, easy to hit with a thumb: "Reserve a table" and "See the menu" (at least 48 px high), "Show dishes" and every time choice (at least 44 px high, the whole card can be pressed). | The home page's hero, the filter on `/menu`, and the time choices and "Reserve this table" button on each evening's page. |
| Signifiers | A full time says "Full" in words, with a dashed frame and grey text, not only a colour. Links are green and underlined. The page you are on has a frame in the menu, not only another colour. | The time choices on each evening's page; every link; the main menu. |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** The reservation form, on each evening's page (`/reserve/<slug>`)

| State | What the user sees |
| --- | --- |
| Empty | "Choose a time (required)" with one choice per time, each with "2 tables left", "1 table left" or "Full"; "Your name (required)"; "Your e-mail address (required)"; "Number of guests (optional)"; "Note (optional)" with a hint under its label. Above the button, a box: "This is a practice project: use made-up details; no one will contact you." Then the button **Reserve this table**. |
| Pending | The button says "Saving your reservation…" and cannot be pressed again (the pointer shows a waiting cursor); it keeps its full colour so the words stay easy to read. A screen reader hears "Saving your reservation…" too. |
| Invalid | A "Not saved" box at the top of the form, and the keyboard focus moves to it: "Your booking was not saved. Check the field marked below." (or "Check the 2 fields marked below."), with a link to each field. Under each field its own message, for example "Choose a time.", "Enter your name.", "Enter your e-mail address in the right form, like name@example.com." or "Enter a whole number from 1 to 8, or leave it empty." Everything the user typed stays in the form. |
| Full | The last table of that time was taken while the user was typing. The "Not saved" box says "Your booking was not saved." with the link "This time is full. Choose another time.", and the same message stands under "Choose a time". No time is chosen any more, every time shows its tables left as they are now (the taken one says "Full" and cannot be chosen), and the name, e-mail address and note stay. When every time is full, the page shows "Fully booked: Every time is full." instead of the form. |
| Failed | No answer came back: a "Not confirmed" box says "We could not reach the server, so we cannot say whether your booking was saved." and "Check your internet connection and press "Reserve this table" again. You will not be booked twice." Everything typed stays. When the server answered with a problem of its own: "Your booking was not saved because of a problem on our side. Please try again in a minute." After more than 5 reservations in an hour from one device: "Too many bookings from this device. Try again in an hour." |
| Repeated | The same form sent twice (for example after a lost answer) saves one reservation: the second send opens the confirmation of that same reservation. The same form sent again for another time or another e-mail address (for example after Back) says "This form already saved a booking. Reload the page to make another booking." |
| Saved | The confirmation page (`/reserve/<slug>/booked`), titled "Table reserved", with a "Saved" box: "Your table is reserved. This is a practice project: use made-up details; no one will contact you." Under it, "Your reservation": the evening, the time and the place, and the buttons "Back to the evening" and "Home". |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** The colours are our own: warm cream, white cards, dark grey
  text and forest green instead of the starter's navy, blue and mint. The words speak of evenings,
  tables and guests ("Reserve a table", "2 tables left", "Your table is reserved."), and the header
  has a plate with a fork and a knife instead of a bicycle. The home page has two actions only,
  reserving and the menu, and no photo of bicycle tools. New pages: the menu with its two filters
  (course and "Free from" an allergen) in the address, a page per dish with its allergens, and the
  allergens pages, which list the dishes that contain each one, so the many-to-many shows from both
  sides. The contact page shows an OpenStreetMap map of where to find the bistro.
- **What we kept from the starter, and why it fits our users:** We kept the reservation form and
  everything behind it (`src/tasks/book-slot`): the time choices with the tables left, the checks,
  the "Not saved" box with links to each problem, the rule that a full time cannot be booked, the
  protection against sending the same reservation twice, and the honest confirmation. It already does
  what our first task needs: a guest on a phone reserves in one short form, never takes a table that
  is gone, and the kitchen gets one reservation per guest, never two. We also kept the font, Hanken
  Grotesk, because it is free to share and reads well at small sizes.
