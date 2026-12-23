import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <Link href="/" className="text-2xl font-black tracking-tight text-indigo-700">
          CampusMart
        </Link>
        <div className="flex items-center gap-5 text-sm font-semibold text-slate-700">
          <Link className="hover:text-indigo-700" href="/">Home</Link>
          <Link className="hover:text-indigo-700" href="/products">Products</Link>
        </div>
      </nav>
    </header>
  );
}
