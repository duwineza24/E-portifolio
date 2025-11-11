import Imbuga from "./imbuga";
import { FaPaperPlane } from "react-icons/fa";
function Contact() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2 m-20">
        <div>
          <p>Get In Touch</p>
          <p className="text-3xl">
            Let's Talk For Your Next
            <strong className="text-pink-500"> Projest(s)</strong>
          </p>
          <p className="pt-4 pb-4">
            Discuss Project or just say hi---connect via email or through o
            phone call
          </p>
          <Imbuga />
        </div>
        <div>
          <form>
            <div className="grid grid-cols-2 gap-1 font-bold">
              <div className="mb-7">
                <label htmlFor="fullName">
                  Full Name <strong className="text-pink-500">*</strong>{" "}
                </label>
                <br />
                <input
                  className="w-[90%] h-[90%] mt-3 mb-2 pl-3 border rounded-lg bg-grey-200"
                  type="text"
                  name=""
                  id=""
                  placeholder="Devothe"
                />
                <br />
              </div>
              <div className="mb-7">
                <label htmlFor="email">
                  Email<strong className="text-pink-500">*</strong>
                </label>
                <br />
                <input
                  className="w-[90%] h-[90%] mt-3 mb-2 pl-3 border rounded-lg bg-grey-200"
                  type="email"
                  name=""
                  id=""
                  placeholder="devothe@gmail.com"
                />
                <br />
              </div>
              <div className="mb-7">
                <label htmlFor="phoneNumber">Phone Number</label>
                <br />
                <input
                  className="w-[90%] h-[90%] mt-3 mb-2 pl-3 border rounded-lg bg-grey-200"
                  type="phone"
                  name=""
                  id=""
                  placeholder="+250 0384 3943"
                />
                <br />
              </div>
              <div className="mb-7">
                <label htmlFor="subject">Subject</label>
                <br />
                <input
                  className="w-[90%] h-[90%] mt-3 mb-2 pl-3 border rounded-lg bg-grey-200"
                  type="text"
                  name=""
                  id=""
                  placeholder="I have a project for you"
                />
                <br />
              </div>
            </div>
            <div>
              <label htmlFor="message">
                Message <strong className="text-pink-500">*</strong>
              </label>
              <br />
              <textarea
                className="w-[95%] h-[100px] mt-3 mb-2 pl-3 border rounded-lg bg-grey-200"
                name=""
                id=""
              ></textarea>
            </div>
            <button className="bg-pink-500 p-5 rounded-xl flex gap-3">
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
export default Contact;
