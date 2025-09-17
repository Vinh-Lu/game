import { Suspense } from "react"
import { GameGrid } from "@/components/game-grid"
import { GameFilters } from "@/components/game-filters"
import { FeaturedGames } from "@/components/featured-games"
import { Gamepad2, Zap, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              RetroPlay
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Relive the golden age of gaming. Play classic console games directly in your browser - no downloads
            required.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Zap className="w-4 h-4 text-secondary" />
            <span>Powered by EmulatorJS</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">6+</div>
              <div className="text-sm text-muted-foreground">Classic Games</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">5</div>
              <div className="text-sm text-muted-foreground">Console Systems</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">0</div>
              <div className="text-sm text-muted-foreground">Downloads Needed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center gap-2 mb-6">
          <Star className="w-6 h-6 text-secondary" />
          <h2 className="text-2xl font-bold">Featured Games</h2>
        </div>
        <Suspense fallback={<FeaturedGamesSkeleton />}>
          <FeaturedGames />
        </Suspense>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <Suspense fallback={<div className="animate-pulse bg-muted rounded-lg h-64" />}>
              <GameFilters />
            </Suspense>
          </aside>

          {/* Games Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Game Library</h2>
              <p className="text-muted-foreground">
                Choose from our collection of classic games and start playing instantly.
              </p>
            </div>
            <Suspense fallback={<GameGridSkeleton />}>
              <GameGrid />
            </Suspense>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 py-8 px-4 mt-16">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Gamepad2 className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">RetroPlay</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Experience classic gaming in your browser. All games are for educational and preservation purposes.
          </p>
          <div className="text-xs text-muted-foreground">© 2024 RetroPlay. Built with Next.js and EmulatorJS.</div>
        </div>
      </footer>
    </div>
  )
}

function GameGridSkeleton() {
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

function FeaturedGamesSkeleton() {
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
