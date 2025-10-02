import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

function App() {
  const [displayText, setDisplayText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false); // 👈 New state
  const text = "Hi, I am Dev Muneer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(text.substring(0, index));
      index++;
      if (index > text.length) index = 0;
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 p-6 shadow-md bg-gray-800">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dev Muneer</h1>

          {/* Desktop Menu */}
          <div className="space-x-6 hidden md:flex">
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="flex flex-col space-y-4 mt-4 md:hidden">
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-blue-400">About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-blue-400">Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className="hover:text-blue-400">Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-400">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20">
        <img
          src="/myPhoto.png"
          alt="Profile"
          className="w-32 h-32 rounded-full shadow-lg mb-6 border-4 border-blue-600"
        />
        <h2 className="text-4xl font-bold mb-4">{displayText}</h2>
        <p className="text-lg text-gray-300 max-w-xl">
          A passionate Frontend Developer specializing in Html, Css, And React…
        </p>
        <div className="mt-6 space-x-4">
          <a href="#projects" className="px-6 py-2 bg-blue-600 rounded-lg shadow hover:bg-blue-700">View Projects</a>
          <a href="#contact" className="px-6 py-2 bg-gray-700 rounded-lg shadow hover:bg-gray-600">Contact Me</a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-16 bg-gray-800">
        <h3 className="text-3xl font-semibold mb-4">About Me</h3>
        <p className="text-gray-300 max-w-2xl">
          I am a passionate Frontend Developer specializing in Html, Css, And React…
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-16">
        <h3 className="text-3xl font-semibold mb-6">Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-gray-800 rounded-lg shadow">React</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">HTML</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">CSS</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">Tailwind</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">JavaScript</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">Git</div>
          <div className="p-4 bg-gray-800 rounded-lg shadow">GitHub</div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-16 bg-gray-800 flex flex-col gap-12">
        <div>
        <h3 className="text-3xl font-semibold mb-6">Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg shadow">
            <h4 className="text-xl font-bold mb-2">Gadget-Ecommerce</h4>
            <p className="text-gray-300 mb-4">
              A small app that allows the user to add products, search, mark as bought, create receipts, and print.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://my-gadget-store.vercel.app/"
                className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>
              <a href="#" className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">GitHub</a>
            </div>
          </div>
        </div>
        </div>

        <div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg shadow">
            <h4 className="text-xl font-bold mb-2">School Management System</h4>
            <p className="text-gray-300 mb-4">
              A small app that allows the user to add products, search, mark as bought, create receipts, and print.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://my-school-ruby.vercel.app/"
                className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>
              <a href="#" className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">GitHub</a>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-16">
        <h3 className="text-3xl font-semibold mb-6">Contact</h3>
        <p>Email: <a href="mailto:abdulmuneersunusi@gmail.com" className="text-blue-400">abdulmuneersunusi@gmail.com</a></p>
        <p>Phone: <a href="tel:07049183009" className="text-blue-400">07049183009</a></p>

        <a
          href="https://wa.me/2347049183009?text=Hi%20Dev%20Muneer%2C%20ina%20da%20tambaya!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          <FaWhatsapp size={20} /> Chat on WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto flex flex-col items-center">
          <p className="mb-4">© 2025 Dev Muneer. All rights reserved.</p>
          <div className="flex space-x-6 text-2xl">
            <a href="https://github.com/Abdulmunirsunusi" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/dev-muneer-517509319/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400"><FaLinkedin /></a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="https://wa.me/2347049183009" target="_blank" rel="noopener noreferrer" className="hover:text-green-400"><FaWhatsapp /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
