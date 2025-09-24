"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, Loader2, RefreshCw, Bell } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { ServiceStatusList } from "@/components/service-status-list"
import { HistoricalUptime } from "@/components/historical-uptime"
import { ApiResponseTime } from "@/components/api-response-time"
import { useToast } from "@/components/ui/use-toast"

export default function SystemStatusPage() {
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)
  const fetchedRef = useRef(false)
  const { toast } = useToast()

  // Données simulées pour l'état du système
  const [systemStatus, setSystemStatus] = useState({
    overall: "operational", // operational, degraded, major_outage
    services: [
      { id: "api", name: "API REST", status: "operational", uptime: 99.98 },
      { id: "db", name: "Base de données", status: "operational", uptime: 99.95 },
      { id: "auth", name: "Authentification", status: "operational", uptime: 100 },
      { id: "notifications", name: "Système de notifications", status: "degraded", uptime: 98.5 },
      { id: "file_storage", name: "Stockage de fichiers", status: "operational", uptime: 99.99 },
      { id: "search", name: "Moteur de recherche", status: "operational", uptime: 99.9 },
      { id: "reporting", name: "Génération de rapports", status: "major_outage", uptime: 85.2 },
      { id: "email", name: "Service d'emails", status: "operational", uptime: 99.7 },
    ],
    incidents: [
      {
        id: "inc-1",
        title: "Ralentissement du service de rapports",
        status: "investigating",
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
    ],
  })

  useEffect(() => {
    if (fetchedRef.current) return

    // Simuler le chargement des données
    const timer = setTimeout(() => {
      setLoading(false)
      fetchedRef.current = true
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const refreshStatus = () => {
    setIsRefreshing(true)

    // Simuler une mise à jour des données
    setTimeout(() => {
      // Mettre à jour aléatoirement l'état d'un service pour la démonstration
      const updatedServices = [...systemStatus.services]
      const randomIndex = Math.floor(Math.random() * updatedServices.length)
      const statuses = ["operational", "degraded", "major_outage"]
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]

      updatedServices[randomIndex] = {
        ...updatedServices[randomIndex],
        status: randomStatus,
        uptime: randomStatus === "operational" ? 99.9 : randomStatus === "degraded" ? 98.5 : 85.0,
      }

      // Calculer l'état global en fonction des services
      let overallStatus = "operational"
      if (updatedServices.some((s) => s.status === "major_outage")) {
        overallStatus = "major_outage"
      } else if (updatedServices.some((s) => s.status === "degraded")) {
        overallStatus = "degraded"
      }

      setSystemStatus({
        ...systemStatus,
        overall: overallStatus,
        services: updatedServices,
      })

      setLastUpdated(new Date())
      setIsRefreshing(false)

      toast({
        title: "Statut mis à jour",
        description: `Dernière mise à jour: ${format(new Date(), "HH:mm:ss", { locale: fr })}`,
      })
    }, 1500)
  }

  const getOverallStatusBadge = () => {
    switch (systemStatus.overall) {
      case "operational":
        return <Badge className="bg-success text-white">Tous les systèmes opérationnels</Badge>
      case "degraded":
        return <Badge className="bg-amber-500 text-white">Performance dégradée</Badge>
      case "major_outage":
        return <Badge className="bg-destructive text-white">Panne majeure</Badge>
      default:
        return <Badge>Statut inconnu</Badge>
    }
  }

  const formatDateTime = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return format(date, "dd/MM/yyyy à HH:mm", { locale: fr })
    } catch (e) {
      return dateString
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p>Chargement du statut système...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Statut du Système</h1>
            <p className="text-muted-foreground">
              Dernière mise à jour: {format(lastUpdated, "dd/MM/yyyy à HH:mm:ss", { locale: fr })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={refreshStatus} disabled={isRefreshing} variant="outline">
              {isRefreshing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Actualisation...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Actualiser
                </>
              )}
            </Button>
            <Button variant="outline">
              <Bell className="mr-2 h-4 w-4" />
              S&apos;abonner aux alertes
            </Button>
          </div>
        </div>

        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle>État actuel du système</CardTitle>
              {getOverallStatusBadge()}
            </div>
            <CardDescription>Vue d&apos;ensemble de tous les services et API</CardDescription>
          </CardHeader>
          <CardContent>
            <ServiceStatusList services={systemStatus.services} />
          </CardContent>
        </Card>

        <Tabs defaultValue="uptime">
          <TabsList className="grid w-full grid-cols-2 bg-secondary">
            <TabsTrigger value="uptime">Disponibilité</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>
          <TabsContent value="uptime" className="border-none p-0 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Historique de disponibilité</CardTitle>
                <CardDescription>Taux de disponibilité des 30 derniers jours</CardDescription>
              </CardHeader>
              <CardContent>
                <HistoricalUptime services={systemStatus.services} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="performance" className="border-none p-0 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Temps de réponse API</CardTitle>
                <CardDescription>Temps de réponse moyen des 24 dernières heures</CardDescription>
              </CardHeader>
              <CardContent>
                <ApiResponseTime />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Incidents récents</CardTitle>
            <CardDescription>Historique des incidents des 7 derniers jours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {systemStatus.incidents.length === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center">
                  <CheckCircle className="mx-auto mb-2 h-8 w-8 text-success" />
                  <p>Aucun incident récent</p>
                </div>
              ) : (
                systemStatus.incidents.map((incident) => (
                  <div key={incident.id} className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {incident.status === "resolved" ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-amber-500" />
                        )}
                        <h3 className="font-medium">{incident.title}</h3>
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
          <CardFooter>
            <Link href="/system-status/history">
              <Button variant="outline">Voir l&apos;historique complet</Button>
            </Link>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
