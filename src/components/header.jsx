import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white py-4 md:py-6 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <button className="md:hidden p-2" onClick={() => setIsOpen(true)}>
          <div className="w-6 h-0.5 bg-gray-900 mb-1"></div>
          <div className="w-6 h-0.5 bg-gray-900 mb-1"></div>
          <div className="w-6 h-0.5 bg-gray-900"></div>
        </button>

        <div className="text-lg md:text-xl font-bold text-gray-900">Logo</div>
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            About
          </Link>
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            Work
          </Link>
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            Contact
          </Link>
        </nav>
      </div>
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-900 font-bold text-xl"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col space-y-4 px-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setIsOpen(false)}
          >
            Work
          </Link>
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;
