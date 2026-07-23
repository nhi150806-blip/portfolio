import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";

function App() {
  useEffect(() => {
  AOS.init({
    duration: 1000,
  });
}, []);

  return (

    <>

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Education />

      <Projects />

      <Contact />

      <Footer />

    </>

  );

}

export default App;
import Education from "./components/Education";
import Projects from "./components/Projects";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Contact from "./components/Contact";
import Footer from "./components/Footer";