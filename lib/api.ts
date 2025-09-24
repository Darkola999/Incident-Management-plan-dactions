import axios from "axios"

// Flag pour activer/désactiver les appels API (utile pour le développement)
const API_ENABLED = false // Mettre à true lorsque l'API est disponible

// Création d'une instance Axios avec une configuration de base
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 secondes
})

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config) => {
    // Si les appels API sont désactivés, rejeter immédiatement la requête
    if (!API_ENABLED) {
      return Promise.reject(new Error("API_DISABLED"))
    }

    // Récupérer le token d'authentification du localStorage (si vous implémentez l'authentification)
    const token = localStorage.getItem("auth_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    console.error("Erreur lors de la préparation de la requête:", error)
    return Promise.reject(error)
  },
)

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Ne pas logger les erreurs si l'API est désactivée intentionnellement
    if (error.message === "API_DISABLED") {
      console.log("API désactivée, utilisation des données de secours")
      return Promise.reject(error)
    }

    // Gestion des erreurs globales
    if (error.response) {
      // La requête a été faite et le serveur a répondu avec un code d'état
      // qui n'est pas dans la plage 2xx
      console.error("Erreur de réponse API:", error.response.status, error.response.data)
    } else if (error.request) {
      // La requête a été faite mais aucune réponse n'a été reçue
      console.error("Erreur de requête API (aucune réponse):", error.request)
    } else {
      // Une erreur s'est produite lors de la configuration de la requête
      console.error("Erreur de configuration API:", error.message)
    }

    return Promise.reject(error)
  },
)

// Fonction utilitaire pour vérifier si l'API est disponible
export const checkApiAvailability = async () => {
  // Si les appels API sont désactivés, retourner immédiatement false
  if (!API_ENABLED) {
    return false
  }

  try {
    // Essayer d'accéder à un endpoint qui devrait toujours être disponible
    // Note: Assurez-vous que cet endpoint existe sur votre backend
    await api.get("/health")
    return true
  } catch (error) {
    console.warn("API non disponible, utilisation des données de secours")
    return false
  }
}

// Fonction utilitaire pour récupérer des données avec fallback
export const fetchWithFallback = async (apiCall, fallbackData) => {
  if (!API_ENABLED) {
    // Si l'API est désactivée, retourner immédiatement les données de secours
    return {
      data: fallbackData,
      usingMockData: true,
    }
  }

  try {
    // Tenter d'exécuter l'appel API fourni
    const response = await apiCall()
    return {
      data: response.data?.data || fallbackData,
      usingMockData: false,
    }
  } catch (error) {
    // En cas d'erreur dans l'appel API, utiliser les données de secours
    console.error("Erreur dans fetchWithFallback:", error.message || "Erreur inconnue")
    return {
      data: fallbackData,
      usingMockData: true,
    }
  }
}

// Services API pour les incidents
export const incidentService = {
  getAll: () => api.get("/incidents"),
  getById: (id: string) => api.get(`/incidents/${id}`),
  create: (data: any) => api.post("/incidents", data),
  update: (id: string, data: any) => api.put(`/incidents/${id}`, data),
  resolve: (id: string) => api.put(`/incidents/${id}/resolve`),
  delete: (id: string) => api.delete(`/incidents/${id}`),
  getByStatus: (status: string) => api.get(`/incidents?status=${status}`),
  getByType: (type: string) => api.get(`/incidents?type=${type}`),
  getByPriority: (priority: string) => api.get(`/incidents?priority=${priority}`),
  getByAssignee: (assignee: string) => api.get(`/incidents?assignedTo=${assignee}`),
}

// Services API pour les plans d'action
export const actionPlanService = {
  getAll: () => api.get("/action-plans"),
  getById: (id: string) => api.get(`/action-plans/${id}`),
  create: (data: any) => api.post("/action-plans", data),
  update: (id: string, data: any) => api.put(`/action-plans/${id}`, data),
  updateProgress: (id: string, progress: number) => api.patch(`/action-plans/${id}/progress?progress=${progress}`),
  delete: (id: string) => api.delete(`/action-plans/${id}`),
  getByStatus: (status: string) => api.get(`/action-plans?status=${status}`),
  getByType: (type: string) => api.get(`/action-plans?type=${type}`),
  getByRelatedIncident: (incidentId: string) => api.get(`/action-plans?relatedIncidentId=${incidentId}`),
}

// Services API pour les notifications
export const notificationService = {
  getAll: () => api.get("/notifications"),
  getUnread: () => api.get("/notifications/unread"),
  getRead: () => api.get("/notifications/read"),
  markAsRead: (id: string) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch("/notifications/mark-all-read"),
  delete: (id: string) => api.delete(`/notifications/${id}`),
  getByType: (type: string) => api.get(`/notifications?type=${type}`),
}

