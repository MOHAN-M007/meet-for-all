import React from "react";
import VideoGrid from "../components/VideoGrid";
import ControlsBar from "../components/ControlsBar";
import ChatPanel from "../components/ChatPanel";

function Meeting() {
  return (
    <div className="meeting-page">
      <VideoGrid />
      <ControlsBar />
      <ChatPanel />
    </div>
  );
}

export default Meeting;
