async function getProjects() {
  const response = await fetch(
    "http://localhost:3000/api/projects",
    {
      cache: "no-store",
    }
  );

  return response.json();
}

const Projects = async () => {
  const projects = await getProjects();

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 flex items-center justify-between">
          <div>
            <p className="mb-4 text-purple-400">
              PROJECTS
            </p>

            <h2 className="text-5xl font-bold">
              Featured Work
            </h2>
          </div>

          <p className="text-gray-400">
            {projects.length} Projects
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map(
            (project: any) => (
              <div
                key={project.id}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-purple-500 hover:bg-white/[0.08]"              >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="mb-6 h-56 w-full rounded-2xl object-cover"
                    />
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">

  {project.githubUrl && (
    <a
      href={project.githubUrl}
      target="_blank"
      className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500"
    >
      GitHub
    </a>
  )}

  {project.liveUrl && (
    <a
      href={project.liveUrl}
      target="_blank"
      className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
    >
      Live Demo
    </a>
  )}

  {project.featured && (
    <span className="rounded-lg bg-purple-500 px-4 py-2 text-sm">
      Featured
    </span>
  )}

</div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map(
                    (
                      tech: string,
                      index: number
                    ) => (
                      <span
                        key={index}
                        className="rounded-full border border-white/10 px-4 py-2 text-sm"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;