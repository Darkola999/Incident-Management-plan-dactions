"use client"

import { useState, useEffect, useCallback } from "react"
import api from "@/lib/api"

// Hook générique pour les requêtes API
export function useApi<T>(url: string, initialData: T) {
  const [data, setData] = useState<T>(initialData)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const response = await api.get(url)
      setData(response.data.data) // Accéder aux données via response.data.data car notre API renvoie { success, message, data }
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Une erreur est survenue"))
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const refetch = useCallback(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch }
}

// Hook pour les mutations (POST, PUT, DELETE)
export function useApiMutation<T, R>(
  method: "post" | "put" | "patch" | "delete",
  url: string,
  onSuccess?: (data: R) => void,
  onError?: (error: Error) => void,
) {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)
  const [data, setData] = useState<R | null>(null)

  const mutate = useCallback(
    async (payload?: T) => {
      try {
        setLoading(true)
        const response = await api[method](url, payload)
        setData(response.data.data)
        setError(null)
        if (onSuccess) {
          onSuccess(response.data.data)
        }
        return response.data.data
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Une erreur est survenue")
        setError(error)
        if (onError) {
          onError(error)
        }
        throw error
      } finally {
        setLoading(false)
      }
    },
    [method, url, onSuccess, onError],
  )

  return { mutate, loading, error, data }
}

// Hooks spécifiques pour les incidents
export function useIncidents() {
  return useApi("/incidents", [])
}

export function useIncident(id: string) {
  return useApi(`/incidents/${id}`, null)
}

export function useCreateIncident(onSuccess?: (data: any) => void) {
  return useApiMutation("post", "/incidents", onSuccess)
}

export function useUpdateIncident(id: string, onSuccess?: (data: any) => void) {
  return useApiMutation("put", `/incidents/${id}`, onSuccess)
}

// Hooks spécifiques pour les plans d'action
export function useActionPlans() {
  return useApi("/action-plans", [])
}

export function useActionPlan(id: string) {
  return useApi(`/action-plans/${id}`, null)
}

export function useCreateActionPlan(onSuccess?: (data: any) => void) {
  return useApiMutation("post", "/action-plans", onSuccess)
}

// Hooks spécifiques pour les notifications
export function useNotifications() {
  return useApi("/notifications", [])
}

export function useUnreadNotifications() {
  return useApi("/notifications/unread", [])
}

export function useMarkNotificationAsRead(id: string, onSuccess?: (data: any) => void) {
  return useApiMutation("patch", `/notifications/${id}/read`, onSuccess)
}

export function useMarkAllNotificationsAsRead(onSuccess?: (data: any) => void) {
  return useApiMutation("patch", "/notifications/mark-all-read", onSuccess)
}
