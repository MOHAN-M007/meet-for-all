import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Join from "./pages/Join";
import Meeting from "./pages/Meeting";
import "./styles/main.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Join />} />
        <Route path="/meeting/:roomId" element={<Meeting />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
