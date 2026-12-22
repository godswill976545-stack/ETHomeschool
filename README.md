# Excellent Tutors Homeschool — Website

A complete, responsive marketing website for **Excellent Tutors Homeschool (ETHomeschool)**, Fidjrossè Plage, Cotonou, Republic of Benin.

Built as a fast, dependency-free static site: plain HTML, CSS and JavaScript. No build step or framework is required.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, accreditation strip, K-12 highlights, why we exist, programs overview, the ET difference, promise and process, primary/secondary pathways, final call to action |
| `programs.html` | Accredited K-12 overview, four program details, activities and clubs, subjects, exams, and learning locations (center, home, online) |
| `about.html` | Story, mission and vision, values, teaching approach, accreditation and memberships, commitment to parents, school leadership and ownership |
| `admissions.html` | Admissions journey (get in touch, free trial, apply, welcome pack), full-time/part-time options, year groups, fees and payment plans, "is it the right fit?", FAQ accordion, and enquiry form |
| `contact.html` | Contact cards, enquiry form, OpenStreetMap location map, and "what happens next" |
| `404.html` | Custom not-found page |
| `robots.txt`, `sitemap.xml` | Basic search-engine files |

---

## Preview locally

From the project folder:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173/` in a browser.

You can also simply double-click `index.html`, although a local server is recommended so fonts, map embedding and external links behave normally.

---

## Project structure

```
.
├── index.html
├── programs.html
├── about.html
├── admissions.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── logo-mark.svg
│   ├── fonts/               # Locally hosted Fraunces + Plus Jakarta Sans
│   └── images/              # Optimised site imagery and og-cover.jpg
│       └── partners/        # Official NBVLC, CVS and UNHS logos
├── css/
│   ├── base.css             # Tokens, typography, buttons, header/footer, forms
│   ├── home.css             # Home page sections
│   ├── inner.css            # Inner page heroes + Programs page
│   ├── pages.css            # About, Admissions, Contact pages
│   └── responsive.css       # Tablet/mobile breakpoints + reduced motion
└── js/
    └── main.js              # Nav, reveals, FAQ accordion, scrollspy, enquiry forms
