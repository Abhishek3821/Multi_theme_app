"use client"

import type React from "react"
import { useTheme } from "../contexts/ThemeContext"
import { useProducts } from "../hooks/useProducts"
import ProductCard from "../components/ProductCard"

const HomePage: React.FC = () => {
  const { currentTheme } = useTheme()
  const { products, loading, error } = useProducts()

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          currentTheme === "theme1"
            ? "bg-gray-50"
            : currentTheme === "theme2"
              ? "bg-gray-900"
              : "bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"
        }`}
      >
        <div
          className={`text-center ${
            currentTheme === "theme1"
              ? "text-gray-900 font-inter"
              : currentTheme === "theme2"
                ? "text-white font-playfair"
                : "text-white font-pacifico"
          }`}
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-current mx-auto mb-4"></div>
          <p className="text-lg">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          currentTheme === "theme1"
            ? "bg-gray-50"
            : currentTheme === "theme2"
              ? "bg-gray-900"
              : "bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"
        }`}
      >
        <div
          className={`text-center ${
            currentTheme === "theme1"
              ? "text-red-600 font-inter"
              : currentTheme === "theme2"
                ? "text-red-400 font-playfair"
                : "text-white font-pacifico"
          }`}
        >
          <p className="text-lg">Error: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        currentTheme === "theme1"
          ? "bg-gray-50"
          : currentTheme === "theme2"
            ? "bg-gray-900 flex"
            : "bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"
      }`}
    >
      {/* Theme 2 Sidebar */}
      {currentTheme === "theme2" && (
        <aside className="w-64 bg-gray-800 border-r border-gray-700 p-6 flex-shrink-0">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-playfair mb-4">Categories</h2>
              <ul className="space-y-2">
                {["Electronics", "Clothing", "Books", "Home & Garden"].map((category) => (
                  <li key={category}>
                    <button className="text-gray-300 hover:text-white transition-colors font-playfair">
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-playfair mb-4">Price Range</h2>
              <div className="space-y-2">
                <label className="flex items-center text-gray-300 font-playfair">
                  <input type="checkbox" className="mr-2" />
                  Under $25
                </label>
                <label className="flex items-center text-gray-300 font-playfair">
                  <input type="checkbox" className="mr-2" />
                  $25 - $50
                </label>
                <label className="flex items-center text-gray-300 font-playfair">
                  <input type="checkbox" className="mr-2" />
                  Over $50
                </label>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className={`flex-1 ${currentTheme === "theme2" ? "p-8" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"}`}>
        {/* Hero Section */}
        <div className={`text-center mb-12 ${currentTheme === "theme2" ? "text-left" : ""}`}>
          <h1
            className={`text-4xl md:text-6xl font-bold mb-6 ${
              currentTheme === "theme1"
                ? "text-gray-900 font-inter"
                : currentTheme === "theme2"
                  ? "text-white font-playfair text-5xl"
                  : "text-white font-pacifico text-5xl drop-shadow-lg"
            }`}
          >
            {currentTheme === "theme3" ? "🛍️ Welcome to Our Store!" : "Welcome to Our Store"}
          </h1>
          <p
            className={`text-lg md:text-xl mb-8 max-w-3xl ${
              currentTheme === "theme1"
                ? "text-gray-600 font-inter mx-auto"
                : currentTheme === "theme2"
                  ? "text-gray-300 font-playfair"
                  : "text-white font-pacifico drop-shadow mx-auto"
            }`}
          >
            Discover amazing products with our dynamic theme switcher. Experience three unique layouts and designs!
          </p>
          <button
            className={`px-8 py-3 rounded-lg font-bold transition-all duration-200 hover:scale-105 ${
              currentTheme === "theme1"
                ? "bg-blue-600 hover:bg-blue-700 text-white font-inter"
                : currentTheme === "theme2"
                  ? "bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-playfair"
                  : "bg-white hover:bg-gray-100 text-purple-600 font-pacifico shadow-lg"
            }`}
          >
            Shop Now
          </button>
        </div>

        {/* Products Grid */}
        <div
          className={`${
            currentTheme === "theme1"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : currentTheme === "theme2"
                ? "space-y-4"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage
