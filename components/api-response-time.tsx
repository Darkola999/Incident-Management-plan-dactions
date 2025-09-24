"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Données simulées pour les temps de réponse
const generateResponseTimeData = () => {
  const data = []
  const now = new Date()

  for (let i = 23; i >= 0; i--) {
    const hour = new Date(now)
    hour.setHours(now.getHours() - i)

    // Simuler des temps de réponse entre 50ms et 500ms
    const baseResponseTime = Math.floor(Math.random() * 200) + 50

    // Ajouter des pics occasionnels
    const hasPeak = Math.random() > 0.9
    const responseTime = hasPeak ? baseResponseTime * 2 : baseResponseTime

    data.push({
      hour: hour.getHours() + "h",
      responseTime: responseTime,
    })
  }

  return data
}

export function ApiResponseTime() {
  const data = generateResponseTimeData()

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
          <YAxis
            label={{
              value: "Temps de réponse (ms)",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle" },
            }}
          />
          <Tooltip
            formatter={(value) => [`${value} ms`, "Temps de réponse"]}
            labelFormatter={(label) => `Heure: ${label}`}
          />
          <Line
            type="monotone"
            dataKey="responseTime"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
