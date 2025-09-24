"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import IncidentsListApi from "@/components/incidents-list-api"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function IncidentsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Incidents</h1>
            <p className="text-muted-foreground">Gérez tous les incidents signalés</p>
          </div>
          <Link href="/incidents/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouvel incident
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Liste des incidents</CardTitle>
            <CardDescription>Consultez et gérez tous les incidents signalés dans le système</CardDescription>
          </CardHeader>
          <CardContent>
            <IncidentsListApi />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
