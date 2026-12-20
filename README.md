# SchemeSaathi — *Aapka haq, aap tak.*

**Live demo: https://schemesaathi-iota.vercel.app**

**SchemeSaathi helps people in India find the government schemes they may be eligible for, in about 2 minutes.**
Answer 8 simple questions (age, income, work, family) and see matching scholarships, pensions, health cover,
farm support, business loans and more. Each scheme shows what you get, who it's for, the documents you need,
and a link to the official site where you apply.

- **39 schemes**: central schemes plus Punjab state schemes
- **English and Hindi**
- **No sign-up, no server.** Answers never leave the user's browser.
- **Mobile-first**, with a WhatsApp share button and a save/print option

> SchemeSaathi is an independent student project, not a government website. Eligibility is a guide;
> the department running each scheme makes the final decision. Rules were last checked in December 2026.

## The problem

Millions of eligible people never claim benefits they're entitled to. Usually the reason isn't that the scheme
doesn't exist: they don't know it exists, can't tell whether they qualify, or don't know which documents to bring.
The information is spread across dozens of portals and written in official language.

## How it works

1. **8 questions.** Follow-up questions appear only when they matter: a student is asked their course, a farmer
   whether they own land. This keeps the flow short.
2. **Rules engine.** Every scheme has a small eligibility rule (`js/schemes.js`). The result is one of:
   - **Likely eligible**: the person meets every rule we can check.
   - **Worth checking**: they meet the basic rules, but the final decision depends on government lists
     (for example, the SECC list for Ayushman Bharat).
3. **Results**: sorted by how much money each scheme puts in the person's hands, with the total yearly cash
   benefit at the top, a combined document checklist, and links to the official portals.

## Run it on your computer

No installs needed; it's plain HTML, CSS and JavaScript.

```bash
cd ~/Desktop/schemesaathi
python3 -m http.server 5173
```

Then open http://localhost:5173.

Run the eligibility tests (needs Node.js 18+):

```bash
node --test tests/match.test.js
```

## Put it online for free (get your resume link)

### Option A: Netlify Drop (2 minutes, no GitHub)
1. Go to https://app.netlify.com/drop and sign up for free.
2. Drag the whole `schemesaathi` folder onto the page.
3. You get a link like `random-name.netlify.app`. Under **Site configuration → Change site name**,
   rename it to `schemesaathi` → **https://schemesaathi.netlify.app** (if the name is free).

### Option B: GitHub + Vercel (recommended: you also get a GitHub link for your resume)
1. Create a new public repository called `schemesaathi` on GitHub (no README).
2. In Terminal:
   ```bash
   cd ~/Desktop/schemesaathi
   git init
   git add .
   git commit -m "SchemeSaathi: find government schemes you're eligible for"
   git branch -M main
   git remote add origin https://github.com/<your-username>/schemesaathi.git
   git push -u origin main
   ```
3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, pick `schemesaathi`,
   leave every setting as it is (there's no build step), and click **Deploy**.
4. You get **https://schemesaathi.vercel.app** (or similar). Every `git push` updates the live site.

## Project structure

```
index.html          page shell
css/styles.css      design (light and dark, mobile-first, print styles)
js/schemes.js       the 39 schemes: text in English and Hindi, documents, links, eligibility rules
js/match.js         runs the rules for a profile, sorts results and adds up the money
js/app.js           questions, screens, language switch, sharing
tests/              eligibility tests for sample users
docs/               case-study kit (user interviews, metrics, write-up template)
```

## Adding or updating a scheme

Copy an existing entry in `js/schemes.js`, fill in the English and Hindi text, the documents, the official
`url` and `source`, and write its `check(p)` rule. Add a test case in `tests/match.test.js`, then run the tests.

## Roadmap

- More states (Haryana, Himachal Pradesh, Delhi next)
- Punjabi language
- "Remind me" for scholarship deadlines
- Anonymous, privacy-safe usage counts (for example, which schemes people match most)
