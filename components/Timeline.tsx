"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGraduationCap,
  FaBrain,
  FaSnowflake,
  FaTshirt,
  FaServer,
  FaRocket,
} from "react-icons/fa";

const milestones = [
  {
    icon: <FaGraduationCap />,
    title: "BITS Pilani",
    year: "2025",
    description:
      "Started my Computer Science journey and developed a strong interest in AI and backend engineering.",
  },
  {
    icon: <FaBrain />,
    title: "Machine Learning",
    year: "2025",
    description:
      "Began exploring recommendation systems, clustering, and classical machine learning algorithms.",
  },
  {
    icon: <FaSnowflake />,
    title: "Snow Depth Estimation",
    year: "2026",
    description:
      "Built a ResNet + LSTM model for satellite snow depth estimation using remote sensing data.",
  },
  {
    icon: <FaTshirt />,
    title: "AI Wardrobe",
    year: "2026",
    description:
      "Designed an intelligent wardrobe recommendation engine with FastAPI, PostgreSQL and Docker.",
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    year: "Present",
    description:
      "Building scalable REST APIs, containerized services and production-ready backend systems.",
  },
  {
    icon: <FaRocket />,
    title: "Looking Ahead",
    year: "Now",
    description:
      "Seeking AI/ML internships where I can build impactful products and continue learning.",
  },
];

export default function Timeline() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="max-w-6xl mx-auto px-8 py-32">

      <div className="text-center mb-20">
        <p className="uppercase tracking-[0.3em] text-indigo-400 text-sm">
          MY JOURNEY
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Every project has built on the last.
        </h2>

        <p className="text-zinc-400 mt-6 max-w-2xl mx-auto">
          Click each milestone to explore how my journey into AI and backend
          engineering has evolved over the years.
        </p>
      </div>

      <div className="relative">

        {/* vertical connector */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/10 -translate-x-1/2" />

        <div className="space-y-20">

          {milestones.map((item, index) => {

            const left = index % 2 === 0;

            return (
              <div
                key={item.title}
                className={`flex ${
                  left ? "justify-start" : "justify-end"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  layout
                  onClick={() =>
                    setActive(active === index ? null : index)
                  }
                  className="cursor-pointer w-full md:w-[45%]"
                >
                  <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 transition hover:border-indigo-400">

                    <div className="flex items-center gap-4">

                      <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center text-xl">
                        {item.icon}
                      </div>

                      <div>
                        <p className="text-indigo-400 text-sm">
                          {item.year}
                        </p>

                        <h3 className="text-2xl font-bold">
                          {item.title}
                        </h3>
                      </div>

                    </div>

                    <AnimatePresence>

                      {active === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-zinc-400 leading-8 mt-6">
                            {item.description}
                          </p>
                        </motion.div>
                      )}

                    </AnimatePresence>

                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}