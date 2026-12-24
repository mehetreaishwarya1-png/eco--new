
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaHouse,
  FaArrowRight,
  FaLeaf,
  FaLocationDot,
  FaHeart,
  FaCircleCheck,
  FaSeedling,
} from "react-icons/fa6";

function CardSection() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);

  const cards = [
    {
      image: "/house3.jpg",
      title: "Eco-Friendly Homes",
      location: "Surrounded by Nature",
      description:
        "Beautiful eco-friendly homes designed for peaceful and sustainable living.",
      tag: "Nature Living",
      icon: <FaLeaf />,
    },
    {
      image: "/house4.jpg",
      title: "Modern Living",
      location: "Modern Architecture",
      description:
        "Discover elegant spaces that combine modern comfort with beautiful design.",
      tag: "Modern Design",
      icon: <FaHouse />,
    },
    {
      image: "/house5.jpg",
      title: "Natural Lifestyle",
      location: "Green Environment",
      description:
        "Experience a refreshing lifestyle with nature-inspired homes and open spaces.",
      tag: "Green Living",
      icon: <FaSeedling />,
    },
  ];

  // EXPLORE ALL PROPERTIES
  const handleExplore = () => {
    navigate("/search");
  };

  // FAVORITE FUNCTION
  const toggleFavorite = (title) => {
    setFavorites((previous) =>
      previous.includes(title)
        ? previous.filter((item) => item !== title)
        : [...previous, title]
    );
  };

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
      y: 60,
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

  return (
    <section
      id="properties"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4f7ec] via-white to-[#edf4e7] py-20 md:py-28"
    >
      {/* BACKGROUND DECORATIONS */}
      <motion.div
        animate={{ y: [0, 25, 0], x: [0, 10, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-lime-200/40 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, -25, 0], x: [0, -10, 0] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-green-200/40 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* SECTION HEADING */}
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
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FaLeaf className="text-green-700" />
            </motion.span>

            <span className="text-xs font-extrabold tracking-[2px] text-green-800 sm:text-sm">
              EXPLORE OUR COLLECTION
            </span>
          </motion.div>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
            Find Your Perfect

            <span className="mt-2 block bg-gradient-to-r from-green-700 to-lime-600 bg-clip-text text-transparent">
              Place to Call Home
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
            Explore thoughtfully designed homes where modern comfort
            meets the beauty of nature. Find a space that feels like home.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 88 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-7 h-1.5 rounded-full bg-gradient-to-r from-green-700 to-lime-500"
          />
        </motion.div>

        {/* PROPERTY CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card, index) => {
            const isFavorite = favorites.includes(card.title);

            return (
              <motion.article
                key={card.title}
                variants={cardVariants}
                whileHover={{ y: -12 }}
                className="group relative overflow-hidden rounded-[28px] border border-green-900/5 bg-white shadow-[0_10px_35px_rgba(20,60,30,0.07)] transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(20,60,30,0.16)]"
              >

                {/* IMAGE SECTION */}
                <div className="relative h-64 overflow-hidden sm:h-72">

                  <motion.img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    whileHover={{ scale: 1.12 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/house2.jpg";
                    }}
                    className="h-full w-full object-cover"
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/75 via-green-950/5 to-black/15 transition duration-500 group-hover:from-green-950/60" />

                  {/* CATEGORY BADGE */}
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.15 }}
                    className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-4 py-2.5 text-xs font-bold text-green-900 shadow-lg backdrop-blur-md"
                  >
                    <span className="text-green-700">
                      {card.icon}
                    </span>

                    {card.tag}
                  </motion.div>

                  {/* FAVORITE BUTTON */}
                  <motion.button
                    type="button"
                    onClick={() => toggleFavorite(card.title)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={
                      isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={isFavorite}
                    className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-md transition-colors ${
                      isFavorite
                        ? "bg-red-500 text-white"
                        : "bg-white/90 text-green-800 hover:bg-red-50 hover:text-red-500"
                    }`}
                  >
                    <FaHeart />
                  </motion.button>

                  {/* LOCATION */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 text-sm font-semibold text-white">
                    <FaLocationDot className="text-lime-300" />
                    {card.location}
                  </div>

                  {/* CARD NUMBER */}
                  <span className="absolute bottom-2 right-4 text-5xl font-black text-white/30 transition-all duration-500 group-hover:scale-110 group-hover:text-white/50">
                    0{index + 1}
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="p-6 sm:p-7">

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-extrabold leading-snug text-green-950 transition-colors duration-300 group-hover:text-green-700 sm:text-2xl">
                      {card.title}
                    </h3>

                    <FaCircleCheck className="mt-1 shrink-0 text-xl text-green-600" />
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {card.description}
                  </p>

                  <div className="my-6 h-px bg-gradient-to-r from-green-200 via-gray-100 to-transparent" />

                  {/* EXPLORE HOME BUTTON */}
                  <motion.button
                    type="button"
                    onClick={handleExplore}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-3 font-extrabold text-green-800 transition-colors duration-300 hover:text-lime-700"
                  >
                    Explore Home

                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>

                </div>

                {/* BOTTOM ACCENT */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.15,
                  }}
                  className="h-1 origin-left bg-gradient-to-r from-green-700 via-lime-500 to-transparent"
                />

              </motion.article>
            );
          })}
        </motion.div>

        {/* BOTTOM CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-[30px] bg-gradient-to-r from-green-950 via-green-900 to-green-800 px-6 py-10 text-center shadow-xl sm:px-12 sm:py-14"
        >

          <motion.div
            animate={{
              y: [0, -6, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-lime-300"
          >
            <FaLeaf />
          </motion.div>

          <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl md:text-4xl">
            Ready to Find Your Dream Home?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-green-100/80 sm:text-base">
            Discover spaces that bring comfort, elegance and nature
            together. Your next chapter starts with the right home.
          </p>

          {/* DISCOVER MORE HOMES BUTTON */}
          <motion.button
            type="button"
            onClick={handleExplore}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-extrabold text-green-950 shadow-lg transition-colors duration-300 hover:bg-white"
          >
            <FaHouse />
            Discover More Homes
            <FaArrowRight />
          </motion.button>

        </motion.div>

      </div>
    </section>
  );
}

export default CardSection;
