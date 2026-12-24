
import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaTree,
  FaSolarPanel,
  FaTint,
  FaRecycle,
  FaArrowRight,
  FaGlobe,
  FaSeedling,
  FaCheck,
  FaWind,
} from "react-icons/fa";

import reuse from "../../assets/about/reuse.jpeg";
import SolarHome from "../../assets/about/solarpanelhome.jpeg";
import SmallTree from "../../assets/about/SmallTree.jpeg";
import savewater from "../../assets/about/savewater.jpeg";
import Tree from "../../assets/about/Tree.jpeg";
import Tree1 from "../../assets/about/Tree1.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const environmentalBenefits = [
  {
    icon: FaLeaf,
    title: "Clean Air",
    description:
      "Planting trees and protecting green spaces helps improve air quality and create healthier communities.",
    image: Tree,
  },
  {
    icon: FaTint,
    title: "Water Conservation",
    description:
      "Saving water and protecting rivers helps preserve this essential resource for future generations.",
    image: savewater,
  },
  {
    icon: FaTree,
    title: "Protect Wildlife",
    description:
      "Preserving forests and natural habitats helps wildlife and biodiversity thrive.",
    image: Tree1,
  },
  {
    icon: FaSolarPanel,
    title: "Clean Energy",
    description:
      "Solar energy and efficient homes help reduce pollution and unnecessary energy consumption.",
    image: SolarHome,
  },
  {
    icon: FaRecycle,
    title: "Reduce Waste",
    description:
      "Reusing materials and recycling responsibly helps create cleaner homes and communities.",
    image: reuse,
  },
  {
    icon: FaSeedling,
    title: "Greener Homes",
    description:
      "Natural materials, thoughtful design, and green spaces create healthier living environments.",
    image: SmallTree,
  },
];

const dailyActions = [
  "Plant trees and care for green spaces",
  "Save electricity and choose efficient appliances",
  "Reduce single-use plastic",
  "Reuse and recycle household materials",
  "Conserve water in everyday activities",
];

