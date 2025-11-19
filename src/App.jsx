import { useState } from 'react'
import './App.css'

import Hero from "./components/Hero.jsx";
import Header from './components/Header.jsx';
import LeftSocialBar from './components/LeftSocialBar.jsx';
import RightEmailBar from './components/RightEmailBar.jsx';
import About from './components/About.jsx';

const App = () => {
  return (
    <div className="font-sans min-h-screen w-full bg-[#0a192f]">
      <Header/>
      <Hero />
      <About />
      <LeftSocialBar />
      <RightEmailBar />
    </div>
  );
};

export default App;

