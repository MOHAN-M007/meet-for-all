import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Join() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const navigate = useNavigate();

  const handleJoin = () => {
    if (username && room) {
      navigate(`/meeting/${room}?user=${username}`);
    }
  };

  return (
    <div className="join-page">
      <h1>Join a Meeting</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter room ID"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />
      <button onClick={handleJoin}>Join</button>
    </div>
  );
}

export default Join;
