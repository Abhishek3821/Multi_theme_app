"use client"

import type React from "react"
import { useState } from "react"
import { useTheme } from "../contexts/ThemeContext"

const ContactPage: React.FC = () => {
  const { currentTheme } = useTheme()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        currentTheme === "theme1"
          ? "bg-gray-50"
          : currentTheme === "theme2"
            ? "bg-gray-900"
            : "bg-gradient-to-br from-green-400 via-blue-500 to-purple-600"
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
            className={`text-4xl font-bold mb-8 text-center ${
              currentTheme === "theme1"
                ? "text-gray-900 font-inter"
                : currentTheme === "theme2"
                  ? "text-white font-playfair text-5xl"
                  : "text-purple-800 font-pacifico text-5xl"
            }`}
          >
            {currentTheme === "theme3" ? "📧 Contact Us" : "Contact Us"}
          </h1>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2
                className={`text-2xl font-bold mb-6 ${
                  currentTheme === "theme1"
                    ? "text-gray-900 font-inter"
                    : currentTheme === "theme2"
                      ? "text-white font-playfair text-3xl"
                      : "text-purple-800 font-pacifico text-3xl"
                }`}
              >
                Get in Touch
              </h2>

              <div className="space-y-4">
                <div
                  className={`flex items-start space-x-3 ${
                    currentTheme === "theme1"
                      ? "text-gray-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair text-lg"
                        : "text-purple-700 font-pacifico text-lg"
                  }`}
                >
                  <span
                    className={`${
                      currentTheme === "theme1"
                        ? "text-blue-500"
                        : currentTheme === "theme2"
                          ? "text-yellow-400"
                          : "text-pink-500"
                    }`}
                  >
                    📍
                  </span>
                  <div>
                    <p className="font-bold">Address</p>
                    <p>123 Theme Street, Design City, DC 12345</p>
                  </div>
                </div>

                <div
                  className={`flex items-start space-x-3 ${
                    currentTheme === "theme1"
                      ? "text-gray-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair text-lg"
                        : "text-purple-700 font-pacifico text-lg"
                  }`}
                >
                  <span
                    className={`${
                      currentTheme === "theme1"
                        ? "text-blue-500"
                        : currentTheme === "theme2"
                          ? "text-yellow-400"
                          : "text-pink-500"
                    }`}
                  >
                    📞
                  </span>
                  <div>
                    <p className="font-bold">Phone</p>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div
                  className={`flex items-start space-x-3 ${
                    currentTheme === "theme1"
                      ? "text-gray-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair text-lg"
                        : "text-purple-700 font-pacifico text-lg"
                  }`}
                >
                  <span
                    className={`${
                      currentTheme === "theme1"
                        ? "text-blue-500"
                        : currentTheme === "theme2"
                          ? "text-yellow-400"
                          : "text-pink-500"
                    }`}
                  >
                    ✉️
                  </span>
                  <div>
                    <p className="font-bold">Email</p>
                    <p>hello@themeapp.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3
                  className={`text-xl font-bold mb-4 ${
                    currentTheme === "theme1"
                      ? "text-gray-900 font-inter"
                      : currentTheme === "theme2"
                        ? "text-white font-playfair text-2xl"
                        : "text-purple-800 font-pacifico text-2xl"
                  }`}
                >
                  Business Hours
                </h3>
                <div
                  className={`space-y-2 ${
                    currentTheme === "theme1"
                      ? "text-gray-700 font-inter"
                      : currentTheme === "theme2"
                        ? "text-gray-300 font-playfair"
                        : "text-purple-700 font-pacifico"
                  }`}
                >
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2
                className={`text-2xl font-bold mb-6 ${
                  currentTheme === "theme1"
                    ? "text-gray-900 font-inter"
                    : currentTheme === "theme2"
                      ? "text-white font-playfair text-3xl"
                      : "text-purple-800 font-pacifico text-3xl"
                }`}
              >
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    className={`block text-sm font-bold mb-2 ${
                      currentTheme === "theme1"
                        ? "text-gray-700 font-inter"
                        : currentTheme === "theme2"
                          ? "text-gray-300 font-playfair"
                          : "text-purple-700 font-pacifico"
                    }`}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                      currentTheme === "theme1"
                        ? "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 font-inter"
                        : currentTheme === "theme2"
                          ? "bg-gray-700 border-gray-600 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 font-playfair"
                          : "border-purple-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 font-pacifico"
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-bold mb-2 ${
                      currentTheme === "theme1"
                        ? "text-gray-700 font-inter"
                        : currentTheme === "theme2"
                          ? "text-gray-300 font-playfair"
                          : "text-purple-700 font-pacifico"
                    }`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                      currentTheme === "theme1"
                        ? "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 font-inter"
                        : currentTheme === "theme2"
                          ? "bg-gray-700 border-gray-600 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 font-playfair"
                          : "border-purple-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 font-pacifico"
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-bold mb-2 ${
                      currentTheme === "theme1"
                        ? "text-gray-700 font-inter"
                        : currentTheme === "theme2"
                          ? "text-gray-300 font-playfair"
                          : "text-purple-700 font-pacifico"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none ${
                      currentTheme === "theme1"
                        ? "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 font-inter"
                        : currentTheme === "theme2"
                          ? "bg-gray-700 border-gray-600 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 font-playfair"
                          : "border-purple-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 font-pacifico"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full px-8 py-3 rounded-lg font-bold transition-all duration-200 hover:scale-105 ${
                    currentTheme === "theme1"
                      ? "bg-blue-600 hover:bg-blue-700 text-white font-inter"
                      : currentTheme === "theme2"
                        ? "bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-playfair"
                        : "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-pacifico shadow-lg"
                  }`}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
