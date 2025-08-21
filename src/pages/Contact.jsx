import React from "react";

const Contact = () => {
  return (
    <section
      id="Contact"
      className="min-h-screen flex items-center justify-center bg-slate-900 py-16 px-6"
    >
      <div className="max-w-3xl w-full bg-slate-800 shadow-lg rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold border-b-4 border-red-400 inline-block mb-8">
          Contact Me
        </h2>

        <div className="space-y-6 text-lg">
          <p>
            <span className="font-semibold text-red-400">📘 Facebook:</span>{" "}
            Sitthichok Kiddee
          </p>
          <p>
            <span className="font-semibold text-red-400">💬 Line:</span>{" "}
            Earth@3375
          </p>
          <p>
            <span className="font-semibold text-red-400">📧 Email:</span>{" "}
            <a
              href="mailto:supachok11973@gmail.com"
              className="hover:underline hover:text-red-400"
            >
              supachok11973@gmail.com
            </a>
          </p>
          <p>
            <span className="font-semibold text-red-400">📞 Phone:</span>{" "}
            <a href="tel:0615929399" className="hover:underline hover:text-red-400">
              061-592-9399
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