```

---

## Key business details used

- **Name:** Excellent Tutors Homeschool School (ETHomeschool)
- **Proprietor:** Dr. Owokade Olusegun
- **Affiliation:** An affiliate of America Benin Educational Services — an independent, private online/on-site school
- **Ownership:** Owned by America Benin Educational Services, Cotonou Registered Company IFU: 1201501776302
- **Location:** C/1809, Fidjrosse Plage, Behind Residence Hotel Celine, Fidjrosse, Cotonou, Republic of Benin
- **Phone / WhatsApp:** +229 01 90 91 91 09
- **Email:** info@ethomeschool.com
- **Director email:** director@ethomeschool.com
- **Accreditation:** Accredited by New Brunswick Virtual Learning Centre, Canada
- **Memberships:** Canadian Virtual School (Ontario, Canada); University of Nebraska High School (Lincoln, Nebraska, USA)
- **Programs:** Accredited K-12 online, on-site and hybrid school; live teaching + self-paced program; USA/Canada-accredited diploma and transcripts; qualified teachers with American and Canadian curriculum; Personal Learning Support Specialist (LSS); College Guidance and Advisory Council; social clubs and extracurricular activities
- **Year groups:** Primary Year 1–5; Secondary Year 6–8, Year 9–10, Year 11–12
- **Fees (2026/2027):** Available on request; exclusive of VAT (where VAT applies, the cost is absorbed by the school). Payment plans: upfront; 40% deposit + 3 equal instalments (2% surcharge, received 3 days before term starts); 40% deposit + up to 7 monthly instalments (3% surcharge); 40% deposit + up to 10 monthly instalments (8% surcharge)

### Where to edit contact details

Search and replace across all `.html` files:

- `+2290190919109` — `tel:` links
- `2290190919109` — WhatsApp links
- `+229 01 90 91 91 09` — visible phone number
- `info@ethomeschool.com` — main email
- `director@ethomeschool.com` — director email

In `js/main.js`, update `WHATSAPP_NUMBER` and `ADMISSIONS_EMAIL` at the top if either changes.

---

## Editing the design

Open `css/base.css` and edit the `:root` tokens at the top:

- Navy, teal, coral, gold, cream and text colors
- Font families: `Fraunces` for display headings, `Plus Jakarta Sans` for body/UI
- Shadows, radii and header height

Brand fonts are hosted locally in `assets/fonts/` so the site does not rely on Google Fonts at runtime.

---

## How the enquiry forms work

Both the Admissions and Contact forms are static-friendly:

1. JavaScript validates the fields and shows inline errors.
2. **Send via WhatsApp** opens WhatsApp with a formatted message ready to send to `+229 01 90 91 91 09`.
3. **Send by email instead** opens the visitor's email app with the message addressed to `info@ethomeschool.com`.
4. Visiting `admissions.html?program=tutoring` (or `k12`, `homeschooling`, `exam-prep`, `study-skills`, `activities`) pre-selects that program in the form.

No enquiry data is stored on the website. To collect submissions in a dashboard or inbox instead, connect a service such as Formspree, Getform, Basin or Netlify Forms and replace the `data-enquiry-form` submit logic in `js/main.js`.

---

## Images and credits

Photography is sourced from free Unsplash images and stored locally in `assets/images/`. They are **illustrative stock photos**, not actual students or staff of Excellent Tutors Homeschool. Replace them with real, consented photos of your center, tutors and students when available.

| File | Unsplash photographer |
| --- | --- |
| `hero-child.jpg` | Sipho Ngondo |
| `about-students.jpg`, `about-tutor.jpg`, `tutor-standing.jpg`, `primary-boy.jpg` | Vitaly Gariev |
| `tutor-helping.jpg` | Storyzangu Hub |
| `homeschool-group.jpg` | Rewired Digital |
| `exam-prep.jpg` | ishakah rumbani |
| `study-skills.jpg` | Santi Vedrí |
| `online-learning.jpg` | UK Black Tech |
| `cotonou.jpg` | Yanick Folly |
| `child-writing.jpg` | Christopher Akinlade |

Licence: [Unsplash License](https://unsplash.com/license). Fonts: Fraunces and Plus Jakarta Sans under the SIL Open Font License.

The logo mark, favicon and social share cover (`assets/images/og-cover.jpg`) were created for this site based on the supplied flyer branding.

### Partner logos

The accreditation and membership logos in `assets/images/partners/` were taken from the institutions' official websites:

| File | Institution | Official source |
| --- | --- | --- |
| `nbvlc.png` | New Brunswick Virtual Learning Centre (official spelling is "Centre") | [nbvlc.nbed.ca](https://nbvlc.nbed.ca/) |
| `cvs.webp` | Canadian Virtual School | [canadianvirtualschool.ca](https://canadianvirtualschool.ca/) |
| `unhs.svg` | University of Nebraska High School | [highschool.nebraska.edu](https://highschool.nebraska.edu/) |

These marks remain the property of their respective institutions and are used here to identify the school's stated accreditation and memberships. Confirm current brand guidance or permission with each partner before publishing.

---

## Before publishing: quick checklist

- [ ] Confirm the exact accreditation and membership wording with New Brunswick Virtual Learning Centre, Canadian Virtual School and University of Nebraska High School.
- [ ] Confirm all advertised exams and subjects (IGCSE, AS/A-Level, SAT, AP, TOEFL, IELTS, WAEC, NECO, etc.) are currently offered.
- [ ] Verify the phone/WhatsApp number and both email addresses.
- [ ] Replace stock photography with real center photos (with consent).
- [ ] Add actual fee amounts for 2026/2027 once confirmed (the fees section currently states prices are available on request).
- [ ] Add confirmed schedules, age groups and registration details for sports/clubs activities.
- [ ] Consider adding confirmed class sizes, opening hours and term dates.
- [ ] Update `https://excellenttutors.com/` in canonical, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt` if you use a different domain.
- [ ] Submit `sitemap.xml` in Google Search Console after launch.

---

## Domain

- Your email now uses **ethomeschool.com**, so launching the site at `https://ethomeschool.com` is the natural choice.
- Canonical URLs, Open Graph tags, JSON-LD, `sitemap.xml` and `robots.txt` still use `https://excellenttutors.com/`. Update them to `https://ethomeschool.com/` when you publish on that domain.
- If you keep both domains, redirect `excellenttutors.com` to `ethomeschool.com`.

---

## Publishing

Any static host works because there is no build step:

- **Netlify / Cloudflare Pages:** drag and drop the project folder, or connect a Git repository. `404.html` is picked up automatically.
- **Vercel:** import the folder as a static project.
- **GitHub Pages:** push the folder to a repository and enable Pages. `404.html` is used for missing routes.
- **cPanel / shared hosting:** upload the contents to `public_html`.

After publishing, test the WhatsApp button, both forms, the map embed and every page on a real phone.
#   E T H o m e s c h o o l 
 
 