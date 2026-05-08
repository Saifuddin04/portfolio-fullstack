"use client";

import { useState,
         useEffect,
         useRef, } from "react";
import toast from "react-hot-toast";

const DashboardPage = () => {
  const [loading, setLoading] =
    useState(false);
  const [projects, setProjects] =
    useState([]);
  const [editingId, setEditingId] =
    useState<string | null>(null);
  const [uploading, setUploading] =
    useState(false);
  const formRef =
    useRef<HTMLFormElement>(null);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      techStack: "",
      githubUrl: "",
      liveUrl: "",
      imageUrl: "",
      featured: false,
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;

    setFormData({
      ...formData,

      [name]:
        type === "checkbox"
          ? (
              e.target as HTMLInputElement
            ).checked
          : value,
    });
  };

const fetchProjects = async () => {
  try {
    const response = await fetch(
      "/api/projects"
    );

    const data =
      await response.json();

    setProjects(data);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchProjects();
}, []);

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/projects",
        {
            method: editingId
            ? "PUT"
            : "POST",

            headers: {
            "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
            id: editingId,

            ...formData,

            techStack:
                formData.techStack
                .split(",")
                .map((tech) =>
                    tech.trim()
                ),
            }),
        }
        );

      if (!response.ok) {
        throw new Error(
          "Failed to create project"
        );
      }

      toast.success(
        "Project created successfully!"
      );

      fetchProjects();
      setEditingId(null);

      setFormData({
        title: "",
        description: "",
        techStack: "",
        githubUrl: "",
        liveUrl: "",
        imageUrl: "",
        featured: false,
      });
    } catch (error) {
      console.log(error);

      toast.error(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (
  id: string
) => {
  try {
    const response = await fetch(
      "/api/projects",
      {
        method: "DELETE",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          id,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        "Delete failed"
      );
    }

    toast.success(
      "Project deleted"
    );

    fetchProjects();
  } catch (error) {
    console.log(error);

    toast.error(
      "Failed to delete"
    );
  }
};

const editProject = (
  project: any
) => {
  setEditingId(project.id);

  setFormData({
    title: project.title,
    description:
      project.description,

    techStack:
      project.techStack.join(", "),

    githubUrl:
      project.githubUrl || "",

    liveUrl:
      project.liveUrl || "",

    imageUrl:
      project.imageUrl || "",

    featured:
      project.featured,
  });

  formRef.current?.scrollIntoView({
    behavior: "smooth",
  });
};

const uploadImage = async (
  file: File
) => {
  try {
    setUploading(true);

    const reader =
      new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend =
      async () => {
        const response =
          await fetch(
            "/api/upload",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                image:
                  reader.result,
              }),
            }
          );

        const data =
          await response.json();
          console.log(data);

        setFormData({
          ...formData,
          imageUrl: data.url,
        });

        toast.success(
          "Image uploaded!"
        );

        setUploading(false);
      };
  } catch (error) {
    console.log(error);

    toast.error(
      "Upload failed"
    );

    setUploading(false);
  }
};

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-gray-400">
            Create portfolio projects
          </p>
        </div>

        {/* Form */}
        <form
            ref={formRef}
            onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Project Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter project title"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Enter project description"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Tech Stack
            </label>

            <input
              type="text"
              name="techStack"
              value={formData.techStack}
              onChange={handleChange}
              placeholder="React, Next.js, MongoDB"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Github URL */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              GitHub URL
            </label>

            <input
              type="text"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              placeholder="https://github.com/..."
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Live URL */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Live URL
            </label>

            <input
              type="text"
              name="liveUrl"
              value={formData.liveUrl}
              onChange={handleChange}
              placeholder="https://yourproject.com"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Image URL
            </label>

            <div>
  <label className="mb-2 block text-sm text-gray-400">
    Project Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      if (
        e.target.files?.[0]
      ) {
        uploadImage(
          e.target.files[0]
        );
      }
    }}
    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4"
  />

  {uploading && (
    <p className="mt-2 text-sm text-purple-400">
      Uploading image...
    </p>
  )}

  {formData.imageUrl && (
    <img
      src={formData.imageUrl}
      alt="Preview"
      className="mt-4 h-40 w-full rounded-2xl object-cover"
    />
  )}
</div>

          </div>

          {/* Featured */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />

            <label className="text-sm text-gray-400">
              Featured Project
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-white px-8 py-4 font-medium text-black"
          >
            {loading
                ? editingId
                ? "Updating..."
                : "Creating..."
                : editingId
                ? "Update Project"
                : "Create Project"}
          </button>
        </form>

<div className="mt-16">
  <h2 className="mb-8 text-3xl font-bold">
    Existing Projects
  </h2>

  <div className="grid gap-6">

    {projects.map((project: any) => (
      <div
        key={project.id}
        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-6"
      >
        <div>
          <h3 className="text-xl font-semibold">
            {project.title}
          </h3>

          <p className="mt-2 text-gray-400">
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

        </div>

        <div className="flex gap-3">

        <button
            onClick={() =>
            editProject(project)
            }
            className="rounded-xl bg-blue-500 px-5 py-3 text-white"
        >
            Edit
        </button>

        <button
            onClick={() =>
            deleteProject(project.id)
            }
            className="rounded-xl bg-red-500 px-5 py-3 text-white"
        >
            Delete
        </button>

        </div>
      </div>
    ))}
  </div>
</div>

      </div>
    </main>
  );
};


export default DashboardPage;