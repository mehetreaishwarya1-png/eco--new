
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaArrowsLeftRight,
  FaLeaf,
} from "react-icons/fa6";

import Kichenroom from "../../assets/about/Kichenroom.jpeg";
import Bathroom from "../../assets/about/Bathroom.jpeg";
import Readingroom from "../../assets/about/Readingroom.jpeg";

const projects = [
  {
    number: "01",
    title: "Kitchen Transformation",
    category: "Kitchen Remodeling",
    before: Kichenroom,
    after: Readingroom,
    description:
      "Explore design ideas that bring comfort, functionality and style into everyday living.",
    features: [
      "Thoughtful Layout",
      "Modern Style",
      "Practical Design",
    ],
  },
  {
    number: "02",
    title: "Bathroom Makeover",
    category: "Bathroom Renovation",
    before: Bathroom,
    after: Kichenroom,
    description:
      "Discover ideas for creating a refreshing space with elegant details and smart design.",
    features: [
      "Elegant Details",
      "Smart Design",
      "Comfort Focused",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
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

function ComparisonCard({ project }) {
  const [position, setPosition] = useState(50);

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl border border-[#e8ddd0] bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl"
    >
      {/* Interactive Image Comparison */}
      <div className="relative h-[280px] overflow-hidden bg-[#e9dfd3] sm:h-[360px] lg:h-[390px]">
        {/* Before Image */}
        <motion.img
          src={project.before}
          alt={`${project.title} before`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.7 }}
        />

        {/* After Image */}
        <div
          className="absolute inset-0 z-10 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <img
            src={project.after}
            alt={`${project.title} after`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Image Labels */}
        <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex justify-between gap-3 sm:inset-x-5 sm:top-5">
          <span className="rounded-full border border-white/30 bg-[#352a20]/80 px-4 py-2 text-[10px] font-bold tracking-[1.5px] text-white backdrop-blur-md sm:text-xs">
            BEFORE
          </span>

          <span className="rounded-full bg-[#a9572d] px-4 py-2 text-[10px] font-bold tracking-[1.5px] text-white shadow-lg sm:text-xs">
            AFTER
          </span>
        </div>

        {/* Comparison Divider */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-white shadow-lg"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#a9572d] text-white shadow-xl">
            <FaArrowsLeftRight />
          </div>
        </div>

        {/* Interactive Slider */}
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) =>
            setPosition(Number(event.target.value))
          }
          aria-label={`Compare images for ${project.title}`}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />

        {/* Slider Hint */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-black/45 px-4 py-2 text-[10px] font-medium text-white backdrop-blur-md sm:text-xs">
          <FaArrowsLeftRight className="mr-2 inline" />
          Drag to Compare
        </div>
      </div>

      {/* Project Details */}
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9572d] sm:text-xs">
            {project.category}
          </span>

          <span className="font-serif text-3xl font-semibold text-[#eee3d7]">
            {project.number}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#352a20] transition-colors duration-300 group-hover:text-[#a9572d] sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-stone-600">
          {project.description}
        </p>

        {/* Feature Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.features.map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-2 rounded-full bg-[#f8f3ed] px-3 py-2 text-xs font-medium text-[#685646]"
            >
              <FaCheck className="text-[#a9572d]" />
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function BeforeAfter() {
  return (
    <section
      id="before-after"
      className="relative overflow-hidden bg-[#faf7f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#dfcbb4]/25 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#c7d0bc]/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e8d6c4] bg-white px-5 py-2 text-xs font-bold uppercase tracking-[2px] text-[#a9572d]">
            <FaLeaf />
            Design Inspiration
          </span>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#352a20] sm:text-4xl md:text-5xl">
            See the Possibilities

            <span className="mt-2 block italic text-[#a9572d]">
              For Your Home
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
            Explore interior design inspiration and compare images
            using the interactive slider. Every great space begins
            with a thoughtful idea.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 h-1 rounded-full bg-[#a9572d]"
          />
        </motion.div>

        {/* Comparison Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8"
        >
          {projects.map((project) => (
            <ComparisonCard
              key={project.number}
              project={project}
            />
          ))}
        </motion.div>

        {/* Bottom Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#352a20] p-7 text-white sm:p-10 lg:mt-16 lg:flex-row lg:items-center lg:px-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#d8b99a]">
              <FaLeaf />
              Your Home, Your Style
            </span>

            <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
              Have a Vision for Your Space?
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-300 sm:text-base">
              Explore design inspiration and find a design direction
              that suits your home and lifestyle.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BeforeAfter;
