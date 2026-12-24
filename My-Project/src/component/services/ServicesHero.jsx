
import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaCheck,
} from "react-icons/fa6";

import Homeoffice from "../../assets/about/Homeoffice.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function ServicesHero() {
  return (
    <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#f8f0e7] md:min-h-[740px]">

      {/* Animated Background Image */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={Homeoffice}
          alt="Elegant modern home office interior"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f8f0e7] via-[#f8f0e7]/90 to-[#f8f0e7]/20 md:via-[#f8f0e7]/80 md:to-transparent" />

      {/* Decorative Circle */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full border border-[#a9572d]/20"
      />

      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-10 top-16 h-36 w-36 rounded-full border border-white/50"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:px-12">

        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.16 },
            },
          }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5c9b2] bg-white/80 px-4 py-3 shadow-sm backdrop-blur-md"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FaLeaf className="text-[#a9572d]" />
            </motion.span>

            <span className="text-xs font-bold uppercase tracking-[2px] text-[#8d4a2b]">
              Beautiful Spaces. Better Living.
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-[#352a20] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transform Your Home

            <span className="mt-2 block text-[#a9572d]">
              Into Something
            </span>

            <span className="block">
              Extraordinary.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-8 text-stone-600 md:text-lg"
          >
            Thoughtfully designed renovation solutions to
            transform your space into a beautiful, comfortable
            and functional home.
          </motion.p>

          {/* Trust Points */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-stone-700"
          >
            {[
              "Thoughtful Designs",
              "Quality Workmanship",
              "Personalised Solutions",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2"
              >
                <FaCheck className="text-[#a9572d]" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Floating Design Card */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.5,
            ease: "easeOut",
          }}
          className="relative hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="ml-auto max-w-[340px] rounded-3xl border border-white/70 bg-white/75 p-5 shadow-2xl shadow-[#493321]/15 backdrop-blur-xl"
          >
            {/* Card Image */}
            <div className="overflow-hidden rounded-2xl">
              <img
                src={Homeoffice}
                alt="Thoughtfully designed workspace"
                className="h-48 w-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>

            {/* Card Content */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-serif text-xl font-semibold text-[#352a20]">
                  Designed for Living
                </p>

                <p className="mt-1 text-sm text-stone-500">
                  Comfort meets elegance
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3e5d8] text-xl text-[#a9572d]">
                <FaLeaf />
              </div>
            </div>
          </motion.div>

          {/* Floating Label */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-8 -left-8 rounded-2xl border border-white/80 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md"
          >
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Our Philosophy
            </p>

            <p className="mt-1 font-semibold text-[#8d4a2b]">
              Simple. Natural. Timeless.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Decorative Shape */}
      <div className="pointer-events-none absolute -bottom-16 right-10 h-40 w-40 rounded-full border-[20px] border-white/30" />

    </section>
  );
}

export default ServicesHero;
