import React from "react";

const Skills = () => {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "PHP", level: 75 },
    { name: "React", level: 80 },
    { name: "Python", level: 70 },
    { name: "C", level: 65 },
    { name: "AI", level: 100 },
  ];

  return (
    <section
      id="Skills"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-4xl w-full text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-red-400">{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className="bg-red-400 h-3 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
