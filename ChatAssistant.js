import React, { useState } from "react";
import axios from "axios";

function ChatAssistant() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  async function sendMessage() {
    const res = await axios.post("http://127.0.0.1:8000/ai_chat", { message });
    setResponse(res.data.response);
  }

  return (
    <div>
      <h3>AI Assistant</h3>

      <textarea
        placeholder="Type meeting summary..."
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Ask AI</button>

      <p className="ai-response">
        <b>AI Response:</b> {response}
      </p>
    </div>
  );
}

export default ChatAssistant;
