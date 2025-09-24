"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Filter, Loader2 } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { mockData, fetchWithFallback, incidentService } from "@/lib/api"

export default function IncidentsListApi() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [usingMockData, setUsingMockData] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    // Vérifier si les données ont déjà été chargées
    if (fetchedRef.current) return

    const fetchIncidents = async () => {
      try {
        setLoading(true)

        // Utiliser fetchWithFallback pour récupérer les incidents
        const { data, usingMockData: isMockData } = await fetchWithFallback(
          () => incidentService.getAll(),
          mockData.incidents,
        )

        setIncidents(data)
        setUsingMockData(isMockData)
        setError(null)
      } catch (err) {
        console.error("Erreur lors du chargement des incidents:", err)

        // En cas d'erreur, utiliser les données de secours
        setIncidents(mockData.incidents)
        setUsingMockData(true)

        // Définir un message d'erreur uniquement si nous n'avons pas pu utiliser les données de secours
        if (!mockData.incidents || mockData.incidents.length === 0) {
          setError("Impossible de charger la liste des incidents")
        }
      } finally {
        setLoading(false)
        fetchedRef.current = true
      }
    }

    fetchIncidents()
  }, [])

  // Filtrer les incidents en fonction des critères
  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.incidentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter
    const matchesType = typeFilter === "all" || incident.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      return format(date, "dd/MM/yyyy", { locale: fr })
    } catch (e) {
      return dateString
    }
  }

  const getStatusClass = (status) => {
    switch (status) {
      case "En cours":
        return "status-en-cours"
      case "Résolu":
        return "status-resolu"
      case "En attente":
        return "status-en-attente"
      case "Critique":
        return "status-critique"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "Critique":
        return "priority-critique"
      case "Haute":
        return "priority-haute"
      case "Moyenne":
        return "priority-moyenne"
      case "Basse":
        return "priority-basse"
      default:
        return "bg-gray-500 text-white"
    }
  }

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Chargement des incidents...</span>
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        {usingMockData && (
          <div className="mb-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">
            <p className="flex items-center">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Mode démo : Utilisation de données fictives (API non disponible)
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un incident..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="En cours">En cours</SelectItem>
                  <SelectItem value="Résolu">Résolu</SelectItem>
                  <SelectItem value="En attente">En attente</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue placeholder="Type d'incident" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les types</SelectItem>
                  <SelectItem value="Indisponibilité d'un e-service">Indisponibilité d'un e-service</SelectItem>
                  <SelectItem value="Indisponibilité d'un service technique">
                    Indisponibilité d'un service technique
                  </SelectItem>
                  <SelectItem value="Indisponibilité fonctionnelle">Indisponibilité fonctionnelle</SelectItem>
                  <SelectItem value="Retard de livraison de projet">Retard de livraison de projet</SelectItem>
                  <SelectItem value="Supervision non assurée">Supervision non assurée</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline">Exporter</Button>
          </div>
        </div>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary">
                <TableHead>ID</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Assigné à</TableHead>
                <TableHead>Date de création</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIncidents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center">
                    <div className="flex flex-col items-center justify-center py-6">
                      <AlertTriangle className="mb-2 h-10 w-10 text-muted-foreground" />
                      <p>Aucun incident trouvé</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredIncidents.map((incident) => (
                  <TableRow key={incident.incidentId} className="hover:bg-secondary/50">
                    <TableCell className="font-medium">{incident.incidentId}</TableCell>
                    <TableCell>{incident.title}</TableCell>
                    <TableCell>{incident.type}</TableCell>
                    <TableCell>
                      <Badge className={getPriorityClass(incident.priority)}>{incident.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusClass(incident.status)}>{incident.status}</Badge>
                    </TableCell>
                    <TableCell>{incident.assignedTo}</TableCell>
                    <TableCell>{formatDate(incident.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/incidents/${incident.incidentId}`}>
                          <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                            Voir
                          </Button>
                        </Link>
                        <Link href={`/incidents/${incident.incidentId}/edit`}>
                          <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                            Éditer
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
