import { FiArrowUpRight } from "react-icons/fi";
import { useState, useEffect } from "react";

function ProjectCard({ title, description, image, link }) {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-10 items-center">
      <div>
        <img
          src={image}
          alt={title}
          className="w-full h-64 md:h-72 object-cover rounded-xl shadow-lg"
        />
      </div>
      <div>
        <p className="text-pink-500 text-3xl font-semibold mb-4">{title}</p>
        <p className="text-gray-700">{description}</p>
        <a href={link} target="_blank" rel="noopener noreferrer">
          <button className="bg-pink-500 text-white font-bold rounded-xl p-4 flex gap-2 items-center mt-5 hover:bg-pink-600 transition">
            Visit <FiArrowUpRight />
          </button>
        </a>
      </div>
    </div>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:1000/api/project");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const result = await res.json();
      setProjects(result.data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="m-8 md:m-20">
      <div className="text-center mb-12">
        <p className="text-pink-500 font-semibold">Latest Work</p>
        <h1 className="text-4xl md:text-5xl font-bold">
          Explore my Popular <strong className="text-pink-500">Projects</strong>
        </h1>
      </div>

      {loading && (
        <p className="text-center text-gray-500">Loading projects...</p>
      )}
      {error && <p className="text-center text-red-500">Error: {error}</p>}

      <ProjectCard
        title="Explore_AURA"
        description="Explore Aura is a community-driven web platform that connects local users through jobs, services, events, and marketplaces. It allows people to find or post jobs, buy/sell/borrow items, discover nearby places and events, and connect with skilled service providers—all in one place. With user verification, ratings, multilingual support, and an interactive map, it promotes safe, localized engagement and economic opportunities within communities."
        image="/aura.png"
        link="https://duwineza24.github.io/Explore_AURA/home.html"
      />

      {projects.map((project) => (
        <ProjectCard
          key={project._id}
          title={project.title}
          description={project.description}
          image={project.image}
          link={project.link}
        />
      ))}
    </div>
  );
}

export default Projects;
