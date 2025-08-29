import type React from "react"
import type { Metadata } from "next"

import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Frites-Îles - Frites Locales et Naturelles des Comores",
  description:
    "Découvrez nos frites locales et naturelles des Comores. Produits bio pour particuliers et professionnels.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="">
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
