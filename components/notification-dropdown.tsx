"use client"

import { useState, useEffect, useRef } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import Link from "next/link"
import { mockData, fetchWithFallback, notificationService } from "@/lib/api"

interface Notification {
  id: string | number
  notificationId: string
  type: string
  message: string
  time: string
  read: boolean
  link?: string
}

export function NotificationDropdown() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(false)
  const [usingMockData, setUsingMockData] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    // Éviter le rechargement inutile des données
    if (fetchedRef.current) return

    const fetchNotifications = async () => {
      try {
        setLoading(true)

        // Utiliser fetchWithFallback pour récupérer les notifications
        const { data, usingMockData: isMockData } = await fetchWithFallback(
          () => notificationService.getUnread(),
          mockData.notifications,
        )

        setNotifications(data)
        setUsingMockData(isMockData)
      } catch (error) {
        console.error("Erreur lors du chargement des notifications:", error)

        // En cas d'erreur, utiliser les données de secours
        setNotifications(mockData.notifications)
        setUsingMockData(true)
      } finally {
        setLoading(false)
        fetchedRef.current = true
      }
    }

    fetchNotifications()
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = async (id: string | number) => {
    try {
      // Dans un environnement réel, vous feriez un appel API pour marquer la notification comme lue
      // await notificationService.markAsRead(id.toString())

      // Pour l'instant, nous mettons à jour l'état local
      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === id || notification.notificationId === id ? { ...notification, read: true } : notification,
        ),
      )
    } catch (error) {
      console.error("Erreur lors du marquage de la notification comme lue:", error)
    }
  }

  const markAllAsRead = async () => {
    try {
      // Dans un environnement réel, vous feriez un appel API pour marquer toutes les notifications comme lues
      // await notificationService.markAllAsRead()

      // Pour l'instant, nous mettons à jour l'état local
      setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
    } catch (error) {
      console.error("Erreur lors du marquage de toutes les notifications comme lues:", error)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "incident_created":
        return "🔴"
      case "incident_updated":
        return "🔄"
      case "incident_resolved":
        return "✅"
      case "action_plan_created":
        return "📝"
      case "action_plan_updated":
        return "📊"
      default:
        return "📣"
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs"
              variant="destructive"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between border-b p-3 bg-primary text-primary-foreground">
          <h4 className="font-medium">Notifications</h4>
          {unreadCount > 0 && (
            <Button variant="secondary" size="sm" className="h-auto text-xs" onClick={markAllAsRead}>
              Tout marquer comme lu
            </Button>
          )}
        </div>
        {usingMockData && (
          <div className="border-b bg-amber-50 p-2 text-xs text-amber-800">
            Mode démo : Utilisation de données fictives
          </div>
        )}
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <p className="text-sm text-muted-foreground">Aucune notification</p>
            </div>
          ) : (
            notifications.slice(0, 5).map((notification) => (
              <div
                key={notification.notificationId || notification.id}
                className={`flex cursor-pointer gap-3 border-b p-3 transition-colors hover:bg-secondary/50 ${
                  !notification.read ? "bg-secondary/30" : ""
                }`}
                onClick={() => markAsRead(notification.notificationId || notification.id)}
              >
                <div className="mt-0.5 flex-shrink-0 text-lg">{getIcon(notification.type)}</div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{notification.type.replace(/_/g, " ")}</p>
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.message}</p>
                </div>
                {!notification.read && (
                  <div className="flex-shrink-0">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        <div className="border-t p-2">
          <Link href="/notifications">
            <Button variant="ghost" size="sm" className="w-full justify-center hover:bg-secondary hover:text-primary">
              Voir toutes les notifications
            </Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}
