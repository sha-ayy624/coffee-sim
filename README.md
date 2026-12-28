# Coffee Shop Microworld
 
A browser-based business game for studying whether an advisor that **explains its reasoning** helps people understand a system better than one that only gives numbers.
 
**Status:** working prototype. The pilot study has not been run yet, so there are no results.
 
## The game
 
You run a coffee shop for 10 days. Each day you choose:
 
- the price of a cup
- how many cups to stock
- how much to spend on advertising
 
Demand depends on price, advertising and some random variation. Advertising works from the next day and its effect fades over time. Unsold stock is wasted. The random variation follows the same sequence in every game, so players face the same conditions.
 
## The study
 
A rule-based advisor suggests a price, stock level and ad spend each day. Participants are assigned to one of two versions that receive the same rules for suggestions. One version also shows the reasons behind them.
 
After day 10, players rate their understanding, then answer nine questions: four on stated rules and five that apply them to new situations.
 
## Data collected
 
The game exports a CSV file with one row per day: assigned group, choices made, advisor suggestions, demand, sales, lost sales, profit, decision time and quiz score.
 
The data is downloaded to the player's computer. The app does not send it to a server.
 
## Run it locally
 
You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.
 
```bash
git clone https://github.com/sha-ayy624/coffee-sim.git
cd coffee-sim
npm install
npm run dev
```
 
Open the address shown in the terminal, usually `http://localhost:5173`.
 
## Project structure
 
| File | Purpose |
|---|---|
| `src/game.js` | Game rules |
| `src/advisor.js` | Advisor suggestions and explanations |
| `src/Quiz.jsx` | Understanding questions |
| `src/App.jsx` | Game screen, history and CSV export |
 
## Built with
 
React, JavaScript and Vite.
 
## Planned
 
- Consent screen and practice round
- Workload questionnaire (NASA-TLX)
- Online deployment
- Pilot study, subject to approval from the university guide
 
## Limitations
 
The game is much simpler than a real business, the advisor is a fixed rule and not a language model, and the planned pilot is too small for firm conclusions.
 
## Related work
 
This is a small student follow-up in an established area. See [When the AI Leaves the Tailorshop](https://arxiv.org/abs/2610.00163), which studies LLM advice in a simulated business.
 
## Author
 
Aysha Sharif, MCA (Data Driven Intelligence), PES University
 