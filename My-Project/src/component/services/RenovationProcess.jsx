
import React from "react";
import { motion } from "framer-motion";
import {
  FaComments,
  FaPenRuler,
  FaHammer,
  FaHouse,
  FaCheck,
} from "react-icons/fa6";

const steps = [
  {
    number: "01",
    icon: FaComments,
    title: "Initial Consultation",
    description:
      "Share your ideas, requirements and vision. We start by understanding your space and priorities.",
    detail: "Understand your needs",
  },
  {
    number: "02",
    icon: FaPenRuler,
    title: "Design & Planning",
    description:
      "Discuss design options, materials, project scope and an estimate before work begins.",
    detail: "Plan every detail",
  },
  {
    number: "03",
    icon: FaHammer,
    title: "Expert Renovation",
    description:
      "Bring the plan to life with careful execution, attention to detail and clear communication.",
    detail: "Transform your space",
  },
  {
    number: "04",
    icon: FaHouse,
    title: "Final Handover",
    description:
      "Review the completed work, discuss final details and get ready to enjoy your refreshed home.",
    detail: "Enjoy your new space",
  },
];

const headingVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function RenovationProcess() {
  return (
    <section
      id="renovation-process"
      className="relative overflow-hidden bg-[#f7f2eb] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 top-32 h-64 w-64 rounded-full bg-[#d8b99a]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-[#c9d0b9]/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e5d2bf] bg-white/80 px-5 py-2 text-xs font-bold uppercase tracking-[2px] text-[#a9572d]">
            <FaCheck />
            How It Works
          </span>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#352a20] sm:text-4xl md:text-5xl">
            A Simple Journey to
            <span className="mt-2 block italic text-[#a9572d]">
              Your Dream Home
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
            Renovating your home should feel exciting, not confusing.
            Our step-by-step process helps you understand what comes next.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-[#a9572d]"
          />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated connecting line on desktop */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-[2px] bg-[#e4d4c4] lg:block" />

          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  variants={cardVariants}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-2xl border border-[#eadfd3] bg-white p-6 text-center shadow-sm transition-shadow duration-300 hover:border-[#c9a47c] hover:shadow-xl sm:p-7"
                >
                  {/* Icon */}
                  <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-[#f7f2eb] bg-[#a9572d] text-2xl text-white shadow-md transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#352a20]">
                    <Icon />
                  </div>

                  {/* Step number */}
                  <span className="mt-5 inline-flex rounded-full bg-[#f5e9dc] px-4 py-1.5 text-[11px] font-bold tracking-[1.5px] text-[#a9572d]">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#352a20] transition-colors duration-300 group-hover:text-[#a9572d]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {step.description}
                  </p>

                  {/* Bottom detail */}
                  <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#eee5da] pt-5 text-xs font-semibold text-[#93683e]">
                    <FaCheck className="text-[#a9572d]" />
                    {step.detail}
                  </div>

                  {/* Card accent */}
                  <div className="absolute bottom-0 left-8 right-8 h-1 origin-center scale-x-0 rounded-full bg-[#a9572d] transition-transform duration-300 group-hover:scale-x-100" />

                  {/* Mobile-friendly step marker */}
                  <span className="absolute right-4 top-4 font-serif text-lg text-[#dfd1c2]">
                    {index + 1}
                  </span>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-12 rounded-3xl bg-[#352a20] p-7 text-white sm:p-10 lg:mt-16 lg:px-12"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#d8b99a]">
              Your Next Chapter Starts Here
            </span>

            <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
              Ready to Reimagine Your Home?
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-300 sm:text-base">
              Explore renovation ideas and discover the possibilities
              for creating a home that reflects your lifestyle.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RenovationProcess;
