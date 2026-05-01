import Link from "next/link";

export default function SalonCard({ id, name, city, services, image }) {
  return (
    <Link
      href={`/salons/${id}`}
      className="block bg-white shadow rounded overflow-hidden hover:shadow-lg transition"
    >
      <img src={image} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{name}</h3>
        <p className="text-sm text-gray-600">{city}</p>
        <p className="text-sm text-gray-500 mt-1">{services.join("، ")}</p>
      </div>
    </Link>
  );
}
