
import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaSolarPanel,
  FaTint,
  FaRecycle,
  FaTree,
  FaSeedling,
  FaArrowRight,
  FaHome,
  FaLightbulb,
  FaCheckCircle,
} from "react-icons/fa";

import SmallTree from "../../assets/about/SmallTree.jpeg";
import Tree1 from "../../assets/about/Tree1.jpeg";
import SolarHome from "../../assets/about/solarpanelhome.jpeg";
import SaveWater from "../../assets/about/savewater.jpeg";
import Reuse from "../../assets/about/reuse.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardAnimation = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function AboutHero() {
  const features = [
    {
      icon: <FaSolarPanel />,
      title: "Solar Energy",
      description:
        "Use clean solar energy to reduce electricity bills and protect the environment.",
      image: SolarHome,
      number: "01",
    },
    {
      icon: <FaTint />,
      title: "Water Conservation",
      description:
        "Save water with rainwater harvesting and efficient water management.",
      image: SaveWater,
      number: "02",
    },
    {
      icon: <FaRecycle />,
      title: "Waste Reduction",
      description:
        "Reduce waste through recycling, reusing materials, and composting.",
      image: Reuse,
      number: "03",
    },
    {
      icon: <FaTree />,
      title: "Natural Living",
      description:
        "Create healthier spaces with plants, natural materials, and fresh air.",
      image: SmallTree,
      number: "04",
    },
  ];

  const benefits = [
    "Lower energy and water bills",
    "Healthier indoor environment",
    "Reduced carbon footprint",
    "Long-term savings",
    "Better use of natural resources",
    "Comfortable and sustainable living",
  ];

  const steps = [
    {
      number: "01",
      title: "Save Energy",
      description:
        "Use LED lights, energy-efficient appliances, and natural daylight.",
      icon: <FaLightbulb />,
    },
    {
      number: "02",
      title: "Add Greenery",
      description:
        "Grow indoor plants and create a green space around your home.",
      icon: <FaSeedling />,
    },
    {
      number: "03",
      title: "Save Water",
      description:
        "Fix leaking taps and consider rainwater harvesting.",
      icon: <FaTint />,
    },
  ];

  return (
    <main className="overflow-hidden bg-[#173D2B] text-[#F8F5EC]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden">
        <motion.img
          src={Tree1}
          alt="Green landscape and natural environment"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#173D2B] via-[#173D2B]/90 to-[#173D2B]/40" />

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-[12%] top-20 text-6xl text-[#D9C69A]/20"
        >
          <FaLeaf />
        </motion.div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 lg:px-10">
          {/* Hero Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9C69A]/40 bg-[#244E38]/80 px-5 py-2 text-sm font-medium text-[#E8D8AE]"
            >
              <FaLeaf />
              Sustainable Living
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-7xl"
            >
              Building a
              <span className="mt-2 block italic text-[#E8D8AE]">
                Greener Future
              </span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-6 h-1 w-20 rounded-full bg-[#D9C69A]"
            />

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-8 text-[#E6E9DF] sm:text-lg"
            >
              We believe every home can make a difference. Discover
              sustainable design ideas that bring comfort, beauty,
              and nature together.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <motion.a
                href="#eco-features"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 rounded-full bg-[#D9C69A] px-7 py-4 font-semibold text-[#173D2B] transition-colors hover:bg-[#F0E5C8]"
              >
                Explore Our Vision
                <FaArrowRight />
              </motion.a>

              <motion.a
                href="#eco-benefits"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-[#E8D8AE]/60 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Why Eco-Friendly?
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Hero Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="hidden md:block"
          >
            <motion.div
              whileHover={{ y: -8 }}
              className="ml-auto max-w-md rounded-3xl border border-white/20 bg-[#214A35]/70 p-4 shadow-2xl backdrop-blur-sm"
            >
              <div className="overflow-hidden rounded-2xl">
                <motion.img
                  src={SolarHome}
                  alt="Eco-friendly home and solar energy"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.7 }}
                  className="h-[350px] w-full object-cover"
                />
              </div>

              <div className="flex items-center gap-4 px-3 py-5">
                <motion.div
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9C69A] text-xl text-[#173D2B]"
                >
                  <FaHome />
                </motion.div>

                <div>
                  <h3 className="text-lg font-semibold">Live Naturally</h3>
                  <p className="mt-1 text-sm text-[#DCE5D9]">
                    Better homes, better tomorrow.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="bg-[#F4F0E5] py-20 text-[#214532] md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative pb-5 pr-3"
          >
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <motion.img
                src={Tree1}
                alt="Sustainable living and natural greenery"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
                className="h-[350px] w-full object-cover md:h-[430px]"
              />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 -right-1 rounded-2xl bg-[#D9C69A] p-5 shadow-lg sm:-right-3"
            >
              <FaLeaf className="text-3xl text-[#214532]" />
              <p className="mt-2 font-bold">Live Green</p>
              <p className="text-sm">Live Better</p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 md:mt-0"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8B7546]"
            >
              About Eco-Friendly Homes
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl"
            >
              What Is an
              <span className="mt-2 block italic text-[#64865B]">
                Eco-Friendly Home?
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 leading-8 text-[#5D6A5D]"
            >
              An eco-friendly home is designed to reduce environmental
              impact while creating a healthy, comfortable living space.
              It makes smarter use of energy, water, and sustainable
              materials.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 leading-8 text-[#5D6A5D]"
            >
              From natural lighting to energy-efficient technology,
              small choices can help create a greener future for everyone.
            </motion.p>

            <motion.a
              variants={fadeUp}
              whileHover={{ x: 6 }}
              href="#eco-features"
              className="mt-7 inline-flex items-center gap-3 font-semibold text-[#315E40]"
            >
              Discover the Features
              <FaArrowRight />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="eco-features" className="bg-[#214A35] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D8AE]">
              Designed for the Planet
            </p>

            <h2 className="font-serif text-3xl font-medium sm:text-5xl">
              Features of a{" "}
              <span className="italic text-[#E8D8AE]">Green Home</span>
            </h2>

            <p className="mt-5 leading-7 text-[#D8E3D7]">
              Thoughtful choices that make your home more efficient,
              comfortable, and environmentally responsible.
            </p>

            <div className="mx-auto mt-6 h-px w-16 bg-[#D9C69A]" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((feature) => (
              <motion.article
                key={feature.number}
                variants={cardAnimation}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#2B5840] transition-colors duration-300 hover:border-[#D9C69A]/60 hover:bg-[#315F45] hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/80 to-transparent" />

                  <span className="absolute bottom-3 left-4 text-sm font-semibold tracking-[2px] text-[#E8D8AE]">
                    {feature.number}
                  </span>
                </div>

                <div className="p-6">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9C69A] text-xl text-[#214532]"
                  >
                    {feature.icon}
                  </motion.div>

                  <h3 className="text-xl font-semibold text-[#F8F5EC]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#DCE5D9]">
                    {feature.description}
                  </p>

                  <div className="mt-5 h-px w-10 bg-[#D9C69A] transition-all duration-500 group-hover:w-16" />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section
        id="eco-benefits"
        className="bg-[#F4F0E5] py-20 text-[#214532] md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8B7546]"
            >
              A Better Way to Live
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl font-medium leading-tight sm:text-5xl"
            >
              Benefits of
              <span className="mt-2 block italic text-[#64865B]">
                Sustainable Living
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 leading-8 text-[#5D6A5D]"
            >
              Eco-friendly living is not just about protecting nature.
              It also helps create a more comfortable home and encourages
              responsible use of everyday resources.
            </motion.p>

            <motion.div
              variants={staggerContainer}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {benefits.map((benefit) => (
                <motion.div
                  key={benefit}
                  variants={cardAnimation}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-[#64865B]" />
                  <p className="text-sm font-medium leading-6 text-[#405A46]">
                    {benefit}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl shadow-xl"
          >
            <motion.img
              src={SaveWater}
              alt="Natural resources and water conservation"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              className="h-[350px] w-full object-cover md:h-[440px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-[#173D2B]/85 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <FaTree className="shrink-0 text-3xl text-[#E8D8AE]" />

                <div>
                  <h3 className="font-semibold text-white">
                    Small Changes, Big Impact
                  </h3>
                  <p className="mt-1 text-sm text-[#DCE5D9]">
                    Every sustainable choice counts.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SIMPLE STEPS SECTION */}
      <section className="bg-[#173D2B] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D8AE]">
              Start Your Green Journey
            </p>

            <h2 className="font-serif text-3xl font-medium sm:text-5xl">
              Simple Steps to a{" "}
              <span className="italic text-[#E8D8AE]">Greener Home</span>
            </h2>

            <p className="mt-5 leading-7 text-[#DCE5D9]">
              You do not need to change everything at once. Start small
              and build sustainable habits over time.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {steps.map((step) => (
              <motion.article
                key={step.number}
                variants={cardAnimation}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-white/10 bg-[#214A35] p-8 transition-colors duration-300 hover:border-[#D9C69A]/50 hover:bg-[#2B5840]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#D9C69A]">
                    {step.number}
                  </span>

                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9C69A] text-2xl text-[#214532]"
                  >
                    {step.icon}
                  </motion.div>
                </div>

                <h3 className="mt-7 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-[#DCE5D9]">
                  {step.description}
                </p>

                <div className="mt-6 h-px w-10 bg-[#D9C69A] transition-all duration-500 hover:w-16" />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#E8D8AE] px-6 py-20 text-[#214532] md:py-24">
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[30px] border-[#214A35]/5"
        />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#214A35] text-3xl text-[#E8D8AE]"
          >
            <FaLeaf />
          </motion.div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-[#8A7546]">
            Every Choice Matters
          </p>

          <h2 className="font-serif text-3xl font-medium sm:text-5xl">
            Let's Build a
            <span className="mt-2 block italic">Greener Tomorrow</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#53664F]">
            A sustainable future begins at home. Make thoughtful choices
            today and help create a healthier planet for generations to come.
          </p>
        </motion.div>
      </section>
    </main>
  );
}

export default AboutHero;
