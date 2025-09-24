"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Server,
  Database,
  Wifi,
  Shield,
  Zap,
  Globe,
  HardDrive,
  Monitor,
  Smartphone,
  CalendarIcon,
  AlertCircle,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  Settings,
  Wrench,
} from "lucide-react"

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  // Données des métriques de résolution
  const resolutionMetrics = [
    { name: "Temps moyen de résolution", value: "2h 15m", change: "-15%", trend: "down" },
    { name: "Taux de résolution premier contact", value: "68%", change: "+5%", trend: "up" },
    { name: "Incidents escaladés", value: "12%", change: "-3%", trend: "down" },
    { name: "Satisfaction client", value: "4.2/5", change: "+0.3", trend: "up" },
  ]

  // Données de performance système
  const systemPerformance = [
    { name: "Disponibilité globale", value: 99.8, status: "excellent" },
    { name: "Temps de réponse API", value: 85, status: "good" },
    { name: "Utilisation CPU", value: 45, status: "good" },
    { name: "Utilisation mémoire", value: 72, status: "warning" },
    { name: "Espace disque", value: 88, status: "warning" },
    { name: "Bande passante", value: 34, status: "excellent" },
  ]

  // Types d'incidents avec statistiques détaillées
  const incidentTypes = [
    {
      type: "Panne Serveur",
      icon: Server,
      count: 23,
      severity: "Critique",
      avgResolution: "45min",
      trend: "+12%",
      color: "bg-red-500",
    },
    {
      type: "Problème Base de Données",
      icon: Database,
      count: 18,
      severity: "Élevée",
      avgResolution: "1h 20min",
      trend: "-8%",
      color: "bg-orange-500",
    },
    {
      type: "Connectivité Réseau",
      icon: Wifi,
      count: 31,
      severity: "Moyenne",
      avgResolution: "25min",
      trend: "+5%",
      color: "bg-yellow-500",
    },
    {
      type: "Sécurité",
      icon: Shield,
      count: 7,
      severity: "Critique",
      avgResolution: "2h 10min",
      trend: "-15%",
      color: "bg-purple-500",
    },
    {
      type: "Performance Application",
      icon: Zap,
      count: 42,
      severity: "Moyenne",
      avgResolution: "35min",
      trend: "+18%",
      color: "bg-blue-500",
    },
    {
      type: "Service Web",
      icon: Globe,
      count: 15,
      severity: "Élevée",
      avgResolution: "55min",
      trend: "-3%",
      color: "bg-green-500",
    },
    {
      type: "Stockage",
      icon: HardDrive,
      count: 9,
      severity: "Moyenne",
      avgResolution: "1h 5min",
      trend: "+7%",
      color: "bg-indigo-500",
    },
    {
      type: "Interface Utilisateur",
      icon: Monitor,
      count: 26,
      severity: "Faible",
      avgResolution: "20min",
      trend: "-12%",
      color: "bg-teal-500",
    },
    {
      type: "Application Mobile",
      icon: Smartphone,
      count: 11,
      severity: "Moyenne",
      avgResolution: "40min",
      trend: "+25%",
      color: "bg-pink-500",
    },
    {
      type: "Intégration API",
      icon: Activity,
      count: 19,
      severity: "Élevée",
      avgResolution: "1h 15min",
      trend: "-5%",
      color: "bg-cyan-500",
    },
  ]

  // Plans d'action détaillés
  const actionPlans = [
    {
      id: "AP-001",
      title: "Migration Base de Données",
      status: "En cours",
      progress: 65,
      priority: "Élevée",
      assignee: "Équipe DevOps",
      dueDate: "2024-01-15",
      steps: [
        { name: "Analyse des dépendances", completed: true },
        { name: "Préparation environnement", completed: true },
        { name: "Migration des données", completed: false },
        { name: "Tests de validation", completed: false },
        { name: "Mise en production", completed: false },
      ],
    },
    {
      id: "AP-002",
      title: "Optimisation Performance API",
      status: "Planifié",
      progress: 25,
      priority: "Moyenne",
      assignee: "Équipe Backend",
      dueDate: "2024-01-20",
      steps: [
        { name: "Audit performance", completed: true },
        { name: "Identification goulots", completed: false },
        { name: "Optimisation requêtes", completed: false },
        { name: "Mise en cache", completed: false },
        { name: "Tests de charge", completed: false },
      ],
    },
    {
      id: "AP-003",
      title: "Renforcement Sécurité",
      status: "Terminé",
      progress: 100,
      priority: "Critique",
      assignee: "Équipe Sécurité",
      dueDate: "2024-01-10",
      steps: [
        { name: "Audit sécurité", completed: true },
        { name: "Mise à jour certificats", completed: true },
        { name: "Configuration firewall", completed: true },
        { name: "Tests pénétration", completed: true },
        { name: "Documentation", completed: true },
      ],
    },
    {
      id: "AP-004",
      title: "Mise à jour Infrastructure",
      status: "En cours",
      progress: 40,
      priority: "Élevée",
      assignee: "Équipe Infrastructure",
      dueDate: "2024-01-25",
      steps: [
        { name: "Planification maintenance", completed: true },
        { name: "Sauvegarde systèmes", completed: true },
        { name: "Mise à jour serveurs", completed: false },
        { name: "Tests fonctionnels", completed: false },
        { name: "Validation production", completed: false },
      ],
    },
    {
      id: "AP-005",
      title: "Amélioration Monitoring",
      status: "En cours",
      progress: 80,
      priority: "Moyenne",
      assignee: "Équipe Ops",
      dueDate: "2024-01-18",
      steps: [
        { name: "Installation outils", completed: true },
        { name: "Configuration alertes", completed: true },
        { name: "Création dashboards", completed: true },
        { name: "Formation équipes", completed: false },
        { name: "Documentation", completed: false },
      ],
    },
    {
      id: "AP-006",
      title: "Optimisation Réseau",
      status: "Planifié",
      progress: 10,
      priority: "Faible",
      assignee: "Équipe Réseau",
      dueDate: "2024-02-01",
      steps: [
        { name: "Analyse trafic", completed: true },
        { name: "Identification problèmes", completed: false },
        { name: "Reconfiguration routeurs", completed: false },
        { name: "Tests performance", completed: false },
        { name: "Validation changements", completed: false },
      ],
    },
  ]

  // Données de planification avec dates réelles
  const maintenancePlans = [
    {
      id: "MAINT-001",
      title: "Maintenance Serveurs Web",
      date: "2025-01-15",
      time: "02:00",
      duration: "4h",
      team: "Équipe Infrastructure",
      priority: "Élevée",
      impact: "Service web indisponible",
      systems: ["srv-web-01", "srv-web-02", "load-balancer"],
      prerequisites: ["Notification clients", "Sauvegarde complète"],
      rollback: "Restauration depuis sauvegarde",
      contact: "admin@company.com",
      type: "Maintenance",
    },
    {
      id: "MAINT-002",
      title: "Mise à jour Base de Données",
      date: "2025-01-18",
      time: "01:30",
      duration: "3h",
      team: "Équipe DBA",
      priority: "Critique",
      impact: "Applications indisponibles",
      systems: ["db-primary", "db-replica"],
      prerequisites: ["Dump base complète", "Tests en pré-prod"],
      rollback: "Restauration dump + switch replica",
      contact: "dba@company.com",
      type: "Migration",
    },
    {
      id: "MAINT-003",
      title: "Maintenance Réseau",
      date: "2025-01-20",
      time: "03:00",
      duration: "2h",
      team: "Équipe Réseau",
      priority: "Moyenne",
      impact: "Latence réseau possible",
      systems: ["switch-core", "routeur-principal"],
      prerequisites: ["Configuration backup", "Plan de routage alternatif"],
      rollback: "Restauration config précédente",
      contact: "network@company.com",
      type: "Maintenance",
    },
    {
      id: "MAINT-004",
      title: "Patch Sécurité Serveurs",
      date: "2025-01-22",
      time: "02:30",
      duration: "5h",
      team: "Équipe Sécurité",
      priority: "Critique",
      impact: "Redémarrage serveurs requis",
      systems: ["tous-serveurs-linux"],
      prerequisites: ["Tests patches en lab", "Validation équipes métier"],
      rollback: "Désinstallation patches",
      contact: "security@company.com",
      type: "Installation",
    },
    {
      id: "MAINT-005",
      title: "Optimisation Stockage",
      date: "2025-01-25",
      time: "01:00",
      duration: "6h",
      team: "Équipe Stockage",
      priority: "Moyenne",
      impact: "Performance I/O réduite",
      systems: ["san-storage", "backup-system"],
      prerequisites: ["Analyse utilisation", "Défragmentation planifiée"],
      rollback: "Restauration configuration LUN",
      contact: "storage@company.com",
      type: "Maintenance",
    },
    {
      id: "MAINT-006",
      title: "Mise à jour Monitoring",
      date: "2025-01-28",
      time: "04:00",
      duration: "3h",
      team: "Équipe Monitoring",
      priority: "Faible",
      impact: "Alertes temporairement désactivées",
      systems: ["monitoring-server", "grafana", "prometheus"],
      prerequisites: ["Export dashboards", "Sauvegarde config"],
      rollback: "Restauration version précédente",
      contact: "monitoring@company.com",
      type: "Maintenance",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-500"
      case "good":
        return "bg-green-400"
      case "warning":
        return "bg-yellow-500"
      case "critical":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critique":
        return "bg-red-100 text-red-800 border-red-200"
      case "Élevée":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Moyenne":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Faible":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Planifié":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Terminé":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getMaintenanceIcon = (type: string) => {
    switch (type) {
      case "Maintenance":
        return Settings
      case "Migration":
        return Database
      case "Installation":
        return Wrench
      default:
        return Settings
    }
  }

  const getSelectedDateInterventions = () => {
    if (!selectedDate) return []
    const dateStr = selectedDate.toISOString().split("T")[0]
    return maintenancePlans.filter((plan) => plan.date === dateStr)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Tableau de Bord - Gestion des Incidents</h1>
        <p className="text-muted-foreground">
          Vue d&apos;ensemble des incidents, performances système et planification
        </p>
      </div>

      <Tabs defaultValue="resolution" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="resolution" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Résolution
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="incidents" className="flex items-center gap-2">
            <PieChart className="h-4 w-4" />
            Types d&apos;Incidents
          </TabsTrigger>
          <TabsTrigger value="actions" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Plans d&apos;Action
          </TabsTrigger>
          <TabsTrigger value="planification" className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4" />
            Planification
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <LineChart className="h-4 w-4" />
            Analytiques
          </TabsTrigger>
        </TabsList>

        <TabsContent value="resolution" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {resolutionMetrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                  <TrendingUp className={`h-4 w-4 ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className={`text-xs ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {metric.change} par rapport au mois dernier
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Incidents par Statut</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span>Critiques</span>
                  </div>
                  <Badge variant="destructive">3</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span>En cours</span>
                  </div>
                  <Badge variant="secondary">12</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Résolus</span>
                  </div>
                  <Badge variant="outline">47</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Équipes les Plus Actives</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Équipe Infrastructure</span>
                  </div>
                  <span className="font-medium">18 incidents</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Équipe Développement</span>
                  </div>
                  <span className="font-medium">15 incidents</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Équipe Réseau</span>
                  </div>
                  <span className="font-medium">9 incidents</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {systemPerformance.map((item, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Progress value={item.value} className="flex-1" />
                    <span className="text-sm font-medium">{item.value}%</span>
                  </div>
                  <div className="mt-2">
                    <Badge className={`${getStatusColor(item.status)} text-white border-0`}>
                      {item.status === "excellent" && "Excellent"}
                      {item.status === "good" && "Bon"}
                      {item.status === "warning" && "Attention"}
                      {item.status === "critical" && "Critique"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {incidentTypes.map((incident, index) => {
              const IconComponent = incident.icon
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{incident.type}</CardTitle>
                    <IconComponent className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{incident.count}</div>
                    <div className="flex items-center justify-between mt-2">
                      <Badge className={getPriorityColor(incident.severity)}>{incident.severity}</Badge>
                      <span className="text-xs text-muted-foreground">Moy: {incident.avgResolution}</span>
                    </div>
                    <p className={`text-xs mt-1 ${incident.trend.startsWith("+") ? "text-red-600" : "text-green-600"}`}>
                      {incident.trend} ce mois
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="actions" className="space-y-4">
          <div className="grid gap-4">
            {actionPlans.map((plan, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{plan.title}</CardTitle>
                      <CardDescription>
                        ID: {plan.id} • Assigné à: {plan.assignee}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getPriorityColor(plan.priority)}>{plan.priority}</Badge>
                      <Badge className={getStatusBadgeColor(plan.status)}>{plan.status}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Progression</span>
                      <span className="text-sm font-medium">{plan.progress}%</span>
                    </div>
                    <Progress value={plan.progress} />

                    <div className="grid gap-2">
                      <div className="text-sm font-medium">Étapes:</div>
                      {plan.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-center space-x-2">
                          {step.completed ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <Clock className="h-4 w-4 text-muted-foreground" />
                          )}
                          <span className={`text-sm ${step.completed ? "line-through text-muted-foreground" : ""}`}>
                            {step.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Échéance:</span>
                      <span className="font-medium">{plan.dueDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="planification" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Calendrier de Maintenance</CardTitle>
                <CardDescription>Sélectionnez une date pour voir les interventions planifiées</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
                <div className="mt-4 space-y-2">
                  <div className="text-sm font-medium">Légende des priorités:</div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-red-100 text-red-800 border-red-200">Critique</Badge>
                    <Badge className="bg-orange-100 text-orange-800 border-orange-200">Élevée</Badge>
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Moyenne</Badge>
                    <Badge className="bg-green-100 text-green-800 border-green-200">Faible</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Interventions du {selectedDate?.toLocaleDateString("fr-FR")}</CardTitle>
                <CardDescription>{getSelectedDateInterventions().length} intervention(s) planifiée(s)</CardDescription>
              </CardHeader>
              <CardContent>
                {getSelectedDateInterventions().length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Aucune intervention planifiée pour cette date.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getSelectedDateInterventions().map((intervention, index) => {
                      const IconComponent = getMaintenanceIcon(intervention.type)
                      return (
                        <div key={index} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <IconComponent className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-medium">{intervention.title}</h4>
                                <p className="text-sm text-muted-foreground">{intervention.id}</p>
                              </div>
                            </div>
                            <Badge className={getPriorityColor(intervention.priority)}>{intervention.priority}</Badge>
                          </div>
                          <div className="grid gap-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              <span>
                                {intervention.time} - Durée: {intervention.duration}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-3 w-3 text-muted-foreground" />
                              <span>{intervention.team}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertCircle className="h-3 w-3 text-muted-foreground" />
                              <span>{intervention.impact}</span>
                            </div>
                          </div>
                          <div className="pt-2 border-t">
                            <div className="text-xs text-muted-foreground">
                              <strong>Systèmes affectés:</strong> {intervention.systems.join(", ")}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              <strong>Contact:</strong> {intervention.contact}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Statistiques de Planification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">6</div>
                  <div className="text-sm text-muted-foreground">Maintenances planifiées</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">2</div>
                  <div className="text-sm text-muted-foreground">Interventions critiques</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">23h</div>
                  <div className="text-sm text-muted-foreground">Durée totale</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">5</div>
                  <div className="text-sm text-muted-foreground">Équipes impliquées</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Planning Complet des Maintenances</CardTitle>
              <CardDescription>Toutes les maintenances et interventions planifiées</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenancePlans.map((plan, index) => {
                  const IconComponent = getMaintenanceIcon(plan.type)
                  return (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <IconComponent className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{plan.title}</h4>
                            <div className="text-sm text-muted-foreground">
                              {new Date(plan.date).toLocaleDateString("fr-FR")} • {plan.time} • {plan.duration}
                            </div>
                          </div>
                        </div>
                        <Badge className={getPriorityColor(plan.priority)}>{plan.priority}</Badge>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2 text-sm">
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="font-medium">Équipe assignée:</span>
                            <span>{plan.team}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium">Impact:</span>
                            <span>{plan.impact}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium">Contact:</span>
                            <span>{plan.contact}</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div>
                            <span className="font-medium">Systèmes affectés:</span>
                            <ul className="list-disc list-inside text-muted-foreground mt-1">
                              {plan.systems.map((system, idx) => (
                                <li key={idx}>{system}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t">
                        <div className="grid gap-2 md:grid-cols-2 text-sm">
                          <div>
                            <span className="font-medium">Prérequis:</span>
                            <ul className="list-disc list-inside text-muted-foreground mt-1">
                              {plan.prerequisites.map((req, idx) => (
                                <li key={idx}>{req}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="font-medium">Plan de rollback:</span>
                            <p className="text-muted-foreground mt-1">{plan.rollback}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Tendances Mensuelles</CardTitle>
                <CardDescription>Évolution des incidents sur les 6 derniers mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Août 2024</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                      </div>
                      <span className="text-sm">45</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Septembre 2024</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "60%" }}></div>
                      </div>
                      <span className="text-sm">36</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Octobre 2024</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                      </div>
                      <span className="text-sm">51</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Novembre 2024</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "70%" }}></div>
                      </div>
                      <span className="text-sm">42</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Décembre 2024</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "55%" }}></div>
                      </div>
                      <span className="text-sm">33</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Janvier 2025</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "100%" }}></div>
                      </div>
                      <span className="text-sm">62</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métriques de Performance</CardTitle>
                <CardDescription>Indicateurs clés de performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">MTTR (Temps moyen de résolution)</span>
                      <span className="text-sm text-green-600">-12%</span>
                    </div>
                    <Progress value={75} />
                    <div className="text-xs text-muted-foreground mt-1">2h 15min (objectif: 2h)</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">MTBF (Temps moyen entre pannes)</span>
                      <span className="text-sm text-green-600">+8%</span>
                    </div>
                    <Progress value={85} />
                    <div className="text-xs text-muted-foreground mt-1">168h (objectif: 150h)</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Taux de disponibilité</span>
                      <span className="text-sm text-green-600">+0.2%</span>
                    </div>
                    <Progress value={99} />
                    <div className="text-xs text-muted-foreground mt-1">99.8% (objectif: 99.5%)</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Satisfaction utilisateur</span>
                      <span className="text-sm text-green-600">+5%</span>
                    </div>
                    <Progress value={84} />
                    <div className="text-xs text-muted-foreground mt-1">4.2/5 (objectif: 4.0/5)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Analyse des Coûts</CardTitle>
              <CardDescription>Impact financier des incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">€15,420</div>
                  <div className="text-sm text-muted-foreground">Coût total des incidents</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">€248</div>
                  <div className="text-sm text-muted-foreground">Coût moyen par incident</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">€3,200</div>
                  <div className="text-sm text-muted-foreground">Économies préventives</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
