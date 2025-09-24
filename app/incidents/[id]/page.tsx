"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, FileWarning, Loader2, MessageSquare, Plus } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { useToast } from "@/components/ui/use-toast"

export default function IncidentDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const incidentId = params.id as string
  const [comment, setComment] = useState("")
  const [incident, setIncident] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    // Éviter les rechargements inutiles
    if (fetchedRef.current) return

    const fetchIncident = async () => {
      try {
        setLoading(true)
        // Mock data for demo
        setTimeout(() => {
          setIncident({
            id: incidentId,
            title: "Indisponibilité du service de paiement",
            type: "Indisponibilité d'un e-service",
            status: "En cours",
            priority: "Haute",
            createdAt: "2023-04-18T10:23:00",
            updatedAt: "2023-04-19T14:45:00",
            description:
              "Le service de paiement est indisponible depuis ce matin. Les utilisateurs ne peuvent pas effectuer de transactions.",
            impact: "Impact critique sur les opérations commerciales. Environ 500 utilisateurs sont affectés.",
            assignedTo: "Thomas D.",
            reporter: "Julie R.",
            comments: [],
            timeline: [],
            relatedActionPlans: [],
          })
          setError(null)
          setLoading(false)
          fetchedRef.current = true
        }, 500)

        // Dans une vraie application :
        // const response = await api.get(`/incidents/${incidentId}`)
        // setIncident(response.data.data)
      } catch (err) {
        console.error("Erreur lors du chargement de l'incident:", err)
        setError("Impossible de charger les détails de l'incident")
        setLoading(false)
      }
    }

    if (incidentId) {
      fetchIncident()
    }
  }, [incidentId])

  const handleAddComment = async () => {
    if (comment.trim() === "") return

    try {
      setSubmitting(true)
      // Simuler une réussite après un court délai
      setTimeout(() => {
        toast({
          title: "Commentaire ajouté",
          description: "Votre commentaire a été ajouté avec succès",
        })
        setComment("")
        setSubmitting(false)
      }, 500)
    } catch (err) {
      console.error("Erreur lors de l'ajout du commentaire:", err)
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le commentaire",
        variant: "destructive",
      })
      setSubmitting(false)
    }
  }

  const handleResolveIncident = async () => {
    try {
      setSubmitting(true)
      // Simuler une réussite après un court délai
      setTimeout(() => {
        setIncident((prev) => ({
          ...prev,
          status: "Résolu",
        }))
        toast({
          title: "Incident résolu",
          description: "L'incident a été marqué comme résolu",
        })
        setSubmitting(false)
      }, 500)
    } catch (err) {
      console.error("Erreur lors de la résolution de l'incident:", err)
      toast({
        title: "Erreur",
        description: "Impossible de résoudre l'incident",
        variant: "destructive",
      })
      setSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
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
          <p>Chargement des détails de l'incident...</p>
        </div>
      </div>
    )
  }

  if (error || !incident) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <FileWarning className="h-16 w-16 text-red-500" />
        <h2 className="text-xl font-bold">Erreur de chargement</h2>
        <p>{error || "Incident non trouvé"}</p>
        <Button onClick={() => router.push("/incidents")}>Retour à la liste des incidents</Button>
      </div>
    )
  }

  // Utiliser les données réelles de l'incident
  const incidentData = incident

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "status-en-cours"
      case "Résolu":
        return "status-resolu"
      case "En attente":
        return "status-en-attente"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-2">
          <Link href="/incidents">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Détails de l&apos;Incident</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    <FileWarning className="h-5 w-5 text-red-500" />
                    <span>{incidentData.title}</span>
                  </CardTitle>
                  <CardDescription>
                    {incidentData.id} • Créé le {formatDate(incidentData.createdAt)}
                  </CardDescription>
                </div>
                <Badge className={getStatusColor(incidentData.status)}>{incidentData.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="details" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="details">Détails</TabsTrigger>
                  <TabsTrigger value="comments">Commentaires</TabsTrigger>
                  <TabsTrigger value="timeline">Chronologie</TabsTrigger>
                  <TabsTrigger value="action-plans">Plans d&apos;Action</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Description</h3>
                    <p className="text-sm text-muted-foreground">{incidentData.description}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Impact</h3>
                    <p className="text-sm text-muted-foreground">{incidentData.impact}</p>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-medium">Type d&apos;incident</h3>
                      <p className="text-sm text-muted-foreground">{incidentData.type}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium">Priorité</h3>
                      <p className="text-sm text-muted-foreground">{incidentData.priority}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium">Créé par</h3>
                      <div className="flex items-center gap-2 pt-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Reporter" />
                          <AvatarFallback>JR</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{incidentData.reporter}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium">Assigné à</h3>
                      <div className="flex items-center gap-2 pt-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Assignee" />
                          <AvatarFallback>TD</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{incidentData.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="comments" className="space-y-4">
                  <div className="space-y-4">
                    {incidentData.comments && incidentData.comments.length > 0 ? (
                      incidentData.comments.map((comment: any) => (
                        <div key={comment.id} className="rounded-lg border p-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/placeholder.svg?height=32&width=32" alt={comment.author} />
                              <AvatarFallback>{comment.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium">{comment.author}</p>
                              <p className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</p>
                            </div>
                          </div>
                          <p className="mt-2 text-sm">{comment.content}</p>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <p className="text-sm text-muted-foreground">Aucun commentaire pour cet incident</p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Textarea
                        placeholder="Ajouter un commentaire..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="min-h-[100px]"
                        id="comment-area"
                      />
                      <Button onClick={handleAddComment} disabled={submitting || comment.trim() === ""}>
                        {submitting ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <MessageSquare className="mr-2 h-4 w-4" />
                        )}
                        Commenter
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="timeline" className="space-y-4">
                  <div className="space-y-4">
                    {incidentData.timeline && incidentData.timeline.length > 0 ? (
                      incidentData.timeline.map((event: any) => (
                        <div key={event.id} className="flex items-start gap-2">
                          <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                          <div>
                            <p className="text-sm">{event.action}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(event.createdAt)} par {event.user}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <p className="text-sm text-muted-foreground">Aucun événement dans la chronologie</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="action-plans" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Plans d&apos;action associés</h3>
                    <Link href={`/action-plans/new?incidentId=${incidentId}`}>
                      <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Nouveau Plan
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {incidentData.relatedActionPlans && incidentData.relatedActionPlans.length > 0 ? (
                      incidentData.relatedActionPlans.map((plan: any) => (
                        <Link key={plan.id} href={`/action-plans/${plan.id}`}>
                          <div className="rounded-lg border p-4 hover:bg-muted/50">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium">{plan.title}</p>
                                <p className="text-sm text-muted-foreground">{plan.id}</p>
                              </div>
                              <Badge>{plan.status}</Badge>
                            </div>
                            <div className="mt-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Progression</span>
                                <span>{plan.progress}%</span>
                              </div>
                              <div className="mt-1 h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-primary" style={{ width: `${plan.progress}%` }} />
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <p className="text-sm text-muted-foreground">Aucun plan d&apos;action associé à cet incident</p>
                        <Link href={`/action-plans/new?incidentId=${incidentId}`}>
                          <Button className="mt-4" size="sm">
                            <Plus className="mr-2 h-4 w-4" />
                            Créer un plan d&apos;action
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Link href={`/incidents/${incidentId}/edit`}>
                <Button variant="outline">Modifier</Button>
              </Link>
              {incidentData.status !== "Résolu" && (
                <Button variant="default" onClick={handleResolveIncident} disabled={submitting}>
                  {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Résoudre l'incident"}
                </Button>
              )}
            </CardFooter>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader className="bg-secondary/50">
                <CardTitle>Actions Rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => document.getElementById("comment-area")?.focus()}
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Ajouter un commentaire
                </Button>
                <Link href={`/action-plans/new?incidentId=${incidentId}`}>
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Créer un plan d&apos;action
                  </Button>
                </Link>
                <Button className="w-full justify-start" variant="outline">
                  Changer le statut
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Réassigner
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="bg-secondary/50">
                <CardTitle>Activité Récente</CardTitle>
              </CardHeader>
              <CardContent>
                {incidentData.timeline && incidentData.timeline.length > 0 ? (
                  <div className="space-y-4">
                    {incidentData.timeline.slice(0, 3).map((event: any) => (
                      <div key={event.id} className="flex items-start gap-2">
                        <Avatar className="mt-1 h-6 w-6">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" alt={event.user} />
                          <AvatarFallback>{event.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{event.user}</span> {event.action}
                          </p>
                          <p className="text-xs text-muted-foreground">{formatDate(event.createdAt)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Aucune activité récente</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
