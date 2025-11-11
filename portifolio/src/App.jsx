import { useState } from "react";
import "./App.css";
import { FaSun, FaMoon } from "react-icons/fa";
import Head from "./components/head";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Resume from "./components/resume";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Contact from "./components/contact";
import { Routes, Route, Link } from "react-router-dom";
function App() {
  const [black, setBlack] = useState(false);

  return (
    <>
      <div
        className={`${
          black ? "bg-black text-white" : "bg-white text-black"
        } min-h-screen transition-colors duration-300`}
      >
        <nav>
          <div className="grid grid-rows-1 grid-cols-[90%_10%]">
            <div className="ml-5 mt-5  ">
              <Head />
            </div>

            <div className="flex justify-end mr-5 mt-5">
              <button
                onClick={() => setBlack(!black)}
                className="flex items-center space-x-2 px-4 py-2 border rounded hover:bg-gray-200 transition"
              >
                {black ? <FaSun /> : <FaMoon />}
              </button>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
