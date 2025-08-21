import React from "react";

const AboutMe = () => {
  return (
    <section
      id="AboutMe"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-3xl w-full bg-slate-800 shadow-lg rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-6">
          About Me
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-lg">
          <p>
            <span className="font-semibold text-red-400">Name:</span>{" "}
            Sitthichok Kiddee
          </p>
          <p>
            <span className="font-semibold text-red-400">Name:</span>{" "}
            Earth
          </p>
          <p>
            <span className="font-semibold text-red-400">Age:</span> 18
          </p>
          <p>
            <span className="font-semibold text-red-400">Birthday:</span> 8 July
            2006
          </p>
          <p>
            <span className="font-semibold text-red-400">Height:</span> 170 cm
          </p>
          <p>
            <span className="font-semibold text-red-400">Weight:</span> 45 kg
          </p>
          <p>
            <span className="font-semibold text-red-400">Status:</span> Single
          </p>
          <p className="sm:col-span-2">
            <span className="font-semibold text-red-400">Middle School:</span>{" "}
            Wangtanwitthaya
          </p>
          <p className="sm:col-span-2">
            <span className="font-semibold text-red-400">High School:</span>{" "}
            Nakonpathom Vocational
          </p>
          <p className="sm:col-span-2">
            <span className="font-semibold text-red-400">Like:</span> YOU
          </p>
          <p className="sm:col-span-2">
            <span className="font-semibold text-red-400">Hate:</span> Democrazy
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
