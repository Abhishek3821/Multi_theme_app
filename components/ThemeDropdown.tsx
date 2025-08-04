"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useTheme, type ThemeType } from "@/contexts/ThemeContext"
import { ChevronDown } from "lucide-react"

const ThemeDropdown: React.FC = () => {
  const { currentTheme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const themes = [
    { value: "theme1" as ThemeType, label: "Theme 1 - Minimalist" },
    { value: "theme2" as ThemeType, label: "Theme 2 - Dark Sidebar" },
    { value: "theme3" as ThemeType, label: "Theme 3 - Colorful Cards" },
  ]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleThemeChange = (theme: ThemeType) => {
    setTheme(theme)
    setIsOpen(false)
  }

  const currentThemeLabel = themes.find((theme) => theme.value === currentTheme)?.label || "Select Theme"

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
          currentTheme === "theme1"
            ? "bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-300"
            : currentTheme === "theme2"
              ? "bg-gray-800 hover:bg-gray-700 text-white border border-gray-600"
              : "bg-white bg-opacity-20 hover:bg-opacity-30 text-white border border-white border-opacity-30"
        }`}
      >
        <span
          className={`text-sm ${
            currentTheme === "theme1" ? "font-inter" : currentTheme === "theme2" ? "font-playfair" : "font-pacifico"
          }`}
        >
          {currentThemeLabel}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 mt-2 w-56 rounded-lg shadow-lg z-50 ${
            currentTheme === "theme1"
              ? "bg-white border border-gray-200"
              : currentTheme === "theme2"
                ? "bg-gray-800 border border-gray-600"
                : "bg-white bg-opacity-95 backdrop-blur-sm border border-purple-200"
          }`}
        >
          <div className="py-1">
            {themes.map((theme) => (
              <button
                key={theme.value}
                onClick={() => handleThemeChange(theme.value)}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  currentTheme === theme.value
                    ? currentTheme === "theme1"
                      ? "bg-blue-50 text-blue-700"
                      : currentTheme === "theme2"
                        ? "bg-gray-700 text-yellow-400"
                        : "bg-purple-100 text-purple-700"
                    : currentTheme === "theme1"
                      ? "text-gray-700 hover:bg-gray-100"
                      : currentTheme === "theme2"
                        ? "text-gray-300 hover:bg-gray-700"
                        : "text-gray-700 hover:bg-purple-50"
                } ${
                  currentTheme === "theme1"
                    ? "font-inter"
                    : currentTheme === "theme2"
                      ? "font-playfair"
                      : "font-pacifico"
                }`}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ThemeDropdown
