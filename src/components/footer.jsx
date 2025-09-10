import {
  FaGithub,
  FaFacebook,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaBehance,
} from "react-icons/fa";
const Footer = () => {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start mb-28 md:mb-0">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">
              Lets work together
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8 leading-relaxed">
              This is a template Figma file, turned into code using Anima. Learn
              more at AnimaApp.com This is a template Figma file, turned into
              code using Anima. Learn more at AnimaApp.com
            </p>

            <div className="flex justify-center lg:justify-start space-x-3 md:space-x-4">
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaGithub className="text-white w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaFacebook className="text-white w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaGlobe className="text-white w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaInstagram className="text-white w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaLinkedin className="text-white w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <FaBehance className="text-white w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 lg:mt-0">
            <form className="space-y-4 md:space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-3 md:p-4 bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm md:text-base"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 md:p-4 bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm md:text-base"
                />
              </div>

              <button
                type="submit"
                className="bg-gray-900 text-white px-6 md:px-8 py-3 md:py-4 font-medium hover:bg-gray-800 transition-colors text-sm md:text-base"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
