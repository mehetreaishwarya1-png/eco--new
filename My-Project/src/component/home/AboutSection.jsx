
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaHouse,
  FaLeaf,
  FaArrowRight,
  FaCheck,
  FaTree,
  FaHeart,
} from "react-icons/fa6";

function AboutSection() {
  const navigate = useNavigate();

  const features = [
    "Eco-friendly home designs",
    "Peaceful natural surroundings",
    "Comfortable modern living",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f7f9f3] via-white to-[#edf5e7] py-20 md:py-28">

      {/* Background Decoration */}
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-24 top-16 -z-10 h-72 w-72 rounded-full bg-lime-200/40 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-green-200/40 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Main Image */}
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-[32px] shadow-2xl shadow-green-950/15"
            >
              <motion.img
                src="/house2.jpg"
                alt="Beautiful eco-friendly home"
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                onError={(e) => {
                  e.currentTarget.src = "/house3.jpg";
                }}
                className="h-[350px] w-full object-cover sm:h-[430px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-green-950/45 via-transparent to-green-950/10" />

              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                <FaLeaf className="text-lime-300" />
                Inspired by Nature
              </div>
            </motion.div>

            {/* Floating Home Badge */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-8 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl sm:-left-6 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <FaHouse className="text-xl" />
              </div>

              <div>
                <p className="font-bold text-green-950">
                  Better Living
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Naturally Designed
                </p>
              </div>
            </motion.div>

            {/* Floating Leaf Icon */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 8, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 bottom-24 flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 text-green-950 shadow-xl sm:-right-5"
            >
              <FaLeaf className="text-2xl" />
            </motion.div>

            {/* Bottom Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              whileHover={{ y: -4 }}
              className="relative mx-3 -mt-12 rounded-2xl border border-white bg-white/95 p-5 shadow-xl backdrop-blur-md sm:mx-8 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800">
                  <FaTree className="text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-green-950">
                    A Greener Way to Live
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Modern comfort with a natural touch.
                  </p>
                </div>

                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                  className="ml-auto shrink-0 text-xl text-green-700"
                >
                  <FaHeart />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="pt-2"
          >
            {/* Section Label */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/90 px-4 py-2.5 shadow-sm"
            >
              <FaLeaf className="text-green-700" />

              <span className="text-xs font-extrabold uppercase tracking-[2px] text-green-800">
                About Our Homes
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-6 text-4xl font-black leading-tight tracking-tight text-green-950 sm:text-5xl lg:text-6xl"
            >
              <motion.span
                variants={itemVariants}
                className="block"
              >
                Live Better.
              </motion.span>

              <motion.span
                variants={itemVariants}
                className="mt-2 block bg-gradient-to-r from-green-700 to-lime-600 bg-clip-text text-transparent"
              >
                Live Naturally.
              </motion.span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-8 text-gray-600"
            >
              Discover beautiful, eco-friendly homes designed for
              comfortable and peaceful living. We help you find a
              place that perfectly matches your lifestyle and needs.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-4 max-w-xl text-base leading-8 text-gray-600"
            >
              Experience the perfect balance of modern comfort,
              thoughtful design, and the beauty of nature.
            </motion.p>

            {/* Features */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-7 space-y-4"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature}
                  variants={itemVariants}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-700 text-white shadow-md shadow-green-900/15">
                    <FaCheck className="text-xs" />
                  </span>

                  <p className="font-semibold text-gray-700">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Discover More Button */}
            <motion.button
              type="button"
              onClick={() => navigate("/about")}
              whileHover={{ y: -4, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-green-800 px-7 py-4 font-bold text-white shadow-lg shadow-green-900/20 transition-colors duration-300 hover:bg-green-950 hover:shadow-xl"
            >
              <FaLeaf />
              Discover More

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            {/* Bottom Stats */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 grid max-w-lg grid-cols-2 gap-4 border-t border-green-200 pt-7"
            >
              <motion.div whileHover={{ y: -4 }}>
                <h3 className="text-2xl font-black text-green-800 sm:text-3xl">
                  Nature
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Inspired Living
                </p>
              </motion.div>

              <motion.div whileHover={{ y: -4 }}>
                <h3 className="text-2xl font-black text-green-800 sm:text-3xl">
                  Comfort
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Designed for You
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
