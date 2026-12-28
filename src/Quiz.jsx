import { useState } from "react";

const QUESTIONS = [
  { q: "If you raise the price by ₹1, about how many customers do you lose?", options: ["1", "5", "10"], answer: "10" },
  { q: "When does advertising start to work?", options: ["Same day", "Next day", "After 3 days"], answer: "Next day" },
  { q: "What happens to an ad's effect each day after?", options: ["Stays the same", "Halves", "Doubles"], answer: "Halves" },
  { q: "What does each unsold cup cost you?", options: ["Nothing", "₹2", "₹6"], answer: "₹2" },
  { q: "₹16 of ads adds about 8 customers. About how many does ₹64 add?", options: ["16", "24", "32"], answer: "16" },
];

// NASA-TLX, unweighted ("raw") version
const WORKLOAD = [
  { id: "mental", q: "How mentally demanding was the game?", ends: ["Very low", "Very high"] },
  { id: "physical", q: "How physically demanding was it?", ends: ["Very low", "Very high"] },
  { id: "temporal", q: "How hurried or rushed did you feel?", ends: ["Very low", "Very high"] },
  { id: "performance", q: "How successful were you in what you were asked to do?", ends: ["Perfect", "Failure"] },
  { id: "effort", q: "How hard did you have to work?", ends: ["Very low", "Very high"] },
  { id: "frustration", q: "How stressed or annoyed did you feel?", ends: ["Very low", "Very high"] },
];

export default function Quiz({ onDone }) {
  const [answers, setAnswers] = useState({});
  const [load, setLoad] = useState({});
  const [sent, setSent] = useState(false);

  const complete = Object.keys(answers).length === QUESTIONS.length
    && Object.keys(load).length === WORKLOAD.length;

  function submit() {
    const quizScore = QUESTIONS.filter((item, i) => answers[i] === item.answer).length;
    const q5Correct = answers[4] === QUESTIONS[4].answer ? 1 : 0;
    setSent(true);
    onDone({ quizScore, q5Correct, ...load });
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
          {w.ends[0]}
          <input type="range" min="0" max="100" step="5" value={load[w.id] ?? 50}
            onChange={(e) => setLoad({ ...load, [w.id]: Number(e.target.value) })}
            onPointerUp={(e) => setLoad({ ...load, [w.id]: Number(e.target.value) })} />
          {w.ends[1]}
        </fieldset>
      ))}
      <button onClick={submit} disabled={!complete || sent}>Submit answers</button>
      {sent && <p>Answers saved. Thank you!</p>}
    </div>
  );
}