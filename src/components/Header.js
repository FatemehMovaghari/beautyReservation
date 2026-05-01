// src/components/Header.js

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md py-4 px-6">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-600">
          <Link href="/">BeautyBooking</Link>
        </h1>
        <nav className="flex gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-gray-700 hover:text-green-600 transition-colors"
          >
            خانه
          </Link>
          <Link
            href="/profile"
            className="text-gray-700 hover:text-green-600 transition-colors"
          >
            پروفایل
          </Link>
        </nav>
      </div>
    </header>
  );
}
