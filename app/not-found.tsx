import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Gamepad2, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-6xl">🎮</div>
        <h1 className="text-4xl font-bold">Game Not Found</h1>
        <p className="text-muted-foreground text-balance">
          The game you're looking for doesn't exist in our library. It might have been removed or the link is incorrect.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/" className="gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/" className="gap-2">
              <Gamepad2 className="w-4 h-4" />
              Browse Games
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
