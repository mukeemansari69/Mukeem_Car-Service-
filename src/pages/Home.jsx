import React from "react";

const Home = () => {
  return (
    <section className="px-6 py-16 max-w-7xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
        Reliable Car Service & Comfortable Travels
      </h1>

      <p className="text-slate-600 max-w-3xl mb-8">
        Mukeem Car Service & Travels provides safe, reliable and affordable car
        rental services for local, outstation and airport travel. We focus on
        comfort, punctuality and customer satisfaction.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="p-6 bg-slate-100 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">🚗 Local & Outstation</h3>
          <p className="text-sm text-slate-600">
            Daily local rides aur long-distance outstation trips ke liye
            comfortable cars available.
          </p>
          <button className="text-center">visit</button>
        </div>

        <div className="p-6 bg-slate-100 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">⏰ On-Time Service</h3>
          <p className="text-sm text-slate-600">
            Time ki value samajhte hain. Drivers hamesha punctual aur
            professional hote hain.
          </p>
        </div>

        <div className="p-6 bg-slate-100 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">⭐ Trusted & Safe</h3>
          <p className="text-sm text-slate-600">
            Verified drivers, clean cars aur customer safety hamari priority
            hai.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Home;
