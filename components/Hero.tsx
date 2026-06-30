"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full px-8">

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-2 text-sm text-zinc-300"
        >
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          Available for Remote Internships
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 text-6xl md:text-8xl font-black tracking-tight leading-none"
        >
          PRANIT
          <br />
          <span className="text-indigo-400">CHITKARA</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg md:text-xl leading-8 text-zinc-400"
        >
          I build intelligent systems using
          <span className="text-white font-medium">
            {" "}Machine Learning
          </span>,
          <span className="text-white font-medium">
            {" "}Computer Vision
          </span>,
          and scalable backend engineering.

          <br />
          <br />

          Currently building AI products while pursuing Computer Science at
          <span className="text-white font-medium"> BITS Pilani.</span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="/projects"
            className="group flex items-center gap-3 rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-400"
          >
            View Projects
            <FaArrowRight className="transition group-hover:translate-x-1" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-12 flex gap-6 text-2xl"
        >
          <a
            href="https://github.com/PranitCh"
            target="_blank"
            className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-white"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/pranit-chitkara-0911002ba/"
            target="_blank"
            className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-blue-400"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:pranit.chitkara@gmail.com"
            className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-red-400"
          >
            <FaEnvelope />
          </a>
        </motion.div>

      </div>
    </section>
  );
}