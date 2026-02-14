import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage/HomePage';
import RitualPage from './components/RitualPage/RitualPage';
import ResultPage from './components/ResultPage/ResultPage';
import DynamicBackground from './components/DynamicBackground/DynamicBackground';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <DynamicBackground />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ritual" element={<RitualPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
