import { Link } from "react-router";
import {
  FaCubes,
  FaCertificate,
  FaTrophy,
  FaChartLine,
  FaCalculator,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

interface NavItem {
  title: string;
  icon: React.ReactNode;
  path: string;
  hoverGradient: string;
  iconColorClass: string;
  borderColorClass: string;
}

const QuickNav = () => {
  const navItems: NavItem[] = [
    {
      title: "Products",
      icon: <FaCubes className="text-4xl" />,
      path: "/products",
      hoverGradient: "hover:from-blue-500 hover:to-blue-700",
      iconColorClass: "text-blue-600",
      borderColorClass: "border-blue-500",
    },
    {
      title: "Quality",
      icon: <FaCertificate className="text-4xl" />,
      path: "/quality",
      hoverGradient: "hover:from-green-500 hover:to-green-700",
      iconColorClass: "text-green-600",
      borderColorClass: "border-green-500",
    },
    {
      title: "Awards",
      icon: <FaTrophy className="text-4xl" />,
      path: "/about/awards",
      hoverGradient: "hover:from-yellow-400 hover:to-yellow-600",
      iconColorClass: "text-yellow-500",
      borderColorClass: "border-yellow-400",
    },
    {
      title: "Investor",
      icon: <FaChartLine className="text-4xl" />,
      path: "/investor",
      hoverGradient: "hover:from-purple-500 hover:to-purple-700",
      iconColorClass: "text-purple-600",
      borderColorClass: "border-purple-500",
    },
    {
      title: "Estimate Calculator",
      icon: <FaCalculator className="text-4xl" />,
      path: "/calculator",
      hoverGradient: "hover:from-red-500 hover:to-red-700",
      iconColorClass: "text-red-600",
      borderColorClass: "border-red-500",
    },
    {
      title: "Nearest Stores",
      icon: <FaMapMarkerAlt className="text-4xl" />,
      path: "/stores",
      hoverGradient: "hover:from-orange-500 hover:to-orange-700",
      iconColorClass: "text-orange-600",
      borderColorClass: "border-orange-500",
    },
  ];

  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`group relative flex flex-col items-center justify-center py-6 px-2 bg-white transition-all duration-300 hover:bg-gradient-to-br ${
                item.hoverGradient
              } 
                ${
                  index !== navItems.length - 1
                    ? "border-r border-gray-200"
                    : ""
                }`}
            >
              {/* Colored Bottom Border */}
              <div
                className={`absolute bottom-0 left-0 w-full h-1 ${item.borderColorClass} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
              ></div>

              <div
                className={`mb-3 ${item.iconColorClass} group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
              >
                {item.icon}
              </div>

              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 group-hover:text-white text-center transition-colors duration-300">
                {item.title}
              </h3>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default QuickNav;
