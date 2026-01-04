import React from "react";
import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      
      <h1 className="text-6xl font-bold text-slate-900 mb-4 ">404</h1>

      <h2 className="text-2xl font-semibold mb-2">
        Page Not Found
      </h2>

      <p className="text-slate-600 max-w-md mb-8">
        Sorry, the page you are looking for does not exist or has been moved.
        Please go back to the home page.
      </p>

      <NavLink
        to="/"
        className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg transition"
      >
        Go Back Home
      </NavLink>

    </section>
  );
};

export default NotFound;
