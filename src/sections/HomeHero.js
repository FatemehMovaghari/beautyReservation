"use client";

import { useState } from "react";

export default function HomeHero({ onSearch }) {
  const [form, setForm] = useState({
    city: "",
    name: "",
    service: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(form);
  };

  return (
    <section className="bg-green-50 p-6 rounded-lg shadow mb-10">
      <h2 className="text-xl font-bold mb-4 text-green-700">
        جستجو در سالن‌های زیبایی
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <input
          type="text"
          placeholder="شهر"
          className="border border-gray-300 rounded px-4 py-2"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <input
          type="text"
          placeholder="نام سالن"
          className="border border-gray-300 rounded px-4 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="نوع سرویس (مثلاً مو)"
          className="border border-gray-300 rounded px-4 py-2"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        />
        <button
          type="submit"
          className="md:col-span-3 bg-green-600 text-white rounded py-2 hover:bg-green-700 transition"
        >
          جستجو
        </button>
      </form>
    </section>
  );
}
