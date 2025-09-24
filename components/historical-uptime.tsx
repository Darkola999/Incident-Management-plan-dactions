"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

interface Service {
  id: string
  name: string
  status: string
  uptime: number
}

interface HistoricalUptimeProps {
  services: Service[]
}

export function HistoricalUptime({ services }: HistoricalUptimeProps) {
  // Transformer les données pour le graphique
  const data = services.map((service) => ({
    name: service.name,
    uptime: service.uptime,
    status: service.status,
  }))

  // Fonction pour déterminer la couleur en fonction du statut
  const getBarColor = (status: string) => {
    switch (status) {
      case "operational":
        return "#22c55e" // success
      case "degraded":
        return "#f59e0b" // amber-500
      case "major_outage":
        return "#ef4444" // destructive
      default:
        return "#6b7280" // muted-foreground
    }
  }

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} tick={{ fontSize: 12 }} />
          <YAxis
            domain={[80, 100]}
            label={{
              value: "Disponibilité (%)",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle" },
            }}
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(2)}%`, "Disponibilité"]}
            labelFormatter={(label) => `Service: ${label}`}
          />
          <Bar dataKey="uptime" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.status)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
