import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const incidents = [
  {
    id: "INC-001",
    title: "Indisponibilité du service de paiement",
    type: "Indisponibilité d'un e-service",
    status: "En cours",
    statusColor: "bg-orange-500",
    date: "2023-04-18",
    assignee: {
      name: "Thomas D.",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "TD",
    },
  },
  {
    id: "INC-002",
    title: "Serveur de base de données hors service",
    type: "Indisponibilité d'un service technique",
    status: "Critique",
    statusColor: "bg-red-500",
    date: "2023-04-17",
    assignee: {
      name: "Sophie M.",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "SM",
    },
  },
  {
    id: "INC-003",
    title: "Module de reporting inaccessible",
    type: "Indisponibilité fonctionnelle",
    status: "En attente",
    statusColor: "bg-blue-500",
    date: "2023-04-16",
    assignee: {
      name: "Marc L.",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "ML",
    },
  },
  {
    id: "INC-004",
    title: "Retard de livraison du module CRM",
    type: "Retard de livraison de projet",
    status: "En cours",
    statusColor: "bg-orange-500",
    date: "2023-04-15",
    assignee: {
      name: "Julie R.",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "JR",
    },
  },
  {
    id: "INC-005",
    title: "Formation client annulée",
    type: "Non réalisation de la formation clients planifiée",
    status: "Résolu",
    statusColor: "bg-green-500",
    date: "2023-04-14",
    assignee: {
      name: "Pierre D.",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "PD",
    },
  },
]

export function RecentIncidents() {
  return (
    <div className="space-y-8">
      {incidents.map((incident) => (
        <div key={incident.id} className="flex items-center">
          <div className="space-y-1">
            <p className="text-sm font-medium leading-none">{incident.title}</p>
            <div className="flex items-center pt-2">
              <Badge variant="outline" className="mr-2">
                {incident.id}
              </Badge>
              <span className="text-xs text-muted-foreground">{incident.type}</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge className={cn("rounded-full px-2", incident.statusColor)}>{incident.status}</Badge>
            <Avatar className="h-8 w-8">
              <AvatarImage src={incident.assignee.avatar || "/placeholder.svg"} alt={incident.assignee.name} />
              <AvatarFallback>{incident.assignee.initials}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      ))}
    </div>
  )
}
