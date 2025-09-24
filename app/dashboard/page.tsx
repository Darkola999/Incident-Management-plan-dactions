import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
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
  Activity,
} from "lucide-react"

const incidentData = [
  { month: "Jan", incidents: 89, resolved: 85 },
  { month: "Fév", incidents: 76, resolved: 74 },
  { month: "Mar", incidents: 92, resolved: 89 },
  { month: "Avr", incidents: 68, resolved: 66 },
  { month: "Mai", incidents: 54, resolved: 53 },
]

const responseTimeData = [
  { time: "00:00", api: 245, db: 120 },
  { time: "06:00", api: 280, db: 135 },
  { time: "12:00", api: 320, db: 180 },
  { time: "18:00", api: 290, db: 150 },
  { time: "24:00", api: 250, db: 125 },
]

const priorityData = [
  { name: "Critique", value: 15, color: "#ef4444" },
  { name: "Élevée", value: 35, color: "#f97316" },
  { name: "Moyenne", value: 40, color: "#eab308" },
  { name: "Faible", value: 10, color: "#22c55e" },
]

const satisfactionData = [
  { month: "Jan", satisfaction: 72 },
  { month: "Fév", satisfaction: 78 },
  { month: "Mar", satisfaction: 85 },
  { month: "Avr", satisfaction: 89 },
  { month: "Mai", satisfaction: 94 },
]

const teamData = [
  { team: "Support L1", incidents: 145, avgTime: "4.2h", satisfaction: 92 },
  { team: "Support L2", incidents: 89, avgTime: "8.5h", satisfaction: 88 },
  { team: "Infrastructure", incidents: 67, avgTime: "12.3h", satisfaction: 85 },
  { team: "Sécurité", incidents: 34, avgTime: "6.8h", satisfaction: 95 },
]

export default function Dashboard() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tableau de Bord - Gestion des Incidents</h1>
          <p className="text-muted-foreground">Statistiques de performance du système</p>
        </div>
        <Badge variant="outline" className="text-sm">
          Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
        </Badge>
      </div>

      <Tabs defaultValue="resolution" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="resolution">Résolution</TabsTrigger>
          <TabsTrigger value="technique">Technique</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="equipes">Équipes</TabsTrigger>
          <TabsTrigger value="tendances">Tendances</TabsTrigger>
        </TabsList>

        <TabsContent value="resolution" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temps de Résolution Moyen</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.2h</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -56% vs période précédente
                </div>
                <p className="text-xs text-muted-foreground mt-1">Objectif: &lt; 12h</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taux de Résolution</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">97.4%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2.8% vs période précédente
                </div>
                <Progress value={97.4} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Incidents Critiques</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.25h</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  Temps de résolution moyen
                </div>
                <p className="text-xs text-muted-foreground mt-1">15 incidents ce mois</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">MTTR</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.2h</div>
                <div className="flex items-center text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Conforme ITIL
                </div>
                <p className="text-xs text-muted-foreground mt-1">Objectif: &lt; 12h</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Évolution des Incidents</CardTitle>
                <CardDescription>Incidents créés vs résolus par mois</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={incidentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="incidents" fill="#3b82f6" name="Créés" />
                    <Bar dataKey="resolved" fill="#10b981" name="Résolus" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Répartition par Priorité</CardTitle>
                <CardDescription>Distribution des incidents par niveau de priorité</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={priorityData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {priorityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="technique" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Requêtes API/Jour</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,847</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% vs semaine précédente
                </div>
                <p className="text-xs text-muted-foreground mt-1">Taux d'erreur: 0.3%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temps de Réponse API</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">245ms</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -71% vs avant optimisation
                </div>
                <p className="text-xs text-muted-foreground mt-1">Objectif: &lt; 300ms</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Optimisation BDD</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">60%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Amélioration requêtes SELECT
                </div>
                <Progress value={60} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Utilisation CPU</CardTitle>
                <Cpu className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  Réduction vs période précédente
                </div>
                <Progress value={45} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Temps de Réponse</CardTitle>
                <CardDescription>Performance API et base de données</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="api" stroke="#3b82f6" name="API (ms)" />
                    <Line type="monotone" dataKey="db" stroke="#10b981" name="BDD (ms)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Disponibilité Système</CardTitle>
                <CardDescription>Uptime et performance globale</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Disponibilité</span>
                    <span className="font-medium">99.7%</span>
                  </div>
                  <Progress value={99.7} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Performance</span>
                    <span className="font-medium">94.2%</span>
                  </div>
                  <Progress value={94.2} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Fiabilité</span>
                    <span className="font-medium">98.5%</span>
                  </div>
                  <Progress value={98.5} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="business" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ROI</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">200%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Sur 12 mois
                </div>
                <p className="text-xs text-muted-foreground mt-1">Investissement récupéré</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Coût par Incident</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89€</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -39% vs avant (145€)
                </div>
                <p className="text-xs text-muted-foreground mt-1">Économie significative</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Économies Annuelles</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">€69,832</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Projection basée sur les données
                </div>
                <p className="text-xs text-muted-foreground mt-1">Réduction des coûts</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfaction Client</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +22 points vs avant
                </div>
                <Progress value={94} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Évolution de la Satisfaction</CardTitle>
              <CardDescription>Satisfaction utilisateurs au fil du temps</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={satisfactionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="satisfaction" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="equipes" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance des Équipes</CardTitle>
                <CardDescription>Métriques par équipe de support</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamData.map((team, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <h4 className="font-medium">{team.team}</h4>
                        <p className="text-sm text-muted-foreground">{team.incidents} incidents traités</p>
                      </div>
                      <div className="text-right space-y-1">
                        <div className="text-sm font-medium">Temps moyen: {team.avgTime}</div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">Satisfaction:</span>
                          <Badge variant={team.satisfaction >= 90 ? "default" : "secondary"}>
                            {team.satisfaction}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tendances" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Projections 6 Mois</CardTitle>
                <CardDescription>Tendances et prévisions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Réduction temps de résolution</span>
                    <span className="font-medium text-green-600">-25%</span>
                  </div>
                  <Progress value={75} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Augmentation satisfaction</span>
                    <span className="font-medium text-green-600">+8%</span>
                  </div>
                  <Progress value={85} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Économies supplémentaires</span>
                    <span className="font-medium text-green-600">€25,000</span>
                  </div>
                  <Progress value={60} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conformité ITIL</CardTitle>
                <CardDescription>Respect des standards ITIL</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Gestion des incidents</span>
                    <span className="font-medium">98%</span>
                  </div>
                  <Progress value={98} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Gestion des problèmes</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <Progress value={92} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Gestion des changements</span>
                    <span className="font-medium">89%</span>
                  </div>
                  <Progress value={89} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Score global ITIL</span>
                    <Badge variant="default" className="ml-2">
                      94%
                    </Badge>
                  </div>
                  <Progress value={94} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
