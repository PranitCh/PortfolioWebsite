"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function GithubProjects() {
  return (
    <section className="max-w-6xl mx-auto px-8 py-28">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <p className="uppercase tracking-[0.3em] text-indigo-400 text-sm">
          FEATURED WORK
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Projects I'm Proud Of
        </h2>

        <p className="mt-6 max-w-2xl text-zinc-400 text-lg leading-8">
          These projects represent my experience in machine learning,
          computer vision, backend engineering, and deploying production-ready
          systems.
        </p>

      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 mt-16">

        <ProjectCard
          emoji="👕"
          title="AI Wardrobe Recommender"
          description="An intelligent wardrobe management system that clusters clothing items using machine learning and recommends outfits based on user preferences, weather, and occasion."
          tech={[
            "Python",
            "FastAPI",
            "Docker",
            "PostgreSQL",
            "scikit-learn",
          ]}
          github="https://github.com/PranitCh/wardrobe"
        />

        <ProjectCard
          emoji="❄️"
          title="Snow Depth Estimation"
          description="Developed a ResNet + LSTM pipeline for predicting snow depth from satellite imagery, combining spatial feature extraction with temporal sequence modelling."
          tech={[
            "PyTorch",
            "Computer Vision",
            "LSTM",
            "ResNet",
            "Remote Sensing",
          ]}
          github="https://github.com/PranitCh/deep-snow"
        />

        <ProjectCard
          emoji="💰"
          title="Budget Tracker"
          description="Full-stack budgeting application with expense tracking, smart categorisation, analytics, and Splitwise-inspired expense sharing."
          tech={[
            "React",
            "FastAPI",
            "PostgreSQL",
            "Docker",
          ]}
          github="https://github.com/PranitCh/budget-app"
        />

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-3xl border border-dashed border-white/10 flex flex-col justify-center items-center p-10 text-center"
        >
          <h3 className="text-2xl font-semibold">
            More Projects
          </h3>

          <p className="mt-4 text-zinc-400">
            Explore additional repositories and experiments on GitHub.
          </p>

          <a
            href="https://github.com/PranitCh"
            target="_blank"
            className="mt-8 rounded-xl bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-400 transition"
          >
            View GitHub
          </a>
        </motion.div>

      </div>

    </section>
  );
}