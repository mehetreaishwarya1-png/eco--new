
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheck,
  FaHouse,
  FaLeaf,
  FaLightbulb,
  FaDroplet,
  FaRecycle,
  FaSeedling,
  FaChevronDown,
} from "react-icons/fa6";

import Kichenroom from "../../assets/about/Kichenroom.jpeg";
import Bathroom from "../../assets/about/Bathroom.jpeg";
import RoomAddition from "../../assets/about/RoomAddition.jpeg";
import Readingroom from "../../assets/about/Readingroom.jpeg";

const services = [
  {
    number: "01",
    title: "Kitchen Remodeling",
    subtitle: "A smarter, greener kitchen",
    description:
      "Transform your kitchen into a beautiful, practical, and energy-conscious space designed for everyday living.",
    details: [
      "Energy-efficient LED lighting",
      "Water-saving kitchen fixtures",
      "Durable and responsibly sourced materials",
      "Smart storage and natural lighting",
    ],
    extra:
      "Our kitchen remodeling approach focuses on practical layouts, efficient storage, durable finishes, and better use of natural light to create a comfortable everyday cooking space.",
    image: Kichenroom,
    icon: FaLightbulb,
  },
  {
    number: "02",
    title: "Bathroom Renovation",
    subtitle: "Comfort with less waste",
    description:
      "Create a relaxing bathroom with modern finishes, efficient fixtures, and thoughtful use of water and space.",
    details: [
      "Water-efficient faucets and showers",
      "LED lighting solutions",
      "Moisture-resistant materials",
      "Functional and space-saving layouts",
    ],
    extra:
      "We focus on comfortable bathroom layouts, suitable moisture-resistant finishes, and water-efficient fixtures to make your bathroom functional and easier to maintain.",
    image: Bathroom,
    icon: FaDroplet,
  },
  {
    number: "03",
    title: "Room Additions",
    subtitle: "More space, thoughtfully designed",
    description:
      "Add useful living space while considering natural light, ventilation, insulation, and energy efficiency.",
    details: [
      "Home office and reading room design",
      "Natural ventilation planning",
      "Insulation and daylight considerations",
      "Space-efficient room layouts",
    ],
    extra:
      "Whether you need a home office, reading room, or an additional living area, we consider your available space and plan a practical design that fits your lifestyle.",
    image: RoomAddition,
    icon: FaHouse,
  },
  {
    number: "04",
    title: "Whole Home Renovation",
    subtitle: "A better home, from room to room",
    description:
      "Refresh your entire home with a cohesive interior design that balances comfort, functionality, and sustainable choices.",
    details: [
      "Complete interior design planning",
      "Energy-conscious lighting upgrades",
      "Durable materials and finishes",
      "Improved space planning and storage",
    ],
    extra:
      "Our complete home renovation approach brings different rooms together with a consistent design direction, practical space planning, and carefully selected materials.",
    image: Readingroom,
    icon: FaRecycle,
  },
];

