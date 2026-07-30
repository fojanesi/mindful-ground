# Mindful Ground — Family Vision Website & Social Kit

A one-page website plus an Instagram launch kit for a seven-sibling family
health vision: an international, trilingual (English/Spanish/Italian) family
bringing each sibling's gift into one whole-health practice. Live offerings
today: Laura Fojanesi (psychology-based coaching, school psychologist) and
Antonio Cordova (Precision Athlete — fitness & nutrition), serving adolescents
and adults. The site honors the older brother the family lost. Search the files
for **`[EDIT ME]`** to find every spot that needs real details.

## Files

| File | What it is |
|---|---|
| `index.html` | The full one-page website (hero, stats, our story, meet the team, approach, adolescents, quote banner, adults, programs, testimonials, FAQ, contact) |
| `styles.css` | All styling — colors, fonts, layout, animations |
| `script.js` | Mobile menu, testimonial slider, animated counters, parallax, scroll progress, back-to-top |
| `images/` | AI-generated placeholder photos (hero, about, banner) — swap for real photos anytime |
| `social-media-kit.md` | Instagram bios, content pillars, 15 post ideas, 2-week posting plan |

## Preview the site

**Easiest:** double-click `index.html` — it opens in your browser and works fully.

**Or with a local server** (from this folder in PowerShell):

```powershell
python -m http.server 8080
```

Then open http://localhost:8080

## What to edit (search for `[EDIT ME]`)

The site uses Laura's and Antonio's real names with the working brand name
**"Mindful Ground"** — find-and-replace the brand once they pick a real one.
All four program prices (Adult Total Health \$795, Teen Total Health \$595,
Coaching Only \$450, Training & Nutrition Only \$400) are invented placeholders
for Laura and Antonio to set together.

- **`index.html`** — page title/description, brand name (nav + footer), tagline,
  bio, credentials, package names/prices, testimonials, FAQ ideal-client line,
  email address, social links
- **Photos** — all images in `images/` are AI-generated placeholders (none are
  Laura or Antonio). Replace `hero.png` / `about.png` with real photos of Laura,
  `fitness.png` with a real photo of Antonio or Precision Athlete,
  `family.png` with a real photo of Laura & Antonio together (the Our Story
  section — a real sibling photo matters most here), and `students.png` with any
  real student/teen photo — keep the same filenames and nothing else needs to
  change. `banner.png` (landscape) can stay.
- **Our Story section** — the family origin story is placeholder copy written
  to sound plausible; the family should replace it with the real version
- **Family gifts section** — three sibling cards are `[Sibling]` placeholders
  and the memorial card says "Our Brother"; fill in real names, gifts, and
  one-liners, and add the late brother's name if the family wants it shown
- **Memorial lines** — review the tribute wording in Our Story and the gifts
  grid as a family before sharing widely; it should feel right to everyone
- **Students & Teens section** — includes a disclaimer that evaluations happen
  through schools and coaching is not therapy/assessment; have Laura confirm the
  wording fits what she can offer privately in her state
- **Fitness section** — describes Antonio Cordova and Precision Athlete (UWS,
  NYC, 15+ years); confirm details and the Total Body Health pricing with him
- **Stats band** — the four numbers under the hero (years studying, coaching
  hours, clients) are placeholders; update them in `index.html`
- **Contact form** — currently uses `mailto:` (opens the visitor's email app).
  For real form submissions, create a free [Formspree](https://formspree.io)
  account and replace the form's `action` attribute (comment in the HTML shows
  exactly where), or embed a [Calendly](https://calendly.com) booking widget instead
- **`social-media-kit.md`** — handle, bio links, client stories, local hashtags

## Publishing options (when ready)

1. **GitHub Pages** (free) — push this folder to a GitHub repo, enable Pages in
   settings. Free `*.github.io` URL; custom domains supported.
2. **Netlify** (free) — drag-and-drop this folder at [app.netlify.com/drop](https://app.netlify.com/drop).
   Instant live URL; custom domain ~\$12/yr from any registrar.
3. **Squarespace/Wix** (paid, ~\$16-25/mo) — easier for her to self-edit later;
   use this site as the design/copy blueprint.

A custom domain like `mindfulground.com` runs \$10-15/year (Namecheap, Cloudflare, Porkbun).

## Design reference

- Colors: sage `#4d5f48`, soft sage `#e9efe6`, cream `#faf7f1`, terracotta `#c98d5f`, ink `#2e352f`
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (headlines) +
  [Inter](https://fonts.google.com/specimen/Inter) (body) — both free via Google Fonts
