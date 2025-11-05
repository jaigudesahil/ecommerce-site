"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";

const Navbar: FC = () => {
  const pathtitle = usePathname() || "";

  const navigation = [
    { title: "Home", href: "/" },
    { title: "Products", href: "/products" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ];

  const isActivePath = (path: string) => {
    if (path === "/") return pathtitle === "/";
    return pathtitle.startsWith(path);
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link
              href="/"
              className="text-xl font-light text-gray-900 tracking-wide hover:text-gray-600 transition-colors"
            >
              Ecommerce-Site
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-12">
              {navigation.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`text-sm font-light transition-colors relative group ${
                    isActivePath(item.href)
                      ? "text-gray-900"
                      : "text-gray-400 hover:text-gray-900"
                  }`}
                >
                  {item.title}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px bg-gray-900 transform origin-left transition-transform duration-300 ${
                      isActivePath(item.href)
                        ? "scale-x-100 -mb-8"
                        : "scale-x-0 group-hover:scale-x-100 -mb-8"
                    }`}
                  ></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button className="text-gray-400 hover:text-gray-900 focus:outline-none">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;