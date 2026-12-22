# Canada For Africa Group website

Plain HTML, CSS and a little JavaScript. No build step: open `index.html` in a browser, or upload the folder to any web host.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Welcome: about, vision, values, impact, featured project, latest news, testimonials, partners, FAQ |
| `services.html` | Our Services and the five areas of action |
| `projects.html` | Projects & Impact: impact figures, the Burundi school project, completed projects |
| `team.html` | Board, advisory committee and staff volunteers |
| `diaspora-corner.html` | The Diaspora Corner, grouped by year (2020 to 2026) |
| `events.html` | Events & Involvement: upcoming events and a timeline, latest first |
| `news.html` | News and articles (the new blog page) |
| `get-involved.html` | Donate (goal bar, gift amounts, Zeffy), beyond donations, Youth Network sign-up, volunteer form, partner with us |
| `contact.html` | Contact details and form |

The header, footer and menu are written once in `js/site.js`. Edit the `NAV` list there to change the menu on every page.

## English and French

Every piece of text is written twice, side by side:

```html
<h2 data-l="en">Our Services</h2><h2 data-l="fr">Nos services</h2>
<a href="..."><span data-l="en">Read more</span><span data-l="fr">Lire la suite</span></a>
```

The EN | FR switch in the header shows one language and hides the other, and the visitor's choice is remembered. When you add text, always add both versions. The French was translated for this draft and should be reviewed by a French speaker.

## Adding a news article

In `news.html`, copy one `<article class="post">` block, give it a new `id`, put it at the top, and write both languages. Put the photo in `img/`. Each article has a "Share on LinkedIn" button.

## Diaspora Corner

Each year is a `<div class="year-panel" id="y2026">` with a matching button at the top. To add a new year, add a button and a panel; the newest year comes first and opens by default.

## Donations and Zeffy

1. Create a free Zeffy account for the organization and a donation form (one-time and monthly, with a project choice).
2. In `get-involved.html`, replace the block marked `ZEFFY` with the embed code from Zeffy.
3. Set the real goal and amount raised on `<div class="goal" data-goal="10000" data-raised="3250">`. The bar and "left to reach the goal" update automatically.

## Forms

The contact, volunteer, Youth Network and partnership forms send through [Web3Forms](https://web3forms.com) to info@canafgroup.org. They post in the background, show "Sending…", then a clear success or error message; if sending fails or takes more than 15 seconds, visitors are asked to email info@canafgroup.org.

Setup: create an access key at web3forms.com with info@canafgroup.org, then put the key in the `access_key` field of each form in `contact.html` and `get-involved.html` (4 places). For a copy to germaine.basita@canafgroup.org, either add a forwarding rule in the info@ mailbox (free), or add her as a recipient on a paid Web3Forms plan.

## Content still to provide

Marked on the pages with a yellow "To complete" note:

- Burundi school project: school name and place, photos, objectives, progress, challenges, needs
- Real testimonials, with permission
- Partner list and logos, confirmed
- Real donation goal; amounts for the $50, $100 and $200 gifts
- Photos for the UN sessions in New York (April 2025) and Geneva (April 2024), the Parliament Hill reception (May 2023) and the March 2020 event

Dates to confirm: the Africa Study Group conference is listed as October 2024, as on its poster (the request said March 2024), and the African Union anniversary reception as May 29, 2023, as in the Diaspora Corner (the request said March 2023).

## Accessibility

- Light backgrounds everywhere, including Events (the old black page is gone).
- Colour contrast meets WCAG AA; most text meets AAA:

| Text / background | Ratio |
| --- | --- |
| Body text `#2b1a10` on white | 16.7:1 |
| Secondary text `#5c4636` on sand `#fdf1e3` | 7.9:1 |
| Red `#b3122e` links on white | 6.9:1 |
| White on red buttons | 6.9:1 |
| Peach `#f8c999` on dark brown | 11.0:1 |

- Skip link, visible keyboard focus, labelled form fields, 44px touch targets, and the year tabs work with a keyboard.

## Images

Images in `img/` were copied from the current canafgroup.org and resized for the web. Replace any with higher-resolution originals using the same file name.

## Hosting (GitHub Pages)

The site is served by GitHub Pages at https://canafgroup.org (see the `CNAME` file). Old WordPress addresses such as `/services/` or `/may-2025/` have small redirect pages in folders of the same name, so existing links keep working.

When you change `css/site.css` or `js/site.js`, bump the `?v=` date on their links in every page so browsers load the new copy.
