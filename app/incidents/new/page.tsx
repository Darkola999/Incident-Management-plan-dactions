"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, FileWarning, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { incidentService } from "@/lib/api"

export default function NewIncidentPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
    priority: "",
    status: "En cours",
    assignedTo: "",
    impact: "",
    actions: {
      notification: false,
      escalation: false,
      workaround: false,
      actionPlan: false,
    },
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (name, checked) => {
    setFormData((prev) => ({
      ...prev,
      actions: {
        ...prev.actions,
        [name]: checked,
      },
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Vérifier si les champs obligatoires sont remplis
      if (!formData.title || !formData.description || !formData.type || !formData.priority) {
        toast({
          title: "Erreur de validation",
          description: "Veuillez remplir tous les champs obligatoires",
          variant: "destructive",
        })
        setLoading(false)
        return
      }

      // Essayer d'envoyer les données à l'API
      try {
        await incidentService.create(formData)

        toast({
          title: "Incident créé",
          description: "L'incident a été créé avec succès",
        })

        // Rediriger vers la liste des incidents
        router.push("/incidents")
      } catch (error) {
        console.error("Erreur lors de la création de l'incident:", error)

        // En mode démo, simuler une création réussie
        toast({
          title: "Mode démo",
          description: "L'incident a été créé avec succès (simulation)",
        })

        // Rediriger vers la liste des incidents après un court délai
        setTimeout(() => {
          router.push("/incidents")
        }, 1500)
      }
    } catch (error) {
      console.error("Erreur lors de la création de l'incident:", error)
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la création de l'incident",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-secondary/30">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-2">
          <Link href="/incidents">
            <Button variant="outline" size="icon" className="h-8 w-8 bg-white">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Signaler un Incident</h1>
        </div>

        <Card className="max-w-3xl border-t-4 border-t-primary">
          <form onSubmit={handleSubmit}>
            <CardHeader className="bg-secondary/30">
              <CardTitle className="flex items-center gap-2">
                <FileWarning className="h-5 w-5 text-primary" />
                Nouvel Incident
              </CardTitle>
              <CardDescription>Remplissez le formulaire ci-dessous pour signaler un nouvel incident</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Titre de l&apos;incident *</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="Titre descriptif de l'incident"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="border-primary/20 focus-visible:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="incident-type">Type d&apos;incident *</Label>
                    <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)} required>
                      <SelectTrigger id="incident-type" className="border-primary/20 focus-visible:ring-primary">
                        <SelectValue placeholder="Sélectionner un type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Indisponibilité d'un e-service">
                          Indisponibilité d&apos;un e-service
                        </SelectItem>
                        <SelectItem value="Indisponibilité d'un service technique">
                          Indisponibilité d&apos;un service technique
                        </SelectItem>
                        <SelectItem value="Indisponibilité fonctionnelle">Indisponibilité fonctionnelle</SelectItem>
                        <SelectItem value="Retard de livraison de projet">Retard de livraison de projet</SelectItem>
                        <SelectItem value="Supervision non assurée">Supervision non assurée</SelectItem>
                        <SelectItem value="Non réalisation de la formation clients planifiée">
                          Non réalisation de la formation clients planifiée
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priorité *</Label>
                    <Select
                      value={formData.priority}
                      onValueChange={(value) => handleSelectChange("priority", value)}
                      required
                    >
                      <SelectTrigger id="priority" className="border-primary/20 focus-visible:ring-primary">
                        <SelectValue placeholder="Sélectionner une priorité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critique">Critique</SelectItem>
                        <SelectItem value="Haute">Haute</SelectItem>
                        <SelectItem value="Moyenne">Moyenne</SelectItem>
                        <SelectItem value="Basse">Basse</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="assignee">Assigné à</Label>
                    <Select
                      value={formData.assignedTo}
                      onValueChange={(value) => handleSelectChange("assignedTo", value)}
                    >
                      <SelectTrigger id="assignee" className="border-primary/20 focus-visible:ring-primary">
                        <SelectValue placeholder="Sélectionner un responsable" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Thomas D.">Thomas D.</SelectItem>
                        <SelectItem value="Sophie M.">Sophie M.</SelectItem>
                        <SelectItem value="Marc L.">Marc L.</SelectItem>
                        <SelectItem value="Julie R.">Julie R.</SelectItem>
                        <SelectItem value="Pierre D.">Pierre D.</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Décrivez l'incident en détail..."
                    className="min-h-[120px] border-primary/20 focus-visible:ring-primary"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="impact">Impact</Label>
                  <Textarea
                    id="impact"
                    name="impact"
                    placeholder="Décrivez l'impact de cet incident sur les utilisateurs ou les services..."
                    className="min-h-[80px] border-primary/20 focus-visible:ring-primary"
                    value={formData.impact}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Actions immédiates requises</Label>
                  <div className="space-y-2 rounded-md border border-primary/20 p-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="action-1"
                        checked={formData.actions.notification}
                        onCheckedChange={(checked) => handleCheckboxChange("notification", checked)}
                        className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <Label htmlFor="action-1" className="font-normal">
                        Notification aux utilisateurs
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="action-2"
                        checked={formData.actions.escalation}
                        onCheckedChange={(checked) => handleCheckboxChange("escalation", checked)}
                        className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <Label htmlFor="action-2" className="font-normal">
                        Escalade à l&apos;équipe technique
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="action-3"
                        checked={formData.actions.workaround}
                        onCheckedChange={(checked) => handleCheckboxChange("workaround", checked)}
                        className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <Label htmlFor="action-3" className="font-normal">
                        Mise en place d&apos;une solution de contournement
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="action-4"
                        checked={formData.actions.actionPlan}
                        onCheckedChange={(checked) => handleCheckboxChange("actionPlan", checked)}
                        className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <Label htmlFor="action-4" className="font-normal">
                        Création d&apos;un plan d&apos;action
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between bg-secondary/30">
              <Button variant="outline" type="button" onClick={() => router.push("/incidents")}>
                Annuler
              </Button>
              <Button type="submit" disabled={loading} className="bg-primary text-white hover:bg-primary/90">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  "Signaler l'incident"
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </main>
    </div>
  )
}
