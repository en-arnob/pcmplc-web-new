import HeroImage from "../assets/welcome_pic.png";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { motion } from "framer-motion";

const BD_COLORS = {
  green: "#006A4E",
  greenLight: "#00A86B",
  greenDark: "#004D38",
  red: "#F42A41",
  redLight: "#FF6B7A",
  redDark: "#C41E3A",
  sky: "#0ea5e9",
};

const CalloutHero = () => {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${BD_COLORS.green}08 0%, #ffffff 40%, ${BD_COLORS.red}06 100%)`,
      }}
    >
      {/* Radial gradient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full blur-3xl animate-pulse"
          style={{
            background: `radial-gradient(circle, ${BD_COLORS.green}90, ${BD_COLORS.greenLight}40)`,
          }}
        />
        <div
          className="absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full blur-3xl animate-pulse"
          style={{
            background: `radial-gradient(circle, ${BD_COLORS.red}95, ${BD_COLORS.redLight}50)`,
            animationDelay: "1s",
          }}
        />
      </div>

      {/* Particles */}
      <Particles
        id="particles-bg"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: { repulse: { distance: 120, duration: 0.6 } },
          },
          particles: {
            color: { value: [BD_COLORS.red, BD_COLORS.green, BD_COLORS.sky] },
            links: { enable: false },
            move: { enable: true, speed: 1.2, random: true, outModes: "out" },
            number: { value: 50 },
            opacity: { value: 0.3 },
            shape: { type: "circle" },
            size: { value: { min: 2, max: 6 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 -z-10"
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12 py-6">
        {/* Text Content */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left relative z-10 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-2xl sm:text-xl lg:text-3xl font-extrabold tracking-tight text-zinc-700">
            Premier Cement Mills PLC
          </h1>

          <p className="text-gray-700 text-lg sm:text-xl leading-relaxed">
            Growing faster than all competitors, our journey began on{" "}
            <span className="font-semibold text-gray-900">12th March 2004</span>
            , with our 1st Unit producing 0.6 million tons per annum.
          </p>

          <p className="text-gray-700 text-lg sm:text-xl leading-relaxed">
            With the addition of 3rd and 4th Units in{" "}
            <span className="font-semibold text-gray-900">November 2012</span>,
            our combined capacity reached 1.2 million tons.
          </p>

          <p className="text-gray-700 text-lg sm:text-xl leading-relaxed">
            Today, we are building our nation with an aggregate production
            capacity of{" "}
            <span className="font-semibold" style={{ color: BD_COLORS.red }}>
              8 Million Ton
            </span>{" "}
            per annum.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          className="lg:w-1/3 w-2/3 mx-auto relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div
            className="absolute -inset-6 rounded-3xl blur-2xl"
            style={{
              background: `linear-gradient(135deg, ${BD_COLORS.red}20, ${BD_COLORS.green}50)`,
            }}
          />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src={HeroImage}
              alt="Premier Cement Mills"
              className="w-full h-full object-cover rounded-3xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CalloutHero;
