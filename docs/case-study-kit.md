# SchemeSaathi case-study kit

For business analyst, product and consulting roles, the app is only half the story. Recruiters want to see that you
**found a real problem, talked to users, made decisions with data, and measured the result.** This kit gives you
everything to do that in about 2 weeks.

---

## Step 1: Talk to 10–15 real people (week 1)

Aim for a mix: 3–4 students, 2–3 farmers or farm workers, 2–3 elderly people or their children, 2–3 daily-wage
workers, shopkeepers or street vendors. Family, your hostel's staff, the canteen, a nearby village or market all
work. Each conversation takes about 10 minutes.

**Before showing the app**
1. Have you or your family ever received help from a government scheme? Which one?
2. How did you find out about it?
3. Is there a scheme you think you might qualify for but haven't applied to? What stopped you?
4. When you need information about a scheme, where do you go or who do you ask?
5. What was the hardest part of applying (finding it, understanding the rules, documents, the website, travel)?

**Then hand them your phone with SchemeSaathi open. Don't help unless they're stuck.**
6. Watch: where do they hesitate? Which question confuses them? (Write it down.)
7. Did they find a scheme they didn't know about? Which one?
8. On a scale of 1–5, how useful was this? Why?
9. Would you share it with someone? Who?
10. What's one thing you would change?

**Record in a simple sheet:** person type, age group, schemes they already knew, new schemes found, time taken,
confusing step, usefulness 1–5, quote.

---

## Step 2: Metrics to track

| Metric | What it shows | How to measure |
|---|---|---|
| **New schemes discovered per user** | The core value: "found something I didn't know" | Interviews: schemes matched minus schemes they already knew |
| **Completion rate** | Is the flow short and clear enough? | % of testers who reach the results page |
| **Time to results** | Is "2 minutes" true? | Stopwatch during tests |
| **Most confusing question** | Where to improve | Most frequent hesitation in your notes |
| **Usefulness score** | Overall satisfaction | Average of the 1–5 ratings |
| **Share intent** | Word-of-mouth potential | % who said they'd share it |
| **₹ value unlocked** | Impact in money terms | Sum of "₹ a year" for schemes users found *and* said they'd apply to |

**Headline you're aiming for:** *"In tests with 15 users, SchemeSaathi helped people discover an average of X
schemes they didn't know about, worth ₹Y a year, in under 2 minutes."*

---

## Step 3: Act on what you learn (week 2)

Pick the **top 2–3 issues** from the interviews and fix them (I can help make the changes). Examples of what you
might find: "the income question confused people → added a monthly/yearly switch", or "elderly users wanted
Punjabi → added Punjabi". Then re-test with 3–5 people and compare the numbers. This before → after story is
exactly what product and consulting interviewers ask about.

---

## Step 4: One-page case study (template)

**Problem.** Millions of eligible Indians miss government benefits because information is scattered and hard to
understand. *(Add 1–2 facts from your interviews, for example "9 of 15 people couldn't name a scheme they qualified for.")*

**Users.** Who you talked to and what they struggled with (2–3 quotes).

**Solution.** SchemeSaathi: 8 questions → personalised list of schemes with benefits, documents and official links.
English and Hindi, mobile-first, no sign-up, no data stored.

**Key decisions (and why).**
- 39 well-checked schemes instead of hundreds of unchecked ones → accuracy builds trust.
- Two result levels ("Likely eligible" vs "Worth checking") → honest about what can't be checked.
- No login or server → privacy and zero cost to run.
- Sorted by money value → the most impactful schemes first.

**Results.** Your metrics table from Step 2, before and after your fixes.

**What I'd do next.** More states, Punjabi, deadline reminders, partnering with a college or NGO to reach more people.

---

## Resume lines (pick one, fill in your real numbers)

**SchemeSaathi** — *Government benefits finder* | [Live demo] | [GitHub]
- Built a bilingual (English/Hindi) web app that matches users to 39 central and Punjab government schemes from
  8 questions, with eligibility rules checked against official sources.
- Interviewed 15 users across students, farmers and workers; users discovered an average of **X** new schemes worth
  **₹Y**/year; improved completion from **A%** to **B%** after redesigning the income question.

Only put numbers on your resume that you actually measured.

---

## Interview prep: questions you should be ready for

- Why this problem? How did you validate that it's real?
- How did you decide which 39 schemes to include?
- How do you know the eligibility rules are correct? What happens if a rule changes?
- How would you measure success if this had 100,000 users?
- How would you make money from this, or should it be free? (Think: government partnerships, NGOs, CSR, banks.)
- Haqdarshak and the government's myScheme already exist. How is yours different? *(Simpler, mobile-first,
  instant results with no sign-up, document checklist, Punjab focus. Studying them is part of your research.)*
- How does the code work? Be ready to walk through `js/schemes.js` and one `check` rule.
