import { useState } from "react";

function Child({ sendToParent }) {
  const [text, setText] = useState("");

  return (
    <div className="child">
      <h3>Child Component</h3>

      <input
        type="text"
        placeholder="Enter message"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={() => sendToParent(text)}>
        Send to Parent
      </button>
    </div>
  );
}

export default Child;
