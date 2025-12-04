import React, { useState } from "react";
import { motion } from "framer-motion";

// Product images
import PCC_BM from "../assets/bags/yellow-en.png";
import PCC_BM_BN from "../assets/bags/yellow-bn.png";
import OPC from "../assets/bags/white-en.png";
import OPC_BN from "../assets/bags/white-bn.png";
import PCC_AM from "../assets/bags/green-en.png";
import PCC_AM_BN from "../assets/bags/green-bn.png";

const products = [
  { id: 1, image: PCC_BM, hoverImage: PCC_BM_BN, name: "PCC-BM", link: "#" },
  { id: 2, image: OPC, hoverImage: OPC_BN, name: "OPC", link: "#" },
  { id: 3, image: PCC_AM, hoverImage: PCC_AM_BN, name: "PCC-AM", link: "#" },
];

const ProductsCall = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* Radial glow layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-32 left-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-20 animate-pulse -translate-x-1/2 bg-gradient-to-tr from-red-200 to-gray-400" />
        <div className="absolute -top-24 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-10 animate-pulse bg-gradient-to-tr from-gray-200 to-white" />
      </div>

      {/* Section Title */}
      <motion.div
        className="relative z-10 px-4 pt-16 pb-20"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-700 text-center">
          Our Products
        </h2>
      </motion.div>

      {/* Products Grid */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-16 px-4">
        {products.map((product) => (
          <motion.div
            key={product.id}
            className="flex flex-col items-center rounded-3xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: product.id * 0.2 }}
          >
            {/* Image container */}
            <motion.div
              className="relative w-80 h-80 mb-4 overflow-hidden"
              onMouseEnter={() => setHovered(product.id)}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.05 }} // subtle pop effect
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <img
                src={
                  hovered === product.id ? product.image : product.hoverImage
                } // BN first, EN on hover
                alt={product.name}
                className="w-full h-full object-contain transition-all duration-300"
              />
            </motion.div>

            <h3 className="text-gray-800 text-xl font-semibold mt-6 mb-3">
              {product.name}
            </h3>

            <a
              href={product.link}
              className="inline-block px-6 py-3 bg-zinc-600 text-white font-semibold rounded-full transition-all hover:bg-zinc-700"
            >
              See Details
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductsCall;
