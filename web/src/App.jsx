
import { Header, Footer, Button } from "@projecthub/shared-ui";

function App() {
  const handleGetStarted = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-[75vh] flex items-center justify-center px-6 py-24 text-center"
        >
          <div className="max-w-3xl">
            <p className="text-gold font-semibold uppercase tracking-widest mb-4">
              Welcome to ProjectHub
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-navy leading-tight mb-6">
              Manage Your Projects Smarter
            </h1>

            <p className="text-gray-600 text-lg mb-8">
              A modern platform designed to manage projects, users and
              operations in one place.
            </p>

            <Button onClick={handleGetStarted}>
              Get Started
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-white px-6 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-navy mb-5">
              About ProjectHub
            </h2>
            <p className="text-gray-600 leading-7">
              ProjectHub is designed to make project management easier.
              Manage users, projects and operations through one platform.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="px-6 py-20 text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-navy mb-10">
              Our Services
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Project Management",
                  description: "Organize and manage your projects efficiently.",
                },
                {
                  title: "User Management",
                  description: "Manage users and their information.",
                },
                {
                  title: "Admin Dashboard",
                  description: "Monitor and manage platform operations.",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  className="bg-white p-8 rounded-xl shadow-sm"
                >
                  <h3 className="text-xl font-bold text-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-white px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-navy mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600">
            Have questions? Get in touch with our team.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
