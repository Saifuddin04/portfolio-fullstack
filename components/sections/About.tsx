const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-20 px-6 md:grid-cols-2">

        <div>
          <p className="mb-4 text-purple-400">
            ABOUT ME
          </p>

          <h2 className="text-5xl font-bold">
            Passionate developer
            focused on modern web apps.
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-gray-400">
          <p>
            I specialize in creating
            responsive and scalable
            full-stack applications with
            beautiful UI/UX experiences.
          </p>

          <p>
            My stack includes Next.js,
            React, MongoDB, Prisma,
            Tailwind CSS and Node.js.
          </p>

          <p>
            I love combining backend
            architecture with modern
            frontend experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;