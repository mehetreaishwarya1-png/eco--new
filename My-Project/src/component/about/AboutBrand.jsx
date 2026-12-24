
import React from "react";
import { motion } from "framer-motion";

import Tree from "../../assets/about/Tree.jpeg";

function AboutBrand() {
  const brands = [
    "asianpaints",
    "HÄFELE",
    "JAQUAR",
    "fevicol",
    "PHILIPS",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const brandVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="overflow-hidden bg-[#f8f2ec] text-[#302820]">

      {/* TRUSTED BRANDS */}
      <div className="border-b border-[#e3d8cc] px-5 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <motion.h2
            className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[3px] text-stone-600"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            Trusted by Leading Brands
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 items-center gap-5 text-center sm:grid-cols-3 lg:grid-cols-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {brands.map((brand) => (
              <motion.div
                key={brand}
                variants={brandVariants}
                whileHover={{
                  scale: 1.08,
                  y: -3,
                  transition: { duration: 0.25 },
                }}
                className="cursor-default font-serif text-base font-bold tracking-wide text-[#40382f] transition-colors duration-300 hover:text-[#a58b6b] sm:text-lg"
              >
                {brand}
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* NEWSLETTER SECTION */}
      <div className="border-b border-[#e3d8cc]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 py-8 sm:px-8 md:grid-cols-[140px_1fr] lg:grid-cols-[160px_1fr] lg:px-12">

          {/* INTERIOR IMAGE */}
          <motion.div
            className="h-32 overflow-hidden sm:h-36 lg:h-24"
            initial={{ opacity: 0, scale: 0.9, x: -30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.img
              src={Tree}
              alt="Beautiful interior decor"
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.12 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </motion.div>

          {/* HEADING AND PARAGRAPH */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="font-serif text-lg uppercase leading-relaxed tracking-wide sm:text-xl">
              Let's Design Something Beautiful
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-6 text-stone-600">
              Subscribe to get design ideas, inspiration and exclusive
              updates. Discover beautiful interiors, timeless styles and
              creative ideas to make your home truly special.
            </p>
          </motion.div>

        </div>
      </div>

    </section>
  );
}

export default AboutBrand;
