import { useState } from "react";
import Child from "./Child";
import "./Parent.css";

function Parent() {
  const [message, setMessage] = useState("Waiting for child message...");

  const receiveMessage = (childMsg) => {
    setMessage(childMsg);
  };

  return (
    <div className="page-center">
      <div className="box">
        <h2>Parent Component</h2>
        <p>{message}</p>

        <Child sendToParent={receiveMessage} />
      </div>
    </div>
  );
}

export default Parent;