// Données de secours pour le développement
export const mockData = {
  incidents: [
    {
      id: 1,
      incidentId: "INC-001",
      title: "Indisponibilité du service de paiement",
      description:
        "Le service de paiement est indisponible depuis ce matin. Les utilisateurs ne peuvent pas effectuer de transactions.",
      type: "Indisponibilité d'un e-service",
      priority: "Haute",
      status: "En cours",
      assignedTo: "Thomas D.",
      createdAt: "2023-04-18T10:23:00",
      updatedAt: "2023-04-19T14:45:00",
    },
    {
      id: 2,
      incidentId: "INC-002",
      title: "Serveur de base de données hors service",
      description: "Le serveur principal de base de données ne répond plus depuis 8h ce matin.",
      type: "Indisponibilité d'un service technique",
      priority: "Critique",
      status: "En cours",
      assignedTo: "Sophie M.",
      createdAt: "2023-04-17T08:15:00",
      updatedAt: "2023-04-17T10:30:00",
    },
    {
      id: 3,
      incidentId: "INC-003",
      title: "Module de reporting inaccessible",
      description: "Les utilisateurs ne peuvent pas générer de rapports depuis hier soir.",
      type: "Indisponibilité fonctionnelle",
      priority: "Moyenne",
      status: "Résolu",
      assignedTo: "Julie R.",
      createdAt: "2023-04-16T18:45:00",
      updatedAt: "2023-04-17T09:20:00",
      resolvedAt: "2023-04-17T09:20:00",
    },
    {
      id: 4,
      incidentId: "INC-004",
      title: "Retard sur le déploiement v2.5",
      description: "Le déploiement de la version 2.5 prévu pour le 15/04 est retardé.",
      type: "Retard de livraison de projet",
      priority: "Basse",
      status: "En cours",
      assignedTo: "Marc L.",
      createdAt: "2023-04-15T14:30:00",
      updatedAt: "2023-04-15T16:45:00",
    },
    {
      id: 5,
      incidentId: "INC-005",
      title: "Alertes de monitoring non transmises",
      description: "Les alertes de monitoring ne sont pas transmises aux équipes d'astreinte.",
      type: "Supervision non assurée",
      priority: "Haute",
      status: "Résolu",
      assignedTo: "Pierre D.",
      createdAt: "2023-04-14T22:10:00",
      updatedAt: "2023-04-15T08:30:00",
      resolvedAt: "2023-04-15T08:30:00",
    },
  ],
  actionPlans: [
    {
      id: 1,
      actionPlanId: "AP-001",
      title: "Mise en place d'un monitoring renforcé",
      description: "Configurer des alertes supplémentaires et améliorer la supervision du service de paiement.",
      type: "Supervision des services",
      status: "En cours",
      progress: 75,
      relatedIncidentId: "INC-001",
      assignedTo: "Thomas D.",
      dueDate: "2023-04-25T00:00:00",
      createdAt: "2023-04-19T09:15:00",
      updatedAt: "2023-04-20T11:30:00",
    },
    {
      id: 2,
      actionPlanId: "AP-002",
      title: "Redondance des serveurs de base de données",
      description: "Mettre en place une solution de redondance pour éviter les pannes futures.",
      type: "Infrastructure",
      status: "Planifié",
      progress: 30,
      relatedIncidentId: "INC-002",
      assignedTo: "Sophie M.",
      dueDate: "2023-05-01T00:00:00",
      createdAt: "2023-04-17T14:00:00",
      updatedAt: "2023-04-18T09:45:00",
    },
  ],
  notifications: [
    {
      id: 1,
      notificationId: "N1",
      type: "incident_created",
      message: "Nouvel incident INC-001: Indisponibilité du service de paiement",
      details: "Un nouvel incident de priorité Haute a été créé.",
      read: false,
      link: "/incidents/INC-001",
      relatedId: "INC-001",
      time: "Il y a 2 heures",
      createdAt: "2023-04-18T10:23:00",
    },
    {
      id: 2,
      notificationId: "N2",
      type: "incident_updated",
      message: "Mise à jour de l'incident INC-002: Serveur de base de données hors service",
      details: "Le statut a été changé de 'Nouveau' à 'En cours'.",
      read: false,
      link: "/incidents/INC-002",
      relatedId: "INC-002",
      time: "Il y a 3 heures",
      createdAt: "2023-04-17T10:30:00",
    },
    {
      id: 3,
      notificationId: "N3",
      type: "action_plan_created",
      message: "Nouveau plan d'action AP-001: Mise en place d'un monitoring renforcé",
      details: "Un nouveau plan d'action a été créé pour l'incident INC-001.",
      read: false,
      link: "/action-plans/AP-001",
      relatedId: "AP-001",
      time: "Il y a 1 jour",
      createdAt: "2023-04-19T09:15:00",
    },
  ],
  stats: {
    activeIncidents: 12,
    resolvedIncidents: 42,
    actionPlansInProgress: 8,
    unreadNotifications: 3,
  },
}

export default api
