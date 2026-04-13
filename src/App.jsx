import React from 'react';
import './styles/main.css';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import AlgoPlayground from './components/AlgoPlayground';
import SafetyProposal from './components/SafetyProposal';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <Timeline />
      <AlgoPlayground />
      <SafetyProposal />
    </div>
  );
}

export default App;
