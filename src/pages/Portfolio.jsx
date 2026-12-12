import React from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

// Sample projects
const projects = [
  {
    id: 0,
    title: "Enterprise E-commerce",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 1,
    title: "Healthcare Management System",
    imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Financial Analytics Dashboard",
    imageUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Mobile Banking App",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 4,
    title: "Online Learning Platform",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 5,
    title: "Social Media Dashboard",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Project Management Tool",
    imageUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80"
  }
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">


      {/* Hero Section */}
      <div className="relative w-full h-[60vh] sm:h-[70vh] mt-16">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80"
          alt="Company Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center px-6">
          <h1 className="text-white text-3xl sm:text-5xl font-bold text-center max-w-3xl">
            Transforming Ideas into Digital Reality. <br /> We build innovative solutions for businesses.
          </h1>
        </div>
      </div>

      {/* Main Highlight Card */}
      <section className="section-spacing">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
              alt="Highlighted Project"
              className="w-full h-96 object-cover"
            />
            <h2 className="text-3xl sm:text-4xl font-bold text-center py-6">
              Enterprise E-commerce
            </h2>
          </motion.div>
        </div>
      </section>

      {/* 6 Cards Grid */}
      <section id="projects" className="section-spacing">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(1).map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col items-center"
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-72 sm:h-80 md:h-64 lg:h-72 object-cover"
                />
                <h3 className="text-2xl sm:text-3xl font-bold mt-4 mb-6 text-center px-4">
                  {project.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="section-spacing bg-white border-[#013b4f] px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center text-black"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Are You Ready to Build Something Amazing?
          </h2>

          <p className="text-lg sm:text-xl text-black/90 mb-10">
            Whether you’re looking to launch a new product, improve your digital
            presence, or learn cutting-edge technologies — we’re here to help.
          </p>

          <button
            className="bg-[#013b4f] text-white font-semibold px-8 py-4 rounded-full
                 hover:bg-[#013b4f] transition duration-300 shadow-lg"
            onClick={() => {
              window.location.href = "/contact";
            }}
          >
            Let’s Connect
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
