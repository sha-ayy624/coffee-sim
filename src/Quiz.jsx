import { useState } from "react";

const QUESTIONS = [
  // 0-3: rules the explanations state
  { q: "If you raise the price by ₹1, about how many customers do you lose?", options: ["1", "5", "10"], answer: "10" },
  { q: "When does advertising start to work?", options: ["Same day", "Next day", "After 3 days"], answer: "Next day" },
  { q: "What happens to an ad's effect each day after?", options: ["Stays the same", "Halves", "Doubles"], answer: "Halves" },
  { q: "What does each unsold cup cost you?", options: ["Nothing", "₹2", "₹6"], answer: "₹2" },
  // 4-8: applying the rules to new situations
  { q: "₹16 of ads adds about 8 customers. About how many does ₹64 add?", options: ["16", "24", "32"], answer: "16" },
  { q: "You spend ₹16 on ads today and nothing after. About how many extra customers come the day after tomorrow?", options: ["2", "4", "8"], answer: "4" },
  { q: "With no advertising and a price of ₹8, about how many customers do you expect?", options: ["20", "40", "60"], answer: "20" },
  { q: "You stock 50 cups, sell 40 at ₹5 each and spend nothing on ads. What is your profit?", options: ["₹100", "₹120", "₹150"], answer: "₹100" },
  { q: "You spend ₹16 on ads today and again tomorrow. About how many extra customers come the day after tomorrow?", options: ["8", "12", "16"], answer: "12" },
];

const WORKLOAD = [
  { id: "mental", q: "How mentally demanding was the game?", ends: ["Very low", "Very high"] },
  { id: "physical", q: "How physically demanding was it?", ends: ["Very low", "Very high"] },
  { id: "temporal", q: "How hurried or rushed did you feel?", ends: ["Very low", "Very high"] },
  { id: "performance", q: "How successful were you in what you were asked to do?", ends: ["Perfect", "Failure"] },
  { id: "effort", q: "How hard did you have to work?", ends: ["Very low", "Very high"] },
  { id: "frustration", q: "How stressed or annoyed did you feel?", ends: ["Very low", "Very high"] },
];

export default function Quiz({ onDone }) {
  const [understanding, setUnderstanding] = useState(null);
  const [rated, setRated] = useState(false);
  const [answers, setAnswers] = useState({});
  const [load, setLoad] = useState({});
  const [sent, setSent] = useState(false);

  if (!rated) {
    return (
      <fieldset>
        <legend>How well do you understand how the shop works?</legend>
        Not at all
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <label key={n}>
            <input type="radio" name="understanding"
              onChange={() => setUnderstanding(n)} />
            {n}
          </label>
        ))}
        Completely
        <p>
          <button onClick={() => setRated(true)} disabled={understanding === null}>
            Continue
          </button>
        </p>
      </fieldset>
    );
  }

  const complete = Object.keys(answers).length === QUESTIONS.length
    && Object.keys(load).length === WORKLOAD.length;

  function submit() {
    const correct = QUESTIONS.map((item, i) => (answers[i] === item.answer ? 1 : 0));
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    setSent(true);
    onDone({
      understanding,
      quizScore: sum(correct),
      transferScore: sum(correct.slice(4)),
      ...load,
    });
  }

  return (
    <div>
      {QUESTIONS.map((item, i) => (
        <fieldset key={i}>
          <legend>{item.q}</legend>
          {item.options.map((o) => (
            <label key={o}>
              <input type="radio" name={"q" + i}
                onChange={() => setAnswers({ ...answers, [i]: o })} />
              {o}
            </label>
          ))}
        </fieldset>
      ))}
      {WORKLOAD.map((w) => (
        <fieldset key={w.id}>
          <legend>{w.q}</legend>
          <div className="scale">
            <p className="value">
              {load[w.id] === undefined ? "Move or click the slider" : `Your answer: ${load[w.id]}`}
            </p>
            <div className="ends">
              <span>0: {w.ends[0]}</span>
              <span>50</span>
              <span>100: {w.ends[1]}</span>
            </div>
            <input type="range" min="0" max="100" step="5" value={load[w.id] ?? 50}
              onChange={(e) => setLoad({ ...load, [w.id]: Number(e.target.value) })}
              onPointerUp={(e) => setLoad({ ...load, [w.id]: Number(e.target.value) })} />
          </div>
        </fieldset>
      ))}
      <button onClick={submit} disabled={!complete || sent}>Submit answers</button>
      {sent && <p>Answers submitted. Thank you!</p>}
    </div>
  );
}