import { FaLaptopCode, FaPencilRuler, FaLightbulb } from "react-icons/fa";
import { useState, useEffect } from "react";

function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState(null);

  const fetchServices = async () => {
    try {
      const res = await fetch("http://localhost:1000/api/service");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const result = await res.json();
      setServices(result.data);
    } catch (err) {
      console.error("Error fetching services:", err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="m-20">
      <div className="text-center">
        <p className="italic mb-6">I LIKE TO MAKE THINGS EASY AND FUN</p>
        <h1 className="text-3xl mb-6">
          My <strong className="text-pink-500">Special</strong> Services
        </h1>
      </div>

      <div className="grid grid-cols-3 gap-10">
        <div className="text-center p-6 border rounded hover:shadow-lg transition">
          <FaLaptopCode className="text-4xl mx-auto mb-4 text-pink-500" />
          <h2 className="text-2xl font-bold mb-2">Web Development</h2>
          <p>Building responsive websites using latest technologies.</p>
        </div>
        <div className="text-center p-6 border rounded hover:shadow-lg transition">
          <FaPencilRuler className="text-4xl mx-auto mb-4 text-pink-500" />
          <h2 className="text-2xl font-bold mb-2">UI/UX Design</h2>
          <p>Crafting intuitive user interfaces with focus on usability.</p>
        </div>
        <div className="text-center p-6 border rounded hover:shadow-lg transition">
          <FaLightbulb className="text-4xl mx-auto mb-4 text-pink-500" />
          <h2 className="text-2xl font-bold mb-2">Consulting</h2>
          <p>
            Providing expert advice on software strategies and best practices.
          </p>
        </div>

        {services.map((service) => (
          <div
            key={service._id}
            className="text-center p-6 border rounded hover:shadow-lg transition"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-12 h-12 mx-auto mb-2"
            />
            <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      {error && <p className="text-red-500 mt-6 text-center">{error}</p>}
    </div>
  );
}

export default Services;
