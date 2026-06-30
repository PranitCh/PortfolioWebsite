"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaBook,
  FaFilm,
  FaMusic,
  FaDumbbell,
  FaLaptopCode,
  FaLocationDot,
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa6";

const interests = [
  {
    icon: <FaBook size={26} />,
    title: "Reading",
    text: "I enjoy reading books on software engineering, psychology, philosophy and fiction. I'm always looking for ideas that improve the way I think and build.",
  },
  {
    icon: <FaFilm size={26} />,
    title: "Movies",
    text: "I'm a huge movie enthusiast. Psychological dramas, science fiction and thought-provoking films are my favourites.",
  },
  {
    icon: <FaMusic size={26} />,
    title: "Music",
    text: "Music is always playing while I work. My playlists range from rock and indie to instrumental and lo-fi depending on the mood.",
  },
  {
    icon: <FaDumbbell size={26} />,
    title: "Calisthenics",
    text: "Training keeps me disciplined. I enjoy bodyweight strength training and constantly working towards more advanced skills.",
  },
];

const facts = [
  {
    icon: <FaLocationDot />,
    title: "Location",
    value: "Gurugram, India",
  },
  {
    icon: <FaGraduationCap />,
    title: "Education",
    value: "BITS Pilani",
  },
  {
    icon: <FaLaptopCode />,
    title: "Focus",
    value: "AI / ML & Backend",
  },
  {
    icon: <FaBriefcase />,
    title: "Status",
    value: "Open to Remote Internships",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-24">

      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="uppercase tracking-[0.35em] text-indigo-400 text-sm">
          ABOUT ME
        </p>

        <h1 className="text-6xl font-black mt-4">
          Beyond the Resume
        </h1>
      </motion.div>

      {/* Intro */}

      <div className="grid lg:grid-cols-2 gap-20 mt-20 items-center">

        {/* Image */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-center"
        >
          <div className="relative group">

            <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-3xl group-hover:blur-[70px] transition-all duration-500"></div>

            <Image
              src="/profile.jpg"
              alt="Pranit Chitkara"
              width={360}
              height={360}
              className="relative rounded-full object-cover border border-white/10 shadow-2xl group-hover:scale-105 transition duration-500"
            />

          </div>
        </motion.div>

        {/* Text */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-4xl font-bold">
            Hi, I'm Pranit.
          </h2>

          <p className="text-zinc-300 text-lg leading-9 mt-8">
            I'm a Computer Science student at{" "}
            <span className="text-white font-semibold">
              BITS Pilani
            </span>{" "}
            with a strong interest in Machine Learning,
            Computer Vision and backend engineering.
          </p>

          <p className="text-zinc-300 text-lg leading-9 mt-6">
            What excites me most is building products that combine
            intelligent algorithms with clean software engineering.
            Whether it's creating recommendation systems,
            designing scalable backend services or training deep
            learning models, I enjoy taking an idea from research
            to a working application.
          </p>

          <p className="text-zinc-300 text-lg leading-9 mt-6">
            Outside programming you'll usually find me reading,
            watching films, listening to music or training
            calisthenics. I'm naturally curious and enjoy
            learning something new every day—whether it's a new
            technology, a new programming paradigm or a completely
            different field.
          </p>

          <div className="mt-10 p-6 rounded-2xl bg-white/5 border border-white/10">
            <p className="italic text-zinc-400 text-lg">
              "I enjoy building software that solves real problems,
              not just interesting technical problems."
            </p>
          </div>

        </motion.div>

      </div>

      {/* Interests */}

      <section className="mt-32">

        <h2 className="text-4xl font-bold mb-12">
          Outside of Coding
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {interests.map((item) => (
            <motion.div
              whileHover={{ y: -8 }}
              key={item.title}
              className="rounded-3xl bg-white/5 border border-white/10 p-8 hover:border-indigo-400/40 transition"
            >
              <div className="text-indigo-400">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-5">
                {item.title}
              </h3>

              <p className="text-zinc-400 leading-8 mt-4">
                {item.text}
              </p>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Quick Facts */}

      <section className="mt-32">

        <h2 className="text-4xl font-bold mb-12">
          Quick Facts
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {facts.map((fact) => (
            <motion.div
              whileHover={{ scale: 1.04 }}
              key={fact.title}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center"
            >
              <div className="text-3xl text-indigo-400 flex justify-center">
                {fact.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                {fact.title}
              </h3>

              <p className="mt-2 text-zinc-400">
                {fact.value}
              </p>

            </motion.div>
          ))}

        </div>

      </section>

    </main>
  );
}