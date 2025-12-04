import React from "react";
import { motion } from "framer-motion";

const stats = [
  { id: 1, value: "2004", labelTop: "Year", labelBottom: "Established" },
  { id: 2, value: "1500", labelTop: "Active", labelBottom: "Employees" },
  { id: 3, value: "3", labelTop: "Million Tons", labelBottom: "Capacity" },
  { id: 4, value: "8", labelTop: "Million Tons", labelBottom: "in 2020" },
];

const Snapshot = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-28">
      {/* TOP FADE TO BLEND WITH PREVIOUS COMPONENT */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />

      {/* SOFT CENTER-TOP GLOW FOR SEAMLESS MERGE */}
      <div className="absolute inset-0 pointer-events-none flex justify-center">
        <div
          className="absolute -top-56 w-[900px] h-[900px] rounded-full blur-[140px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(226,31,38,0.35), rgba(226,31,38,0.05), transparent 70%)",
          }}
        />

        <div
          className="absolute -top-14 w-[450px] h-[450px] rounded-full blur-[110px] opacity-15"
          style={{
            background:
              "radial-gradient(circle, rgba(120,113,108,0.30), transparent 80%)",
          }}
        />
      </div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center text-3xl sm:text-4xl font-extrabold text-zinc-700 mb-16"
      >
        Snapshot of Premier Cement
      </motion.h2>

      {/* Stats Grid */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-12 px-4 text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="flex flex-col items-center"
          >
            <span className="text-4xl font-extrabold text-red-600">
              {stat.value}
            </span>
            <span className="text-gray-700 text-lg mt-2">{stat.labelTop}</span>
            <span className="text-gray-500 text-sm">{stat.labelBottom}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Snapshot;
