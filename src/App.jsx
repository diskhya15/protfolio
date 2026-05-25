import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  return (
    <>
      {/* <Navbar /> */}
      <div className="nav" >
       <h1 className="portfolio">portfolio</h1>

<div className="right">

<a href="#home">
  home
</a>
<a href="#about">
  About
</a>
<a href="#contact">
  Contact
</a>

</div>

      </div>
      <Hero />
      <About />
      <Contact />
    </>
  );
}