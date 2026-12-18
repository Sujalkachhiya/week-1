import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-navy text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold">
          Project<span className="text-gold">Hub</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#login"
          className="hidden md:block bg-gold hover:bg-gold/90 text-white px-5 py-2 rounded-lg transition-colors"
        >
          Login
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          &#9776;
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="hover:text-gold"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#login"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gold"
          >
            Login
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
