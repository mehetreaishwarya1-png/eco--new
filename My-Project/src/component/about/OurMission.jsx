
import React from "react";
import {
  FaLeaf,
  FaHouse,
  FaSeedling,
  FaArrowRight,
  FaSolarPanel,
  FaCircleCheck,
  FaWind,
  FaRecycle,
  FaTree,
} from "react-icons/fa6";

import solarpanelhome from "../../assets/about/solarpanelhome.jpeg";

function OurMission() {
  const missions = [
    {
      icon: <FaLeaf />,
      number: "01",
      title: "Protect Nature",
      description:
        "We promote thoughtful design that respects nature, protects biodiversity, and preserves our planet for future generations.",
    },
    {
      icon: <FaHouse />,
      number: "02",
      title: "Sustainable Living",
      description:
        "We believe beautiful homes should offer comfort, functionality, and a healthier connection with the natural world.",
    },
    {
      icon: <FaSeedling />,
      number: "03",
      title: "Save Resources",
      description:
        "We encourage energy efficiency, water conservation, and responsible choices that help reduce environmental impact.",
    },
  ];

  const commitments = [
    "Energy-efficient home designs",
    "Environmentally responsible materials",
    "Water conservation practices",
    "Healthier and greener living spaces",
  ];

  const environmentalValues = [
    {
      icon: <FaWind />,
      title: "Clean Air",
      description:
        "Support greener spaces and cleaner surroundings for healthier communities.",
    },
    {
      icon: <FaTree />,
      title: "Protect Nature",
      description:
        "Preserve trees, wildlife, and natural habitats for future generations.",
    },
    {
      icon: <FaSolarPanel />,
      title: "Clean Energy",
      description:
        "Explore renewable energy solutions that help reduce dependence on fossil fuels.",
    },
    {
      icon: <FaRecycle />,
      title: "Less Waste",
      description:
        "Reuse materials and make mindful choices to reduce unnecessary waste.",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#F7F5EF] text-[#293B2E]">

      {/* OUR MISSION INTRO */}
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:px-12 md:pb-20 md:pt-28">

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[4px] text-[#728D61]">
            <span className="h-px w-8 bg-[#C7AD72]" />
            <FaLeaf className="text-[#9B8060]" />
            Our Purpose & Values
            <span className="h-px w-8 bg-[#C7AD72]" />
          </p>

          <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            Our Mission
            <span className="mt-2 block font-serif italic text-[#728D61]">
              A Greener Tomorrow
            </span>
          </h2>

          <div className="mx-auto mt-7 h-px w-20 bg-[#C7AD72]" />

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#687367] md:text-lg">
            Our mission is to create sustainable, eco-friendly homes that
            bring people closer to nature while conserving resources and
            creating a more thoughtful way of living.
          </p>
        </div>

        {/* IMAGE AND DESCRIPTION */}
        <div className="mt-16 grid items-center gap-12 md:mt-20 lg:grid-cols-2 lg:gap-20">

          {/* IMAGE */}
          <div className="group relative pb-4 pr-4 sm:pb-5 sm:pr-5">
            <div className="absolute left-0 top-0 h-24 w-24 border-l border-t border-[#C7AD72] sm:-left-3 sm:-top-3" />

            <div className="relative overflow-hidden rounded-xl shadow-xl">
              <img
                src={solarpanelhome}
                alt="Eco-friendly home with solar panels"
                className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[430px] lg:h-[510px]"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 border border-white/20 bg-[#173D2B]/90 p-4 text-white shadow-lg backdrop-blur-sm sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#D9C69A] text-xl text-[#214532]">
                  <FaSolarPanel />
                </div>

                <div>
                  <h3 className="font-semibold sm:text-lg">
                    Designed for a Greener Future
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    Sustainable choices. Lasting impact.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 -z-0 h-24 w-24 border-b border-r border-[#728D61]" />
          </div>

          {/* CONTENT */}
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#9B8060]">
              <span className="h-px w-8 bg-[#C7AD72]" />
              Building a Greener Future
            </p>

            <h3 className="text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
              A Better Home
              <span className="mt-2 block font-serif italic text-[#728D61]">
                For a Better Tomorrow
              </span>
            </h3>

            <p className="mt-6 leading-8 text-[#687367]">
              We believe every home can make a positive difference to our
              planet. Our goal is to promote thoughtful design that reduces
              energy consumption and makes better use of natural resources.
            </p>

            <p className="mt-4 leading-8 text-[#687367]">
              By embracing clean energy, water conservation, eco-conscious
              materials, and natural elements, we aim to create healthier
              spaces for today's families and future generations.
            </p>

            {/* COMMITMENTS */}
            <div className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {commitments.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FaCircleCheck className="mt-1 shrink-0 text-[#728D61]" />
                  <p className="text-sm leading-6 text-[#526251]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#our-values"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#728D61] pb-3 text-sm font-semibold text-[#293B2E] transition-colors hover:text-[#728D61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214532]"
            >
              Discover Our Values
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>
        </div>
      </div>

      {/* ENVIRONMENTAL PROTECTION */}
      <div className="bg-[#23392A] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">

            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#D9C69A]">
                <span className="h-px w-8 bg-[#D9C69A]" />
                Protect Our Planet
              </p>

              <h3 className="text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
                A Healthier Planet
                <span className="mt-2 block font-serif italic text-[#D9C69A]">
                  Starts With Us
                </span>
              </h3>

              <p className="mt-6 leading-8 text-white/75">
                Environmental protection is essential for a healthier planet
                and a sustainable future. Clean air, fresh water, healthy
                ecosystems, and natural resources support all forms of life.
              </p>

              <p className="mt-4 leading-8 text-white/75">
                By planting trees, reducing waste, conserving water, and
                exploring clean energy, we can make more responsible choices
                and help protect the world around us.
              </p>

              <a
                href="#our-values"
                className="group mt-8 inline-flex items-center gap-4 bg-[#D9C69A] px-7 py-4 text-sm font-semibold text-[#23392A] transition duration-300 hover:-translate-y-1 hover:bg-[#F0E5C8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore Our Values
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </a>
            </div>

            {/* ENVIRONMENTAL VALUE CARDS */}
            <div className="grid gap-4 sm:grid-cols-2">
              {environmentalValues.map((item, index) => (
                <article
                  key={item.title}
                  className="group border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9C69A]/50 hover:bg-white/[0.08] sm:p-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#D9C69A]/10 text-xl text-[#D9C69A] transition-colors duration-300 group-hover:bg-[#D9C69A] group-hover:text-[#23392A]">
                      {item.icon}
                    </div>

                    <span className="text-xs tracking-[2px] text-white/35">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="text-lg font-medium">{item.title}</h4>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {item.description}
                  </p>

                  <div className="mt-6 h-px w-8 bg-[#D9C69A]/70 transition-all duration-300 group-hover:w-full" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CORE VALUES */}
      <div id="our-values" className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#9B8060]">
            <span className="h-px w-8 bg-[#C7AD72]" />
            What We Stand For
            <span className="h-px w-8 bg-[#C7AD72]" />
          </p>

          <h3 className="text-3xl font-light sm:text-4xl md:text-5xl">
            Our Core
            <span className="ml-2 font-serif italic text-[#728D61]">
              Values
            </span>
          </h3>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#687367]">
            Every decision we make is guided by our commitment to nature,
            responsible living, and a more sustainable future.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {missions.map((mission) => (
            <article
              key={mission.number}
              className="group relative overflow-hidden border border-[#E2E4DA] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#B7C3AA] hover:shadow-[0_18px_45px_rgba(41,59,46,0.10)] sm:p-9"
            >
              <span className="pointer-events-none absolute -right-1 -top-7 font-serif text-8xl text-[#214532]/[0.05] transition-colors duration-300 group-hover:text-[#728D61]/15">
                {mission.number}
              </span>

              <div className="relative z-10">
                <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#E9EDE3] text-2xl text-[#456345] transition-all duration-300 group-hover:bg-[#214532] group-hover:text-white">
                  {mission.icon}
                </div>

                <div className="mb-5 h-px w-12 bg-[#C7AD72] transition-all duration-300 group-hover:w-20" />

                <h4 className="text-xl font-medium text-[#293B2E] sm:text-2xl">
                  {mission.title}
                </h4>

                <p className="mt-4 text-sm leading-7 text-[#687367]">
                  {mission.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* FINAL CTA - WITHOUT CONTACT BUTTON */}
      <div className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#214532] px-6 py-14 text-center text-white sm:px-12 sm:py-20">

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-[#D9C69A]/15" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <FaSeedling className="mx-auto mb-6 text-3xl text-[#D9C69A]" />

            <p className="mb-5 text-xs font-semibold uppercase tracking-[4px] text-[#D9C69A]">
              Live Thoughtfully
            </p>

            <h3 className="text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
              Together, We Can Make
              <span className="mt-2 block font-serif italic text-[#D9C69A]">
                A Difference
              </span>
            </h3>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/75">
              A greener world begins with the choices we make at home.
              Let's create beautiful spaces that are kinder to our planet.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default OurMission;
