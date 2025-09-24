# Incident Management Dashboard

Un tableau de bord moderne pour la gestion des incidents et la planification des maintenances, construit avec Next.js 14 et Tailwind CSS.

## 🚀 Fonctionnalités

### 📊 **6 Onglets Complets**
- **Résolution** - Métriques de résolution et performance des équipes
- **Performance** - Monitoring des performances système en temps réel
- **Types d'Incidents** - 10 types d'incidents détaillés avec statistiques
- **Plans d'Action** - 6 plans d'action avec suivi étape par étape
- **Planification** - Calendrier interactif pour la planification des maintenances
- **Analytiques** - Tendances, coûts et analyses de performance

### 🎨 **Interface Utilisateur**
- Design responsive pour tous les appareils
- Calendrier interactif pour la planification
- Barres de progression pour le suivi
- Badges colorés pour les priorités
- Navigation fixe avec routage approprié
- Layouts de cartes modernes avec effets de survol

### 🛠️ **Stack Technique**
- **Next.js 14** avec App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** pour le styling
- **Radix UI** pour les composants
- **Lucide React** pour les icônes
- **React Day Picker** pour le calendrier

## 📦 Installation

1. **Clonez ou téléchargez** le projet
2. **Installez les dépendances :**
   \`\`\`bash
   npm install
   \`\`\`
3. **Lancez le serveur de développement :**
   \`\`\`bash
   npm run dev
   \`\`\`
4. **Ouvrez** http://localhost:3000 dans votre navigateur

## 🎯 Utilisation

### Navigation
- **Tableau de Bord** - Vue d'ensemble avec 6 onglets
- **Incidents** - Gestion des incidents (lien de navigation)
- **Plans d'Action** - Gestion des plans d'action (lien de navigation)
- **Planification** - Calendrier des maintenances
- **Équipes** - Gestion des équipes (lien de navigation)
- **Statut Système** - Monitoring système (lien de navigation)
- **Paramètres** - Configuration (lien de navigation)

### Fonctionnalités Principales

#### 📈 Onglet Résolution
- Métriques de temps de résolution
- Taux de résolution au premier contact
- Incidents escaladés
- Satisfaction client
- Incidents par statut
- Équipes les plus actives

#### ⚡ Onglet Performance
- Disponibilité globale du système
- Temps de réponse API
- Utilisation CPU et mémoire
- Espace disque
- Bande passante
- Indicateurs colorés par statut

#### 🔧 Onglet Types d'Incidents
10 types d'incidents avec :
- Compteurs d'incidents
- Niveaux de sévérité
- Temps de résolution moyen
- Tendances mensuelles
- Icônes spécifiques par type

#### ✅ Onglet Plans d'Action
6 plans d'action détaillés avec :
- Progression en pourcentage
- Étapes avec statut (complété/en cours/en attente)
- Priorités et assignations
- Dates d'échéance
- Suivi visuel des étapes

#### 📅 Onglet Planification
- **Calendrier interactif** pour sélectionner les dates
- **Légende des priorités** (Critique, Élevée, Moyenne, Faible)
- **Interventions par date** avec détails complets
- **Statistiques de planification**
- **Planning complet** de toutes les maintenances
- **Détails des interventions** :
  - Titre et ID
  - Date, heure et durée
  - Équipe assignée
  - Priorité et impact
  - Systèmes affectés
  - Prérequis et plan de rollback
  - Contact responsable

#### 📊 Onglet Analytiques
- Tendances mensuelles des incidents
- Métriques MTTR et MTBF
- Taux de disponibilité
- Satisfaction utilisateur
- Analyse des coûts
- Économies préventives

## 🎨 Thème et Couleurs

Le dashboard utilise un thème vert et noir moderne :
- **Couleur primaire** : Vert (#22c55e)
- **Couleur de fond** : Blanc/Noir selon le mode
- **Couleurs d'accent** : Nuances de vert
- **Couleurs de statut** :
  - Rouge : Critique/Erreur
  - Orange : Élevée/Attention
  - Jaune : Moyenne/Avertissement
  - Vert : Faible/Succès

## 📱 Responsive Design

Le dashboard est entièrement responsive :
- **Mobile** : Navigation adaptée, cartes empilées
- **Tablette** : Grille 2 colonnes
- **Desktop** : Grille complète 3-4 colonnes

## 🚀 Déploiement

### Vercel (Recommandé)
\`\`\`bash
npm run build
# Puis déployez sur Vercel
\`\`\`

### Autres plateformes
\`\`\`bash
npm run build
npm start
\`\`\`

## 📄 Structure du Projet

\`\`\`
├── app/
│   ├── globals.css          # Styles globaux avec thème vert
│   ├── layout.tsx           # Layout principal avec navigation
│   └── page.tsx             # Page principale du dashboard
├── components/
│   ├── ui/                  # Composants UI Radix
│   └── main-nav.tsx         # Navigation principale
├── lib/
│   └── utils.ts             # Utilitaires
└── README.md
\`\`\`

## 🔧 Personnalisation

### Modifier les couleurs
Éditez `app/globals.css` pour changer le thème :
\`\`\`css
:root {
  --primary: 142 64% 38%;  /* Vert principal */
  --secondary: 142 30% 96%; /* Vert secondaire */
  /* ... autres couleurs */
}
\`\`\`

### Ajouter des données
Modifiez les constantes dans `app/page.tsx` :
- `resolutionMetrics`
- `systemPerformance`
- `incidentTypes`
- `actionPlans`
- `maintenancePlans`

## 📞 Support

Pour toute question ou problème, consultez la documentation ou créez une issue.

## 📝 Licence

Ce projet est sous licence MIT.
