const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "MongoDB",
  "Prisma",
  "Node.js",
  "Tailwind CSS",
  "Framer Motion",
  "JWT Auth",
  "REST APIs",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-24 py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="mb-4 text-purple-400">
          SKILLS
        </p>

        <h2 className="mb-16 text-5xl font-bold">
          Technologies I use
        </h2>

        <div className="flex flex-wrap gap-5">

          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/5 px-8 py-5 text-lg backdrop-blur-xl transition hover:border-purple-500"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;