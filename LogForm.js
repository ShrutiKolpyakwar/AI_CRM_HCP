import React, { useState } from "react";
import axios from "axios";

function LogForm() {
  const [form, setForm] = useState({
    hcp_name: "",
    date: "",
    topics: "",
    notes: "",
    sentiment: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
    const message = `
      Log interaction:
      HCP=${form.hcp_name},
      Date=${form.date},
      Topics=${form.topics},
      Notes=${form.notes},
      Sentiment=${form.sentiment}
    `;

    await axios.post("http://127.0.0.1:8000/ai_chat", { message });
    alert("Interaction Logged Successfully");
  }

  return (
    <div>
      <h3>Interaction Details</h3>

      <label>HCP Name</label>
      <input name="hcp_name" onChange={handleChange} />

      <label>Date</label>
      <input name="date" onChange={handleChange} />

      <label>Topics Discussed</label>
      <input name="topics" onChange={handleChange} />

      <label>Notes</label>
      <textarea name="notes" onChange={handleChange} />

      <label>Overall Sentiment</label>
      <div className="radio-group">
        <input type="radio" name="sentiment" value="Positive" onChange={handleChange}/> Positive
        <input type="radio" name="sentiment" value="Neutral" onChange={handleChange}/> Neutral
        <input type="radio" name="sentiment" value="Negative" onChange={handleChange}/> Negative
      </div>

      <button onClick={handleSubmit}>Save Interaction</button>
    </div>
  );
}

export default LogForm;
