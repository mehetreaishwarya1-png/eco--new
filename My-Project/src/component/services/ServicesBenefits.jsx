
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHardHat,
  FaClipboardCheck,
  FaAward,
  FaArrowRight,
  FaCheckCircle,
  FaLeaf,
  FaRegComments,
} from "react-icons/fa";

const benefits = [
  {
    icon: FaHardHat,
    number: "01",
    title: "Experienced Professionals",
    description:
      "Bring your ideas to life with careful planning, skilled workmanship and attention to every detail.",
    points: [
      "Thoughtful project planning",
      "Attention to finishing details",
      "Practical design solutions",
    ],
    label: "Expertise",
    extra:
      "Our experienced approach focuses on understanding your project requirements, planning every stage carefully and delivering practical solutions with attention to detail.",
  },
  {
    icon: FaClipboardCheck,
    number: "02",
    title: "Designed Around You",
    description:
      "Create a home that reflects your personal style, daily routine, space requirements and budget.",
    points: [
      "Personalized design ideas",
      "Space-saving solutions",
      "Your needs come first",
    ],
    label: "Personalized",
    extra:
      "Every home is different. We consider your lifestyle, preferences, available space and budget to help create a design that feels comfortable and personal.",
  },
  {
    icon: FaAward,
    number: "03",
    title: "Quality You Can Trust",
    description:
      "Focus on material choices, careful execution and clear communication throughout your project.",
    points: [
      "Quality-focused workmanship",
      "Clear project discussions",
      "Attention to the little things",
    ],
    label: "Quality",
    extra:
      "We value thoughtful material selection, careful workmanship and transparent communication so that every detail of your home receives proper attention.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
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
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

function ServicesBenefits() {
  const [activeBenefit, setActiveBenefit] = useState(null);

  const handleBenefitClick = (number) => {
    setActiveBenefit((current) =>
      current === number ? null : number
    );
  };

  return (
    <section className="relative overflow-hidden border-y border-[#e7ddd1] bg-[#f7f3ec] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#d9c5a9]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#b6c5a8]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d8c5ad] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#93683e]">
            <FaLeaf />
            Our Commitment
          </span>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#352a20] sm:text-4xl lg:text-5xl">
            More Than a Service,
            <span className="mt-2 block italic text-[#9b7045]">
              A Better Way to Live
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
            Your home deserves thoughtful design and careful execution.
            We focus on understanding your needs and helping you create
            a space that feels truly yours.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#9b7045]" />
        </motion.div>

        {/* Benefits cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {benefits.map((item) => {
            const Icon = item.icon;
            const isActive = activeBenefit === item.number;

            return (
              <motion.article
                key={item.number}
                variants={cardVariants}
                whileHover={{ y: -9 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7ddd1] bg-white p-7 shadow-sm transition-shadow duration-300 hover:border-[#c9a47c] hover:shadow-xl sm:p-8"
              >
                {/* Top accent */}
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-[#9b7045] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Icon and number */}
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f3ece2] text-2xl text-[#9b7045] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#9b7045] group-hover:text-white">
                    <Icon />
                  </div>

                  <span className="font-serif text-5xl font-semibold text-[#eee5da] transition-colors duration-300 group-hover:text-[#dfcbb4]">
                    {item.number}
                  </span>
                </div>

                {/* Label */}
                <span className="mt-7 w-fit rounded-full bg-[#f7f3ec] px-3 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-[#93683e]">
                  {item.label}
                </span>

                {/* Content */}
                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#352a20] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {item.description}
                </p>

                {/* Benefits list */}
                <ul className="mt-6 space-y-3 border-t border-[#eee5da] pt-5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-stone-600"
                    >
                      <FaCheckCircle className="mt-1 shrink-0 text-[#9b7045]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Thoughtful by Design Button */}
                <button
                  type="button"
                  onClick={() => handleBenefitClick(item.number)}
                  aria-expanded={isActive}
                  className="mt-auto flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-[#9b7045] transition-colors hover:text-[#352a20]"
                >
                  <span>
                    {isActive ? "Show Less" : "Thoughtful by Design"}
                  </span>

                  <FaArrowRight
                    className={`transition-transform duration-300 ${
                      isActive ? "rotate-90" : "group-hover:translate-x-2"
                    }`}
                  />
                </button>

                {/* Additional Information */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-xl border border-[#e7ddd1] bg-[#f7f3ec] p-4 text-sm leading-7 text-stone-600">
                        <span className="mb-2 block font-semibold text-[#9b7045]">
                          {item.title}
                        </span>
                        {item.extra}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Customer trust section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid gap-8 overflow-hidden rounded-3xl bg-[#354735] p-7 text-white sm:mt-16 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#d7c3a6]">
              <FaRegComments />
              Let's Talk About Your Home
            </span>

            <h3 className="mt-4 max-w-2xl font-serif text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl">
              Your Dream Space Starts With a Conversation.
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              Explore your ideas, priorities and space to discover
              solutions that suit your home and your needs.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <span className="text-xs text-white/60">
              Thoughtful ideas for a better living space.
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default ServicesBenefits;
