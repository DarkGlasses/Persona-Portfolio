import React from "react";

const Education = () => {
  return (
    <section
      id="Education"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-3xl w-full bg-slate-800 shadow-lg rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-8">
          Education
        </h2>

        {/* Timeline */}
        <div className="relative border-l-4 border-red-400 pl-6 space-y-8">
          <div>
            <div className="absolute -left-3.5 w-6 h-6 bg-red-400 rounded-full border-4 border-slate-800"></div>
            <h3 className="text-xl font-semibold text-red-400">
              Wangtanwitthaya School
            </h3>
            <p className="text-gray-300">
              🎓 Graduate Middle School — <span className="font-semibold">GPA: 3.44</span>
            </p>
          </div>

          <div>
            <div className="absolute -left-3.5 mt-2 w-6 h-6 bg-red-400 rounded-full border-4 border-slate-800"></div>
            <h3 className="text-xl font-semibold text-red-400">
              Nakonpathom Vocational College
            </h3>
            <p className="text-gray-300">
              💻 Major in Information Technology —{" "}
              <span className="font-semibold">GPA: 3.45</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
