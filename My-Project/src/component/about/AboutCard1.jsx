
import React from "react";
import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

import Living1 from "../../assets/about/Living1.jpeg";
import Modern from "../../assets/about/Modern.jpeg";
import Project3 from "../../assets/about/Room3.jpeg";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardAnimation = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

function AboutCard1() {
  const projects = [
    {
      title: "Sunkissed Minimalism",
      location: "Bangalore, India",
      image: Living1,
      number: "01",
      category: "NATURAL LIGHT",
      description:
        "A light-filled interior concept that makes better use of daylight and creates a calm, welcoming atmosphere.",
      feature: "Daylight-led design",
    },
    {
      title: "Modern Serenity",
      location: "Hyderabad, India",
      image: Modern,
      number: "02",
      category: "MINDFUL LIVING",
      description:
        "A simple, uncluttered space focused on comfort, durable choices and a closer connection with nature.",
      feature: "Simple, timeless spaces",
    },
    {
      title: "Warmth in Wood",
      location: "Pune, India",
      image: Project3,
      number: "03",
      category: "NATURAL MATERIALS",
      description:
        "A warm interior concept inspired by natural textures and the use of durable, responsibly sourced materials.",
      feature: "Nature-inspired interiors",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] px-5 py-16 text-[#293b2e] sm:px-8 lg:px-12 lg:py-24">
      {/* Decorative Background */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 15, 0],
          y: [0, 12, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e6ded2]/60 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -12, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <motion.p
              variants={fadeUp}
              className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#9b8060]"
            >
              <span className="h-px w-8 bg-[#a58b6b]" />
              OUR DESIGN COLLECTION
            </motion.p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Featured
              <br className="sm:hidden" />{" "}
              <motion.span
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="inline-block italic text-[#839475]"
              >
                Sustainable Projects
              </motion.span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-stone-600 sm:text-base">
              Explore interior concepts that combine timeless beauty,
              thoughtful design and ideas for more responsible living.
              Every space offers inspiration for creating a home that feels
              comfortable, practical and connected to nature.
            </p>
          </div>

          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 text-sm text-stone-500"
          >
            <motion.span
              animate={{ rotate: [0, 12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex text-xl text-[#839475]"
            >
              <FaLeaf />
            </motion.span>

            <span>Design with a purpose</span>
          </motion.div>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.number}
              variants={cardAnimation}
              whileHover={{
                y: -9,
                transition: { duration: 0.3 },
              }}
              className="group overflow-hidden border border-[#e6ded2] bg-white transition-shadow duration-500 hover:shadow-[0_20px_40px_rgba(41,59,46,0.12)]"
            >
              {/* Project Image */}
              <div className="relative m-2 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  whileHover={{ scale: 1.08 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  className="h-64 w-full object-cover sm:h-72 lg:h-80"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17251c]/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Project Number */}
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="absolute left-4 top-4 border border-white/70 bg-black/30 px-3 py-2 text-xs tracking-widest text-white backdrop-blur-sm"
                >
                  {project.number}
                </motion.span>

                {/* Category */}
                <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs tracking-[0.15em] text-white">
                  <FaLeaf className="text-[#e1c99e]" />
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="px-5 pb-6 pt-4 sm:px-6">
                <p className="text-xs tracking-wide text-[#9b8060]">
                  {project.location}
                </p>

                <h3 className="mt-2 font-serif text-2xl transition-colors duration-300 group-hover:text-[#839475]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-stone-600">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-[#e9e2d8] pt-5 text-sm text-[#536b51]">
                  <motion.span
                    whileHover={{ rotate: 15, scale: 1.15 }}
                    className="inline-flex shrink-0"
                  >
                    <FaLeaf />
                  </motion.span>

                  <span>{project.feature}</span>
                </div>

                {/* Animated Divider */}
                <motion.div
                  initial={{ width: 40 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.25,
                  }}
                  className="mt-5 h-px bg-[#b49a79]"
                />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom Content */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 border-t border-[#ded6c9] pt-8 sm:mt-16"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl">
                Inspired by Nature.
                <span className="block italic text-[#839475]">
                  Designed for Living.
                </span>
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
                Discover ideas that bring natural beauty and thoughtful
                design into your everyday spaces.
              </p>
            </div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden text-4xl text-[#839475]/60 sm:block"
              aria-hidden="true"
            >
              <FaLeaf />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutCard1;
