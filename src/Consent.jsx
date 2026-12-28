import { useState } from "react";

export default function Consent({ onAgree }) {
  const [adult, setAdult] = useState(false);
  const [agree, setAgree] = useState(false);

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", textAlign: "left" }}>
      <h1>Before you start</h1>
      <p>This is an independent student project by Aysha Sharif about how people make decisions in a business game.</p>
      <ul>
        <li>You will run a coffee shop for 10 days and answer a few questions. It takes about 10 minutes.</li>
        <li>The game records your choices, decision times and answers. It does not ask for your name.</li>
        <li>At the end you download a file and send it to me. I will store it under an ID number, not your name.</li>
        <li>Taking part is voluntary. You can stop at any time by closing the page.</li>
        <li>Questions, or want your data deleted? Email- ayshashaikh1571@gmail.com.</li>
      </ul>
      <label style={{ display: "block" }}>
        <input type="checkbox" checked={adult}
          onChange={(e) => setAdult(e.target.checked)} />
        I am 18 or older
      </label>
      <label style={{ display: "block" }}>
        <input type="checkbox" checked={agree}
          onChange={(e) => setAgree(e.target.checked)} />
        I have read this and agree to take part
      </label>
      <button onClick={onAgree} disabled={!adult || !agree}>Start</button>
    </main>
  );
}