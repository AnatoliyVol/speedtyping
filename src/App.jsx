// src/App.jsx
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import Sidebar from "./assets/Sidebar";
import Home from "./assets/Home";
import TypingTrainer from "./assets/TypingTrainer";
import Profile from "./assets/Profile";
import Leaderboard from "./assets/Leaderboard";


function App() {
  return (
    <Router>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trainer" element={<TypingTrainer />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

export default App;
