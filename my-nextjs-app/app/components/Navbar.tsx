'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAuthUser, removeAuthUser } from "../lib/auth";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/presenters", label: "Presenters" },
  { href: "/programs", label: "Programs" },
  { href: "/articles", label: "Articles" },
  { href: "/media", label: "Media" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const authUser = getAuthUser();
    setUser(authUser?.email ?? null);
  }, [pathname]);

  const handleLogout = () => {
    removeAuthUser();
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div>
          <Link href="/" className="text-lg font-semibold text-slate-900">
            CBM Radio Admin
          </Link>
          <p className="text-sm text-slate-500">Admin dashboard and content manager</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-2 transition-colors duration-150 ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {user ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 md:inline-flex">
                Signed in as {user}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-slate-300 transition hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/register"
                className="rounded-full border border-slate-900 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
              >
                Register
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-slate-300 transition hover:bg-slate-800"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
