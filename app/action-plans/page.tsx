import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ListChecks, Plus, Search } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

export default function ActionPlansPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Plans d&apos;Action</h1>
          <Link href="/action-plans/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouveau Plan d&apos;Action
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Liste des Plans d&apos;Action</CardTitle>
            <CardDescription>Consultez et gérez tous les plans d&apos;action</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Rechercher des plans d'action..." className="pl-8" />
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Incident associé</TableHead>
                      <TableHead>Progression</TableHead>
                      <TableHead>Échéance</TableHead>
                      <TableHead>Responsable</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">PA-001</TableCell>
                      <TableCell>Mise en place de la supervision du service de paiement</TableCell>
                      <TableCell>
                        <Link href="/incidents/INC-001" className="text-blue-500 hover:underline">
                          INC-001
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={30} className="h-2 w-[100px]" />
                          <span className="text-xs">30%</span>
                        </div>
                      </TableCell>
                      <TableCell>25/04/2023</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Thomas D." />
                            <AvatarFallback>TD</AvatarFallback>
                          </Avatar>
                          <span>Thomas D.</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href="/action-plans/PA-001">
                          <Button variant="ghost" size="sm">
                            Voir
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">PA-002</TableCell>
                      <TableCell>Mise à niveau des serveurs de base de données</TableCell>
                      <TableCell>
                        <Link href="/incidents/INC-002" className="text-blue-500 hover:underline">
                          INC-002
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={75} className="h-2 w-[100px]" />
                          <span className="text-xs">75%</span>
                        </div>
                      </TableCell>
                      <TableCell>22/04/2023</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Sophie M." />
                            <AvatarFallback>SM</AvatarFallback>
                          </Avatar>
                          <span>Sophie M.</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href="/action-plans/PA-002">
                          <Button variant="ghost" size="sm">
                            Voir
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">PA-003</TableCell>
                      <TableCell>Planification des sprints demo et review</TableCell>
                      <TableCell>
                        <Link href="/incidents/INC-004" className="text-blue-500 hover:underline">
                          INC-004
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={50} className="h-2 w-[100px]" />
                          <span className="text-xs">50%</span>
                        </div>
                      </TableCell>
                      <TableCell>30/04/2023</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Julie R." />
                            <AvatarFallback>JR</AvatarFallback>
                          </Avatar>
                          <span>Julie R.</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href="/action-plans/PA-003">
                          <Button variant="ghost" size="sm">
                            Voir
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">PA-004</TableCell>
                      <TableCell>Mise en place d&apos;outils de monitoring</TableCell>
                      <TableCell>
                        <Link href="/incidents/INC-003" className="text-blue-500 hover:underline">
                          INC-003
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={10} className="h-2 w-[100px]" />
                          <span className="text-xs">10%</span>
                        </div>
                      </TableCell>
                      <TableCell>05/05/2023</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Marc L." />
                            <AvatarFallback>ML</AvatarFallback>
                          </Avatar>
                          <span>Marc L.</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href="/action-plans/PA-004">
                          <Button variant="ghost" size="sm">
                            Voir
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Plans d&apos;Action Récents</CardTitle>
              <CardDescription>Les plans d&apos;action créés au cours des 30 derniers jours</CardDescription>
            </div>
            <ListChecks className="ml-auto h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Mise en place de la supervision du service de paiement</h3>
                    <p className="text-sm text-muted-foreground">Créé le 18/04/2023</p>
                  </div>
                  <Badge>En cours</Badge>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progression</span>
                    <span>30%</span>
                  </div>
                  <Progress value={30} className="h-2 mt-2" />
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Mise à niveau des serveurs de base de données</h3>
                    <p className="text-sm text-muted-foreground">Créé le 17/04/2023</p>
                  </div>
                  <Badge className="bg-green-500">Avancé</Badge>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progression</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2 mt-2" />
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Planification des sprints demo et review</h3>
                    <p className="text-sm text-muted-foreground">Créé le 15/04/2023</p>
                  </div>
                  <Badge className="bg-orange-500">En attente</Badge>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progression</span>
                    <span>50%</span>
                  </div>
                  <Progress value={50} className="h-2 mt-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
