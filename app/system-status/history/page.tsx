"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, ArrowLeft, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

export default function SystemStatusHistoryPage() {
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const fetchedRef = useRef(false)

  // Données simulées pour l'historique des incidents
  const [incidents, setIncidents] = useState([
    {
      id: "inc-1",
      title: "Ralentissement du service de rapports",
      status: "investigating",
      service: "Génération de rapports",
      date: new Date(Date.now() - 3600000).toISOString(), // 1 heure avant
      updates: [
        {
          id: "upd-1",
          content: "Nous enquêtons sur un ralentissement du service de génération de rapports.",
          date: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: "upd-2",
          content:
            "Nous avons identifié un problème avec le serveur de base de données. Nos équipes travaillent sur une résolution.",
          date: new Date(Date.now() - 1800000).toISOString(), // 30 minutes avant
        },
      ],
    },
    {
      id: "inc-2",
      title: "Interruption du système de notifications",
      status: "resolved",
      service: "Système de notifications",
      date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 jours avant
      resolved_at: new Date(Date.now() - 86400000 * 2 + 7200000).toISOString(), // 2 heures après le début
      updates: [
        {
          id: "upd-3",
          content: "Le système de notifications est actuellement indisponible. Nous enquêtons.",
          date: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: "upd-4",
          content: "Le problème a été identifié et une correction est en cours de déploiement.",
          date: new Date(Date.now() - 86400000 * 2 + 3600000).toISOString(),
        },
        {
          id: "upd-5",
          content: "Le service a été restauré et fonctionne normalement.",
          date: new Date(Date.now() - 86400000 * 2 + 7200000).toISOString(),
        },
      ],
    },
    {
      id: "inc-3",
      title: "Maintenance planifiée de la base de données",
      status: "resolved",
      service: "Base de données",
      date: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 jours avant
      resolved_at: new Date(Date.now() - 86400000 * 5 + 10800000).toISOString(), // 3 heures après le début
      updates: [
        {
          id: "upd-6",
          content:
            "Maintenance planifiée de la base de données en cours. Certaines fonctionnalités peuvent être ralenties.",
          date: new Date(Date.now() - 86400000 * 5).toISOString(),
        },
        {
          id: "upd-7",
          content: "La maintenance est terminée. Tous les services fonctionnent normalement.",
          date: new Date(Date.now() - 86400000 * 5 + 10800000).toISOString(),
        },
      ],
    },
    {
      id: "inc-4",
      title: "Problème d'authentification",
      status: "resolved",
      service: "Authentification",
      date: new Date(Date.now() - 86400000 * 10).toISOString(), // 10 jours avant
      resolved_at: new Date(Date.now() - 86400000 * 10 + 5400000).toISOString(), // 1.5 heures après le début
      updates: [
        {
          id: "upd-8",
          content: "Certains utilisateurs rencontrent des difficultés pour se connecter. Nous enquêtons.",
          date: new Date(Date.now() - 86400000 * 10).toISOString(),
        },
        {
          id: "upd-9",
          content: "Le problème a été identifié et une correction est en cours.",
          date: new Date(Date.now() - 86400000 * 10 + 1800000).toISOString(),
        },
        {
          id: "upd-10",
          content:
            "Le service d'authentification a été restauré. Tous les utilisateurs peuvent se connecter normalement.",
          date: new Date(Date.now() - 86400000 * 10 + 5400000).toISOString(),
        },
      ],
    },
    {
      id: "inc-5",
      title: "Indisponibilité du service de stockage de fichiers",
      status: "resolved",
      service: "Stockage de fichiers",
      date: new Date(Date.now() - 86400000 * 15).toISOString(), // 15 jours avant
      resolved_at: new Date(Date.now() - 86400000 * 15 + 14400000).toISOString(), // 4 heures après le début
      updates: [
        {
          id: "upd-11",
          content: "Le service de stockage de fichiers est actuellement indisponible. Nous enquêtons.",
          date: new Date(Date.now() - 86400000 * 15).toISOString(),
        },
        {
          id: "upd-12",
          content:
            "Nous avons identifié un problème matériel sur l'un de nos serveurs. Une équipe travaille sur le remplacement.",
          date: new Date(Date.now() - 86400000 * 15 + 3600000).toISOString(),
        },
        {
          id: "upd-13",
          content: "Le serveur a été remplacé et le service est en cours de restauration.",
          date: new Date(Date.now() - 86400000 * 15 + 10800000).toISOString(),
        },
        {
          id: "upd-14",
          content: "Le service de stockage de fichiers est à nouveau opérationnel.",
          date: new Date(Date.now() - 86400000 * 15 + 14400000).toISOString(),
        },
      ],
    },
  ])

  useEffect(() => {
    if (fetchedRef.current) return

    // Simuler le chargement des données
    const timer = setTimeout(() => {
      setLoading(false)
      fetchedRef.current = true
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const formatDateTime = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return format(date, "dd/MM/yyyy à HH:mm", { locale: fr })
    } catch (e) {
      return dateString
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return format(date, "dd/MM/yyyy", { locale: fr })
    } catch (e) {
      return dateString
    }
  }

  // Filtrer les incidents
  const filteredIncidents = incidents.filter((incident) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "resolved" && incident.status === "resolved") ||
      (filter === "ongoing" && incident.status !== "resolved")

    const matchesSearch =
      incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.service.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p>Chargement de l&apos;historique...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-2">
          <Link href="/system-status">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Historique des Incidents</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Historique complet</CardTitle>
            <CardDescription>Tous les incidents passés et en cours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1">
                <Input
                  placeholder="Rechercher un incident..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-3"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Filtrer par statut:</span>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Tous les incidents" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les incidents</SelectItem>
                    <SelectItem value="ongoing">En cours</SelectItem>
                    <SelectItem value="resolved">Résolus</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-6">
              {filteredIncidents.length === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center">
                  <AlertTriangle className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p>Aucun incident trouvé</p>
                </div>
              ) : (
                filteredIncidents.map((incident) => (
                  <div key={incident.id} className="rounded-lg border p-4">
                    <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                      <div className="flex items-center gap-2">
                        {incident.status === "resolved" ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-amber-500" />
                        )}
                        <div>
                          <h3 className="font-medium">{incident.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Service: {incident.service} • {formatDate(incident.date)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        className={
                          incident.status === "resolved"
                            ? "bg-success text-white"
                            : incident.status === "investigating"
                              ? "bg-amber-500 text-white"
                              : "bg-destructive text-white"
                        }
                      >
                        {incident.status === "resolved"
                          ? "Résolu"
                          : incident.status === "investigating"
                            ? "En cours d'investigation"
                            : "Panne majeure"}
                      </Badge>
                    </div>
                    <div className="mt-4 space-y-3">
                      {incident.updates.map((update) => (
                        <div key={update.id} className="rounded-md bg-secondary/50 p-3">
                          <p className="text-sm">{update.content}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(update.date)}</p>
                        </div>
                      ))}
                    </div>
                    {incident.status === "resolved" && incident.resolved_at && (
                      <div className="mt-3 flex items-center gap-2 text-sm text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span>Résolu le {formatDateTime(incident.resolved_at)}</span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
