"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button
        className="relative p-3.5 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 border border-border/20 backdrop-blur-sm"
        aria-label="Toggle theme"
        disabled
      >
        <Sun className="h-6 w-6 text-foreground/50" />
      </button>
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative p-3.5 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 
      border border-border/20 backdrop-blur-sm group hover:border-foreground/30 hover:shadow-md hover:shadow-foreground/10"
      aria-label="Toggle theme"
    >
      {/* Sun Icon */}
      <Sun className="h-6 w-6 text-foreground absolute inset-0 m-auto rotate-0 scale-100 
      transition-all duration-500 dark:-rotate-90 dark:scale-0" />

      {/* Moon Icon */}
      <Moon className="h-6 w-6 text-foreground absolute inset-0 m-auto rotate-90 scale-0 
      transition-all duration-500 dark:rotate-0 dark:scale-100" />
    </button>
  )
}
