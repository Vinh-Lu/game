import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gamepad2, Code, Heart, Shield, Zap, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-12 h-12 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About RetroPlay
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Preserving gaming history and making classic games accessible to everyone through modern web technology.
          </p>
        </div>

        <div className="grid gap-8">
          {/* Mission */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                RetroPlay is dedicated to preserving the golden age of gaming by making classic console games accessible
                through modern web browsers. We believe that these timeless games should be available to new generations
                of players without the need for specialized hardware or complex setup procedures.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our platform uses cutting-edge emulation technology to bring authentic gaming experiences directly to
                your browser, ensuring that gaming history remains alive and accessible.
              </p>
            </CardContent>
          </Card>

          {/* Technology */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-6 h-6 text-primary" />
                Technology Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Frontend</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Next.js 14</Badge>
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Tailwind CSS</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Emulation</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">EmulatorJS</Badge>
                    <Badge variant="secondary">WebAssembly</Badge>
                    <Badge variant="secondary">Canvas API</Badge>
                    <Badge variant="secondary">Web Audio</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Key Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">No Downloads Required</h4>
                      <p className="text-sm text-muted-foreground">
                        Play games instantly in your browser without installing any software.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Multiple Console Support</h4>
                      <p className="text-sm text-muted-foreground">
                        Support for NES, SNES, Game Boy Advance, N64, and PlayStation 1.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Responsive Design</h4>
                      <p className="text-sm text-muted-foreground">
                        Optimized for desktop, tablet, and mobile devices.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Save States</h4>
                      <p className="text-sm text-muted-foreground">Save your progress and resume games at any time.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Customizable Controls</h4>
                      <p className="text-sm text-muted-foreground">
                        Remap controls to your preference for the best gaming experience.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Fullscreen Mode</h4>
                      <p className="text-sm text-muted-foreground">Immerse yourself with fullscreen gaming support.</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Legal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                Legal & Ethics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                RetroPlay is committed to respecting intellectual property rights and promoting legal game preservation.
                We encourage users to only play games they legally own and support the original developers and
                publishers whenever possible.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This platform is designed for educational and preservation purposes. We believe in the importance of
                maintaining gaming history for future generations while respecting the rights of content creators.
              </p>
            </CardContent>
          </Card>

          {/* Community */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-6 h-6 text-primary" />
                Join Our Community
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                RetroPlay is more than just a gaming platform - it's a community of retro gaming enthusiasts. Connect
                with fellow gamers, share your favorite memories, and help us preserve gaming history.
              </p>
              <div className="text-sm text-muted-foreground">
                <p>Built with ❤️ for the retro gaming community</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export const metadata = {
  title: "About - RetroPlay",
  description:
    "Learn about RetroPlay's mission to preserve gaming history and make classic games accessible through modern web technology.",
}
