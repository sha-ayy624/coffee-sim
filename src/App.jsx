import { useState } from "react";
import { simulateRound, NOISE } from "./game";

function App() {
  const [price, setPrice] = useState(5);
  const [stock, setStock] = useState(50);
  const [adSpend, setAdSpend] = useState(0);
  const [history, setHistory] = useState([]);
  const [awareness, setAwareness] = useState(0);
  const day = history.length;
  const result = history[day - 1];

function playDay() {
  const r = simulateRound({ price, stock, adSpend }, awareness, NOISE[day]);
  setHistory([...history, { price, stock, adSpend, ...r }]);
  setAwareness(r.nextAwareness);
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