import { notFound } from "next/navigation"
import { Suspense } from "react"
import { GamePlayer } from "@/components/game-player"
import { GameInfo } from "@/components/game-info"
import { BackButton } from "@/components/back-button"
import { getGameById } from "@/lib/games"

interface GamePageProps {
  params: {
    id: string
  }
}

export default async function GamePage({ params }: GamePageProps) {
  const game = await getGameById(params.id)

  if (!game) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BackButton />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-6">
          {/* Game Player - Takes up 2/3 on large screens */}
          <div className="xl:col-span-2">
            <Suspense fallback={<GamePlayerSkeleton />}>
              <GamePlayer game={game} />
            </Suspense>
          </div>

          {/* Game Info - Takes up 1/3 on large screens */}
          <div className="xl:col-span-1">
            <GameInfo game={game} />
          </div>
        </div>
      </div>
    </div>
  )
}

function GamePlayerSkeleton() {
  return (
    <div className="bg-muted rounded-lg animate-pulse">
      <div className="aspect-[4/3] w-full" />
    </div>
  )
}

export async function generateMetadata({ params }: GamePageProps) {
  const game = await getGameById(params.id)

  if (!game) {
    return {
      title: "Game Not Found",
    }
  }

  return {
    title: `${game.title} - RetroPlay`,
    description: game.description,
  }
}
