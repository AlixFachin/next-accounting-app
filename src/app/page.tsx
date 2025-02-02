import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-primary mb-4">
          Welcome to Personal Accounting
        </h1>
        <p className="text-foreground">
          Manage your personal finances with ease. Use the navigation above to:
        </p>
        <ul className="list-disc list-inside mt-4 space-y-2 text-foreground">
          <li>Input new transactions and entries</li>
          <li>View your account balances and reports</li>
          <li>Configure your accounts and categories</li>
        </ul>
      </div>
    </main>
  );
}
