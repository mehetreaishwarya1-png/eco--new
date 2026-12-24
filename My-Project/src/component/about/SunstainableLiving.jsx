
import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaSun,
  FaTint,
  FaRecycle,
  FaSeedling,
  FaTree,
  FaArrowRight,
  FaCheck,
  FaWind,
} from "react-icons/fa";

import reuse from "../../assets/about/reuse.jpeg";
import SolarHome from "../../assets/about/solarpanelhome.jpeg";
import SmallTree from "../../assets/about/SmallTree.jpeg";
import Tree1 from "../../assets/about/Tree1.jpeg";
import savewater from "../../assets/about/savewater.jpeg";
import Tree from "../../assets/about/Tree.jpeg";

const ideas = [
  {
    icon: <FaSun />,
    number: "01",
    title: "Renewable Energy",
    description:
      "Use solar energy to reduce electricity consumption and create an energy-efficient home.",
    image: SolarHome,
    tag: "Clean Energy",
  },
  {
    icon: <FaTint />,
    number: "02",
    title: "Save Water",
    description:
      "Conserve water with smart fixtures, rainwater harvesting, and simple daily habits.",
    image: savewater,
    tag: "Water Conservation",
  },
  {
    icon: <FaRecycle />,
    number: "03",
    title: "Reduce & Reuse",
    description:
      "Give materials a second life, reduce waste, and make thoughtful everyday choices.",
    image: reuse,
    tag: "Less Waste",
  },
  {
    icon: <FaSeedling />,
    number: "04",
    title: "Natural Materials",
    description:
      "Choose natural textures, sustainable materials, and greenery for a healthier home.",
    image: SmallTree,
    tag: "Nature Inspired",
  },
];

const benefits = [
  "Choose reusable and eco-friendly products",
  "Save water and electricity every day",
  "Bring plants and natural elements indoors",
  "Reduce waste and reuse useful materials",
];

const revealUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 45, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function SustainableLiving() {
  return (
    <main className="overflow-hidden bg-[#f7f5ef] text-[#293b2e]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[580px] items-center md:min-h-[720px]">
        <motion.img
          src={Tree}
          alt="Beautiful green natural landscape"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#14271b]/90 via-[#14271b]/65 to-black/10"
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />

        {/* Decorative floating circle */}
        <motion.div
          className="pointer-events-none absolute right-[12%] top-[16%] hidden h-32 w-32 rounded-full border border-white/20 lg:block"
          animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.18 },
              },
            }}
          >
            <motion.div
              variants={revealUp}
              className="mb-7 flex items-center gap-3 text-sm uppercase tracking-[4px] text-[#e1d1a9]"
            >
              <span className="h-px w-10 bg-[#e1d1a9]" />
              <motion.span
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <FaLeaf />
              </motion.span>
              Sustainable Living
            </motion.div>

            <motion.h1
              variants={revealUp}
              className="mb-7 text-5xl font-light leading-[1.12] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Live Better.
              <br />
              <span className="font-serif italic text-[#dfd0aa]">
                Live Greener.
              </span>
            </motion.h1>

            <motion.p
              variants={revealUp}
              className="mb-10 max-w-xl text-base leading-8 text-white/85 md:text-lg"
            >
              Thoughtfully designed spaces. Natural materials. A better
              future. Discover how sustainable choices can transform the
              way you live.
            </motion.p>

            <motion.div
              variants={revealUp}
              className="flex flex-wrap items-center gap-5"
            >
              <motion.a
                href="#sustainable-ideas"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-4 bg-[#d9c69a] px-7 py-4 text-sm font-semibold text-[#293b2e] transition-colors duration-300 hover:bg-white"
              >
                Explore Our Ideas
                <motion.span
                  className="inline-flex"
                  whileHover={{ x: 6 }}
                >
                  <FaArrowRight />
                </motion.span>
              </motion.a>

              <div className="flex items-center gap-3 text-sm text-white/85">
                <motion.span
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"
                >
                  <FaSeedling className="text-[#d9c69a]" />
                </motion.span>
                Inspired by nature
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="absolute bottom-0 right-0 hidden w-64 bg-[#f7f5ef] p-7 md:block lg:w-80"
        >
          <p className="mb-2 text-xs uppercase tracking-[3px] text-[#728d61]">
            Our Philosophy
          </p>
          <p className="font-serif text-xl italic leading-8">
            “A beautiful home should be kind to the planet.”
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28 lg:gap-20">
        <motion.div
          className="relative pb-5 pr-5"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute bottom-0 right-0 h-3/4 w-3/4 border-b border-r border-[#b6bd9f]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <motion.img
            src={SmallTree}
            alt="Green plants and natural living"
            className="relative z-10 h-[350px] w-full object-cover shadow-lg sm:h-[450px] md:h-[510px]"
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.5 }}
            loading="lazy"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -bottom-1 left-0 z-20 flex items-center gap-3 bg-[#293b2e] px-5 py-4 text-white sm:left-5"
          >
            <FaLeaf className="text-2xl text-[#d9c69a]" />
            <div>
              <p className="text-sm font-semibold">Live Naturally</p>
              <p className="text-xs text-white/70">Choose consciously</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            variants={revealUp}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#728d61]"
          >
            <span className="h-px w-8 bg-[#728d61]" />
            Our Approach
          </motion.p>

          <motion.h2
            variants={revealUp}
            className="mb-7 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl"
          >
            A Greener Home
            <span className="mt-2 block font-serif italic text-[#728d61]">
              Starts With You
            </span>
          </motion.h2>

          <motion.p
            variants={revealUp}
            className="mb-5 text-base leading-8 text-gray-600"
          >
            Sustainable living is more than a trend. It is a thoughtful way
            of creating spaces that respect nature while offering comfort,
            beauty, and lasting value.
          </motion.p>

          <motion.p
            variants={revealUp}
            className="mb-8 text-base leading-8 text-gray-600"
          >
            From energy-efficient solutions to natural materials, small
            choices can help create a healthier home and a greener future.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-6 border-t border-[#d8d8ce] pt-7"
          >
            <motion.div variants={cardReveal}>
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8eadf] text-xl text-[#456345]"
              >
                <FaLeaf />
              </motion.div>
              <h3 className="mb-2 font-semibold">Eco-Friendly</h3>
              <p className="text-sm leading-6 text-gray-500">
                Thoughtful choices for our planet.
              </p>
            </motion.div>

            <motion.div variants={cardReveal}>
              <motion.div
                whileHover={{ rotate: -10, scale: 1.1 }}
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8eadf] text-xl text-[#456345]"
              >
                <FaTree />
              </motion.div>
              <h3 className="mb-2 font-semibold">Nature Inspired</h3>
              <p className="text-sm leading-6 text-gray-500">
                Natural beauty in everyday spaces.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* SUSTAINABLE IDEAS SECTION */}
      <section
        id="sustainable-ideas"
        className="bg-white px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <div className="max-w-2xl">
              <motion.p
                variants={revealUp}
                className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#728d61]"
              >
                <span className="h-px w-8 bg-[#728d61]" />
                Simple Changes, Lasting Impact
              </motion.p>

              <motion.h2
                variants={revealUp}
                className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl"
              >
                Small Steps.
                <span className="block font-serif italic text-[#728d61]">
                  Meaningful Change.
                </span>
              </motion.h2>
            </div>

            <motion.p
              variants={revealUp}
              className="max-w-md leading-8 text-gray-500"
            >
              Explore practical ways to make your home more responsible,
              efficient, and connected to nature.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {ideas.map((idea) => (
              <motion.article
                key={idea.number}
                variants={cardReveal}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group overflow-hidden border border-[#e9e7df] bg-[#f7f5ef] hover:shadow-[0_18px_45px_rgba(41,59,46,0.13)]"
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={idea.image}
                    alt={idea.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#17281c]/70 via-transparent to-transparent" />

                  <motion.span
                    className="absolute left-5 top-5 bg-[#f7f5ef] px-3 py-2 text-xs tracking-[2px] text-[#293b2e]"
                    whileHover={{ scale: 1.08 }}
                  >
                    {idea.number}
                  </motion.span>

                  <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[2px] text-white">
                    {idea.tag}
                  </span>
                </div>

                <div className="p-6">
                  <motion.div
                    whileHover={{
                      rotate: 12,
                      scale: 1.12,
                      backgroundColor: "#293b2e",
                      color: "#ffffff",
                    }}
                    transition={{ duration: 0.3 }}
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#e6e9dc] text-xl text-[#456345]"
                  >
                    {idea.icon}
                  </motion.div>

                  <h3 className="mb-3 text-xl font-medium transition-colors duration-300 group-hover:text-[#728d61]">
                    {idea.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-500">
                    {idea.description}
                  </p>

                  <motion.div
                    className="mt-6 h-px bg-[#aab394]"
                    initial={{ width: "2.5rem" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ENVIRONMENTAL PROTECTION SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28 lg:gap-20">
        <motion.div
          className="order-2 md:order-1"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            variants={revealUp}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#728d61]"
          >
            <span className="h-px w-8 bg-[#728d61]" />
            Protect Our Planet
          </motion.p>

          <motion.h2
            variants={revealUp}
            className="mb-7 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl"
          >
            The Future Is
            <span className="mt-2 block font-serif italic text-[#728d61]">
              In Our Hands
            </span>
          </motion.h2>

          <motion.p
            variants={revealUp}
            className="mb-8 leading-8 text-gray-600"
          >
            A healthier planet begins with the choices we make every day.
            By saving resources, reducing waste, and welcoming nature into
            our spaces, we can create a positive impact for generations to
            come.
          </motion.p>

          <div className="space-y-5">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="flex items-start gap-4"
              >
                <motion.span
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e2e8d9] text-sm text-[#456345]"
                >
                  <FaCheck />
                </motion.span>
                <p className="text-sm leading-7 text-gray-600">{benefit}</p>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#sustainable-ideas"
            whileHover={{ x: 5 }}
            className="group mt-9 inline-flex items-center gap-3 border-b border-[#728d61] pb-2 text-sm font-semibold text-[#293b2e]"
          >
            Discover sustainable ideas
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
          </motion.a>
        </motion.div>

        <motion.div
          className="relative order-1 pb-5 pl-5 md:order-2"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute right-0 top-0 h-3/4 w-3/4 border-r border-t border-[#b6bd9f]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <motion.img
            src={Tree1}
            alt="Trees and a healthy green environment"
            className="relative z-10 h-[360px] w-full object-cover shadow-lg sm:h-[470px] md:h-[540px]"
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.5 }}
            loading="lazy"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute bottom-0 left-0 z-20 flex items-center gap-4 bg-[#293b2e] px-6 py-5 text-white"
          >
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <FaWind className="text-3xl text-[#d9c69a]" />
            </motion.span>
            <div>
              <p className="font-medium">Breathe Naturally</p>
              <p className="mt-1 text-xs text-white/70">
                A mindful way of living
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#23392a] px-6 py-20 text-center text-white md:px-12 md:py-28">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10"
        />

        <motion.div
          className="relative z-10 mx-auto max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            variants={revealUp}
            whileHover={{ rotate: 12, scale: 1.08 }}
            className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d9c69a]/50 text-2xl text-[#d9c69a]"
          >
            <FaLeaf />
          </motion.div>

          <motion.p
            variants={revealUp}
            className="mb-5 text-xs uppercase tracking-[4px] text-[#d9c69a]"
          >
            A Better Way to Live
          </motion.p>

          <motion.h2
            variants={revealUp}
            className="mb-7 text-4xl font-light leading-tight sm:text-5xl md:text-6xl"
          >
            Let's Create a
            <span className="block font-serif italic text-[#d9c69a]">
              Greener Tomorrow
            </span>
          </motion.h2>

          <motion.p
            variants={revealUp}
            className="mx-auto mb-9 max-w-xl leading-8 text-white/70"
          >
            Every thoughtful choice makes a difference. Start with your
            home and inspire a more sustainable world.
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}

export default SustainableLiving;
