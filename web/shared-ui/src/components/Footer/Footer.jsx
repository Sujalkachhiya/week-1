function Footer() {
  return (
    <footer className="bg-navy text-white py-6">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ProjectHub.
          All rights reserved.
        </p>

        <p className="text-gold text-sm mt-2">
          Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}

export default Footer;
