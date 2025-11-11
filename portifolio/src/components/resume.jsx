import { FaGraduationCap, FaBook, FaSchool } from "react-icons/fa";
import { useState, useEffect } from "react";

function Resume() {
  const [resumes, setResumes] = useState([]);
  const [error, setError] = useState(null);

  const fetchResumes = async () => {
    try {
      const res = await fetch("http://localhost:1000/api/resume");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const result = await res.json();
      setResumes(result.data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  return (
    <div className="m-20">
      <div className="text-center">
        <p className="italic mb-6">MY RESUME</p>
        <h1 className="text-3xl mb-6">
          Real <strong className="text-pink-500">Problem Solutions</strong>{" "}
          Experience
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-10">
        <div className="border text-center hover:shadow-lg p-6 rounded transition">
          <FaSchool className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2 className="text-2xl font-bold mb-4">Education</h2>
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-10">
              <h3>Programming Class</h3>
              <span className="text-pink-500">September 2024 – Present</span>
            </div>
            <p>Learning programming languages and development methodologies.</p>
          </div>
        </div>

        <div className="border text-center hover:shadow-lg p-6 rounded transition">
          <FaBook className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2 className="text-2xl font-bold mb-4">Courses</h2>
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-10">
              <h3>Web Development Camp</h3>
              <span className="text-pink-500">June 2023 – August 2023</span>
            </div>
            <p>
              Completed an intensive camp covering HTML, CSS, JavaScript, and
              modern frameworks.
            </p>
          </div>
        </div>

        {resumes.map((resume) => (
          <div
            key={resume._id}
            className="border  text-center hover:shadow-lg p-6 rounded transition"
          >
            {resume.image && (
              <img
                src={resume.image}
                alt={resume.title || "Resume Image"}
                className="w-12 h-12 mx-auto mt-2"
              />
            )}

            {resume.title && (
              <h2 className="text-2xl font-bold mb-2">{resume.title}</h2>
            )}
            <div className="grid grid-cols-2 gap-10">
              {resume.name && <p className="font-semibold">{resume.name}</p>}
              {resume.date && (
                <span className="text-pink-500">{resume.date}</span>
              )}
            </div>
            {resume.description && <p className="mt-2">{resume.description}</p>}
          </div>
        ))}
      </div>

      {error && <p className="text-red-500 mt-6 text-center">{error}</p>}
    </div>
  );
}

export default Resume;
