# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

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

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we connect the site to another service, and to which one?
- **The need or requirement behind it:** Users who reserve a table need to find the bistro on the quay
  in Ghent (docs/brief.md, What the site is for). The contact page already gives the address and the
  e-mail address as text.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The address as text only on /contact. It sends no data to anyone and needs no account. | A user must look up the way in another app. |
| An OpenStreetMap map | A map with a marker on /contact (recipe R11), and a link to the same map on its own page. No account and no key. | OpenStreetMap receives the user's internet (IP) address when the map loads, and our privacy page must say so. |
| A booking calendar (Cal.com) | A second way to book a time. | It needs an account, and next to our own reservation form a second booking tool would confuse users. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** an OpenStreetMap map on /contact (recipe R11).
- **What we installed, and where its settings are:** the `<iframe>` in
  `src/app/(site)/contact/page.tsx`, with the title "Map: where to find Bistro De Kade", and the link
  "Open the map on its own page" under it. Its settings are the `bbox` and `marker` numbers in its
  address. No account and no key.
- **How we checked that it does what we expected:** on 28 December 2026 we opened /contact on the live
  site on a phone and on a laptop: the map shows the marker, and the link "Open the map on its own
  page" under it works.
- **Who took part in the decision:** Berk, Enes, Martha, Huiying, Ayoub and Oscar.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** The map needs no account and no key, and it shows the way to the bistro on the
  page where users look for the address; we read OpenStreetMap's tile usage policy and privacy policy.
  We did not choose Cal.com, because our reservation form already does the booking: a second booking
  tool would confuse users and needs an account.
- **What this evidence cannot tell us:** how many users look at the map.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** no account and no key; the time to change the `bbox` and `marker` numbers when the place changes.
- **Who maintains it:** our team: the `bbox` and `marker` numbers in `src/app/(site)/contact/page.tsx`.
- **What we give up:** a booking calendar from another service: the reservation form stays the only way
  to book.
- **How we could leave the service later:** remove the `<iframe>` and the link under it from
  `src/app/(site)/contact/page.tsx`, and the sentence about the map from the privacy page.
- **The personal data that leaves our site, and whether it needs a cookie banner:** OpenStreetMap
  receives the user's internet (IP) address when the map loads; our privacy page says so. No cookie
  banner is needed for this embed.
- **What happens to our site when the service is down:** the address and the e-mail address are still
  shown as text above the map.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap Foundation: Tile Usage Policy | https://operations.osmfoundation.org/policies/tiles/ | 28 December 2026 |
| OpenStreetMap Foundation: Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 28 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We review it when the bistro moves, or when OpenStreetMap changes its tile usage policy.
