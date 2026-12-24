
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaQuoteLeft,
  FaLeaf,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa6";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Home Buyer",
    review:
      "I love the beautiful design and peaceful surroundings. The home feels comfortable, modern, and close to nature.",
    initials: "PS",
  },
  {
    name: "Rahul Patil",
    role: "Home Buyer",
    review:
      "The property designs are impressive. I really like the combination of modern architecture and green spaces.",
    initials: "RP",
  },
  {
    name: "Sneha Deshmukh",
    role: "Happy Customer",
    review:
      "The website made exploring different home designs easy. I found many beautiful ideas for my dream home.",
    initials: "SD",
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
    y: 50,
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

function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f5f7f0] via-white to-[#eef5e8] px-5 py-20 md:px-8 md:py-28">
      {/* Animated Background Decorations */}
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-20 -z-10 h-72 w-72 rounded-full bg-green-200/40 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-72 w-72 rounded-full bg-lime-200/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/90 px-5 py-2.5 shadow-sm"
          >
            <motion.span
              animate={{ rotate: [0, 12, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FaLeaf className="text-green-700" />
            </motion.span>

            <span className="text-xs font-extrabold tracking-[2px] text-green-800 sm:text-sm">
              CUSTOMER TESTIMONIALS
            </span>
          </motion.div>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
            What Our Customers
            <span className="mt-2 block bg-gradient-to-r from-green-700 to-lime-600 bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
            Every home has a story. Discover customer experiences
            and what makes a place feel special.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1.5 rounded-full bg-gradient-to-r from-green-700 to-lime-500"
          />
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[28px] border border-green-900/5 bg-white/90 p-7 shadow-[0_10px_35px_rgba(20,60,30,0.06)] backdrop-blur-sm transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(20,60,30,0.13)] sm:p-8"
            >
              {/* Top Row */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star, starIndex) => (
                    <motion.span
                      key={star}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.25 + index * 0.15 + starIndex * 0.08,
                        duration: 0.3,
                      }}
                      whileHover={{ scale: 1.3, rotate: 12 }}
                    >
                      <FaStar />
                    </motion.span>
                  ))}
                </div>

                <motion.div
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-200 transition-colors duration-300 group-hover:bg-green-100 group-hover:text-green-700"
                >
                  <FaQuoteLeft className="text-xl" />
                </motion.div>
              </div>

              {/* Review */}
              <p className="mt-6 min-h-28 text-sm leading-8 text-gray-600 sm:text-base">
                “{item.review}”
              </p>

              {/* Customer Details */}
              <div className="mt-7 border-t border-gray-100 pt-6">
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-700 to-green-950 text-sm font-extrabold text-white ring-4 ring-green-100"
                  >
                    {item.initials}
                  </motion.div>

                  <div>
                    <h3 className="font-extrabold text-green-950 transition-colors group-hover:text-green-700">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.role}
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-green-700">
                      <FaLeaf />
                      Nature-inspired living
                    </div>
                  </div>

                  <FaHeart className="ml-auto shrink-0 text-lg text-green-100 transition-colors duration-300 group-hover:text-rose-400" />
                </div>
              </div>

              {/* Animated Bottom Accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 + index * 0.15 }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-green-700 via-lime-500 to-transparent"
              />
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="mb-5 text-sm text-gray-600 sm:text-base">
            Ready to find a place that feels like home?
          </p>

          <motion.div
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block"
          >
            <Link
              to="/contact#contact-form"
              className="group inline-flex items-center gap-3 rounded-full bg-green-800 px-8 py-4 font-bold text-white shadow-lg shadow-green-900/20 transition-colors duration-300 hover:bg-green-950"
            >
              Connect With Us

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
