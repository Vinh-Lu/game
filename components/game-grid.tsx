"use client"

import { useEffect, useState } from "react"
import { GameCard } from "@/components/game-card"
import { type Game, getGames } from "@/lib/games"
import { useSearchParams } from "next/navigation"

export function GameGrid() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const searchParams = useSearchParams()

  const systemFilter = searchParams.get("system")
  const genreFilter = searchParams.get("genre")
  const searchQuery = searchParams.get("search")

  useEffect(() => {
    async function loadGames() {
      try {
        setLoading(true)
        const gamesData = await getGames()
        setGames(gamesData)
      } catch (err) {
        setError("Failed to load games")
        console.error("Error loading games:", err)
      } finally {
        setLoading(false)
      }
    }

    loadGames()
  }, [])

  const filteredGames = games.filter((game) => {
    if (systemFilter && game.system !== systemFilter) return false
    if (genreFilter && game.genre !== genreFilter) return false
    if (searchQuery && !game.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-lg h-48 mb-4" />
            <div className="space-y-2">
              <div className="bg-muted rounded h-4 w-3/4" />
              <div className="bg-muted rounded h-3 w-full" />
              <div className="bg-muted rounded h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">{error}</p>
        <button onClick={() => window.location.reload()} className="text-primary hover:underline">
          Try again
        </button>
      </div>
    )
  }

  if (filteredGames.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">No games found matching your criteria.</p>
        <button onClick={() => (window.location.href = "/")} className="text-primary hover:underline">
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredGames.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  )
}
