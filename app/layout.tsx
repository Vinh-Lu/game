import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "RetroPlay - Classic Games in Your Browser",
  description: "Play classic console games directly in your browser. No downloads required. Powered by EmulatorJS.",
  generator: "v0.app",
  keywords: ["retro games", "emulator", "classic games", "browser games", "NES", "SNES", "GBA"],
  authors: [{ name: "RetroPlay" }],
  creator: "RetroPlay",
  openGraph: {
    title: "RetroPlay - Classic Games in Your Browser",
    description: "Play classic console games directly in your browser. No downloads required.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetroPlay - Classic Games in Your Browser",
    description: "Play classic console games directly in your browser. No downloads required.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Suspense fallback={<div>Loading...</div>}>
            <Navigation />
            {children}
          </Suspense>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
