import React from "react";
import Imbuga from "./imbuga";
import { FaDownload } from "react-icons/fa";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <div className="grid grid-cols-2 gap-10 items-center m-20">
        <div>
          <p>HELLO I'M </p>
          <br />
          <h1 className="text-4xl font-bold text-pink-500 ">Devothe</h1>
          <p className="text-2xl mt-4">A Passionate Software Developer </p>
          <br />
          <p>
            I am a dedicated software developer with a strong passion for
            creating innovative solutions. With expertise in various programming
            languages and frameworks, I strive to build applications that are
            not only functional but also user-friendly. My goal is to
            continuously learn and grow in the field of software development,
            contributing to impactful projects that make a difference.
          </p>
          <br />
          <div className="grid grid-cols-2 gap-3">
            <button className="mt-6 px-6 mr-10 py-3 bg-pink-500 text-white flex gap-3 rounded hover:bg-pink-600 transition">
              <a
                href="/CV.pdf"
                download="My_CV.pdf"
                className="flex items-center gap-2"
              >
                Download CV
                <FaDownload />
              </a>
            </button>
            <button className="mt-6 px-6 py-3 bg-pink-500 text-white rounded hover:bg-pink-600 transition">
              <Link to="/contact">Hire Me</Link>
            </button>
          </div>

          <Imbuga />
        </div>
        <div>
          <img src="/devothe.png" alt="Devoth" className="w-96 h-96  mx-auto" />
        </div>
      </div>
    </>
  );
}
export default Home;
