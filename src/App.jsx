import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ecommerceImg from "./assets/ecommerce_shop.png";
import ecommerceDetailImg from "./assets/ecommerce_detail.png";
import ecommerceCartImg from "./assets/ecommerce_cart.png";
import crmImg from "./assets/Screenshot (16).png";
import crmUsersImg from "./assets/Screenshot (13).png";
import crmThree from "./assets/Screenshot (18).png";
import crmFour from "./assets/Screenshot (19).png";
import crmFive from "./assets/Screenshot (20).png";
import crmSix from "./assets/Screenshot (21).png";
import crmSeven from "./assets/Screenshot (22).png";
import bookingImg from "./assets/Screenshot (12).png";
import secIg from "./assets/Screenshot (10).png";
import thrIg from "./assets/Screenshot (9).png";
import crmUsers from "./assets/crm_dashboard.png";
import crmDash from "./assets/crm_users.png";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight") {
        setActiveSlideIndex((prev) => (prev + 1) % selectedProject.images.length);
      } else if (e.key === "ArrowLeft") {
        setActiveSlideIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const handleShowEcommerceScreenshots = () => {
    setSelectedProject({
      title: "CRM Dashboard",
      images: [
crmUsers,
crmDash,

      ],
      description: "A SaaS CRM dashboard with interactive analytics, user activity tables, and a custom dark mode."
    });
    setActiveSlideIndex(0);
  };

  const handleShowCrmScreenshots = () => {
    setSelectedProject({
      title:  "E-Commerce Store",
      images: [
        crmImg,
        crmUsersImg,
         crmThree,
       crmFour,
       crmFive,
       crmSix,
       crmSeven,
        
      ],
      description: "A premium electronic shop designed with glassmorphic layout, product filters, and checkout stats." 
    });
    setActiveSlideIndex(0);
  };

  const handleShowBookingScreenshots = () => {
    setSelectedProject({
      title: "Business Website",
      images: [
        bookingImg,
       secIg,
      thrIg,
     
     
      ],
      description: "A travel portal featuring destination discovery, resort detail cards, and date bookings."
    });
    setActiveSlideIndex(0);
  };

 
  return (
    <div className="bg-gray-950 text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center px-8 py-5 border-b border-gray-800"
      >
        <h1 className="text-xl font-bold">Aneeq.dev</h1>

        <div className="space-x-6 text-gray-300">
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white">
              {item}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="text-center py-24 px-6">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mt-4 max-w-xl mx-auto"
        >
          I build modern, responsive and scalable web applications using React,
          Django and MySQL.
        </motion.p>

      </section>

      {/* ABOUT */}
      <motion.section
        id="about"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="px-10 py-16 bg-gray-900"
      >
        <h3 className="text-2xl font-bold mb-4">About Me</h3>
        <p className="text-gray-300 max-w-3xl">
          I am a full stack web developer with experience in React, Django,
          REST APIs, and MySQL databases.
        </p>
      </motion.section>

      {/* SKILLS */}
      <section id="skills" className="px-10 py-16">
        <h3 className="text-2xl font-bold mb-6">Skills</h3>

        <div className="flex flex-wrap gap-3">
          {["React", "JavaScript", "Tailwind", "Django", "Python", "MySQL"].map(
            (skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="bg-gray-800 px-4 py-2 rounded-full text-sm"
              >
                {skill}
              </motion.span>
            )
          )}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-10 py-20">
        <h3 className="text-3xl font-bold mb-10 text-center text-white">Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* E-Commerce Project */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900/50 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-800/80 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">CRM Dashboard</h4>
              <p className="text-gray-400 text-sm mb-6">React, Tailwind, Django, MySQL</p>
            </div>

            <div className="flex gap-4">
                  <motion.a
  href="https://github.com/Aneeq-009/prime-properties"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors border border-gray-700 text-center"
>
  GitHub
</motion.a>

              <motion.button 
                onClick={handleShowEcommerceScreenshots}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg shadow-blue-600/20 transition-all"
              >
                Screenshots
              </motion.button>
            </div>
          </motion.div>

          {/* CRM Dashboard Project */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gray-900/50 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-800/80 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              <h4 className="text-2xl font-bold text-white mb-2"> E-Commerce Store</h4>
              <p className="text-gray-400 text-sm mb-6">React, Django, MySQL, Chart.js</p>
            </div>

            <div className="flex gap-4">
                  <motion.a
  href="https://github.com/Aneeq-009/e-commerce"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors border border-gray-700 text-center"
>
  GitHub
</motion.a>

              <motion.button 
                onClick={handleShowCrmScreenshots}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg shadow-blue-600/20 transition-all"
              >
                Screenshots
              </motion.button>
            </div>
          </motion.div>

          {/* Booking Website Project */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-800/80 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              <h4 className="text-2xl font-bold text-white mb-2">Booking Website</h4>
              <p className="text-gray-400 text-sm mb-6">React, Tailwind, REST API</p>
            </div>

            <div className="flex gap-4">
             <motion.a
  href="https://github.com/Aneeq-009/prime-properties"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors border border-gray-700 text-center"
>
  GitHub
</motion.a>

              <motion.button 
                onClick={handleShowBookingScreenshots}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg shadow-blue-600/20 transition-all"
              >
                Screenshots
              </motion.button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-10 py-16"
      >
        <h3 className="text-2xl font-bold mb-4 text-white">Contact</h3>

        <motion.a
  href="https://www.fiverr.com/aneeqdev"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  className="inline-block px-6 py-3 bg-green-600 rounded-full text-white"
>
  Fiverr Profile
</motion.a>
      </motion.section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 border-t border-gray-800">
        © 2026 Aneeq. All rights reserved.
      </footer>

      {/* SCREENSHOT LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-gray-950/90 border border-gray-800/80 rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 bg-gray-900/80 hover:bg-gray-800 text-gray-400 hover:text-white rounded-full transition-all duration-200 border border-gray-800 hover:border-gray-700 focus:outline-none text-lg"
              >
                ✕
              </button>

              <div className="flex flex-col lg:flex-row">
                {/* Image Section / Slider */}
                <div className="lg:w-2/3 bg-black/30 p-6 flex flex-col items-center justify-center min-h-[300px] lg:min-h-[500px] relative group select-none">
                  {/* Slider Container with Arrows */}
                  <div className="w-full relative flex items-center justify-center">
                    {/* Left Arrow Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSlideIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
                      }}
                      className="absolute left-2 z-10 flex items-center justify-center w-11 h-11 bg-gray-900/75 hover:bg-gray-800 text-white rounded-full transition-all duration-200 border border-gray-800/80 hover:border-gray-700 focus:outline-none shadow-md cursor-pointer opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                      </svg>
                    </button>

                    {/* Animated Image */}
                    <div className="w-full flex items-center justify-center overflow-hidden rounded-xl">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeSlideIndex}
                          src={selectedProject.images[activeSlideIndex]}
                          alt={`${selectedProject.title} screenshot ${activeSlideIndex + 1}`}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.25 }}
                          className="w-full h-auto max-h-[60vh] object-contain rounded-xl shadow-lg border border-gray-800/60"
                        />
                      </AnimatePresence>
                    </div>

                    {/* Right Arrow Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSlideIndex((prev) => (prev + 1) % selectedProject.images.length);
                      }}
                      className="absolute right-2 z-10 flex items-center justify-center w-11 h-11 bg-gray-900/75 hover:bg-gray-800 text-white rounded-full transition-all duration-200 border border-gray-800/80 hover:border-gray-700 focus:outline-none shadow-md cursor-pointer opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </div>

                  {/* Dot Indicators */}
                  <div className="flex gap-2 mt-4 z-10">
                    {selectedProject.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSlideIndex(idx);
                        }}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                          idx === activeSlideIndex 
                            ? "bg-blue-500 w-6 shadow-md shadow-blue-500/25" 
                            : "bg-gray-700 hover:bg-gray-650"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:w-1/3 p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-800/80 bg-gray-900/20">
                  <div>
                    <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest">Project Preview</span>
                    <h4 className="text-3xl font-bold mt-2 mb-4 text-white">
                      {selectedProject.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {selectedProject.description}
                    </p>
                    <div className="mt-4 text-xs text-gray-500 bg-gray-900/50 py-1.5 px-3 rounded-lg inline-block border border-gray-850">
                      Slide {activeSlideIndex + 1} of {selectedProject.images.length} • Use Arrow Keys to navigate
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-800/80">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-200 shadow-lg shadow-blue-600/10 cursor-pointer"
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}