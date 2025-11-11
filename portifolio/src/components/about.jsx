import Imbuga from "./imbuga";
function About() {
  return (
    <>
      <div className="grid grid-cols-2 gap-10 items-center m-20">
        <div>
          <img src="/devothe.png" alt="Devoth" className="w-96 h-96  mx-auto" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-pink-500 ">About Me</h1>
          <p className="mt-4">
            I am a dedicated software developer with a strong passion for
            creating innovative solutions. With expertise in various programming
            languages and frameworks, I strive to build applications that are
            not only functional but also user-friendly. My goal is to
            continuously learn and grow in the field of software development,
            contributing to impactful projects that make a difference.
          </p>
          <br />
          <Imbuga />
        </div>
      </div>
    </>
  );
}
export default About;
