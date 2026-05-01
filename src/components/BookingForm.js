"use client";

import { useState } from "react";

export default function BookingForm({
  defaultService = "",
  defaultSalon = null,
}) {
  const [form, setForm] = useState({
    name: "",
    service: defaultService,
    date: "",
    time: "",
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      ...form,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      salonId: defaultSalon?.id || null,
      salonName: defaultSalon?.name || null,
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    setForm({ name: "", service: "", date: "", time: "" });
    setSuccess(true);
  };

  return (
    <div className="p-6 bg-white rounded shadow space-y-4">
      <h2 className="text-xl font-bold text-green-700 mb-2">رزرو نوبت</h2>

      {success && (
        <div className="p-3 bg-green-100 text-green-700 rounded">
          رزرو با موفقیت ثبت شد!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="نام شما"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="نوع سرویس (مثلاً رنگ مو)"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition"
        >
          ثبت رزرو
        </button>
      </form>
    </div>
  );
}
