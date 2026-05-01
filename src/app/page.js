"use client";

import { useState } from "react";
import HomeHero from "../sections/HomeHero";
import ServiceFilter from "../sections/ServiceFilter";
import PopularSalons from "../sections/PopularSalons";
import AllSalons from "../sections/AllSalons"; // 🔹 اضافه شد

export default function HomePage() {
  const [filters, setFilters] = useState({
    city: "",
    name: "",
    service: "",
  });

  const handleSearch = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleServiceSelect = (service) => {
    setFilters((prev) => ({ ...prev, service }));
  };

  return (
    <>
      <HomeHero onSearch={handleSearch} />
      <ServiceFilter onSelect={handleServiceSelect} />
      <PopularSalons filters={filters} />
      <AllSalons filters={filters} /> {/* 🔹 اضافه شد */}
    </>
  );
}
