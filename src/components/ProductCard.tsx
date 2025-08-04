"use client"

import type React from "react"
import { useTheme } from "../contexts/ThemeContext"

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentTheme } = useTheme()

  if (currentTheme === "theme2") {
    // List layout for theme2
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105">
        <div className="flex items-start space-x-4">
          <div className="relative w-20 h-20 flex-shrink-0">
            <img
              src={product.image || "/placeholder.svg?height=80&width=80"}
              alt={product.title}
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-serif font-bold text-lg text-white mb-2 line-clamp-2">{product.title}</h3>
            <p className="text-gray-300 text-sm mb-3 line-clamp-2 font-serif">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-yellow-400 font-serif">${product.price}</span>
              <div className="flex items-center space-x-1">
                <span className="text-yellow-400">★</span>
                <span className="text-gray-300 text-sm font-serif">
                  {product.rating.rate} ({product.rating.count})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Card layout for theme1 and theme3
  return (
    <div
      className={`rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 ${
        currentTheme === "theme1"
          ? "bg-white shadow-md hover:shadow-lg border border-gray-200"
          : "bg-gradient-to-br from-pink-100 to-purple-100 shadow-lg hover:shadow-xl border-2 border-purple-200"
      }`}
    >
      <div className="relative h-48 w-full">
        <img
          src={product.image || "/placeholder.svg?height=192&width=300"}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4">
        <h3
          className={`font-bold text-lg mb-2 line-clamp-2 ${
            currentTheme === "theme1" ? "text-gray-900 font-sans" : "text-purple-800 font-pacifico text-xl"
          }`}
        >
          {product.title}
        </h3>
        <p
          className={`text-sm mb-3 line-clamp-2 ${
            currentTheme === "theme1" ? "text-gray-600 font-sans" : "text-purple-600 font-pacifico"
          }`}
        >
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span
            className={`text-2xl font-bold ${
              currentTheme === "theme1" ? "text-blue-600 font-sans" : "text-pink-600 font-pacifico"
            }`}
          >
            ${product.price}
          </span>
          <div className="flex items-center space-x-1">
            <span className={currentTheme === "theme1" ? "text-yellow-500" : "text-pink-500"}>★</span>
            <span
              className={`text-sm ${
                currentTheme === "theme1" ? "text-gray-500 font-sans" : "text-purple-600 font-pacifico"
              }`}
            >
              {product.rating.rate} ({product.rating.count})
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
