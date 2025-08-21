import React from "react";

const Project = () => {
  const projects = [
    {
      id: 1,
      title: "Smart Fan",
      tech: "Arduino",
      desc: "A smart fan system that can control from mobile.",
    },
    {
      id: 2,
      title: "Smart Watering Plant",
      tech: "Arduino",
      desc: "A smart watering plant system that can control from mobile.",
    },
  ];

  return (
    <section
      id="Project"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-5xl w-full text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-10">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-red-400/40 transition"
            >
              <h3 className="text-xl font-semibold text-red-400">
                {project.title}
              </h3>
              <p className="text-gray-300 italic">🔧 {project.tech}</p>
              <p className="mt-3 text-gray-200">{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
