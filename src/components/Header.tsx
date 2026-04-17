"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const path = usePathname();

  const linkStyle = (route: string) =>
    `hover:text-blue-500 ${path === route ? "text-blue-600 font-semibold" : ""
    }`;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container flex justify-between items-center py-4">

        <Link href="/" className={linkStyle("/")}>
          <h1 className="text-xl font-bold text-orange-600">
            NextJSMastery
          </h1>
        </Link>

        <nav className="space-x-6">
          <Link href="/" className={linkStyle("/")}>Home</Link>
          <Link href="/about" className={linkStyle("/about")}>About</Link>
          <Link href="/contact" className={linkStyle("/contact")}>Contact</Link>
          <Link href="/blog" className={linkStyle("/blog")}>Blog</Link>
        </nav>
      </div>
    </header>
  );
}