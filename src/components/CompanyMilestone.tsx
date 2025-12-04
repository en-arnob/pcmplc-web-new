import React, { useState } from "react";
import { motion } from "framer-motion";

// Icon component types
type IconName =
  | "factory"
  | "award"
  | "globe"
  | "innovation"
  | "growth"
  | "team";

interface IconProps {
  iconName: IconName;
}

// Milestone type
interface Milestone {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: IconName;
}

// Stat type
interface Stat {
  label: string;
  value: string;
}

// Using common icon patterns that can be easily replaced with react-icons
const iconComponents: Record<IconName, React.FC> = {
  factory: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.5 10.5V7l-5-3-5 3v3.5L2 14v8h20v-8l-4.5-3.5zM13 18h-2v-3h2v3zm4 0h-2v-3h2v3zm-8 0H7v-3h2v3z" />
    </svg>
  ),
  award: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  ),
  globe: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  ),
  innovation: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z" />
    </svg>
  ),
  growth: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
    </svg>
  ),
  team: () => (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  ),
};

const IconComponent: React.FC<IconProps> = ({ iconName }) => {
  const Icon = iconComponents[iconName] || iconComponents.factory;
  return <Icon />;
};

const ManufacturingMilestones: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // This data structure matches what you'd receive from an API
  const milestones: Milestone[] = [
    {
      id: 1,
      year: "2001",
      title: "Incorporation of Business",
      description: "Description",
      icon: "growth",
    },
    {
      id: 2,
      year: "2004",
      title: "Initiated Commercial Production",
      description: "Description",
      icon: "factory",
    },
    {
      id: 3,
      year: "2006",
      title: "Attained ISO 9001:2005 QMS Certification",
      description: "Description",
      icon: "award",
    },
    {
      id: 4,
      year: "2010",
      title: "Converted to a Public Limited Company",
      description: "Description",
      icon: "globe",
    },
    {
      id: 5,
      year: "2012",
      title: "Awarded OPC Certificate from BIS & Initated IPO Subscription",
      description: "Description",
      icon: "innovation",
    },
    {
      id: 6,
      year: "2013",
      title:
        "Got Listed under DSE and CSE & Started Production of 3rd and 4th Units",
      description: "Description",
      icon: "team",
    },
    {
      id: 6,
      year: "2017",
      title: "Signed Agreement with FLSmidth for VRM and Installed EDXRF",
      description: "Description",
      icon: "team",
    },
  ];

  const stats: Stat[] = [
    { label: "Years of Excellence", value: "40+" },
    { label: "Countries Served", value: "50+" },
    { label: "Production Facilities", value: "15" },
    { label: "Employees", value: "10K+" },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-28">
      {/* TOP FADE TO BLEND WITH PREVIOUS COMPONENT */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />

      {/* SOFT CENTER-TOP GLOW */}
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

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center text-3xl sm:text-4xl font-extrabold text-zinc-700 mb-6"
        >
          Our Milestones
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center text-gray-600 mb-16 max-w-2xl mx-auto"
        >
          Four decades of innovation, growth, and manufacturing excellence
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-red-200 via-red-400 to-red-200 hidden md:block"></div>

          {/* Milestones */}
          {milestones.map((milestone, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative mb-16 last:mb-0"
              >
                <div
                  className={`flex flex-col md:flex-row items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`w-full md:w-5/12 ${
                      isLeft
                        ? "md:text-right md:pr-12"
                        : "md:text-left md:pl-12"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03, y: -5 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 cursor-pointer group"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                    >
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.15 + 0.2,
                        }}
                        className="text-4xl font-extrabold text-red-600 mb-3"
                      >
                        {milestone.year}
                      </motion.div>
                      <h3 className="text-xl font-bold text-zinc-700 mb-2 group-hover:text-red-600 transition-colors">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Icon */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.15 + 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                    className="relative z-10 my-4 md:my-0"
                  >
                    <motion.div
                      animate={
                        activeIndex === index ? { scale: 1.1 } : { scale: 1 }
                      }
                      transition={{ duration: 0.3 }}
                      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                        activeIndex === index
                          ? "bg-red-600 shadow-xl"
                          : "bg-white border-4 border-red-600"
                      }`}
                    >
                      <div
                        className={
                          activeIndex === index ? "text-white" : "text-red-600"
                        }
                      >
                        <IconComponent iconName={milestone.icon} />
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Spacer for alignment */}
                  <div className="hidden md:block md:w-5/12"></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center"
            >
              <span className="text-4xl font-extrabold text-red-600 mb-2">
                {stat.value}
              </span>
              <span className="text-gray-700 text-base font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ManufacturingMilestones;
