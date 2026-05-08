"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
}

const ProjectCard = ({
  title,
  description,
  tech,
  github,
  live,
}: Props) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition"
    >
      {/* Top Glow */}
      <div className="mb-6 h-48 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20" />

      <h3 className="mb-4 text-2xl font-bold">
        {title}
      </h3>

      <p className="mb-6 leading-7 text-gray-400">
        {description}
      </p>

      {/* Tech Stack */}
      <div className="mb-6 flex flex-wrap gap-3">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:scale-105">
          GitHub
        </button>

        <button className="rounded-full border border-white/10 px-5 py-2 text-sm transition hover:bg-white/10">
          Live Demo
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;