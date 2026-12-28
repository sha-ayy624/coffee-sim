import { useState } from "react";
import { simulateRound, NOISE } from "./game";
import { advise } from "./advisor";
import Quiz from "./Quiz";
import Consent from "./Consent";

function App() {
  const [price, setPrice] = useState(5);
  const [stock, setStock] = useState(50);
  const [adSpend, setAdSpend] = useState(0);
  const [history, setHistory] = useState([]);
  const [awareness, setAwareness] = useState(0);
  const [dayStart, setDayStart] = useState(() => Date.now());
  const [quiz, setQuiz] = useState(null);
  const [consented, setConsented] = useState(false);         // consent screen
  const [practising, setPractising] = useState(true);       //practice round
  const [practice, setPractice] = useState(null);          //practice round
  const day = history.length;
  const group = new URLSearchParams(window.location.search).get("group") === "b" ? "b" : "a";
  const advice = advise(awareness, day);

function playDay() {
  if (practising) {
    setPractice(simulateRound({ price, stock, adSpend }, 0, 0));
    return;
  }
  const seconds = Math.round((Date.now() - dayStart) / 1000);
  const r = simulateRound({ price, stock, adSpend }, awareness, NOISE[day]);
  setHistory([...history, { group, price, stock, adSpend, seconds, advisedPrice: advice.price, advisedStock: advice.stock, advisedAds: advice.adSpend, ...r }]);
  setAwareness(r.nextAwareness);
  setDayStart(Date.now());
}

function startGame() {
  setPractising(false);
  setPrice(5);
  setStock(50);
  setAdSpend(0);
  setDayStart(Date.now());
}

function downloadCSV() {
  const keys = ["group", "price", "stock", "adSpend", "advisedPrice", "advisedStock", "advisedAds", "demand", "sold", "lostSales", "profit", "seconds"];
  const header = ["day", ...keys, ...Object.keys(quiz)].join(",");
  const rows = history.map((d, i) => [i + 1, ...keys.map((k) => d[k]), ...Object.values(quiz)].join(","));
  const file = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "coffee-results.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

if (!consented) {
  return <Consent onAgree={() => {
    setConsented(true);
    setDayStart(Date.now());
  }} />;
}

  return (
    <main>
      <h1>Coffee Shop</h1>
      {!practising && day < 10 && (
        <div>
          <p>Advisor suggests: price ₹{advice.price}, stock {advice.stock}, ads ₹{advice.adSpend}</p>
          {group === "b" && (
            <ul>
              <li>{advice.why.price}</li>
              <li>{advice.why.stock}</li>
              <li>{advice.why.adSpend}</li>
            </ul>
          )}
        </div>
      )}
      {practising && (
        <div>
          <p>Practice day: this one does not count.</p>
          {practice && <p>Sold {practice.sold} cups. Profit: ₹{practice.profit}</p>}
          <button onClick={startGame}>Start the real game</button>
        </div>
      )}
      <label>
        Price (₹)
        <input type="number" min="1" max="8" value={price}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setPrice(Number(e.target.value))} />
      </label>
      <label>
        Stock (cups)
        <input type="number" min="0" value={stock}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setStock(Number(e.target.value))} />
      </label>
      <label>
        Advertising (₹)
        <input type="number" min="0" value={adSpend}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setAdSpend(Number(e.target.value))} />
      </label>
      <button onClick={playDay} disabled={day >= 10}>
        Next day
      </button>
      <p>Days played: {day} / 10</p>
      {day === 10 && (
        <p>Total profit: ₹{history.reduce((sum, d) => sum + d.profit, 0)}</p>
      )}
      {day === 10 && <Quiz group={group} onDone={setQuiz} />}
      {day === 10 && quiz !== null && (<button onClick={downloadCSV}>Download CSV</button>)}
      {day === 10 && quiz !== null && (
        <p>Please email the downloaded file to ayshashaikh1571@gmail.com. Thank you!</p>
      )}
      {history.length > 0 && (
        <table style={{ margin: "20px auto", borderSpacing: "16px 4px" }}>
          <thead>
            <tr>
              <th>Day</th><th>Price</th><th>Stock</th><th>Ads</th>
              <th>Sold</th><th>Lost</th><th>Profit</th>
            </tr>
          </thead>
          <tbody>
            {history.map((d, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>₹{d.price}</td>
                <td>{d.stock}</td>
                <td>₹{d.adSpend}</td>
                <td>{d.sold}</td>
                <td>{d.lostSales}</td>
                <td>₹{d.profit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default App;