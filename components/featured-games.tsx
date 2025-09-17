"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"
import { type Game, getGames, getSystemColor } from "@/lib/games"

export function FeaturedGames() {
  const [featuredGames, setFeaturedGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadFeaturedGames() {
      try {
        const games = await getGames()
        // Get first 4 games as featured
        setFeaturedGames(games.slice(0, 4))
      } catch (error) {
        console.error("Error loading featured games:", error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedGames()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-lg h-32 mb-2" />
            <div className="bg-muted rounded h-4 w-3/4" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {featuredGames.map((game) => (
        <Link key={game.id} href={`/game/${game.id}`}>
          <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src={game.thumbnail || "/placeholder.svg"}
                  alt={game.title}
                  width={200}
                  height={120}
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary text-primary-foreground rounded-full p-2">
                    <Play className="w-4 h-4" />
                  </div>
                </div>
                <Badge className={`absolute top-2 right-2 ${getSystemColor(game.system)}`}>{game.system}</Badge>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm text-balance">{game.title}</h3>
                <p className="text-xs text-muted-foreground">{game.year}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
