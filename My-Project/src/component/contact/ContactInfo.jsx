import React from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGlobe,
  FaEnvelope,
  FaArrowRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa";

function ContactInfo() {
  const contactDetails = [
    {
      icon: <FaPhoneAlt />,
      title: "Call Our Studio",
      detail: "+91 98765 43210",
      description: "Let's discuss your next project.",
      link: "tel:+919876543210",
      action: "Call Us",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Our Studio",
      detail: "Wakad, Pune, Maharashtra, India",
      description: "Let's talk about your dream space.",
      link: "https://maps.google.com/?q=Wakad+Pune",
      action: "Get Directions",
      external: true,
    },
    {
      icon: <FaGlobe />,
      title: "Explore Online",
      detail: "www.yourwebsite.com",
      description: "Discover our design inspiration.",
      link: "https://example.com",
      action: "Visit Website",
      external: true,
    },
    {
      icon: <FaEnvelope />,
      title: "Send an Email",
      detail: "hello@example.com",
      description: "Share your ideas with our team.",
      link: "mailto:hello@example.com",
      action: "Email Us",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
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

  return (
    <section className="relative overflow-hidden bg-[#29251f] px-5 py-20 text-[#f8f3eb] sm:px-8 md:px-12 lg:px-20 lg:py-28">
      {/* Decorative background */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#c7a77b]/10 blur-[100px]"
      />

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#8a7151]/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center md:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c7a77b]" />
            <p className="text-xs uppercase tracking-[4px] text-[#c7a77b] sm:tracking-[5px]">
              Get In Touch
            </p>
            <span className="h-px w-10 bg-[#c7a77b]" />
          </div>

          <h2 className="font-serif text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
            Let's Start a
            <span className="block mt-2 italic text-[#c7a77b]">
              Conversation
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Have a project in mind or need help designing your dream space?
            We would love to hear your ideas and help you create a home
            that feels uniquely yours.
          </p>

          {/* Decorative divider */}
          <div className="mt-7 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-white/20" />
            <span className="h-2 w-2 rotate-45 border border-[#c7a77b]" />
            <span className="h-px w-12 bg-white/20" />
          </div>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactDetails.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{ y: -9 }}
              className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-white/[0.035] p-6 transition-colors duration-500 hover:border-[#c7a77b]/60 hover:bg-white/[0.07] sm:p-7"
            >
              {/* Top accent line */}
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-[#c7a77b] transition-all duration-500 group-hover:w-full" />

              {/* Card number */}
              <span className="absolute right-5 top-5 font-serif text-sm text-white/20 transition-colors duration-300 group-hover:text-[#c7a77b]">
                0{index + 1}
              </span>

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 8, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#c7a77b]/50 bg-[#c7a77b]/[0.08] text-xl text-[#c7a77b] transition-colors duration-300 group-hover:bg-[#c7a77b] group-hover:text-[#29251f]"
              >
                {item.icon}
              </motion.div>

              {/* Card content */}
              <h3 className="font-serif text-xl text-[#f8f3eb]">
                {item.title}
              </h3>

              <p className="mt-3 min-h-[48px] break-words text-sm leading-6 text-white/75">
                {item.detail}
              </p>

              <p className="mt-3 text-xs leading-6 text-white/45">
                {item.description}
              </p>

              {/* Link */}
              <a
                href={item.link}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="mt-7 inline-flex items-center gap-3 border-t border-white/10 pt-5 text-[10px] font-medium uppercase tracking-[2px] text-[#c7a77b] transition-colors duration-300 hover:text-white"
              >
                {item.action}
                {item.external ? (
                  <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                ) : (
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                )}
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mt-14 border-t border-white/10 pt-8 text-center md:mt-16"
        >
          <p className="font-serif text-xl italic text-[#c7a77b] sm:text-2xl">
            Every beautiful space begins with a conversation.
          </p>

          <p className="mt-3 text-xs uppercase tracking-[2px] text-white/40">
            We look forward to hearing from you
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactInfo;