
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaKitchenSet,
  FaBath,
  FaHouse,
  FaCouch,
  FaCheck,
  FaLeaf,
  FaLightbulb,
  FaDroplet,
  FaRecycle,
} from "react-icons/fa6";

const services = [
  {
    number: "01",
    icon: FaKitchenSet,
    title: "Kitchen Remodeling",
    subtitle: "Beautiful. Functional. Efficient.",
    description:
      "Transform your kitchen into a stylish and practical space with smart storage, modern finishes, and thoughtful lighting.",
    features: [
      "Kitchen layout and workflow planning",
      "Custom cabinets and storage solutions",
      "Countertops and backsplash selection",
      "LED lighting and energy-efficient options",
    ],
    eco: "Water-saving fixtures and durable material options",
    extra:
      "A thoughtfully planned kitchen improves everyday cooking and storage. Explore suitable layouts, cabinet finishes, durable countertops and lighting options that make your kitchen practical and welcoming.",
  },
  {
    number: "02",
    icon: FaBath,
    title: "Bathroom Renovation",
    subtitle: "Everyday comfort, reimagined.",
    description:
      "Create a relaxing bathroom with elegant finishes, practical storage, improved ventilation, and carefully selected fixtures.",
    features: [
      "Bathroom layout improvements",
      "Tiles and wall finish selection",
      "Vanity and fixture upgrades",
      "Lighting and ventilation planning",
    ],
    eco: "Water-efficient taps and shower options",
    extra:
      "Create a comfortable bathroom with suitable tiles, smart storage, efficient fixtures and proper ventilation. Every detail can help improve functionality and everyday comfort.",
  },
  {
    number: "03",
    icon: FaHouse,
    title: "Room Additions",
    subtitle: "More space for your life.",
    description:
      "Create additional living space for your family, work, or hobbies while maintaining comfort and a consistent home design.",
    features: [
      "Additional bedroom and home office planning",
      "Living space expansion concepts",
      "Natural light and ventilation planning",
      "Interior finish coordination",
    ],
    eco: "Daylight, insulation, and efficient space planning",
    extra:
      "Make better use of your available space with carefully planned room additions. Consider natural light, ventilation, insulation and a design that complements your existing home.",
  },
  {
    number: "04",
    icon: FaCouch,
    title: "Whole Home Renovation",
    subtitle: "One home. One beautiful vision.",
    description:
      "Refresh your entire home with coordinated interiors, practical layouts, thoughtful materials, and a timeless design style.",
    features: [
      "Room-by-room renovation planning",
      "Flooring and finish selection",
      "Color palettes and material coordination",
      "Storage and functional improvements",
    ],
    eco: "Durable, reclaimed, or responsibly sourced materials where suitable",
    extra:
      "Bring every room together with coordinated colors, flooring, materials and functional layouts. A complete renovation can give your home a consistent and refreshing look.",
  },
];

