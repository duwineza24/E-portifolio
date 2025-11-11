import {
  FaCss3Alt,
  FaJsSquare,
  FaPhp,
  FaNodeJs,
  FaReact,
  FaHtml5,
} from "react-icons/fa";
import { useState, useEffect } from "react";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSkills = async () => {
    try {
      const res = await fetch("http://localhost:1000/api/skill");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const result = await res.json();
      console.log("Fetched result:", result);
      setSkills(result.data || []);
    } catch (err) {
      console.error("Error fetching skills:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="m-20">
      <div className="text-center">
        <p className="italic mb-6">
          My <strong className="text-pink">Skills</strong>
        </p>
        <h1 className="text-3xl mb-6">
          My <strong className="text-pink-500">Professional</strong> Skills
        </h1>
      </div>

      <div className="grid grid-cols-5 gap-10 ml-10 text-center mt-10">
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition"
          >
            <img
              src={skill.image}
              alt={skill.name}
              className="w-12 h-12 mx-auto mb-2"
            />
            <h2>{skill.name}</h2>
          </div>
        ))}

        <div className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition">
          <FaPhp className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2>PHP</h2>
        </div>

        <div className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition">
          <FaHtml5 className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2>HTML</h2>
        </div>

        <div className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition">
          <FaJsSquare className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2>JavaScript</h2>
        </div>

        <div className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition">
          <FaReact className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2>React</h2>
        </div>

        <div className="text-center pt-5 pb-3 font-bold border rounded hover:shadow-lg transition">
          <FaNodeJs className="text-4xl mb-2 text-pink-500 mx-auto" />
          <h2>Express</h2>
        </div>
      </div>
    </div>
  );
}

export default Skills;