function EnvironmentalProtection() {
  return (
    <section
      id="environmental-protection"
      className="overflow-hidden bg-[#F4F0E5] text-[#214532]"
    >
      {/* HERO SECTION */}
      <div className="relative px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -20, 0], rotate: [0, 12, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-[8%] top-16 h-24 w-24 rounded-full border border-[#C7AD72]/50"
        />

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 18, 0], x: [0, 8, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-12 left-[5%] text-5xl text-[#728D61]/25"
        >
          <FaLeaf />
        </motion.div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Hero Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D9C69A] bg-white/80 px-5 py-3">
              <FaGlobe className="text-[#8A7546]" />

              <span className="text-xs font-bold uppercase tracking-[2px] text-[#526B4F]">
                Care for Our Planet
              </span>
            </div>

            <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A Greener World
              <span className="mt-2 block italic text-[#728D61]">
                Starts at Home.
              </span>
            </h1>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="my-7 h-1 rounded-full bg-[#C7AD72]"
            />

            <p className="max-w-xl text-base leading-8 text-[#667064] sm:text-lg">
              Protecting our environment begins with the choices we
              make every day. Through thoughtful design, responsible
              living, and sustainable practices, we can create a
              healthier planet for future generations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href="#environmental-benefits"
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 rounded-full bg-[#214A35] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#315F40] focus:outline-none focus:ring-2 focus:ring-[#728D61] focus:ring-offset-2"
              >
                Explore Our Mission
                <motion.span
                  whileHover={{ x: 5 }}
                  className="inline-flex"
                >
                  <FaArrowRight />
                </motion.span>
              </motion.a>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 border-t border-[#D9DCCF] pt-6">
              <div className="flex items-center gap-2 text-sm font-medium text-[#526B4F]">
                <FaLeaf className="text-[#728D61]" />
                Sustainable Living
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#526B4F]">
                <FaSeedling className="text-[#728D61]" />
                A Better Future
              </div>
            </div>
          </motion.div>

          {/* Animated Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 35 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -right-3 -top-3 h-28 w-28 rounded-tr-[40px] border-r-2 border-t-2 border-[#C7AD72] sm:-right-5 sm:-top-5" />

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-tl-[100px] rounded-br-[100px] rounded-tr-2xl rounded-bl-2xl shadow-2xl"
            >
              <motion.img
                src={SolarHome}
                alt="Sustainable home surrounded by nature"
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.7 }}
                className="h-[360px] w-full object-cover sm:h-[470px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#173824]/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#D9C69A]">
                  Live Responsibly
                </p>

                <h2 className="mt-3 max-w-sm font-serif text-3xl leading-snug sm:text-4xl">
                  Nature is our greatest investment.
                </h2>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              animate={{ y: [0, -5, 0] }}
              className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-[#E5E2D5] bg-white p-4 shadow-xl sm:-left-7 sm:p-5"
            >
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF0E4] text-xl text-[#52764C]"
              >
                <FaSeedling />
              </motion.div>

              <div>
                <p className="font-bold text-[#214532]">Live Greener</p>
                <p className="mt-1 text-xs text-[#667064]">
                  Make every choice count
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* BENEFIT CARDS */}
      <div
        id="environmental-benefits"
        className="bg-white px-5 py-20 sm:px-10 lg:px-20 lg:py-24"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#8A7546]">
            Our Environmental Priorities
          </p>

          <h2 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
            Small Actions,{" "}
            <span className="italic text-[#728D61]">
              Lasting Impact
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#C7AD72]" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#667064]">
            Discover meaningful ways to protect nature, conserve
            resources, and create a greener future for everyone.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {environmentalBenefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.12,
                }}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-2xl border border-[#E4E8DE] bg-[#F9F8F3] transition-shadow duration-500 hover:border-[#A8B99A] hover:shadow-2xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={benefit.image}
                    alt={benefit.title}
                    loading="lazy"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#173824]/60 via-transparent to-transparent" />

                  <span className="absolute right-5 top-5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-xs font-bold tracking-wider text-[#214532]">
                    0{index + 1}
                  </span>

                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-[#315F40] shadow-lg"
                  >
                    <Icon />
                  </motion.div>
                </div>

                <div className="p-7">
                  <h3 className="font-serif text-2xl font-semibold text-[#214532] transition-colors group-hover:text-[#728D61]">
                    {benefit.title}
                  </h3>

                  <motion.div
                    initial={{ width: 35 }}
                    whileInView={{ width: 55 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 mt-4 h-1 rounded-full bg-[#C7AD72]"
                  />

                  <p className="text-sm leading-7 text-[#667064]">
                    {benefit.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315F40]">
                    Live Sustainably
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="inline-flex"
                    >
                      <FaArrowRight className="text-xs" />
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* ENVIRONMENTAL IMPACT HIGHLIGHTS */}
      <div className="px-5 py-16 sm:px-10 lg:px-20 lg:py-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-7xl rounded-[30px] bg-[#214A35] px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-14"
        >
          <div className="grid gap-10 md:grid-cols-3 md:divide-x md:divide-white/15">
            <div className="text-center md:px-6">
              <motion.div
                whileHover={{ scale: 1.12, rotate: 8 }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-2xl text-[#D9C69A]"
              >
                <FaLeaf />
              </motion.div>

              <h3 className="font-serif text-2xl font-semibold">
                Cleaner Living
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#E0E8DE]">
                Create healthier spaces through conscious everyday
                choices.
              </p>
            </div>

            <div className="text-center md:px-6">
              <motion.div
                whileHover={{ scale: 1.12, rotate: -8 }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-2xl text-[#D9C69A]"
              >
                <FaWind />
              </motion.div>

              <h3 className="font-serif text-2xl font-semibold">
                Smarter Resources
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#E0E8DE]">
                Use energy and water thoughtfully to reduce unnecessary
                waste.
              </p>
            </div>

            <div className="text-center md:px-6">
              <motion.div
                whileHover={{ scale: 1.12, rotate: 8 }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-2xl text-[#D9C69A]"
              >
                <FaTree />
              </motion.div>

              <h3 className="font-serif text-2xl font-semibold">
                A Greener Future
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#E0E8DE]">
                Protect natural spaces and inspire future generations
                to care for the planet.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* EVERYDAY ACTIONS */}
      <div className="border-t border-[#D9DCCF] bg-[#EAEDE2] px-5 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#8A7546]">
              Start With Small Steps
            </p>

            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
              Better Habits.
              <span className="mt-2 block italic text-[#728D61]">
                Better Planet.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#667064]">
              Sustainable living doesn't need to be complicated.
              Start with a few simple habits and make them part of
              your everyday routine.
            </p>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl text-[#728D61] shadow-md"
            >
              <FaSeedling />
            </motion.div>
          </motion.div>

          <div className="space-y-4">
            {dailyActions.map((action, index) => (
              <motion.div
                key={action}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 6 }}
                className="flex items-start gap-4 rounded-xl border border-[#DCE2D4] bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF0E4] text-sm text-[#52764C]">
                  <FaCheck />
                </span>

                <p className="text-sm font-medium leading-6 text-[#405A46]">
                  {action}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FINAL CTA - WITHOUT CONTACT BUTTON */}
      <div className="px-5 py-20 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#214A35] px-7 py-14 text-center text-white shadow-xl sm:px-12 lg:py-20"
        >
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5"
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-3xl text-[#D9C69A]"
          >
            <FaLeaf />
          </motion.div>

          <p className="relative mb-4 text-xs font-bold uppercase tracking-[3px] text-[#D9C69A]">
            Be Part of the Change
          </p>

          <h2 className="relative mx-auto max-w-3xl font-serif text-3xl font-medium leading-tight sm:text-5xl">
            Protect Nature Today.
            <span className="mt-2 block italic text-[#D9C69A]">
              Create a Greener Tomorrow.
            </span>
          </h2>

          <p className="relative mx-auto mt-6 max-w-2xl leading-8 text-[#E0E8DE]">
            Every small action matters. Together, we can conserve
            resources, reduce waste, and create a healthier world
            for future generations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default EnvironmentalProtection;
