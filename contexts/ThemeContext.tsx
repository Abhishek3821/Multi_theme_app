"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type ThemeType = "theme1" | "theme2" | "theme3"

interface ThemeContextType {
  currentTheme: ThemeType
  setTheme: (theme: ThemeType) => void
  isLoading: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>("theme1")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem("app-theme") as ThemeType
    if (savedTheme && ["theme1", "theme2", "theme3"].includes(savedTheme)) {
      setCurrentTheme(savedTheme)
    }
    setIsLoading(false)
  }, [])

  const setTheme = (theme: ThemeType) => {
    setCurrentTheme(theme)
    localStorage.setItem("app-theme", theme)

    // Add theme class to document for global styling
    document.documentElement.className = document.documentElement.className.replace(/theme[123]/g, "").trim()
    document.documentElement.classList.add(theme)
  }

  useEffect(() => {
    if (!isLoading) {
      document.documentElement.classList.add(currentTheme)
    }
  }, [currentTheme, isLoading])

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, isLoading }}>
      <div className={`theme-container ${currentTheme} transition-all duration-500 ease-in-out`}>{children}</div>
    </ThemeContext.Provider>
  )
}
