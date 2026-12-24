
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLeaf,
  FaArrowRight,
  FaLightbulb,
  FaSeedling,
  FaGlobe,
  FaTimes,
  FaCalendarAlt,
  FaBookOpen,
} from "react-icons/fa";

import SmallTree from "../../assets/about/SmallTree.jpeg";
import Tree1 from "../../assets/about/Tree1.jpeg";
import SolarHome from "../../assets/about/solarpanelhome.jpeg";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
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

function BlogPage() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "10 Ways to Make Your Home Eco-Friendly",
      category: "Sustainable Living",
      date: "June 10, 2026",
      readTime: "5 min read",
      description:
        "Discover simple ways to make your home greener and protect the environment through everyday choices.",
      image: SmallTree,
      content: [
        {
          heading: "1. Use Energy-Efficient Lighting",
          text: "Replace traditional bulbs with LED lights. They consume less electricity, last longer and help reduce your home's energy consumption.",
        },
        {
          heading: "2. Bring Indoor Plants",
          text: "Indoor plants add natural beauty to your home and create a refreshing atmosphere. Choose plants that are suitable for your indoor lighting conditions.",
        },
        {
          heading: "3. Save Water",
          text: "Install water-efficient taps and showerheads. Turn off taps when not in use and repair leaking pipes to avoid unnecessary water wastage.",
        },
        {
          heading: "4. Choose Natural Materials",
          text: "Consider wood, bamboo, cotton, jute and other natural materials when selecting furniture and home decorations.",
        },
        {
          heading: "5. Reduce Plastic Usage",
          text: "Use reusable shopping bags, glass containers and sustainable alternatives instead of single-use plastic products.",
        },
        {
          heading: "6. Improve Natural Ventilation",
          text: "Design your rooms to allow fresh air to circulate. Proper ventilation can make indoor spaces more comfortable.",
        },
        {
          heading: "7. Use Solar Energy",
          text: "Solar panels can help generate clean electricity and reduce dependence on conventional energy sources.",
        },
        {
          heading: "8. Reuse and Recycle",
          text: "Reuse furniture and household materials whenever possible. Separate recyclable waste and dispose of it responsibly.",
        },
        {
          heading: "9. Choose Eco-Friendly Paint",
          text: "Look for low-VOC paints and finishes to reduce the release of certain harmful chemicals into indoor air.",
        },
        {
          heading: "10. Make Sustainable Choices",
          text: "Small everyday decisions can make a meaningful difference. Choose durable products and avoid unnecessary purchases.",
        },
      ],
    },
    {
      id: 2,
      title: "Bring Nature Into Your Home",
      category: "Interior Design",
      date: "May 28, 2026",
      readTime: "4 min read",
      description:
        "Create a peaceful living space with plants, natural materials, and beautiful earthy colours.",
      image: Tree1,
      content: [
        {
          heading: "1. Add Indoor Plants",
          text: "Plants can make your interiors feel fresh, welcoming and connected to nature. Place them in living rooms, balconies and suitable corners.",
        },
        {
          heading: "2. Choose Natural Materials",
          text: "Wooden furniture, bamboo accessories, linen curtains and jute rugs add warmth and natural character to your home.",
        },
        {
          heading: "3. Use Earthy Colours",
          text: "Colours like olive green, beige, cream, terracotta and warm brown create a calm and balanced interior.",
        },
        {
          heading: "4. Welcome Natural Light",
          text: "Use light curtains and keep windows unobstructed wherever possible. Natural daylight can make rooms feel brighter and more inviting.",
        },
        {
          heading: "5. Create a Nature-Inspired Corner",
          text: "Arrange a comfortable chair, a few plants and natural decorations in one corner to create a peaceful place to relax.",
        },
        {
          heading: "6. Keep Your Design Simple",
          text: "Avoid overcrowding your rooms. Choose meaningful decorations and functional furniture to maintain a comfortable environment.",
        },
      ],
    },
    {
      id: 3,
      title: "Save Energy with Smart Home Design",
      category: "Energy Saving",
      date: "May 15, 2026",
      readTime: "5 min read",
      description:
        "Explore solar energy, natural lighting, and smart design ideas for a more sustainable home.",
      image: SolarHome,
      content: [
        {
          heading: "1. Make Use of Sunlight",
          text: "Position windows and living spaces to make better use of available daylight. This can reduce the need for artificial lighting during the day.",
        },
        {
          heading: "2. Install Solar Panels",
          text: "Solar panels convert sunlight into electricity and can help reduce the amount of power your home needs from the electricity grid.",
        },
        {
          heading: "3. Choose Energy-Efficient Appliances",
          text: "Select appliances with good energy-efficiency ratings. Efficient refrigerators, fans and air conditioners can help reduce electricity usage.",
        },
        {
          heading: "4. Improve Home Insulation",
          text: "Suitable insulation, shaded windows and well-designed roofs can help maintain comfortable indoor temperatures.",
        },
        {
          heading: "5. Use LED Lighting",
          text: "LED lights use less energy than many traditional lighting options. Choose suitable brightness for each room.",
        },
        {
          heading: "6. Use Smart Controls",
          text: "Timers, smart switches and programmable thermostats can help manage lighting and energy use more efficiently.",
        },
        {
          heading: "7. Maintain Your Appliances",
          text: "Clean filters, check electrical connections and maintain appliances regularly to help them work efficiently.",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F0E5]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#173D2B] px-5 py-24 text-center text-white sm:px-8 md:py-32">

        <motion.div
          aria-hidden="true"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 12, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-[10%] top-20 text-5xl text-white/10"
        >
          <FaLeaf />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{
            y: [0, 18, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-12 right-[12%] text-6xl text-[#D9C69A]/20"
        >
          <FaSeedling />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-4xl"
        >
          <motion.div
            animate={{
              y: [0, -6, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-3xl text-[#D9C69A]"
          >
            <FaLeaf />
          </motion.div>

          <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#D9C69A] sm:text-sm">
            Our Blog · Green Living
          </p>

          <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl md:text-7xl">
            Ideas for a
            <span className="mt-2 block italic text-[#D9C69A]">
              Greener Home
            </span>
          </h1>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#D9C69A]" />

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
            Discover eco-friendly ideas, sustainable living tips,
            and inspiration to create a beautiful home that respects
            nature.
          </p>

          <motion.a
            href="#blog-list"
            whileHover={{
              scale: 1.06,
              y: -4,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D9C69A] px-8 py-4 font-semibold text-[#173D2B] shadow-lg transition-colors hover:bg-white"
          >
            Explore Articles
            <motion.span
              whileHover={{ x: 5 }}
              className="inline-flex"
            >
              <FaArrowRight />
            </motion.span>
          </motion.a>
        </motion.div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="px-5 py-20 sm:px-8 md:py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            whileHover={{
              rotate: 12,
              scale: 1.1,
            }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl text-[#728D61] shadow-md"
          >
            <FaLightbulb />
          </motion.div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#8A7546]">
            Thoughtful Ideas
          </p>

          <h2 className="font-serif text-3xl font-medium leading-tight text-[#173D2B] sm:text-4xl md:text-5xl">
            Inspiration for
            <span className="mt-2 block italic text-[#728D61]">
              Sustainable Living
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-600">
            Explore practical ideas for eco-friendly interiors,
            energy saving, and environmental protection. Small
            changes can make a meaningful difference in the way
            we live.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9DCCF] bg-white px-5 py-3 text-sm font-medium text-[#405A46]">
              <FaLeaf className="text-[#728D61]" />
              Natural Living
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9DCCF] bg-white px-5 py-3 text-sm font-medium text-[#405A46]">
              <FaGlobe className="text-[#728D61]" />
              Better Planet
            </span>
          </div>
        </motion.div>
      </section>

      {/* BLOG CARDS SECTION */}
      <section
        id="blog-list"
        className="bg-white px-5 py-20 sm:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            className="mb-14 text-center"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#728D61]">
              Read · Learn · Grow
            </p>

            <h2 className="font-serif text-3xl font-medium text-[#173D2B] sm:text-4xl md:text-5xl">
              Latest Articles
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-600">
              Fresh inspiration and thoughtful ideas to make
              sustainable living part of your everyday life.
            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#C7AD72]" />
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group overflow-hidden rounded-2xl border border-[#E5E8DE] bg-[#F9F8F3] shadow-sm transition-shadow duration-500 hover:shadow-2xl"
              >
                {/* Blog Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#214532]">
                    {blog.category}
                  </span>
                </div>

                {/* Blog Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-[#173D2B] transition-colors duration-300 group-hover:text-[#728D61]">
                    {blog.title}
                  </h3>

                  <div className="mb-4 mt-4 h-1 w-10 rounded-full bg-[#C7AD72] transition-all duration-500 group-hover:w-20" />

                  <p className="leading-7 text-gray-600">
                    {blog.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#8A7546]">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {blog.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <FaBookOpen />
                      {blog.readTime}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{
                      x: 5,
                    }}
                    whileTap={{
                      scale: 0.97,
                    }}
                    onClick={() => setSelectedBlog(blog)}
                    className="mt-7 inline-flex items-center gap-3 font-semibold text-[#214532] transition-colors hover:text-[#728D61] focus:outline-none focus:ring-2 focus:ring-[#728D61] focus:ring-offset-4"
                  >
                    Read More
                    <FaArrowRight className="text-sm" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 py-20 sm:px-8 md:py-24">
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#214A35] px-6 py-14 text-center text-white sm:px-12 md:py-20"
        >
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5"
          />

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C69A]/40 bg-white/10 text-3xl text-[#D9C69A]"
          >
            <FaSeedling />
          </motion.div>

          <p className="relative mb-4 text-xs font-bold uppercase tracking-[3px] text-[#D9C69A]">
            Let's Grow Together
          </p>

          <h2 className="relative mx-auto max-w-3xl font-serif text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
            Inspired by Nature.
            <span className="mt-2 block italic text-[#D9C69A]">
              Designed for Better Living.
            </span>
          </h2>

          <p className="relative mx-auto mt-6 max-w-2xl leading-8 text-gray-200">
            Discover more about our approach to thoughtful design
            and sustainable living. Together, let's create spaces
            that feel good and do good.
          </p>
        </motion.div>
      </section>

      {/* ARTICLE DETAILS MODAL */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            key="blog-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBlog(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10251A]/80 p-4 backdrop-blur-sm sm:p-6"
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              initial={{
                opacity: 0,
                y: 35,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              transition={{
                duration: 0.3,
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F9F8F3] shadow-2xl"
            >
              {/* Modal Image */}
              <div className="relative h-56 sm:h-80">
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/80 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  aria-label="Close article"
                  className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[#173D2B] shadow-lg transition-all hover:rotate-90 hover:bg-[#D9C69A] focus:outline-none focus:ring-2 focus:ring-[#728D61]"
                >
                  <FaTimes />
                </button>

                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-block rounded-full bg-[#D9C69A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#173D2B]">
                    {selectedBlog.category}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-10">

                <div className="mb-5 flex flex-wrap items-center gap-5 text-xs text-[#8A7546]">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {selectedBlog.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaBookOpen />
                    {selectedBlog.readTime}
                  </span>
                </div>

                <h2
                  id="blog-modal-title"
                  className="font-serif text-3xl font-semibold leading-tight text-[#173D2B] sm:text-4xl"
                >
                  {selectedBlog.title}
                </h2>

                <p className="mt-6 border-l-4 border-[#C7AD72] pl-5 text-base italic leading-8 text-gray-600">
                  {selectedBlog.description}
                </p>

                <div className="mt-9 space-y-8">
                  {selectedBlog.content.map((item, index) => (
                    <motion.div
                      key={item.heading}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.06,
                      }}
                    >
                      <h3 className="font-serif text-xl font-semibold text-[#405A46] sm:text-2xl">
                        {item.heading}
                      </h3>

                      <p className="mt-3 text-sm leading-8 text-gray-600 sm:text-base">
                        {item.text}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Modal Footer */}
                <div className="mt-10 flex flex-col gap-5 border-t border-[#E5E0D5] pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3 text-sm text-[#728D61]">
                    <FaLeaf className="text-xl" />
                    <span className="font-medium">
                      Thoughtful Living · Better Future
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBlog(null)}
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#173D2B] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#728D61] focus:outline-none focus:ring-2 focus:ring-[#728D61] focus:ring-offset-2"
                  >
                    Back to Articles
                    <FaArrowRight />
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default BlogPage;
