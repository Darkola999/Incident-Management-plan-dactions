"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { FileWarning, Home, ListChecks, Settings, Users, Activity, Calendar } from "lucide-react"

export function MainNav() {
  const pathname = usePathname()

  return (
    <div className="border-b bg-background">
      <div className="flex h-16 items-center px-4">
        <nav className="flex items-center space-x-4 lg:space-x-6">
          <Link href="/" className="flex items-center text-lg font-medium transition-colors hover:text-primary">
            <FileWarning className="mr-2 h-5 w-5 text-primary" />
            <span className="text-foreground">Gestion des Incidents</span>
          </Link>
          <Link
            href="/"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/" ? "text-primary" : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <Home className="mr-1 h-4 w-4" />
              <span>Tableau de Bord</span>
            </div>
          </Link>
          <Link
            href="/incidents"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/incidents" || pathname.startsWith("/incidents/")
                ? "text-primary"
                : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <FileWarning className="mr-1 h-4 w-4" />
              <span>Incidents</span>
            </div>
          </Link>
          <Link
            href="/action-plans"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/action-plans" || pathname.startsWith("/action-plans/")
                ? "text-primary"
                : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <ListChecks className="mr-1 h-4 w-4" />
              <span>Plans d&apos;Action</span>
            </div>
          </Link>
          <Link
            href="/planification"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/planification" ? "text-primary" : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <Calendar className="mr-1 h-4 w-4" />
              <span>Planification</span>
            </div>
          </Link>
          <Link
            href="/teams"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/teams" ? "text-primary" : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <Users className="mr-1 h-4 w-4" />
              <span>Équipes</span>
            </div>
          </Link>
          <Link
            href="/system-status"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/system-status" ? "text-primary" : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <Activity className="mr-1 h-4 w-4" />
              <span>Statut Système</span>
            </div>
          </Link>
          <Link
            href="/settings"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/settings" ? "text-primary" : "text-muted-foreground",
            )}
          >
            <div className="flex items-center">
              <Settings className="mr-1 h-4 w-4" />
              <span>Paramètres</span>
            </div>
          </Link>
        </nav>
      </div>
    </div>
  )
}
