import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

function Imbuga() {
  return (
    <>
      <div className="flex space-x-4 mt-6 text-2xl">
        <FaGithub className="hover:text-pink-500 cursor-pointer" />
        <FaLinkedin className="hover:text-pink-500 cursor-pointer" />
        <FaTwitter className="hover:text-pink-500 cursor-pointer" />
        <FaFacebook className="hover:text-pink-500 cursor-pointer" />
        <FaInstagram className="hover:text-pink-500 cursor-pointer" />
      </div>
    </>
  );
}
export default Imbuga;
