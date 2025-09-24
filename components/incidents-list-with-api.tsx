"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Filter, Loader2 } from "lucide-react"
import { useIncidents } from "@/hooks/use-api"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function IncidentsListWithApi() {
  const { data: incidents, loading, error, refetch } = useIncidents()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [filteredIncidents, setFilteredIncidents] = useState([])

  useEffect(() => {
    if (incidents) {
      const filtered = incidents.filter((incident) => {
        const matchesSearch =
          incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          incident.incidentId.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = statusFilter === "all" || incident.status === statusFilter
        const matchesType = typeFilter === "all" || incident.type === typeFilter

        return matchesSearch && matchesStatus && matchesType
      })
      setFilteredIncidents(filtered)
    }
  }, [incidents, searchTerm, statusFilter, typeFilter])

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      return format(date, "dd/MM/yyyy", { locale: fr })
    } catch (e) {
      return dateString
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

  if (error) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <AlertTriangle className="h-8 w-8 text-red-500" />
        <p className="mt-2">Erreur lors du chargement des incidents</p>
        <Button onClick={() => refetch()} className="mt-4" variant="outline">
          Réessayer
        </Button>
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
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
              <TableRow>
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
                  <TableRow key={incident.incidentId}>
                    <TableCell className="font-medium">{incident.incidentId}</TableCell>
                    <TableCell>{incident.title}</TableCell>
                    <TableCell>{incident.type}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          incident.priority === "Critique"
                            ? "destructive"
                            : incident.priority === "Haute"
                              ? "default"
                              : incident.priority === "Moyenne"
                                ? "secondary"
                                : "outline"
                        }
                      >
                        {incident.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          incident.status === "En cours"
                            ? "default"
                            : incident.status === "Résolu"
                              ? "success"
                              : "secondary"
                        }
                      >
                        {incident.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{incident.assignedTo}</TableCell>
                    <TableCell>{formatDate(incident.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/incidents/${incident.incidentId}`}>
                          <Button variant="ghost" size="sm">
                            Voir
                          </Button>
                        </Link>
                        <Link href={`/incidents/${incident.incidentId}/edit`}>
                          <Button variant="ghost" size="sm">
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
