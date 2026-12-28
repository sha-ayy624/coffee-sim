import { useState } from "react";
import { simulateRound, NOISE } from "./game";

function App() {
  const [price, setPrice] = useState(5);
  const [stock, setStock] = useState(50);
  const [adSpend, setAdSpend] = useState(0);
  const [history, setHistory] = useState([]);
  const [awareness, setAwareness] = useState(0);
  const [dayStart, setDayStart] = useState(() => Date.now());
  const day = history.length;

function playDay() {
  const seconds = Math.round((Date.now() - dayStart) / 1000);
  const r = simulateRound({ price, stock, adSpend }, awareness, NOISE[day]);
  setHistory([...history, { price, stock, adSpend, seconds, ...r }]);
  setAwareness(r.nextAwareness);
  setDayStart(Date.now());
}

function downloadCSV() {
  const keys = ["price", "stock", "adSpend", "demand", "sold", "lostSales", "profit", "seconds"];
  const header = ["day", ...keys].join(",");
  const rows = history.map((d, i) => [i + 1, ...keys.map((k) => d[k])].join(","));
  const file = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "coffee-results.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

  return (
    <main>
      <h1>Coffee Shop</h1>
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
      {day === 10 && (
        <button onClick={downloadCSV}>Download CSV</button>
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