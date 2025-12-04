import React from "react";
import { motion } from "framer-motion";
import {
  FaCogs,
  FaWarehouse,
  FaFlask,
  FaBalanceScale,
  FaClipboardCheck,
  FaLifeRing,
} from "react-icons/fa";

const qualitySteps = [
  {
    id: 1,
    title: "Selected Source",
    subtitle: "of Raw Materials",
    icon: <FaLifeRing />,
    color: "#E21F26",
  },
  {
    id: 2,
    title: "Right Proportion",
    subtitle: "Mixing",
    icon: <FaCogs />,
    color: "#F59E0B",
  },
  {
    id: 3,
    title: "Finished",
    subtitle: "Goods Storage",
    icon: <FaWarehouse />,
    color: "#10B981",
  },
  {
    id: 4,
    title: "Modern",
    subtitle: "Quality Testing",
    icon: <FaFlask />,
    color: "#3B82F6",
  },
  {
    id: 5,
    title: "Precise",
    subtitle: "Weight",
    icon: <FaBalanceScale />,
    color: "#8B5CF6",
  },
  {
    id: 6,
    title: "Quality Survey",
    subtitle: "From Market",
    icon: <FaClipboardCheck />,
    color: "#EC4899",
  },
];

const QualityProcess = () => {
  return (
    <section className="relative bg-white py-8 overflow-hidden">
      {/* Central radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/3 top-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20 animate-pulse -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(226,31,38,0.35), transparent 70%)",
          }}
        />
        <div
          className="absolute right-1/4 top-1/3 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 animate-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(0,168,107,0.25), transparent 80%)",
          }}
        />
      </div>

      {/* Section Title */}
      <motion.div
        className="relative z-10 text-center px-4 mb-20"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-700">
          Consistent Quality
        </h2>
        <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
          Committed to Consistency
        </p>
      </motion.div>

      {/* Steps Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 gap-16">
        {qualitySteps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {/* Icon with vibrant color background and subtle glow */}
            <div className="relative w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30 animate-pulse"
                style={{ background: step.color }}
              />
              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl"
                style={{ background: step.color }}
              >
                {step.icon}
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              {step.title}
            </h3>
            <p className="text-gray-600 mt-1">{step.subtitle}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer description */}
      <motion.p
        className="relative z-10 text-center mt-16 text-gray-700 max-w-3xl mx-auto px-4 text-2xl"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        Rigorous Quality Control Feedback Loop.
      </motion.p>
      <motion.p
        className="relative z-10 text-center text-gray-700 max-w-3xl mx-auto px-4 text-lg"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        Premier Cement got pre-selected in several mega projects due to
        submitting sample bag for testing from market directly.
      </motion.p>
    </section>
  );
};

export default QualityProcess;
