
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaArrowRight,
  FaLeaf,
  FaClock,
  FaTimes,
  FaRegLightbulb,
} from "react-icons/fa";

import SmallTree from "../../assets/about/SmallTree.jpeg";
import Tree1 from "../../assets/about/Tree1.jpeg";
import Frame from "../../assets/about/Frame.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const articles = [
  {
    id: 1,
    title: "5 Tips to Make Your Small Space Feel Bigger",
    category: "Interior Design",
    date: "June 10, 2026",
    readTime: "4 min read",
    image: SmallTree,
    description:
      "Discover simple design techniques that make small rooms feel open, bright, and comfortable.",
    content: [
      {
        heading: "1. Choose light colours",
        text: "Soft cream, warm white, and muted neutral shades help reflect natural light and make a room feel more spacious.",
      },
      {
        heading: "2. Make use of natural light",
        text: "Keep windows clear and choose lightweight curtains to allow more daylight into your home.",
      },
      {
        heading: "3. Select furniture carefully",
        text: "Choose furniture that suits the size of your room. Pieces with visible legs can create a lighter, more open appearance.",
      },
      {
        heading: "4. Keep clutter under control",
        text: "Use smart storage solutions to keep everyday essentials organised and maintain a calm environment.",
      },
      {
        heading: "5. Add a natural touch",
        text: "A few carefully placed plants and natural textures add warmth without overwhelming a small space.",
      },
    ],
  },
  {
    id: 2,
    title: "Choosing the Right Color Palette",
    category: "Design Guide",
    date: "May 28, 2026",
    readTime: "3 min read",
    image: Tree1,
    description:
      "Learn how to combine colours to create a balanced, welcoming, and timeless interior.",
    content: [
      {
        heading: "Start with a base colour",
        text: "Choose a neutral foundation such as warm white, beige, or soft grey. This makes it easier to coordinate the rest of your room.",
      },
      {
        heading: "Add natural shades",
        text: "Forest green, muted olive, and earthy brown bring warmth and a connection to nature.",
      },
      {
        heading: "Create contrast",
        text: "Use darker accents through cushions, furniture, artwork, or lighting to give your space depth.",
      },
      {
        heading: "Keep the palette consistent",
        text: "Repeat two or three colours throughout connected rooms to create a harmonious look.",
      },
    ],
  },
  {
    id: 3,
    title: "Trends We Love This Season",
    category: "Inspiration",
    date: "May 15, 2026",
    readTime: "5 min read",
    image: Frame,
    description:
      "Explore natural materials, calming colours, and thoughtful details for a more personal home.",
    content: [
      {
        heading: "Natural materials",
        text: "Wood, linen, stone, and woven textures can create interiors that feel warm and grounded.",
      },
      {
        heading: "Earth-inspired colours",
        text: "Olive green, sand, cream, and terracotta are versatile choices for a relaxed atmosphere.",
      },
      {
        heading: "Comfortable spaces",
        text: "Prioritise comfortable seating, soft lighting, and layouts that support everyday living.",
      },
      {
        heading: "Personal details",
        text: "Display meaningful objects, favourite books, and artwork to give your home its own character.",
      },
    ],
  },
];

function AboutProject() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section
      id="design-tips"
      className="relative overflow-hidden bg-[#F5EFE6] px-5 py-16 text-[#302820] sm:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      {/* Decorative Background */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, 0], y: [0, 15, 0] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[#D9C9B4]/50 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -15, 0], y: [0, -12, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8C8B1] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#728D61]">
              <FaLeaf />
              Stay Inspired
            </div>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
              Design Tips
              <span className="block italic text-[#728D61]">
                &amp; Ideas
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
              Thoughtful inspiration for beautiful interiors.
              Discover practical guides, timeless design ideas,
              and little changes that make your home feel special.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#8A7546]">
            <span className="h-px w-10 bg-[#A58B6B]" />
            <span className="uppercase tracking-[2px]">
              Our Journal
            </span>
          </div>
        </motion.div>

        {/* Article Cards */}
        <div
          id="design-articles"
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col overflow-hidden border border-[#E7DCCD] bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden sm:h-60 lg:h-64">
                <motion.img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/50 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 bg-[#F5EFE6] px-3 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#405A46]">
                  {article.category}
                </span>

                <span className="absolute bottom-4 left-5 flex items-center gap-2 text-xs text-white">
                  <FaLeaf />
                  Thoughtful Living
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8A7546]">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {article.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl leading-snug text-[#302820] transition-colors duration-300 group-hover:text-[#728D61]">
                  {article.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-stone-600">
                  {article.description}
                </p>

                <div className="mb-5 mt-6 h-px w-12 bg-[#A58B6B] transition-all duration-500 group-hover:w-20" />

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#405A46] transition-colors hover:text-[#8A7546] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#728D61] focus-visible:ring-offset-4"
                >
                  Read Article
                  <motion.span
                    className="inline-flex"
                    whileHover={{ x: 5 }}
                  >
                    <FaArrowRight />
                  </motion.span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 border-t border-[#D8C8B1] pt-7 text-center"
        >
          <FaRegLightbulb className="mx-auto mb-3 text-xl text-[#A58B6B]" />

          <p className="font-serif text-lg italic text-[#6D665A]">
            Thoughtful spaces. Timeless design. Inspired living.
          </p>
        </motion.div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            key="article-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17271D]/75 p-4 backdrop-blur-sm sm:p-6"
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-title"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F9F6F0] shadow-2xl"
            >
              {/* Modal Header Image */}
              <div className="relative h-52 sm:h-72">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/70 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#173D2B] shadow-md transition-transform hover:rotate-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#728D61]"
                >
                  <FaTimes />
                </button>

                <span className="absolute bottom-5 left-5 rounded-full bg-[#F5EFE6] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#405A46]">
                  {selectedArticle.category}
                </span>
              </div>

              {/* Modal Article Content */}
              <div className="p-6 sm:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-[#8A7546]">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {selectedArticle.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <h2
                  id="article-title"
                  className="font-serif text-3xl leading-tight text-[#173D2B] sm:text-4xl"
                >
                  {selectedArticle.title}
                </h2>

                <p className="mt-5 border-l-2 border-[#A58B6B] pl-4 text-base italic leading-8 text-stone-600">
                  {selectedArticle.description}
                </p>

                <div className="mt-8 space-y-7">
                  {selectedArticle.content.map((paragraph, index) => (
                    <div key={paragraph.heading}>
                      <h3 className="font-serif text-xl text-[#405A46]">
                        {paragraph.heading}
                      </h3>

                      <p className="mt-2 text-sm leading-8 text-stone-600 sm:text-base">
                        {paragraph.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-9 border-t border-[#E2D7C7] pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="inline-flex items-center gap-3 bg-[#173D2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#728D61] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#728D61] focus-visible:ring-offset-2"
                  >
                    Back to Ideas
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default AboutProject;
