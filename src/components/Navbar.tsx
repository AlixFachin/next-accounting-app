import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-primary shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-white font-bold text-xl">
              Personal Accounting
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/entries"
              className="text-white hover:bg-primary-dark px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Input Entries
            </Link>
            <Link
              href="/balances"
              className="text-white hover:bg-primary-dark px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Balances
            </Link>
            <Link
              href="/setup"
              className="text-white hover:bg-primary-dark px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Setup
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
