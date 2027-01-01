# Coffee Shop Microworld
 
A browser-based business game for studying whether an advisor that **explains its reasoning** helps people understand a system better than one that only gives numbers.
 
**Status:** working prototype. The pilot study has not been run, so there are no results.
 
## The game
 
After giving consent and playing a practice day, you run a coffee shop for 10 days. Each day you choose:
 
- the price of a cup
- how many cups to stock
- how much to spend on advertising
 
Demand depends on price, advertising and some random variation. Advertising works from the next day and its effect fades. Unsold stock is wasted. Every game uses the same random sequence, so players face the same conditions.
 
## The study design
 
A rule-based advisor suggests a price, stock level and ad spend each day. There are two versions using the same rules: one shows only the numbers, the other also explains them.
 
After day 10, players:
 
1. rate how well they understand the shop (1–7)
2. answer nine questions: four on stated rules and five applying them to new situations
3. rate their workload on six NASA-TLX scales (0–100, unweighted)
 
The planned main measure is the score on the five application questions.
 
## Data collected
 
One CSV file per player, with one row per day: assigned group, choices, advisor suggestions, demand, sales, lost sales, profit, decision time, understanding rating, question scores and workload ratings.
 
Results are saved automatically to a private Supabase storage bucket, in a separate folder for each version, under a random ID. No names are asked for.
 
## Run it locally
 
You need [Node.js](https://nodejs.org) 20.19+ or 22.12+ and a [Supabase](https://supabase.com) project.
 
```bash
git clone https://github.com/sha-ayy624/coffee-sim.git
cd coffee-sim
npm install
```
 
In Supabase, create a private storage bucket named `results` and run this in the SQL Editor:
 
```sql
create policy "participants can upload results"
on storage.objects for insert to anon
with check (
  bucket_id = 'results'
  and (storage.foldername(name))[1] in ('numbers-only', 'with-explanation')
);
```
 
Create `.env.local` in the project folder:
 
```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```
 
Then run `npm run dev`.
 
## Project structure
 
| File | Purpose |
|---|---|
| `src/game.js` | Game rules |
| `src/advisor.js` | Advisor suggestions and explanations |
| `src/Consent.jsx` | Consent screen |
| `src/Quiz.jsx` | Understanding and workload questions |
| `src/supabase.js` | Storage connection |
| `src/App.jsx` | Game flow and saving results |
 
## Built with
 
React, JavaScript, Vite, Supabase Storage and Vercel.
 
## Limitations
 
The game is much simpler than a real business, the advisor is a fixed rule and not a language model, participants play unsupervised, and the planned pilot is too small for firm conclusions.
 
## Related work
 
A small student follow-up in an established area. See Robin Welsch's preprint [When the AI Leaves the Tailorshop](https://arxiv.org/abs/2610.00163), which compares managing a simulated business with and without an LLM advisor.
 
## Author
 
Aysha Sharif, MCA (Data Driven Intelligence), PES University