"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ListChecks } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function NewActionPlanPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simuler l'envoi du formulaire
    setTimeout(() => {
      setLoading(false)
      router.push("/action-plans")
    }, 1500)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-2">
          <Link href="/action-plans">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Nouveau Plan d&apos;Action</h1>
        </div>

        <Card className="max-w-3xl">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-blue-500" />
                Créer un Plan d&apos;Action
              </CardTitle>
              <CardDescription>
                Définissez un plan d&apos;action pour résoudre un incident ou améliorer un processus
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="general" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="general">Informations Générales</TabsTrigger>
                  <TabsTrigger value="tasks">Tâches</TabsTrigger>
                  <TabsTrigger value="resources">Ressources</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="title">Titre du plan d&apos;action</Label>
                      <Input id="title" placeholder="Titre descriptif du plan d'action" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="related-incident">Incident associé</Label>
                      <Select>
                        <SelectTrigger id="related-incident">
                          <SelectValue placeholder="Sélectionner un incident" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INC-001">INC-001: Indisponibilité du service de paiement</SelectItem>
                          <SelectItem value="INC-002">INC-002: Serveur de base de données hors service</SelectItem>
                          <SelectItem value="INC-003">INC-003: Module de reporting inaccessible</SelectItem>
                          <SelectItem value="INC-004">INC-004: Retard de livraison du module CRM</SelectItem>
                          <SelectItem value="INC-005">INC-005: Formation client annulée</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="owner">Responsable</Label>
                      <Select required>
                        <SelectTrigger id="owner">
                          <SelectValue placeholder="Sélectionner un responsable" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="thomas">Thomas D.</SelectItem>
                          <SelectItem value="sophie">Sophie M.</SelectItem>
                          <SelectItem value="marc">Marc L.</SelectItem>
                          <SelectItem value="julie">Julie R.</SelectItem>
                          <SelectItem value="pierre">Pierre D.</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="deadline">Date d&apos;échéance</Label>
                      <Input id="deadline" type="date" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Décrivez l'objectif et le contexte de ce plan d'action..."
                      className="min-h-[120px]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expected-outcome">Résultat attendu</Label>
                    <Textarea
                      id="expected-outcome"
                      placeholder="Décrivez les résultats attendus après l'exécution de ce plan d'action..."
                      className="min-h-[80px]"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="tasks" className="space-y-4">
                  <div className="space-y-4">
                    <div className="rounded-md border p-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="task-1-title">Tâche 1</Label>
                          <Input id="task-1-title" placeholder="Titre de la tâche" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="task-1-assignee">Assigné à</Label>
                          <Select>
                            <SelectTrigger id="task-1-assignee">
                              <SelectValue placeholder="Sélectionner" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="thomas">Thomas D.</SelectItem>
                              <SelectItem value="sophie">Sophie M.</SelectItem>
                              <SelectItem value="marc">Marc L.</SelectItem>
                              <SelectItem value="julie">Julie R.</SelectItem>
                              <SelectItem value="pierre">Pierre D.</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2">
                        <Label htmlFor="task-1-description">Description</Label>
                        <Textarea
                          id="task-1-description"
                          placeholder="Description de la tâche..."
                          className="min-h-[80px]"
                        />
                      </div>
                    </div>

                    <div className="rounded-md border p-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="task-2-title">Tâche 2</Label>
                          <Input id="task-2-title" placeholder="Titre de la tâche" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="task-2-assignee">Assigné à</Label>
                          <Select>
                            <SelectTrigger id="task-2-assignee">
                              <SelectValue placeholder="Sélectionner" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="thomas">Thomas D.</SelectItem>
                              <SelectItem value="sophie">Sophie M.</SelectItem>
                              <SelectItem value="marc">Marc L.</SelectItem>
                              <SelectItem value="julie">Julie R.</SelectItem>
                              <SelectItem value="pierre">Pierre D.</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2">
                        <Label htmlFor="task-2-description">Description</Label>
                        <Textarea
                          id="task-2-description"
                          placeholder="Description de la tâche..."
                          className="min-h-[80px]"
                        />
                      </div>
                    </div>

                    <Button type="button" variant="outline" className="w-full">
                      + Ajouter une tâche
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="resources" className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="team-members">Membres de l&apos;équipe</Label>
                      <Select>
                        <SelectTrigger id="team-members">
                          <SelectValue placeholder="Sélectionner des membres" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dev-team">Équipe de développement</SelectItem>
                          <SelectItem value="ops-team">Équipe des opérations</SelectItem>
                          <SelectItem value="qa-team">Équipe QA</SelectItem>
                          <SelectItem value="support-team">Équipe de support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tools">Outils nécessaires</Label>
                      <Textarea
                        id="tools"
                        placeholder="Listez les outils nécessaires pour ce plan d'action..."
                        className="min-h-[80px]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget estimé</Label>
                      <Input id="budget" placeholder="Budget estimé pour ce plan d'action" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="documents">Documents de référence</Label>
                      <Textarea
                        id="documents"
                        placeholder="Listez les documents de référence pour ce plan d'action..."
                        className="min-h-[80px]"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" type="button" onClick={() => router.push("/action-plans")}>
                Annuler
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Création en cours..." : "Créer le plan d'action"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </main>
    </div>
  )
}
