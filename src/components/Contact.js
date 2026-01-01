"use client";
import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/contact`, {
      method: "POST",
      body: JSON.stringify(form),
    });

    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Contact Me</h2>
        <p className="text-gray-600 mb-8">
          Have a project in mind? Let’s work together!
        </p>
<form
  onSubmit={handleSubmit}
  className="max-w-xl mx-auto flex flex-col gap-5"
>
  <input
    type="text"
    placeholder="Name"
    required
    value={form.name}
    onChange={(e) =>
      setForm({ ...form, name: e.target.value })
    }
    className="p-3 border border-gray-300 rounded-md
               focus:outline-none focus:border-blue-600"
  />

  <input
    type="email"
    placeholder="Email"
    required
    value={form.email}
    onChange={(e) =>
      setForm({ ...form, email: e.target.value })
    }
    className="p-3 border border-gray-300 rounded-md
               focus:outline-none focus:border-blue-600"
  />

  <textarea
    placeholder="Message"
    required
    rows={4}
    value={form.message}
    onChange={(e) =>
      setForm({ ...form, message: e.target.value })
    }
    className="p-3 border border-gray-300 rounded-md
               focus:outline-none focus:border-blue-600 resize-none"
  />

  <button
    disabled={loading}
    className="bg-blue-600 text-white py-3 rounded-md
               hover:bg-blue-700 transition
               disabled:opacity-60 disabled:cursor-not-allowed"
  >
    {loading ? "Sending..." : "Send Message"}
  </button>

  {success && (
    <p className="text-green-600 text-center text-sm">
      Message sent successfully!
    </p>
  )}
</form>

      </div>
    </section>
  );
}
