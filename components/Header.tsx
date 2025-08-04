"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "@/contexts/ThemeContext"
import ThemeDropdown from "./ThemeDropdown"

const Header: React.FC = () => {
  const { currentTheme } = useTheme()
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        currentTheme === "theme1"
          ? "bg-white shadow-sm border-b border-gray-200"
          : currentTheme === "theme2"
            ? "bg-gray-900 shadow-lg border-b border-gray-700"
            : "bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
      }`}
    >
      <div className={`${currentTheme === "theme2" ? "max-w-full px-6" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}`}>
        <div className="flex items-center justify-between h-16">
          {/* Logo/App Name */}
          <div className="flex items-center">
            <Link
              href="/"
              className={`text-xl font-bold transition-colors ${
                currentTheme === "theme1"
                  ? "text-gray-900 font-inter"
                  : currentTheme === "theme2"
                    ? "text-white font-playfair text-2xl"
                    : "text-white font-pacifico text-2xl"
              }`}
            >
              {currentTheme === "theme3" ? "🎨 ThemeApp" : "ThemeApp"}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  pathname === item.href
                    ? currentTheme === "theme1"
                      ? "text-blue-600 font-medium"
                      : currentTheme === "theme2"
                        ? "text-yellow-400 font-bold"
                        : "text-yellow-300 font-bold"
                    : currentTheme === "theme1"
                      ? "text-gray-700 hover:text-blue-600"
                      : currentTheme === "theme2"
                        ? "text-gray-300 hover:text-white"
                        : "text-white hover:text-yellow-300"
                } ${
                  currentTheme === "theme1"
                    ? "font-inter"
                    : currentTheme === "theme2"
                      ? "font-playfair"
                      : "font-pacifico"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Theme Dropdown */}
          <ThemeDropdown />
        </div>
      </div>
    </header>
  )
}

export default Header
