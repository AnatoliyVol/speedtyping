// src/App.jsx
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import Sidebar from './assets/Sidebar';
import Dayly from './assets/Dayly';
import Home from './assets/Home';
import TypingTrainer from './assets/TypingTrainer';
import Profile from './assets/Profile';
import Leaderboard from './assets/Leaderboard';

// Обёртка, чтобы использовать useLocation с Router
const AppLayout = () => {
  const location = useLocation();
  const hideSidebar = location.pathname === '/'; // на / сайдбар скрыт

  return (
    <>
      {!hideSidebar && <Sidebar />}
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/trainer" element={<TypingTrainer />} />
  <Route path="/daily" element={<Dayly />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/leaderboard" element={<Leaderboard />} />
  <Route path="/dayly" element={<Dayly />} />
</Routes>

    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
