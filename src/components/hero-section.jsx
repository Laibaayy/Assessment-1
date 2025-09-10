import { FaApple } from "react-icons/fa";
import { SiAdidas, SiNike } from "react-icons/si";
const HeroSection = () => {
  return (
    <>
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-sm md:text-base text-gray-800 font-semibold mb-4">
                Branding | Image making
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 text-balance">
                Visual Designer
              </h1>
              <p className="text-sm md:text-base text-gray-600 mb-2">
                This is a template Figma file, turned into code using Anima.
              </p>
              <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">
                Learn more at AnimaApp.com
              </p>
              <button className="bg-gray-900 text-white px-6 md:px-8 py-3 font-medium hover:bg-gray-800 transition-colors text-sm md:text-base">
                Contact
              </button>
            </div>
            <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
              <img src="/images/woman.png" alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-8 md:py-12 ">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 md:gap-8">
            <div className="text-lg md:text-2xl font-bold text-gray-800">
              Google
            </div>
            <div className="text-lg md:text-2xl font-bold text-gray-800">
              <SiNike className="text-4xl" />
            </div>
            <div className="text-lg md:text-2xl font-bold text-gray-800">
              SAMSUNG
            </div>
            <div className="text-lg md:text-2xl font-bold text-gray-800">
              <FaApple className="text-4xl" />
            </div>
            <div className="text-lg md:text-2xl font-bold text-gray-800">
              <SiAdidas className="text-4xl" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
