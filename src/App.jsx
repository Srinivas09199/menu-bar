import React from 'react';
import TopBanner from './components/TopBanner/TopBanner';
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import HeroSection from './components/HeroSection/HeroSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <TopBanner />
      <Header />
      <Navigation />
      <HeroSection />
    </div>
  );
}

export default App;