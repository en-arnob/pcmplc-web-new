import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Replace these with your actual project images
import Mega1 from "../assets/projects/1546489486481.png";
import Mega2 from "../assets/projects/1547957896678.png";
import Mega3 from "../assets/projects/1564830488386.png";
import Mega4 from "../assets/projects/1547957958632.png";

const images = [
  { src: Mega1, title: "Padma Bridge" },
  { src: Mega2, title: "Rooppur NPP" },
  { src: Mega3, title: "Metro Rail" },
  { src: Mega4, title: "Tunnel" },
  { src: Mega2, title: "Rooppur NPP" },
  { src: Mega3, title: "Metro Rail" },
];

const MegaProjectsGallery = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* Radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Red glow from center-left */}
        <div
          className="absolute left-0 top-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-30 animate-pulse -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(226,31,38,0.45), rgba(226,31,38,0.08) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute left-1/4 top-1/2 w-[350px] h-[350px] rounded-full blur-[110px] opacity-12 animate-pulse -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(120,113,108,0.25), rgba(255,255,255,0.02))",
          }}
        />

        {/* Green glow from right */}
        <div
          className="absolute right-0 top-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 animate-pulse -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(0,168,107,0.35), rgba(0,168,107,0.08) 70%, transparent 100%)",
          }}
        />
      </div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-3xl sm:text-4xl font-extrabold text-zinc-700 text-center mb-12 px-4"
      >
        Mega Projects Gallery
      </motion.h2>

      {/* Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setOpenIndex(i)}
              className="relative block rounded-3xl overflow-hidden focus:outline-none"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              {/* Glow background behind each image */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-50 to-gray-50 opacity-50 blur-[18px] z-0 pointer-events-none" />
              <motion.img
                src={img.src}
                alt={img.title}
                className="relative z-10 w-full h-64 sm:h-72 object-cover rounded-3xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                loading="lazy"
              />
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-800">
                  {img.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ backgroundColor: "rgba(30,60,120,0.45)" }} // bluish transparent
            onClick={() => setOpenIndex(null)}
          >
            <motion.img
              src={images[openIndex].src}
              alt={images[openIndex].title}
              className="max-h-[90%] max-w-[90%] rounded-2xl shadow-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MegaProjectsGallery;
