"use client";

import { useEffect, useState } from "react";

export default function ReviewSection({ salonId }) {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    name: "",
    comment: "",
    rating: 5,
  });

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem(`reviews-${salonId}`) || "[]"
    );
    setReviews(saved);
  }, [salonId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReview = { ...form, createdAt: new Date().toISOString() };
    const updated = [...reviews, newReview];
    setReviews(updated);
    localStorage.setItem(`reviews-${salonId}`, JSON.stringify(updated));
    setForm({ name: "", comment: "", rating: 5 });
  };

  return (
    <div className="p-5 bg-gray-50 rounded space-y-6">
      <h3 className="text-lg font-bold text-gray-700">نظرات کاربران</h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="نام شما"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded px-3 py-2"
          required
        />
        <textarea
          placeholder="نظر شما"
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          className="w-full border rounded px-3 py-2"
          required
        />
        <select
          value={form.rating}
          onChange={(e) =>
            setForm({ ...form, rating: parseInt(e.target.value) })
          }
          className="w-full border rounded px-3 py-2"
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} ⭐
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          ارسال نظر
        </button>
      </form>

      {reviews.length === 0 ? (
        <p className="text-sm text-gray-500">هنوز نظری ثبت نشده است.</p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((r, i) => (
            <li key={i} className="border rounded p-3 bg-white">
              <p className="font-semibold">
                {r.name} – {r.rating} ⭐
              </p>
              <p className="text-sm mt-1 text-gray-600">{r.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
