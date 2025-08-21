import React from "react";

const WorkExp = () => {
  const experiences = [
    {
      place: "Microcom",
      role: "Intern / Technician Assistant",
      period: "2023 - 2024",
    },
    {
      place: "Ice Cream, Pongmadue Temple",
      role: "Part-time Staff",
      period: "2022",
    },
  ];

  return (
    <section
      id="WorkExp"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-4xl w-full text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-10">
          Work Experience
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-red-400">
                {exp.place}
              </h3>
              <p className="text-gray-300">{exp.role}</p>
              <p className="text-sm text-gray-400">{exp.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
