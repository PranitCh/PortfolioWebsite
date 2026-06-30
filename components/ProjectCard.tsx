"use client";

import { motion } from "framer-motion";
import { FaGithub, FaArrowRight } from "react-icons/fa";

interface ProjectProps {
  emoji: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
}

export default function ProjectCard({
  emoji,
  title,
  description,
  tech,
  github,
  demo,
}: ProjectProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 transition-all hover:border-indigo-400/40"
    >
      <div className="text-4xl mb-4">{emoji}</div>

      <h3 className="text-2xl font-bold">{title}</h3>

      <p className="mt-4 text-zinc-400 leading-7">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mt-6">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-sm text-indigo-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex gap-6 mt-8">

        <a
          href={github}
          target="_blank"
          className="flex items-center gap-2 text-zinc-300 hover:text-white"
        >
          <FaGithub />
          GitHub
        </a>

        {demo && (
          <a
            href={demo}
            target="_blank"
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300"
          >
            <FaArrowRight />
            Case Study
          </a>
        )}

      </div>
    </motion.div>
  );
}