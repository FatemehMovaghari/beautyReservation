import SalonCard from "../components/SalonCard";
import salons from "../data/salons.json";

export default function PopularSalons({ filters }) {
  const { city, name, service } = filters || {};

  const filtered = salons
    .filter((salon) => salon.isPopular) // فقط سالن‌های محبوب
    .filter((salon) => {
      const matchCity = city ? salon.city.includes(city) : true;
      const matchName = name ? salon.name.includes(name) : true;
      const matchService = service ? salon.services.includes(service) : true;
      return matchCity && matchName && matchService;
    });

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold mb-4 text-gray-800">سالن‌های محبوب</h2>

      {filtered.length === 0 ? (
        <p className="text-gray-500">سالن مرتبطی یافت نشد.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((salon) => (
            <SalonCard key={salon.id} {...salon} />
          ))}
        </div>
      )}
    </section>
  );
}
