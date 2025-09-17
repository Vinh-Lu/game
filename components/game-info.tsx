import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Gamepad2, Tag } from "lucide-react"
import { type Game, getSystemColor } from "@/lib/games"

interface GameInfoProps {
  game: Game
}

export function GameInfo({ game }: GameInfoProps) {
  return (
    <div className="space-y-6">
      {/* Game Cover */}
      <Card>
        <CardContent className="p-0">
          <Image
            src={game.thumbnail || "/placeholder.svg"}
            alt={game.title}
            width={400}
            height={300}
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <div className="p-4">
            <h1 className="text-2xl font-bold mb-2 text-balance">{game.title}</h1>
            <div className="flex items-center gap-2 mb-4">
              <Badge className={getSystemColor(game.system)}>{game.system}</Badge>
              <Badge variant="outline">{game.genre}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Game Details */}
      <Card>
        <CardHeader>
          <CardTitle>Game Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <div>
              <div className="font-medium">Release Year</div>
              <div className="text-sm text-muted-foreground">{game.year}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Gamepad2 className="w-5 h-5 text-muted-foreground" />
            <div>
              <div className="font-medium">Console</div>
              <div className="text-sm text-muted-foreground">{game.system}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Tag className="w-5 h-5 text-muted-foreground" />
            <div>
              <div className="font-medium">Genre</div>
              <div className="text-sm text-muted-foreground">{game.genre}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>About This Game</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed text-pretty">{game.description}</p>
        </CardContent>
      </Card>

      {/* System Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>System Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-sm">
            <strong>Browser:</strong> Modern web browser with JavaScript enabled
          </div>
          <div className="text-sm">
            <strong>Memory:</strong> 512MB RAM minimum
          </div>
          <div className="text-sm">
            <strong>Storage:</strong> No local storage required
          </div>
          <div className="text-sm">
            <strong>Input:</strong> Keyboard (gamepad support coming soon)
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
