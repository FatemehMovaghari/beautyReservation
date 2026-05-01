import salons from "@/data/salons.json";
import Image from "next/image";
import QuickBookingForm from "@/components/QuickBookingForm";
import ReviewSection from "@/components/ReviewSection";

export default function SalonDetailPage({ params }) {
  const salon = salons.find((s) => s.id.toString() === params.id);

  if (!salon) return <p className="p-6">سالن مورد نظر پیدا نشد.</p>;

  return (
    <div className="p-6 space-y-10">
      {/* 1. نام سالن و تصویر */}
      <div>
        <h1 className="text-2xl font-bold text-green-700 mb-4">{salon.name}</h1>
        <Image
          src={salon.image}
          alt={salon.name}
          width={800}
          height={400}
          className="rounded shadow"
        />
      </div>

      {/* 2. لیست خدمات */}
      <div>
        <h2 className="text-xl font-bold mb-2 text-gray-800">خدمات سالن</h2>
        <ul className="grid gap-3">
          {salon.servicesWithPrices?.map((item, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center border p-3 rounded"
            >
              <span>{item.name}</span>
              <span className="text-green-700 font-semibold">
                {item.price} تومان
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. اطلاعات تماس و نقشه */}
      <div className="bg-gray-100 p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2 text-gray-700">اطلاعات تماس</h2>
        <p>📍 {salon.address}</p>
        <p>📞 {salon.phone}</p>
        <div className="mt-4">
          <Image
            src="/map-placeholder.jpg"
            alt="نقشه"
            width={800}
            height={300}
            className="rounded"
          />
        </div>
      </div>

<QuickBookingForm salonId={salon.id} salonName={salon.name} />
<ReviewSection salonId={salon.id} />
    </div>
  );
}
