export interface Game {
  id: string
  title: string
  system: "nes" | "snes" | "gba" | "n64" | "psx"
  core: string
  thumbnail: string
  rom: string
  description: string
  year: number
  genre: string
  EJS_player: string
  EJS_core: string
  EJS_pathtodata: string
  EJS_startOnLoaded: boolean
  EJS_fullscreenOnLoad: boolean
}

export async function getGames(): Promise<Game[]> {
  try {
    const baseUrl =
      typeof window === "undefined"
        ? process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000"
        : ""

    const response = await fetch(`${baseUrl}/games.json`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    })

    if (!response.ok) {
      console.error("[v0] Failed to fetch games:", response.status, response.statusText)
      throw new Error(`Failed to fetch games: ${response.status}`)
    }

    const games = await response.json()
    console.log("[v0] Successfully loaded games:", games.length)
    return games
  } catch (error) {
    console.error("[v0] Error in getGames:", error)
    return []
  }
}

export async function getGameById(id: string): Promise<Game | null> {
  const games = await getGames()
  return games.find((game) => game.id === id) || null
}

export function getSystemColor(system: Game["system"]): string {
  const colors = {
    nes: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    snes: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    gba: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    n64: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    psx: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  }
  return colors[system]
}
