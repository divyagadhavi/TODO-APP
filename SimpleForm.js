import { useState } from "react";
import "./SimpleForm.css";

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Name:", name);
    console.log("Email:", email);

    setSubmitted(true);

    // clear inputs
    setName("");
    setEmail("");

    // hide success message after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <form className="simple-form" onSubmit={handleSubmit}>
      <h2>Simple Form</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit">Submit</button>

      {submitted && (
        <p className="success-msg">Submitted Successfully ✅</p>
      )}
    </form>
  );
}

export default SimpleForm;
