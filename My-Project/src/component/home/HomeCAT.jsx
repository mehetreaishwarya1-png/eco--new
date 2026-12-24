
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaLeaf,
  FaHouse,
  FaSeedling,
  FaEnvelope,
} from "react-icons/fa6";

import buildingplan from "../../assets/about/buildingplan.jpeg";

function HomeCTA() {
  const navigate = useNavigate();

  // Open Contact Form directly
  const handleContactClick = () => {
    navigate("/contact#contact-form");
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f4ef] px-5 py-16 sm:px-8 md:py-20">

      {/* Outer Background Decoration */}
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-20 top-10 -z-10 h-72 w-72 rounded-full bg-lime-200/50 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-green-200/40 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-green-950 via-[#123d2b] to-green-900 p-7 shadow-2xl shadow-green-950/15 sm:p-10 lg:p-14"
      >

        {/* Inner Glow */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-lime-400/15 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-green-400/15 blur-3xl" />

        {/* Decorative Leaves */}
        <motion.div
          animate={{ rotate: [0, 12, -8, 0], y: [0, -8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-[42%] top-8 hidden text-4xl text-lime-300/20 lg:block"
        >
          <FaLeaf />
        </motion.div>

        <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_360px] lg:gap-14">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-center md:text-left"
          >

            {/* Label */}
            <div className="inline-flex items-center gap-3 rounded-full border border-lime-300/20 bg-white/5 px-4 py-2.5 backdrop-blur-sm">

              <motion.span
                animate={{ rotate: [0, 15, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <FaLeaf className="text-lg text-lime-400" />
              </motion.span>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                Sustainable Living
              </p>
            </div>

            {/* Heading */}
            <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
              Create a Greener

              <span className="mt-2 block bg-gradient-to-r from-lime-300 via-lime-400 to-green-300 bg-clip-text text-transparent">
                Future at Home
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-green-100/80 sm:text-base md:mx-0">
              Discover thoughtful home design ideas that bring comfort,
              natural beauty and sustainable living together. Start making
              small changes that can create a meaningful difference.
            </p>

            {/* Benefits */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">

              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-green-50 sm:text-sm">
                <FaSeedling className="text-lime-300" />
                Eco-Friendly Design
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-green-50 sm:text-sm">
                <FaHouse className="text-lime-300" />
                Modern Comfort
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">

              {/* Let's Connect Button */}
              <motion.button
                type="button"
                onClick={handleContactClick}
                whileHover={{ y: -4, scale: 1.035 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 text-sm font-extrabold text-green-950 shadow-lg shadow-black/10 transition-colors duration-300 hover:bg-white sm:px-8"
              >
                <FaEnvelope className="text-lg" />

                Let's Connect

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.button>

              {/* Discover More Details Button */}
              <motion.button
                type="button"
                onClick={() => navigate("/search")}
                whileHover={{ y: -4, scale: 1.035 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 rounded-full border border-lime-300/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-green-950 sm:px-8"
              >
                <FaHouse className="text-lg" />

                Discover More Details

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.button>
            </div>

            <p className="mt-4 text-xs text-green-100/60">
              Thoughtful design. Better living. Greener future.
            </p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[340px] md:max-w-[300px] lg:max-w-[360px]"
          >

            {/* Floating Decorative Icon */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 -top-4 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-lime-400 text-xl text-green-950 shadow-xl sm:-right-4 sm:h-14 sm:w-14"
            >
              <FaLeaf />
            </motion.div>

            {/* Image Frame */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.35 }}
              className="rounded-[28px] border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-sm"
            >
              <div className="relative overflow-hidden rounded-[22px]">

                <motion.img
                  src={buildingplan}
                  alt="Sustainable home building plan"
                  whileHover={{ scale: 1.09 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  className="h-64 w-full object-cover sm:h-72 md:h-64 lg:h-80"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-transparent to-transparent" />

                {/* Image Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-left">

                  <div className="mb-2 flex items-center gap-2 text-lime-300">
                    <FaLeaf />

                    <span className="text-xs font-bold uppercase tracking-widest">
                      Design with Purpose
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    A Better Way to Live
                  </h3>

                  <p className="mt-1 text-sm text-white/80">
                    Bring nature closer to home.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Caption */}
            <motion.p
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="mt-4 text-center text-sm font-medium tracking-wide text-green-100/80"
            >
              Design a better future 🌿
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default HomeCTA;
