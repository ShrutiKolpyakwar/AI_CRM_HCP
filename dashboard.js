import React from "react";
import LogForm from "./LogForm";
import ChatAssistant from "./ChatAssistant";

function Dashboard() {
  return (
    <div className="dashboard">
      
      {/* Left Panel */}
      <div className="panel left-panel">
        <LogForm />
      </div>

      {/* Right Panel */}
      <div className="panel right-panel">
        <ChatAssistant />
      </div>

    </div>
  );
}

export default Dashboard;
