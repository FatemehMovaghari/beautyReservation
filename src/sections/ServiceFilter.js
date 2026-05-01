"use client";

import { useState } from "react";
import services from "../data/services";

export default function ServiceFilter({ onSelect }) {
  const [selected, setSelected] = useState("");

  const handleSelect = (service) => {
    const newValue = service === selected ? "" : service;
    setSelected(newValue);
    onSelect(newValue);
  };

  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4 text-gray-800">دسته‌بندی خدمات</h2>
      <div className="flex flex-wrap gap-3">
        {services.map((service) => (
          <button
            key={service}
            onClick={() => handleSelect(service)}
            className={`px-4 py-2 rounded-full border text-sm transition
              ${
                selected === service
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
              }`}
          >
            {service}
          </button>
        ))}
      </div>
    </section>
  );
}
