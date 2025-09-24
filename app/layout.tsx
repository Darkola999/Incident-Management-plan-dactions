import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { MainNav } from "@/components/main-nav"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gestion des Incidents - Dashboard",
  description: "Système de gestion des incidents et de planification des maintenances",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <MainNav />
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}
