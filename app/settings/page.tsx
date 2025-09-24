"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/components/ui/use-toast"
import { User, Bell, Moon, Sun, Laptop, Shield, Key, Mail, Smartphone, Save, Loader2 } from "lucide-react"

export default function SettingsPage() {
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)

  // États pour les différentes sections de paramètres
  const [profileSettings, setProfileSettings] = useState({
    name: "Thomas Dupont",
    email: "thomas.dupont@example.com",
    jobTitle: "Responsable IT",
    bio: "Responsable de la gestion des incidents et de la maintenance des systèmes.",
    language: "fr",
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    incidentCreated: true,
    incidentUpdated: true,
    incidentResolved: true,
    actionPlanCreated: true,
    actionPlanUpdated: false,
    dailyDigest: true,
    weeklyReport: true,
  })

  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "system",
    density: "comfortable",
    fontSize: "medium",
    colorScheme: "green",
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordExpiryDays: "90",
    loginNotifications: true,
  })

  // Gestionnaires pour les modifications des paramètres
  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileSettings((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleNotificationToggle = (name) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  const handleAppearanceChange = (name, value) => {
    setAppearanceSettings((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSecurityChange = (name, value) => {
    setSecuritySettings((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSecurityToggle = (name) => {
    setSecuritySettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  // Fonction pour sauvegarder les paramètres
  const saveSettings = () => {
    setSaving(true)

    // Simuler une sauvegarde
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Paramètres sauvegardés",
        description: "Vos préférences ont été mises à jour avec succès.",
      })
    }, 1500)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
            <p className="text-muted-foreground">Gérez vos préférences et paramètres de compte</p>
          </div>
          <Button onClick={saveSettings} disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Enregistrer les modifications
              </>
            )}
          </Button>
        </div>

        <Tabs defaultValue="profile" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-secondary">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profil</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center gap-2">
              <Sun className="h-4 w-4" />
              <span className="hidden sm:inline">Apparence</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Sécurité</span>
            </TabsTrigger>
          </TabsList>

          {/* Onglet Profil */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profil</CardTitle>
                <CardDescription>Gérez vos informations personnelles et vos préférences de compte</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col gap-8 md:flex-row">
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet</Label>
                      <Input id="name" name="name" value={profileSettings.name} onChange={handleProfileChange} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Adresse email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={profileSettings.email}
                        onChange={handleProfileChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Fonction</Label>
                      <Input
                        id="jobTitle"
                        name="jobTitle"
                        value={profileSettings.jobTitle}
                        onChange={handleProfileChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Biographie</Label>
                      <Textarea
                        id="bio"
                        name="bio"
                        value={profileSettings.bio}
                        onChange={handleProfileChange}
                        className="min-h-[100px]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="language">Langue</Label>
                      <Select
                        value={profileSettings.language}
                        onValueChange={(value) => setProfileSettings((prev) => ({ ...prev, language: value }))}
                      >
                        <SelectTrigger id="language">
                          <SelectValue placeholder="Sélectionner une langue" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="de">Deutsch</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex flex-col items-center space-y-4">
                    <Avatar className="h-32 w-32">
                      <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Photo de profil" />
                      <AvatarFallback>TD</AvatarFallback>
                    </Avatar>
                    <Button variant="outline" size="sm">
                      Changer la photo
                    </Button>
                    <p className="text-xs text-muted-foreground">JPG, PNG ou GIF. 1MB maximum.</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-4 text-lg font-medium">Préférences régionales</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Fuseau horaire</Label>
                      <Select defaultValue="Europe/Paris">
                        <SelectTrigger id="timezone">
                          <SelectValue placeholder="Sélectionner un fuseau horaire" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Europe/Paris">Europe/Paris (UTC+1)</SelectItem>
                          <SelectItem value="Europe/London">Europe/London (UTC+0)</SelectItem>
                          <SelectItem value="America/New_York">America/New_York (UTC-5)</SelectItem>
                          <SelectItem value="Asia/Tokyo">Asia/Tokyo (UTC+9)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dateFormat">Format de date</Label>
                      <Select defaultValue="dd/MM/yyyy">
                        <SelectTrigger id="dateFormat">
                          <SelectValue placeholder="Sélectionner un format de date" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dd/MM/yyyy">DD/MM/YYYY</SelectItem>
                          <SelectItem value="MM/dd/yyyy">MM/DD/YYYY</SelectItem>
                          <SelectItem value="yyyy-MM-dd">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Onglet Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Configurez comment et quand vous souhaitez être notifié</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Canaux de notification</h3>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="flex items-center justify-between space-x-2">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <Label htmlFor="emailNotifications" className="font-normal">
                          Notifications par email
                        </Label>
                      </div>
                      <Switch
                        id="emailNotifications"
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={() => handleNotificationToggle("emailNotifications")}
                      />
                    </div>

                    <div className="flex items-center justify-between space-x-2">
                      <div className="flex items-center space-x-2">
                        <Smartphone className="h-5 w-5 text-muted-foreground" />
                        <Label htmlFor="pushNotifications" className="font-normal">
                          Notifications push
                        </Label>
                      </div>
                      <Switch
                        id="pushNotifications"
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={() => handleNotificationToggle("pushNotifications")}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Types d&apos;événements</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="incidentCreated"
                        checked={notificationSettings.incidentCreated}
                        onCheckedChange={() => handleNotificationToggle("incidentCreated")}
                      />
                      <Label htmlFor="incidentCreated" className="font-normal">
                        Création d&apos;incident
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="incidentUpdated"
                        checked={notificationSettings.incidentUpdated}
                        onCheckedChange={() => handleNotificationToggle("incidentUpdated")}
                      />
                      <Label htmlFor="incidentUpdated" className="font-normal">
                        Mise à jour d&apos;incident
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="incidentResolved"
                        checked={notificationSettings.incidentResolved}
                        onCheckedChange={() => handleNotificationToggle("incidentResolved")}
                      />
                      <Label htmlFor="incidentResolved" className="font-normal">
                        Résolution d&apos;incident
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="actionPlanCreated"
                        checked={notificationSettings.actionPlanCreated}
                        onCheckedChange={() => handleNotificationToggle("actionPlanCreated")}
                      />
                      <Label htmlFor="actionPlanCreated" className="font-normal">
                        Création de plan d&apos;action
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="actionPlanUpdated"
                        checked={notificationSettings.actionPlanUpdated}
                        onCheckedChange={() => handleNotificationToggle("actionPlanUpdated")}
                      />
                      <Label htmlFor="actionPlanUpdated" className="font-normal">
                        Mise à jour de plan d&apos;action
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Résumés et rapports</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="dailyDigest"
                        checked={notificationSettings.dailyDigest}
                        onCheckedChange={() => handleNotificationToggle("dailyDigest")}
                      />
                      <Label htmlFor="dailyDigest" className="font-normal">
                        Résumé quotidien
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="weeklyReport"
                        checked={notificationSettings.weeklyReport}
                        onCheckedChange={() => handleNotificationToggle("weeklyReport")}
                      />
                      <Label htmlFor="weeklyReport" className="font-normal">
                        Rapport hebdomadaire
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Heures de notification</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="notificationStartTime">Ne pas déranger de</Label>
                      <Input id="notificationStartTime" type="time" defaultValue="22:00" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notificationEndTime">à</Label>
                      <Input id="notificationEndTime" type="time" defaultValue="08:00" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Onglet Apparence */}
          <TabsContent value="appearance">
            <Card>
              <CardHeader>
                <CardTitle>Apparence</CardTitle>
                <CardDescription>
                  Personnalisez l&apos;apparence de l&apos;application selon vos préférences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Thème</h3>
                  <RadioGroup
                    defaultValue={appearanceSettings.theme}
                    onValueChange={(value) => handleAppearanceChange("theme", value)}
                    className="grid gap-4 md:grid-cols-3"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="light" id="theme-light" />
                      <Label htmlFor="theme-light" className="flex items-center gap-2 font-normal">
                        <Sun className="h-5 w-5" />
                        Clair
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="dark" id="theme-dark" />
                      <Label htmlFor="theme-dark" className="flex items-center gap-2 font-normal">
                        <Moon className="h-5 w-5" />
                        Sombre
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="system" id="theme-system" />
                      <Label htmlFor="theme-system" className="flex items-center gap-2 font-normal">
                        <Laptop className="h-5 w-5" />
                        Système
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Densité d&apos;affichage</h3>
                  <RadioGroup
                    defaultValue={appearanceSettings.density}
                    onValueChange={(value) => handleAppearanceChange("density", value)}
                    className="grid gap-4 md:grid-cols-3"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="compact" id="density-compact" />
                      <Label htmlFor="density-compact" className="font-normal">
                        Compact
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="comfortable" id="density-comfortable" />
                      <Label htmlFor="density-comfortable" className="font-normal">
                        Confortable
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="spacious" id="density-spacious" />
                      <Label htmlFor="density-spacious" className="font-normal">
                        Spacieux
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Taille de police</h3>
                  <RadioGroup
                    defaultValue={appearanceSettings.fontSize}
                    onValueChange={(value) => handleAppearanceChange("fontSize", value)}
                    className="grid gap-4 md:grid-cols-3"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="small" id="font-small" />
                      <Label htmlFor="font-small" className="font-normal">
                        Petite
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="font-medium" />
                      <Label htmlFor="font-medium" className="font-normal">
                        Moyenne
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="large" id="font-large" />
                      <Label htmlFor="font-large" className="font-normal">
                        Grande
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Schéma de couleurs</h3>
                  <RadioGroup
                    defaultValue={appearanceSettings.colorScheme}
                    onValueChange={(value) => handleAppearanceChange("colorScheme", value)}
                    className="grid gap-4 md:grid-cols-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="green" id="color-green" />
                      <Label htmlFor="color-green" className="font-normal">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-green-500"></div>
                          Vert
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="blue" id="color-blue" />
                      <Label htmlFor="color-blue" className="font-normal">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-blue-500"></div>
                          Bleu
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="purple" id="color-purple" />
                      <Label htmlFor="color-purple" className="font-normal">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-purple-500"></div>
                          Violet
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="orange" id="color-orange" />
                      <Label htmlFor="color-orange" className="font-normal">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full bg-orange-500"></div>
                          Orange
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Options d&apos;accessibilité</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center justify-between space-x-2">
                      <Label htmlFor="reduceMotion" className="font-normal">
                        Réduire les animations
                      </Label>
                      <Switch id="reduceMotion" defaultChecked={false} />
                    </div>

                    <div className="flex items-center justify-between space-x-2">
                      <Label htmlFor="highContrast" className="font-normal">
                        Contraste élevé
                      </Label>
                      <Switch id="highContrast" defaultChecked={false} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Onglet Sécurité */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Sécurité</CardTitle>
                <CardDescription>Gérez vos paramètres de sécurité et de confidentialité</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Authentification</h3>
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Key className="h-5 w-5 text-muted-foreground" />
                        <Label className="font-medium">Authentification à deux facteurs</Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Ajoutez une couche de sécurité supplémentaire à votre compte
                      </p>
                    </div>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={() => handleSecurityToggle("twoFactorAuth")}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Mot de passe</h3>
                  <div className="grid gap-4">
                    <Button variant="outline">Changer le mot de passe</Button>

                    <div className="space-y-2">
                      <Label htmlFor="passwordExpiryDays">Expiration du mot de passe (jours)</Label>
                      <Select
                        value={securitySettings.passwordExpiryDays}
                        onValueChange={(value) => handleSecurityChange("passwordExpiryDays", value)}
                      >
                        <SelectTrigger id="passwordExpiryDays">
                          <SelectValue placeholder="Sélectionner une période" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 jours</SelectItem>
                          <SelectItem value="60">60 jours</SelectItem>
                          <SelectItem value="90">90 jours</SelectItem>
                          <SelectItem value="180">180 jours</SelectItem>
                          <SelectItem value="never">Jamais</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Session</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Délai d&apos;expiration de session (minutes)</Label>
                      <Select
                        value={securitySettings.sessionTimeout}
                        onValueChange={(value) => handleSecurityChange("sessionTimeout", value)}
                      >
                        <SelectTrigger id="sessionTimeout">
                          <SelectValue placeholder="Sélectionner un délai" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">60 minutes</SelectItem>
                          <SelectItem value="120">2 heures</SelectItem>
                          <SelectItem value="never">Jamais</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between space-x-2">
                      <Label htmlFor="loginNotifications" className="font-normal">
                        Notifications de connexion
                      </Label>
                      <Switch
                        id="loginNotifications"
                        checked={securitySettings.loginNotifications}
                        onCheckedChange={() => handleSecurityToggle("loginNotifications")}
                      />
                    </div>
                  </div>

                  <Button variant="outline" className="mt-2">
                    Déconnecter toutes les autres sessions
                  </Button>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Confidentialité</h3>
                  <div className="grid gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="shareUsageData" defaultChecked />
                      <Label htmlFor="shareUsageData" className="font-normal">
                        Partager les données d&apos;utilisation anonymes pour améliorer le service
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="showOnlineStatus" defaultChecked />
                      <Label htmlFor="showOnlineStatus" className="font-normal">
                        Afficher mon statut en ligne aux autres utilisateurs
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Exportation de données</h3>
                  <div className="grid gap-4">
                    <Button variant="outline">Exporter mes données personnelles</Button>
                    <p className="text-xs text-muted-foreground">
                      Vous recevrez un fichier contenant toutes vos données personnelles conformément au RGPD.
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-destructive">Zone de danger</h3>
                  <div className="grid gap-4">
                    <Button variant="destructive">Supprimer mon compte</Button>
                    <p className="text-xs text-muted-foreground">
                      Cette action est irréversible et supprimera définitivement toutes vos données.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
