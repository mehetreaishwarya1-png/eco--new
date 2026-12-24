
import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaArrowDown } from "react-icons/fa6";

function ContactHero() {
  return (
    <section className="bg-[#E8EDE3] text-[#26352A] px-4 py-3 md:py-4">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-2">
            <span className="bg-white p-2 rounded-full shadow-sm">
              <FaLeaf className="text-[#63815C] text-xl" />
            </span>
          </div>

          <p className="text-xs font-semibold tracking-[3px] uppercase text-[#63815C] mb-2">
            We Are Here To Help
          </p>

          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-1">
            Let's Connect{" "}
            <span className="text-[#63815C]">With You</span>
          </h1>

          <p className="text-xs md:text-sm text-[#657267] max-w-2xl mx-auto leading-5 mb-2">
            Looking for your dream eco-friendly home? Have questions about
            our properties? We'd love to hear from you. Send us your enquiry
            and our team will be happy to assist you.
          </p>

          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 bg-[#63815C] hover:bg-[#4D6848] text-white px-6 py-2 rounded-full text-sm font-semibold transition duration-300 shadow-md"
          >
            Send Your Enquiry
            <FaArrowDown />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactHero;
