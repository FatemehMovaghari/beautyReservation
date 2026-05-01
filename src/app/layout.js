import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "BeautyBooking",
  description: "رزرو آنلاین خدمات سالن‌های زیبایی",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans bg-white text-gray-800">
        <Header />
        <main className="min-h-[70vh] px-4 max-w-6xl mx-auto mt-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
