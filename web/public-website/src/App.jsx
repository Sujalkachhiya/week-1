
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Header */}
      <header className="bg-navy text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <a href="/" className="text-2xl font-bold text-white">
            Project<span className="text-yellow-400">Hub</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="hover:text-yellow-400">Home</a>
            <a href="#about" className="hover:text-yellow-400">About</a>
            <a href="#services" className="hover:text-yellow-400">Services</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </nav>

          {/* Login Button */}
          <a
            href="#login"
            className="hidden md:block bg-gold hover:bg-yellow-700 text-white px-5 py-2 rounded-lg"
          >
            Login
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden px-6 pb-5 flex flex-col gap-4">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#login" onClick={() => setMenuOpen(false)}>Login</a>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main
        id="home"
        className="flex-1 flex items-center justify-center px-6 py-24 text-center"
      >
        <div className="max-w-3xl">

          <p className="text-gold font-semibold uppercase tracking-widest mb-4">
            Welcome to ProjectHub
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-navy leading-tight mb-6">
            Manage Your Projects Smarter
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            A modern platform designed to manage projects,
            users and operations in one place.
          </p>

          <a
            href="#about"
            className="inline-block bg-navy hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Get Started
          </a>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-sm">
            © {new Date().getFullYear()} ProjectHub. All rights reserved.
          </p>

          <p className="text-yellow-400 text-sm mt-2">
            Built with React & Tailwind CSS
          </p>

        </div>
      </footer>

    </div>
  );
}

export default App;
