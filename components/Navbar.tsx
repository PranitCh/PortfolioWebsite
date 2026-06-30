"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="text-lg font-semibold tracking-wide">
          Pranit<span className="text-indigo-400">.</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-sm">

          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  relative transition-all duration-300
                  ${isActive ? "text-white" : "text-gray-400 hover:text-white"}
                `}
              >
                {link.name}

                {/* underline animation */}
                <span
                  className={`
                    absolute left-0 -bottom-1 h-[2px] w-full
                    bg-indigo-400 transform transition-transform duration-300
                    ${isActive ? "scale-x-100" : "scale-x-0"}
                    origin-left
                  `}
                />
              </Link>
            );
          })}

        </div>
      </div>
    </nav>
  );
}