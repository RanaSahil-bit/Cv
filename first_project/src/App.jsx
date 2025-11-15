import React from "react";
import Intro from "./Intro";
import About from "./About";
import Objectives from "./Objectives";
import Skills from "./Skills";
import Education from "./Education";
import Experience from "./Experience";
import Portfolio from "./Portfolio";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Intro />
      <About />
      <Objectives />
      <Skills />
      <Education />
      <Experience />
      <Portfolio />
      <Contact />
    </div>
  );
}

export default App;
