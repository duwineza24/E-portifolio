import { Link } from "react-router-dom";
function Head() {
  return (
    <>
      <div className="grid grid-rows-1 grid-cols-2 gap-10 p-4">
        <div className="italic font-bold text-2xl">
          <p>
            <strong className="text-pink-500">D</strong>evoth
            <strong className="text-pink-500">E</strong>
          </p>
        </div>
        <div className="flex justify-end space-x-15 font-medium text-[18px]">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/resume">Resume</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/project">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </>
  );
}

export default Head;
