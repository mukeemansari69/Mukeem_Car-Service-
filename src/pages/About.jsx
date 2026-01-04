import React from "react";

const About = () => {
  return (
    <section className="px-6 py-16 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        About Mukeem Car Service & Travels
      </h1>

      <p className="text-slate-600 mb-4">
        Mukeem Car Service & Travels ek trusted name hai car rental aur travel
        services me. Hum log customers ko comfortable, safe aur affordable
        travel experience dene par focus karte hain.
      </p>

      <p className="text-slate-600 mb-4">
        Chahe aapko local city ride chahiye, airport pickup/drop ya outstation
        travel — hum aapke liye best solution provide karte hain.
      </p>

      <p className="text-slate-600">
        Hamara goal sirf ride dena nahi, balki long-term trust build karna hai.
        Isi wajah se hum quality service aur honest pricing follow karte hain.
      </p>

      <div className="mt-8 p-6 bg-slate-100 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Why Choose Us?</h3>
        <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
          <li>Experienced & polite drivers</li>
          <li>Clean and well-maintained vehicles</li>
          <li>Transparent pricing</li>
          <li>24/7 customer support</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
