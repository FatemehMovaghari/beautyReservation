import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t text-sm text-gray-600 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} BeautyBooking. همه حقوق محفوظ است.</p>
        <div className="flex gap-4">
          <Link
            href="/terms"
            className="hover:text-green-600 transition-colors"
          >
            قوانین
          </Link>
          <Link
            href="/privacy"
            className="hover:text-green-600 transition-colors"
          >
            حریم خصوصی
          </Link>
          <Link
            href="/contact"
            className="hover:text-green-600 transition-colors"
          >
            تماس با ما
          </Link>
        </div>
      </div>
    </footer>
  );
}
