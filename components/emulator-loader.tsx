"use client"

import { useEffect, useState } from "react"

interface EmulatorLoaderProps {
  onLoad: () => void
  onError: (error: string) => void
}

export function EmulatorLoader({ onLoad, onError }: EmulatorLoaderProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadEmulatorJS = async () => {
      try {
        if (typeof window !== "undefined") {
          // Check if the loader script is already present
          const existingScript = document.querySelector('script[src*="emulatorjs.org"]')
          if (existingScript) {
            console.log("[v0] EmulatorJS already loaded")
            onLoad()
            setIsLoading(false)
            return
          }
        }

        console.log("[v0] Loading EmulatorJS libraries...")

        const cssLink = document.createElement("link")
        cssLink.rel = "stylesheet"
        cssLink.href = "https://cdn.emulatorjs.org/stable/data/loader.css"
        cssLink.onload = () => {
          console.log("[v0] EmulatorJS CSS loaded")
        }
        cssLink.onerror = () => {
          console.error("[v0] Failed to load EmulatorJS CSS")
        }
        document.head.appendChild(cssLink)

        const script = document.createElement("script")
        script.src = "https://cdn.emulatorjs.org/stable/data/loader.js"
        script.async = true

        script.onload = () => {
          console.log("[v0] EmulatorJS script loaded successfully")
          setTimeout(() => {
            console.log("[v0] EmulatorJS initialization complete")
            onLoad()
            setIsLoading(false)
          }, 1000)
        }

        script.onerror = (error) => {
          console.error("[v0] Failed to load EmulatorJS script:", error)
          onError("Failed to load EmulatorJS. Please check your internet connection.")
          setIsLoading(false)
        }

        document.head.appendChild(script)
      } catch (error) {
        console.error("[v0] EmulatorJS loading error:", error)
        onError("Failed to initialize emulator.")
        setIsLoading(false)
      }
    }

    loadEmulatorJS()
  }, [onLoad, onError])

  return null
}