const ecoFeatures = [
  {
    icon: FaLightbulb,
    title: "Energy Efficiency",
    description:
      "Choose LED lighting, make better use of daylight, and consider energy-efficient appliances.",
    extra:
      "Smart lighting choices, natural daylight, and energy-efficient appliances can help reduce unnecessary electricity consumption.",
  },
  {
    icon: FaDroplet,
    title: "Water Conservation",
    description:
      "Reduce unnecessary water use with efficient taps, showerheads, and thoughtful plumbing choices.",
    extra:
      "Water-saving fixtures and responsible plumbing choices help reduce water wastage while maintaining everyday comfort.",
  },
  {
    icon: FaRecycle,
    title: "Sustainable Materials",
    description:
      "Where suitable, select durable, recycled, reclaimed, or responsibly sourced materials.",
    extra:
      "Selecting long-lasting, recycled, and responsibly sourced materials can reduce waste and support more thoughtful renovation decisions.",
  },
  {
    icon: FaSeedling,
    title: "Healthy Living Spaces",
    description:
      "Consider natural ventilation, low-VOC finishes, and indoor plants suited to your space.",
    extra:
      "Natural ventilation, suitable indoor plants, and low-VOC finishes can contribute to a fresher and more comfortable living environment.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We discuss your needs, lifestyle, space, and design preferences.",
    extra:
      "We understand your requirements, discuss your ideas, review your available space, and identify the goals for your renovation project.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We consider layouts, materials, lighting, and your project requirements.",
    extra:
      "We prepare a practical design direction by considering space planning, suitable materials, lighting, ventilation, and project requirements.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We develop a design direction focused on comfort, function, and style.",
    extra:
      "We bring your ideas together into a thoughtful design that balances appearance, functionality, comfort, and efficient use of space.",
  },
  {
    number: "04",
    title: "Transformation",
    description:
      "The agreed renovation work moves forward according to the project plan.",
    extra:
      "The renovation work progresses according to the agreed plan, with attention to design details, quality workmanship, and the final living experience.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function ServicesSection() {
  const [activeService, setActiveService] = useState(null);
  const [activeEco, setActiveEco] = useState(null);
  const [activeStep, setActiveStep] = useState(null);

  const toggleService = (number) => {
    setActiveService((prev) => (prev === number ? null : number));
  };

  const toggleEco = (title) => {
    setActiveEco((prev) => (prev === title ? null : title));
  };

  const toggleStep = (number) => {
    setActiveStep((prev) => (prev === number ? null : number));
  };

  return (
    <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 sm:px-8 md:py-28 lg:px-12">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-[#ead8c5]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 top-[45%] h-72 w-72 rounded-full bg-[#dbe7d5]/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e5d3c0] bg-white px-5 py-2.5 shadow-sm">
            <FaHouse className="text-[#a9572d]" />
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#a9572d]">
              What We Do
            </span>
          </div>

          <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-[#352a20] sm:text-5xl md:text-6xl">
            Thoughtful Design.
            <span className="mt-2 block text-[#a9572d]">
              Sustainable Living.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-stone-600 sm:text-base">
            We create beautiful, functional homes with a focus on
            comfort, thoughtful material choices, natural light,
            and more efficient use of energy and water.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#a9572d]" />
        </motion.div>

        {/* Services Introduction */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#a9572d]">
              Our Expertise
            </p>

            <h3 className="mt-3 font-serif text-3xl font-semibold text-[#352a20] sm:text-4xl">
              Services Designed Around You
            </h3>
          </div>

          <p className="max-w-lg text-sm leading-7 text-stone-600">
            From a single-room makeover to a complete home renovation,
            explore solutions tailored to your space and lifestyle.
          </p>
        </motion.div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            const isOpen = activeService === service.number;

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
                whileHover={{ y: -8 }}
                onClick={() => toggleService(service.number)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleService(service.number);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#e9dfd3] bg-white text-left shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#493321]/10 focus:outline-none focus:ring-2 focus:ring-[#a9572d]"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#21170f]/75 via-transparent to-black/10" />

                  <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-xs font-bold tracking-wider text-[#8d4a2b] backdrop-blur-md">
                    SERVICE {service.number}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-serif text-lg font-semibold text-white">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f6eade] text-lg text-[#a9572d] transition-colors duration-300 group-hover:bg-[#a9572d] group-hover:text-white">
                      <ServiceIcon />
                    </div>

                    <h3 className="pt-1 font-serif text-xl font-semibold leading-snug text-[#352a20] transition-colors duration-300 group-hover:text-[#a9572d]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-stone-600">
                    {service.description}
                  </p>

                  <div className="my-5 border-t border-[#eee5db]" />

                  <p className="mb-3 text-xs font-bold uppercase tracking-[1.5px] text-[#8d4a2b]">
                    What We Offer
                  </p>

                  <ul className="space-y-3">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-6 text-stone-600"
                      >
                        <FaCheck className="mt-1 shrink-0 text-xs text-[#a9572d]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Service Details */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 rounded-xl border border-[#ead8c5] bg-[#faf7f2] p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#a9572d]">
                            More About This Service
                          </p>

                          <p className="mt-3 text-sm leading-7 text-stone-600">
                            {service.extra}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-[#eee5db] pt-4">
                      <span className="text-sm font-semibold text-[#a9572d]">
                        {isOpen ? "Show Less" : "Click to Explore"}
                      </span>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[#a9572d]"
                      >
                        <FaChevronDown />
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Eco-Friendly Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          className="relative mt-24 overflow-hidden rounded-[2rem] bg-[#263d2e] px-6 py-12 text-white sm:px-10 md:py-16 lg:px-14"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-24 left-[35%] h-64 w-64 rounded-full bg-[#8ba77c]/10 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

            {/* Eco Intro */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                <FaLeaf className="text-[#c4d9a8]" />
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#d9e8ca]">
                  Better for Your Home
                </span>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
                Eco-Friendly Homes,
                <span className="block text-[#c4d9a8]">
                  Thoughtfully Created.
                </span>
              </h3>

              <p className="mt-6 max-w-lg text-sm leading-8 text-white/75 sm:text-base">
                An eco-friendly home is designed to use resources
                more thoughtfully. We consider lighting, water,
                material selection, ventilation, and practical
                design choices to help create comfortable living
                spaces with a lighter environmental impact.
              </p>
            </div>

            {/* Eco Features */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ecoFeatures.map((feature, index) => {
                const FeatureIcon = feature.icon;
                const isOpen = activeEco === feature.title;

                return (
                  <motion.button
                    type="button"
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -5 }}
                    onClick={() => toggleEco(feature.title)}
                    aria-expanded={isOpen}
                    className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.07] p-5 text-left transition-colors duration-300 hover:bg-white/[0.12] focus:outline-none focus:ring-2 focus:ring-[#c4d9a8]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c4d9a8]/15 text-xl text-[#c4d9a8]">
                      <FeatureIcon />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <h4 className="font-serif text-xl font-semibold">
                        {feature.title}
                      </h4>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FaChevronDown className="shrink-0 text-[#c4d9a8]" />
                      </motion.span>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {feature.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-7 text-[#d9e8ca]">
                            {feature.extra}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#c4d9a8]">
                      {isOpen ? "Click to Show Less" : "Click to Learn More"}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Our Process */}
        <div className="mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#a9572d]">
              How We Work
            </p>

            <h3 className="mt-4 font-serif text-3xl font-semibold text-[#352a20] sm:text-4xl">
              From First Idea to Final Detail
            </h3>

            <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
              A simple, collaborative process helps us understand
              your needs and plan a home that works for you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => {
              const isOpen = activeStep === step.number;

              return (
                <motion.button
                  type="button"
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -8 }}
                  onClick={() => toggleStep(step.number)}
                  aria-expanded={isOpen}
                  className="group relative cursor-pointer rounded-2xl border border-[#e9dfd3] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#a9572d]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-4xl font-semibold text-[#e4d1bf] transition-colors duration-300 group-hover:text-[#a9572d]">
                      {step.number}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-[#a9572d]"
                    >
                      <FaChevronDown />
                    </motion.span>
                  </div>

                  <h4 className="mt-5 font-serif text-xl font-semibold text-[#352a20]">
                    {step.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {step.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 border-t border-[#eee5db] pt-4 text-sm leading-7 text-stone-600">
                          {step.extra}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 h-1 w-10 rounded-full bg-[#a9572d] transition-all duration-300 group-hover:w-20" />

                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#a9572d]">
                    {isOpen ? "Click to Show Less" : "Click to Learn More"}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom Trust Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-[#e9dfd3] bg-white px-5 py-7 text-sm font-medium text-stone-700 shadow-sm"
        >
          {[
            "Thoughtful Designs",
            "Quality Workmanship",
            "Personalized Solutions",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <FaCheck className="text-[#a9572d]" />
              {item}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default ServicesSection;
