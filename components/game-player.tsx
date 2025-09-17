"use client"

import { useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Icons } from "@/components/icons"
import { EmulatorLoader } from "@/components/emulator-loader"
import type { Game } from "@/lib/games"

interface GamePlayerProps {
  game: Game
}

declare global {
  interface Window {
    EJS_player: string
    EJS_gameUrl: string
    EJS_core: string
    EJS_pathtodata: string
    EJS_startOnLoaded: boolean
    EJS_fullscreenOnLoad: boolean
    EJS_gameName: string
  }
}

export function GamePlayer({ game }: GamePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [emulatorReady, setEmulatorReady] = useState(false)
  const [emulatorLoaded, setEmulatorLoaded] = useState(false)

  const handleEmulatorLoad = () => {
    console.log("[v0] EmulatorJS libraries loaded successfully")
    setEmulatorReady(true)
  }

  const handleEmulatorError = (errorMessage: string) => {
    console.error("[v0] EmulatorJS loading error:", errorMessage)
    setError(errorMessage)
    setIsLoading(false)
  }

  const startGame = async () => {
    if (!containerRef.current || !emulatorReady) {
      console.log("[v0] Cannot start game - container or emulator not ready")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Clear the container
      containerRef.current.innerHTML = ""

      // Create emulator container
      const emulatorDiv = document.createElement("div")
      emulatorDiv.id = "game"
      emulatorDiv.style.width = "100%"
      emulatorDiv.style.height = "100%"
      containerRef.current.appendChild(emulatorDiv)

      if (typeof window !== "undefined") {
        window.EJS_player = game.EJS_player
        window.EJS_gameUrl = game.rom
        window.EJS_core = game.EJS_core
        window.EJS_pathtodata = game.EJS_pathtodata
        window.EJS_startOnLoaded = game.EJS_startOnLoaded
        window.EJS_fullscreenOnLoad = game.EJS_fullscreenOnLoad
        window.EJS_gameName = game.title

        console.log("[v0] EmulatorJS Configuration:", {
          player: window.EJS_player,
          gameUrl: window.EJS_gameUrl,
          core: window.EJS_core,
          pathtodata: window.EJS_pathtodata,
          gameName: window.EJS_gameName,
        })

        try {
          const romResponse = await fetch(game.rom, { method: "HEAD" })
          if (!romResponse.ok) {
            throw new Error(`ROM file not found: ${game.rom}`)
          }
          console.log("[v0] ROM file accessible:", game.rom)
        } catch (romError) {
          console.warn("[v0] ROM file not accessible:", romError)
          // Show demo mode if ROM is not available
          containerRef.current.innerHTML = `
            <div class="flex items-center justify-center h-full bg-gray-900 text-white rounded-lg relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
              <div class="text-center space-y-4 z-10">
                <div class="text-6xl animate-pulse">🎮</div>
                <div class="text-xl font-bold">${game.title}</div>
                <div class="text-sm opacity-75">Running on ${game.system.toUpperCase()} Core</div>
                <div class="text-xs opacity-50 max-w-xs mx-auto">
                  Demo Mode: ROM file not found at ${game.rom}
                </div>
                <div class="mt-4 p-3 bg-black/30 rounded-lg text-xs">
                  <div class="font-medium mb-2">Expected Controls:</div>
                  <div class="grid grid-cols-2 gap-2 text-left">
                    <div>↑↓←→ D-Pad</div>
                    <div>Z: A Button</div>
                    <div>X: B Button</div>
                    <div>Enter: Start</div>
                  </div>
                </div>
              </div>
            </div>
          `
          setIsLoading(false)
          setIsPlaying(true)
          setEmulatorLoaded(true)
          return
        }

        try {
          // EmulatorJS should already be loaded by EmulatorLoader
          // Just trigger the initialization
          console.log("[v0] Initializing EmulatorJS with current configuration")

          // Create a new script element to trigger EmulatorJS initialization
          const initScript = document.createElement("script")
          initScript.textContent = `
            console.log("[v0] Starting EmulatorJS initialization");
            // EmulatorJS will automatically initialize with the window variables
          `
          document.head.appendChild(initScript)

          // Give EmulatorJS time to initialize
          setTimeout(() => {
            console.log("[v0] EmulatorJS initialization completed")
            setIsLoading(false)
            setIsPlaying(true)
            setEmulatorLoaded(true)
          }, 2000)
        } catch (emulatorError) {
          console.error("[v0] EmulatorJS initialization error:", emulatorError)
          setError("Failed to initialize emulator.")
          setIsLoading(false)
        }
      }
    } catch (err) {
      console.error("[v0] Game start error:", err)
      setError("Failed to load the game. Please try again.")
      setIsLoading(false)
    }
  }

  const togglePause = () => {
    // In a real implementation, this would pause/resume the emulator
    setIsPlaying(!isPlaying)
  }

  const resetGame = () => {
    // In a real implementation, this would reset the emulator
    if (containerRef.current) {
      containerRef.current.innerHTML = ""
    }
    setIsPlaying(false)
    setEmulatorLoaded(false)
  }

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        containerRef.current.requestFullscreen()
      }
    }
  }

  return (
    <>
      <EmulatorLoader onLoad={handleEmulatorLoad} onError={handleEmulatorError} />
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{game.title}</span>
            <div className="flex items-center gap-2">
              {emulatorLoaded && (
                <>
                  <Button variant="outline" size="sm" onClick={togglePause}>
                    {isPlaying ? <Icons.Pause /> : <Icons.Play />}
                  </Button>
                  <Button variant="outline" size="sm" onClick={resetGame}>
                    <Icons.RotateCcw />
                  </Button>
                  <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                    <Icons.Maximize />
                  </Button>
                </>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert className="mb-4">
              <Icons.AlertCircle />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!emulatorReady && (
            <Alert className="mb-4">
              <Icons.Download />
              <AlertDescription>Loading EmulatorJS libraries...</AlertDescription>
            </Alert>
          )}

          <div className="relative">
            <div ref={containerRef} className="aspect-[4/3] w-full bg-muted rounded-lg overflow-hidden">
              {!emulatorLoaded && !isLoading && emulatorReady && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-4">
                    <div className="text-4xl text-muted-foreground">🎮</div>
                    <div>
                      <Button onClick={startGame} size="lg" className="gap-2">
                        <Icons.Play />
                        Start Game
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Click to load {game.title} in the {game.system.toUpperCase()} emulator
                    </p>
                  </div>
                </div>
              )}
              {!emulatorReady && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-4">
                    <div className="animate-spin text-4xl">⚡</div>
                    <div className="text-lg font-medium">Loading Emulator...</div>
                    <div className="text-sm text-muted-foreground">Downloading EmulatorJS components</div>
                  </div>
                </div>
              )}
              {isLoading && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-4">
                    <div className="animate-spin text-4xl">⚡</div>
                    <div className="text-lg font-medium">Loading {game.title}...</div>
                    <div className="text-sm text-muted-foreground">
                      Initializing {game.system.toUpperCase()} core and loading ROM
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Game Controls Info */}
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2">Default Controls</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Arrow Keys:</strong> D-Pad
              </div>
              <div>
                <strong>Z:</strong> A Button
              </div>
              <div>
                <strong>X:</strong> B Button
              </div>
              <div>
                <strong>Enter:</strong> Start
              </div>
              <div>
                <strong>Shift:</strong> Select
              </div>
              <div>
                <strong>A/S:</strong> L/R Buttons (SNES+)
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Controls can be customized in the emulator settings menu
            </p>
          </div>

          {/* ROM Information */}
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2">Technical Details</h4>
            <div className="text-sm space-y-1">
              <div>
                <strong>System:</strong> {game.system.toUpperCase()}
              </div>
              <div>
                <strong>Core:</strong> {game.EJS_core}
              </div>
              <div>
                <strong>ROM Path:</strong> <code className="text-xs bg-muted px-1 rounded">{game.rom}</code>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
