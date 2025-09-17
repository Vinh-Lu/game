"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"
import { type Game, getGames } from "@/lib/games"

export function GameFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [games, setGames] = useState<Game[]>([])
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")

  useEffect(() => {
    async function loadGames() {
      try {
        const gamesData = await getGames()
        setGames(gamesData)
      } catch (err) {
        console.error("Error loading games for filters:", err)
      }
    }
    loadGames()
  }, [])

  const systems = Array.from(new Set(games.map((game) => game.system)))
  const genres = Array.from(new Set(games.map((game) => game.genre)))

  const currentSystem = searchParams.get("system")
  const currentGenre = searchParams.get("genre")

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/?${params.toString()}`)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const params = new URLSearchParams(searchParams.toString())
    if (query) {
      params.set("search", query)
    } else {
      params.delete("search")
    }
    router.push(`/?${params.toString()}`)
  }

  const clearAllFilters = () => {
    setSearchQuery("")
    router.push("/")
  }

  const hasActiveFilters = currentSystem || currentGenre || searchQuery

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Search className="w-5 h-5" />
            Search Games
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </CardTitle>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* System Filter */}
          <div>
            <h4 className="font-medium mb-2">Console</h4>
            <div className="flex flex-wrap gap-2">
              {systems.map((system) => (
                <Badge
                  key={system}
                  variant={currentSystem === system ? "default" : "secondary"}
                  className="cursor-pointer hover:opacity-80"
                  onClick={() => updateFilter("system", currentSystem === system ? null : system)}
                >
                  {system}
                </Badge>
              ))}
            </div>
          </div>

          {/* Genre Filter */}
          <div>
            <h4 className="font-medium mb-2">Genre</h4>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Badge
                  key={genre}
                  variant={currentGenre === genre ? "default" : "secondary"}
                  className="cursor-pointer hover:opacity-80"
                  onClick={() => updateFilter("genre", currentGenre === genre ? null : genre)}
                >
                  {genre}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Game Stats */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-primary">{games.length}</div>
            <div className="text-sm text-muted-foreground">Games Available</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
