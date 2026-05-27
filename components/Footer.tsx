import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Moja Firma. Wszelkie prawa zastrzeżone.
          </p>
        </div>
        <div className="flex space-x-6">
          <Link href="/polityka-prywatnosci" className="text-sm hover:text-white transition-colors">
            Polityka Prywatności
          </Link>
          <Link href="/regulamin" className="text-sm hover:text-white transition-colors">
            Regulamin
          </Link>
        </div>
      </div>
    </footer>
  );
}
