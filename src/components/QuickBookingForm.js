"use client";

import { useState } from "react";

export default function QuickBookingForm({ salonId, salonName }) {
  const [form, setForm] = useState({
    name: "",
    service: "",
    date: "",
    time: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      ...form,
      salonId,
      salonName,
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    alert("رزرو با موفقیت ثبت شد!");
    setForm({ name: "", service: "", date: "", time: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 bg-white shadow rounded space-y-4"
    >
      <h3 className="text-lg font-bold text-green-700">رزرو سریع</h3>
      <input
        type="text"
        placeholder="نام شما"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full border rounded px-4 py-2"
        required
      />
      <input
        type="text"
        placeholder="نوع سرویس"
        value={form.service}
        onChange={(e) => setForm({ ...form, service: e.target.value })}
        className="w-full border rounded px-4 py-2"
        required
      />
      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="w-full border rounded px-4 py-2"
        required
      />
      <input
        type="time"
        value={form.time}
        onChange={(e) => setForm({ ...form, time: e.target.value })}
        className="w-full border rounded px-4 py-2"
        required
      />
      <button
        type="submit"
        className="bg-green-600 text-white rounded px-4 py-2 hover:bg-green-700 transition"
      >
        ثبت رزرو
      </button>
    </form>
  );
}
