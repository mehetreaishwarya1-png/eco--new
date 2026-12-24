
import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaPlus,
} from "react-icons/fa6";

import Kichenroom from "../../assets/about/Kichenroom.jpeg";
import Bathroom from "../../assets/about/Bathroom.jpeg";
import Readingroom from "../../assets/about/Readingroom.jpeg";
import RoomAddition from "../../assets/about/RoomAddition.jpeg";

const projects = [
  {
    number: "01",
    title: "The Modern Kitchen",
    category: "Kitchen Remodeling",
    image: Kichenroom,
    size: "large",
    description: "A thoughtful approach to everyday living.",
  },
  {
    number: "02",
    title: "A Peaceful Retreat",
    category: "Bathroom Renovation",
    image: Bathroom,
    size: "small",
    description: "Comfort and calm in every detail.",
  },
  {
    number: "03",
    title: "Comfortable Living",
    category: "Interior Renovation",
    image: Readingroom,
    size: "small",
    description: "Spaces designed around your lifestyle.",
  },
  {
    number: "04",
    title: "More Room to Live",
    category: "Room Additions",
    image: RoomAddition,
    size: "wide",
    description: "More space for life's meaningful moments.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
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

function ProjectsGallery() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#faf7f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#dfcbb4]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-[#c7d0bc]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5d3c0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#a9572d]">
              <FaLeaf />
              Our Portfolio
            </span>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#352a20] sm:text-4xl md:text-5xl">
              Spaces That Tell
              <span className="mt-2 block italic text-[#a9572d]">
                A Beautiful Story
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
              Explore inspiring spaces designed around comfort,
              thoughtful details and everyday living. Discover ideas
              for your own home.
            </p>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 65 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 h-1 rounded-full bg-[#a9572d]"
            />
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#e9dfd3] shadow-sm transition-shadow duration-500 hover:shadow-2xl ${
                project.size === "large"
                  ? "sm:row-span-2"
                  : ""
              } ${
                project.size === "wide"
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  project.size === "large"
                    ? "h-[350px] sm:h-full sm:min-h-[590px]"
                    : project.size === "wide"
                    ? "h-[300px] sm:h-[360px]"
                    : "h-[300px] sm:h-[320px]"
                }`}
              >
                {/* Project image */}
                <motion.img
                  src={project.image}
                  alt={`${project.title} - ${project.category}`}
                  loading="lazy"
                  whileHover={{ scale: 1.09 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/85 via-black/15 to-black/10 transition-colors duration-500 group-hover:from-[#17130f]/90" />

                {/* Top labels */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
                  <span className="rounded-full border border-white/40 bg-black/20 px-3 py-2 text-[10px] font-bold tracking-[1.5px] text-white backdrop-blur-md sm:text-xs">
                    PROJECT {project.number}
                  </span>

                  {index === 0 && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#f7f0e6] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#75442c] sm:text-xs">
                      <FaLeaf />
                      Featured Space
                    </span>
                  )}
                </div>

                {/* Hover detail */}
                <div className="absolute right-5 top-20 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:right-6">
                  <FaPlus />
                </div>

                {/* Project information */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#f2c5a3] sm:text-xs">
                    {project.category}
                  </p>

                  <div className="mt-3">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-sm text-xs leading-6 text-white/75 sm:text-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Animated bottom line */}
                  <div className="mt-5 h-px w-full origin-left scale-x-0 bg-white/60 transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-10 border-t border-[#e5d9cc] pt-7"
        >
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#352a20] sm:text-2xl">
              Have a Vision for Your Home?
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-7 text-stone-600">
              Explore inspiring ideas and discover designs that
              complement your space and lifestyle.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectsGallery;
