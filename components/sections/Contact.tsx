const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-24 py-32"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">

        <p className="mb-4 text-purple-400">
          CONTACT
        </p>

        <h2 className="text-5xl font-bold">
          Let’s work together
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Interested in collaborating or
          building something amazing?
          Let’s connect.
        </p>

        <a
          href="mailto:your@email.com"
          className="mt-10 inline-block rounded-full bg-white px-8 py-4 font-medium text-black"
        >
          Send Email
        </a>
      </div>
    </section>
  );
};

export default Contact;