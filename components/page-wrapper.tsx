"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { LoadingScreen } from "./loading-screen"

interface PageWrapperProps {
  children: React.ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Wait for the page to fully load
    if (document.readyState === "complete") {
      // If already loaded (e.g., on refresh)
      const timer = setTimeout(() => setIsLoading(false), 1500)
      return () => clearTimeout(timer)
    }

    // Listen for load event
    const handleLoad = () => {
      const timer = setTimeout(() => setIsLoading(false), 1500)
      return () => clearTimeout(timer)
    }

    window.addEventListener("load", handleLoad)
    return () => window.removeEventListener("load", handleLoad)
  }, [])

  return (
    <>
      {isLoading && <LoadingScreen />}
      <div className={`transition-opacity duration-500 ${isLoading ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        {children}
      </div>
    </>
  )
}
