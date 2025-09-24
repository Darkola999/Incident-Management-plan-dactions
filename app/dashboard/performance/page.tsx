"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Database,
  Cpu,
  DollarSign,
  Target,
  BarChart3,
  Activity,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"

const monthlyIncidents = [
  { month: "Jan", incidents: 89, resolved: 85 },
  { month: "Fév", incidents: 124, resolved: 119 },
  { month: "Mar", incidents: 156, resolved: 152 },
  { month: "Avr", incidents: 143, resolved: 139 },
]

const responseTimeData = [
  { time: "00:00", api: 245, db: 120 },
  { time: "06:00", api: 280, db: 135 },
  { time: "12:00", api: 320, db: 180 },
  { time: "18:00", api: 290, db: 150 },
  { time: "24:00", api: 245, db: 120 },
]

const incidentTypes = [
  { name: "Réseau", value: 35, color: "#ef4444" },
  { name: "Serveur", value: 28, color: "#f97316" },
  { name: "Application", value: 22, color: "#eab308" },
  { name: "Base de données", value: 15, color: "#22c55e" },
]

const satisfactionData = [
  { month: "Jan", satisfaction: 72 },
  { month: "Fév", satisfaction: 78 },
  { month: "Mar", satisfaction: 85 },
  { month: "Avr", satisfaction: 91 },
]

export default function PerformanceDashboard() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord Performance</h1>
          <p className="text-muted-foreground">Système de Gestion des Incidents - Statistiques Avril 2025</p>
        </div>
        <Badge variant="outline" className="text-green-600 border-green-600">
          <Activity className="w-4 h-4 mr-1" />
          Système Opérationnel
        </Badge>
      </div>

      {/* Section 1: Résolution des Incidents */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-600" />
          Résolution des Incidents
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Temps Résolution Moyen</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">8.2h</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingDown className="w-3 h-3 mr-1 text-green-600" />
                -56% vs période précédente (18.5h)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux de Résolution</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">97.4%</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                +3.2% ce mois
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Incidents Critiques</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">2.25h</div>
              <p className="text-xs text-muted-foreground">Temps résolution moyen</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                +35% traités vs avant
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Graphique évolution mensuelle */}
        <Card>
          <CardHeader>
            <CardTitle>Évolution Mensuelle des Incidents</CardTitle>
            <CardDescription>Incidents créés vs résolus par mois</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyIncidents}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="incidents" fill="#ef4444" name="Incidents créés" />
                <Bar dataKey="resolved" fill="#22c55e" name="Incidents résolus" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Section 2: Performance Technique */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Cpu className="w-6 h-6 text-blue-600" />
          Performance Technique
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Requêtes API/Jour</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-xs text-muted-foreground">Taux d'erreur: 0.3%</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Optimisation BDD</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">60%</div>
              <p className="text-xs text-muted-foreground">Amélioration requêtes SELECT</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisation CPU</CardTitle>
              <Cpu className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">-45%</div>
              <p className="text-xs text-muted-foreground">Réduction consommation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Temps Réponse API</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">245ms</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingDown className="w-3 h-3 mr-1 text-green-600" />
                -71% (était 850ms)
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Graphique temps de réponse */}
          <Card>
            <CardHeader>
              <CardTitle>Temps de Réponse (24h)</CardTitle>
              <CardDescription>API et Base de données en millisecondes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="api" stroke="#3b82f6" name="API" strokeWidth={2} />
                  <Line type="monotone" dataKey="db" stroke="#10b981" name="Base de données" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Graphique répartition par type */}
          <Card>
            <CardHeader>
              <CardTitle>Répartition par Type d'Incident</CardTitle>
              <CardDescription>Distribution des incidents par catégorie</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={incidentTypes}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {incidentTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Section 3: Impact Business */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-green-600" />
          Impact Business & ROI
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ROI sur 12 mois</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">200%</div>
              <p className="text-xs text-muted-foreground">Retour sur investissement</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Coût par Incident</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">89€</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingDown className="w-3 h-3 mr-1 text-green-600" />
                -39% (était 145€)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Satisfaction Utilisateurs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">91%</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                +19 points (était 72%)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Économies Annuelles</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">€69,832</div>
              <p className="text-xs text-muted-foreground">Réduction coûts opérationnels</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Section 4: Tendances et Projections */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-purple-600" />
          Tendances et Conformité
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Évolution satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle>Évolution Satisfaction Utilisateurs</CardTitle>
              <CardDescription>Progression mensuelle du taux de satisfaction</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={satisfactionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[60, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="satisfaction" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* KPI et conformité */}
          <Card>
            <CardHeader>
              <CardTitle>Conformité ITIL et Projections</CardTitle>
              <CardDescription>Indicateurs clés et objectifs 6 mois</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Conformité ITIL</span>
                  <span>94%</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>MTTR (objectif &lt; 12h)</span>
                  <span>8.2h</span>
                </div>
                <Progress value={68} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Disponibilité Système</span>
                  <span>99.7%</span>
                </div>
                <Progress value={99.7} className="h-2" />
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Projections 6 mois:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Réduction 25% temps résolution</li>
                  <li>• Intégration IA classification</li>
                  <li>• Extension autres départements</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer avec résumé */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Résumé des Performances</h3>
            <p className="text-muted-foreground mb-4">
              Le système de gestion des incidents a démontré des améliorations significatives sur tous les indicateurs
              clés, avec un ROI de 200% et une satisfaction utilisateur de 91%.
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                ✓ Objectifs ITIL atteints
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                ✓ Performance optimisée
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                ✓ ROI positif
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
