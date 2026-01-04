import React from "react";

const Contact = () => {
  return (
    <section className="px-6 py-16 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        Contact Us
      </h1>

      <p className="text-slate-600 mb-8">
        Ride book karni ho ya kisi bhi type ka query ho, humse contact karein.
        Hum aapki help ke liye hamesha ready hain.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Details */}
        <div className="space-y-3 text-slate-700">
          <p>📍 <strong>Location:</strong> Delhi, India</p>
          <p>📞 <strong>Phone:</strong> +91 98765 43210</p>
          <p>✉️ <strong>Email:</strong> mukeemcarservice@gmail.com</p>
          <p>⏰ <strong>Working Hours:</strong> 24/7 Available</p>
        </div>

        {/* Simple Message Box */}
        <div className="p-6 bg-slate-100 rounded-lg">
          <p className="text-sm text-slate-600">
            For instant booking and quick response, call or WhatsApp us directly.
            We will get back to you as soon as possible.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Contact;