const benefits = [
  {
    icon: FaLightbulb,
    title: "Energy Efficiency",
    description:
      "Consider LED lighting, natural daylight, and energy-efficient appliances.",
    extra:
      "Use LED lighting, make the most of natural daylight and consider energy-efficient appliances to help reduce unnecessary electricity consumption.",
  },
  {
    icon: FaDroplet,
    title: "Water Conservation",
    description:
      "Explore water-saving fixtures and practical ways to reduce water use.",
    extra:
      "Water-efficient taps, showerheads and responsible water-use practices can help conserve water in your everyday home routine.",
  },
  {
    icon: FaRecycle,
    title: "Thoughtful Materials",
    description:
      "Choose durable, recycled, reclaimed, or responsibly sourced materials where suitable.",
    extra:
      "Consider durable, recycled and reclaimed materials where suitable. Choosing long-lasting materials can also help reduce frequent replacements.",
  },
  {
    icon: FaLeaf,
    title: "Healthier Spaces",
    description:
      "Consider ventilation, low-VOC finishes, and comfortable natural lighting.",
    extra:
      "Good ventilation, suitable low-VOC finishes and comfortable natural lighting can help create a more pleasant indoor environment.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

function ServicesDetails() {
  const [activeService, setActiveService] = useState(null);
  const [activeBenefit, setActiveBenefit] = useState(null);

  const toggleService = (number) => {
    setActiveService((current) =>
      current === number ? null : number
    );
  };

  const toggleBenefit = (title) => {
    setActiveBenefit((current) =>
      current === title ? null : title
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 sm:px-8 md:py-28 lg:px-12">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-28 top-40 h-72 w-72 rounded-full bg-[#ead8c5]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-28 top-[45%] h-80 w-80 rounded-full bg-[#dbe7d5]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5d3c0] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[2px] text-[#a9572d] shadow-sm">
              <FaLeaf />
              Thoughtful Home Solutions
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-6 font-serif text-4xl font-semibold leading-tight text-[#352a20] sm:text-5xl md:text-6xl"
          >
            Spaces Made for
            <span className="mt-2 block text-[#a9572d]">
              Better Living.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-stone-600 sm:text-base"
          >
            Discover renovation services designed around your lifestyle.
            From practical kitchen upgrades to complete home transformations,
            we focus on comfort, functionality, timeless style, and
            thoughtful material choices.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#a9572d]"
          />
        </motion.div>

        {/* Service Cards Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#a9572d]">
              What We Offer
            </p>

            <h3 className="mt-3 font-serif text-3xl font-semibold text-[#352a20] sm:text-4xl">
              Our Renovation Services
            </h3>
          </div>

          <p className="max-w-lg text-sm leading-7 text-stone-600">
            Explore our services to find the right approach for your
            space, preferences, and renovation goals.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            const isActive = activeService === service.number;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                whileHover={{ y: -7 }}
                className={`group relative overflow-hidden rounded-3xl border bg-white p-7 shadow-sm transition-all duration-500 sm:p-9 ${
                  isActive
                    ? "border-[#d4b39b] shadow-xl shadow-[#493321]/10"
                    : "border-[#e9ded2] hover:border-[#d4b39b] hover:shadow-2xl hover:shadow-[#493321]/10"
                }`}
              >
                {/* Decorative Number */}
                <span className="pointer-events-none absolute -right-2 -top-7 font-serif text-8xl font-bold text-[#faf3eb] transition-colors duration-500 group-hover:text-[#f3e5d8] sm:text-9xl">
                  {service.number}
                </span>

                {/* Card Header */}
                <div className="relative flex items-start justify-between gap-4">
                  <motion.div
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 260 }}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#f7eee5] text-2xl text-[#a9572d] transition-colors duration-300 group-hover:bg-[#a9572d] group-hover:text-white"
                  >
                    <ServiceIcon />
                  </motion.div>

                  <span className="rounded-full border border-[#ead9c8] bg-[#faf7f2] px-3 py-1.5 text-xs font-semibold text-[#8d4a2b]">
                    SERVICE {service.number}
                  </span>
                </div>

                {/* Title and Description */}
                <div className="relative mt-7">
                  <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#a9572d]">
                    {service.subtitle}
                  </p>

                  <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#352a20] transition-colors duration-300 group-hover:text-[#a9572d] sm:text-3xl">
                    {service.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <div className="relative my-7 border-t border-[#eee5dc] pt-6">
                  <h5 className="mb-5 text-xs font-bold uppercase tracking-[2px] text-[#352a20]">
                    What's Included
                  </h5>

                  <ul className="grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.08 + featureIndex * 0.06,
                        }}
                        className="flex items-start gap-3 text-sm leading-6 text-stone-600"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f4e8db] text-[10px] text-[#a9572d]">
                          <FaCheck />
                        </span>

                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Eco Detail */}
                <div className="relative rounded-2xl border border-[#dce6d5] bg-[#f4f7f0] p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e1ead9] text-[#456444]">
                      <FaLeaf />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#354c35]">
                        Eco-Friendly Consideration
                      </p>

                      <p className="mt-1 text-sm leading-6 text-[#5d6c58]">
                        {service.eco}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Explore Service Button */}
                <button
                  type="button"
                  onClick={() => toggleService(service.number)}
                  aria-expanded={isActive}
                  className="relative mt-7 inline-flex items-center gap-3 rounded-full bg-[#f7eee5] px-5 py-3 text-sm font-bold text-[#a9572d] transition-all duration-300 hover:bg-[#a9572d] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#a9572d] focus:ring-offset-2"
                >
                  {isActive ? "Show Less" : "Explore Service"}

                  <FaCheck
                    className={`transition-transform duration-300 ${
                      isActive ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Additional Service Information */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="relative overflow-hidden"
                    >
                      <div className="mt-5 rounded-2xl border border-[#ead9c8] bg-[#faf7f2] p-5">
                        <h5 className="font-serif text-lg font-semibold text-[#352a20]">
                          More About {service.title}
                        </h5>

                        <p className="mt-3 text-sm leading-7 text-stone-600">
                          {service.extra}
                        </p>

                        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#456444]">
                          <FaLeaf />
                          Thoughtful choices for better living
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Eco-Friendly Information */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 overflow-hidden rounded-[2rem] bg-[#263d2e] px-6 py-12 text-white sm:px-10 md:py-16 lg:px-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#9db58b]/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#d9e8ca]">
                <FaLeaf />
                Sustainable Living
              </span>

              <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
                A More Thoughtful
                <span className="block text-[#c4d9a8]">
                  Way to Live.
                </span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-8 text-white/75 sm:text-base">
                Small, considered design choices can help make a home
                more comfortable and resource-conscious. Explore suitable
                options for lighting, water, materials, and ventilation
                based on your project.
              </p>
            </div>

            {/* Sustainable Benefits Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const BenefitIcon = benefit.icon;
                const isActive = activeBenefit === benefit.title;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 transition-colors duration-300 hover:bg-white/[0.12]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleBenefit(benefit.title)}
                      aria-expanded={isActive}
                      className="w-full text-left focus:outline-none focus:ring-2 focus:ring-[#c4d9a8] focus:ring-offset-2 focus:ring-offset-[#263d2e] rounded-xl"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c4d9a8]/15 text-xl text-[#c4d9a8]">
                          <BenefitIcon />
                        </div>

                        <FaCheck
                          className={`text-[#c4d9a8] transition-transform duration-300 ${
                            isActive ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      <h4 className="mt-5 font-serif text-xl font-semibold">
                        {benefit.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-white/70">
                        {benefit.description}
                      </p>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 border-t border-white/15 pt-4 text-sm leading-7 text-[#d9e8ca]">
                            {benefit.extra}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Final Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-3xl border border-[#ead9c8] bg-gradient-to-br from-[#f4e5d6] via-[#faf4ed] to-white px-6 py-12 text-center sm:px-12 md:py-16"
        >
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-[#a9572d]/10" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-[#a9572d] shadow-sm">
              <FaHouse />
            </span>

            <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight text-[#352a20] sm:text-4xl md:text-5xl">
              Ready to Transform
              <span className="block text-[#a9572d]">
                Your Home?
              </span>
            </h3>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-stone-600 sm:text-base">
              Explore new ideas for your space and discover a design
              approach that suits your home, lifestyle, and needs.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default ServicesDetails;
