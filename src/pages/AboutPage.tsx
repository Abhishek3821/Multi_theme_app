"use client"

import type React from "react"
import { useTheme } from "../contexts/ThemeContext"

const AboutPage: React.FC = () => {
  const { currentTheme } = useTheme()

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        currentTheme === "theme1"
          ? "bg-gray-50"
          : currentTheme === "theme2"
            ? "bg-gray-900"
            : "bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500"
      }`}
    >
      <div
        className={`${
          currentTheme === "theme2" ? "max-w-4xl mx-auto px-8 py-12" : "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        }`}
      >
        <div
          className={`${
            currentTheme === "theme1"
              ? "bg-white rounded-lg shadow-lg p-8"
              : currentTheme === "theme2"
                ? "bg-gray-800 rounded-lg border border-gray-700 p-8"
                : "bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white border-opacity-30"
          }`}
        >
          <h1
            className={`text-4xl font-bold mb-8 ${
              currentTheme === "theme1"
                ? "text-gray-900 font-inter"
                : currentTheme === "theme2"
                  ? "text-white font-playfair text-5xl"
                  : "text-purple-800 font-pacifico text-5xl"
            }`}
          >
            {currentTheme === "theme3" ? "🎨 About Our App" : "About Our App"}
          </h1>

          <div className="space-y-6">
            <p
              className={`text-lg leading-relaxed ${
                currentTheme === "theme1"
                  ? "text-gray-700 font-inter"
                  : currentTheme === "theme2"
                    ? "text-gray-300 font-playfair text-xl"
                    : "text-purple-700 font-pacifico text-xl"
              }`}
            >
              Welcome to our Multi-Theme Switcher App! This application demonstrates the power of dynamic theming in
              modern web applications. Built with React, TypeScript, and Vite, it showcases three distinct design
              philosophies.
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-8">
              <div
                className={`p-6 rounded-lg ${
                  currentTheme === "theme1"
                    ? "bg-blue-50 border border-blue-200"
                    : currentTheme === "theme2"
                      ? "bg-gray-700 border border-gray-600"
                      : "bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-purple-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold mb-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-800 font-inter"
                      : currentTheme === "theme2"
                        ? "text-yellow-400 font-playfair"
                        : "text-purple-800 font-pacifico"
                  }`}
                >
                  Theme 1: Minimalist
                </h3>
                <p
                  className={`${
                    currentTheme === "theme1"
                      ? "text-blue-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair"
                        : "text-purple-700 font-pacifico"
                  }`}
                >
                  Clean, simple design with light colors and sans-serif typography for maximum readability.
                </p>
              </div>

              <div
                className={`p-6 rounded-lg ${
                  currentTheme === "theme1"
                    ? "bg-gray-50 border border-gray-200"
                    : currentTheme === "theme2"
                      ? "bg-yellow-900 bg-opacity-30 border border-yellow-600"
                      : "bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-indigo-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold mb-3 ${
                    currentTheme === "theme1"
                      ? "text-gray-800 font-inter"
                      : currentTheme === "theme2"
                        ? "text-yellow-400 font-playfair"
                        : "text-indigo-800 font-pacifico"
                  }`}
                >
                  Theme 2: Dark Sidebar
                </h3>
                <p
                  className={`${
                    currentTheme === "theme1"
                      ? "text-gray-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair"
                        : "text-indigo-700 font-pacifico"
                  }`}
                >
                  Professional dark mode with sidebar navigation and elegant serif fonts.
                </p>
              </div>

              <div
                className={`p-6 rounded-lg ${
                  currentTheme === "theme1"
                    ? "bg-purple-50 border border-purple-200"
                    : currentTheme === "theme2"
                      ? "bg-gray-700 border border-gray-600"
                      : "bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-orange-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold mb-3 ${
                    currentTheme === "theme1"
                      ? "text-purple-800 font-inter"
                      : currentTheme === "theme2"
                        ? "text-yellow-400 font-playfair"
                        : "text-orange-800 font-pacifico"
                  }`}
                >
                  Theme 3: Colorful Cards
                </h3>
                <p
                  className={`${
                    currentTheme === "theme1"
                      ? "text-purple-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair"
                        : "text-orange-700 font-pacifico"
                  }`}
                >
                  Vibrant, playful design with gradient backgrounds and fun typography.
                </p>
              </div>
            </div>

            <h2
              className={`text-2xl font-bold mb-4 ${
                currentTheme === "theme1"
                  ? "text-gray-900 font-inter"
                  : currentTheme === "theme2"
                    ? "text-white font-playfair text-3xl"
                    : "text-purple-800 font-pacifico text-3xl"
              }`}
            >
              Features
            </h2>

            <ul
              className={`space-y-3 ${
                currentTheme === "theme1"
                  ? "text-gray-700 font-inter"
                  : currentTheme === "theme2"
                    ? "text-gray-300 font-playfair text-lg"
                    : "text-purple-700 font-pacifico text-lg"
              }`}
            >
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Three completely different themes with unique layouts and typography
              </li>
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Theme persistence using localStorage
              </li>
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Smooth animations and transitions between themes
              </li>
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Integration with Fake Store API for dynamic content
              </li>
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Fully responsive design for all devices
              </li>
              <li className="flex items-start">
                <span
                  className={`mr-3 ${
                    currentTheme === "theme1"
                      ? "text-blue-500"
                      : currentTheme === "theme2"
                        ? "text-yellow-400"
                        : "text-pink-500"
                  }`}
                >
                  ✓
                </span>
                Built with TypeScript for type safety
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
