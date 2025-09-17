import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import { type Game, getSystemColor } from "@/lib/games"

interface GameCardProps {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={game.thumbnail || "/placeholder.svg"}
            alt={game.title}
            width={300}
            height={200}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <Link href={`/game/${game.id}`}>
              <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Play className="w-4 h-4 mr-2" />
                Play Now
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 space-y-2">
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-balance">{game.title}</h3>
            <Badge className={getSystemColor(game.system)}>{game.system}</Badge>
          </div>
          <p className="text-sm text-muted-foreground text-pretty line-clamp-2">{game.description}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{game.year}</span>
            <span>{game.genre}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
