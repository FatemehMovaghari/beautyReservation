"use client";

import { useEffect, useState } from "react";

export default function UserProfilePage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("bookings");
    if (stored) {
      setBookings(JSON.parse(stored));
    }
  }, []);

  const handleDelete = (id) => {
    const filtered = bookings.filter((b) => b.id !== id);
    setBookings(filtered);
    localStorage.setItem("bookings", JSON.stringify(filtered));
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-green-700 mb-6">پروفایل کاربر</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-600">هیچ رزروی ثبت نشده است.</p>
      ) : (
        <ul className="space-y-4">
          {bookings.map((booking) => (
            <li
              key={booking.id}
              className="border p-4 rounded shadow-sm bg-white flex flex-col gap-2"
            >
              <div>
                <strong>نام:</strong> {booking.name}
              </div>
              <div>
                <strong>سرویس:</strong> {booking.service}
              </div>
              <div>
                <strong>تاریخ:</strong> {booking.date}
              </div>
              <div>
                <strong>ساعت:</strong> {booking.time}
              </div>
              {booking.salonName && (
                <div>
                  <strong>سالن:</strong> {booking.salonName}
                </div>
              )}

              <div className="mt-2 flex gap-3">
                <button
                  className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition text-sm"
                  onClick={() =>
                    alert(
                      `جزئیات رزرو:\n\nنام: ${booking.name}\nسرویس: ${booking.service}\nتاریخ: ${booking.date}\nساعت: ${booking.time}`
                    )
                  }
                >
                  جزئیات
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition text-sm"
                  onClick={() => handleDelete(booking.id)}
                >
                  حذف رزرو
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
