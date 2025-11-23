import Link from "next/link";

export default function Nav() {
  return (
    <aside className="w-64 bg-white shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Admin</h2>

      <nav className="flex flex-col gap-4">
        <Link href="/" className="hover:underline">Dashboard</Link>
        <Link href="/import-logs" className="hover:underline">Import Logs</Link>
      </nav>
    </aside>
  );
}
