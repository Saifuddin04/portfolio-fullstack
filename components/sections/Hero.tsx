import FadeUp from "../animations/FadeUp";

const Hero = () => {
  return (
    <section 
      id="home"
      className="scroll-mt-24 relative flex min-h-screen items-center overflow-hidden">

      {/* Gradient Blur */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <FadeUp>
          <p className="mb-6 text-purple-400">
          FULL STACK DEVELOPER
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
        <h1 className="max-w-5xl text-6xl font-bold leading-tight md:text-8xl">
          Building futuristic
          full-stack digital
          experiences.
        </h1>
        </FadeUp>

        <FadeUp delay={0.4}>
        <p className="mt-8 max-w-2xl text-lg text-gray-400">
          I build scalable and modern web
          applications using Next.js,
          MongoDB, Prisma and TypeScript.
        </p>
        </FadeUp>

        <FadeUp delay={0.6}>
        <div className="mt-10 flex gap-5">
          <a
            href="#projects"
            className="rounded-full bg-white px-8 py-4 font-medium text-black"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/10 px-8 py-4"
          >
            Contact Me
          </a>
        </div>
        </FadeUp>

      </div>
    </section>
  );
};

export default Hero;