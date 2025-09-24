"use client"

import { CheckCircle, AlertTriangle, XCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface Service {
  id: string
  name: string
  status: string
  uptime: number
}

interface ServiceStatusListProps {
  services: Service[]
}

export function ServiceStatusList({ services }: ServiceStatusListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-5 w-5 text-success" />
      case "degraded":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case "major_outage":
        return <XCircle className="h-5 w-5 text-destructive" />
      default:
        return <AlertTriangle className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "operational":
        return "Opérationnel"
      case "degraded":
        return "Performance dégradée"
      case "major_outage":
        return "Panne majeure"
      default:
        return "Statut inconnu"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-success"
      case "degraded":
        return "text-amber-500"
      case "major_outage":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-success"
      case "degraded":
        return "bg-amber-500"
      case "major_outage":
        return "bg-destructive"
      default:
        return "bg-muted-foreground"
    }
  }

  return (
    <div className="space-y-4">
      {services.map((service) => (
        <div key={service.id} className="rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(service.status)}
              <h3 className="font-medium">{service.name}</h3>
            </div>
            <span className={`text-sm font-medium ${getStatusColor(service.status)}`}>
              {getStatusText(service.status)}
            </span>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span>Disponibilité sur 30 jours</span>
              <span className="font-medium">{service.uptime.toFixed(2)}%</span>
            </div>
            <Progress
              value={service.uptime}
              max={100}
              className="mt-2 h-2 bg-secondary"
              indicatorClassName={getProgressColor(service.status)}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
