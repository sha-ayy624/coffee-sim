import { useState } from "react";

const QUESTIONS = [
  { q: "If you raise the price by ₹1, about how many customers do you lose?", options: ["1", "5", "10"], answer: "10" },
  { q: "When does advertising start to work?", options: ["Same day", "Next day", "After 3 days"], answer: "Next day" },
  { q: "What happens to an ad's effect each day after?", options: ["Stays the same", "Halves", "Doubles"], answer: "Halves" },
  { q: "What does each unsold cup cost you?", options: ["Nothing", "₹2", "₹6"], answer: "₹2" },
  { q: "₹16 of ads adds about 8 customers. About how many does ₹64 add?", options: ["16", "24", "32"], answer: "16" },
];

export default function Quiz({ group, onDone }) {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function submit() {
    const total = QUESTIONS.filter((item, i) => answers[i] === item.answer).length;
    setScore(total);
    onDone(total);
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
      <button onClick={submit}
        disabled={Object.keys(answers).length < QUESTIONS.length || score !== null}>
        Submit answers
      </button>
      {score !== null && <p>Answers saved. Thank you!</p>}
    </div>
  );
}