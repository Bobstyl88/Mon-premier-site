# Gourmet Break - Site Web

## Description du Projet

Site web moderne et responsive pour Gourmet Break, une pâtisserie artisanale spécialisée dans les créations fines, wedding cakes et événements spéciaux.

## Fonctionnalités

### 🎨 Design & Interface
- Design moderne et élégant respectant la charte graphique
- Approche mobile-first et responsive
- Animations subtiles et transitions fluides
- Accessibilité WCAG 2.1 niveau AA

### 📱 Pages Principales
- **Accueil** : Slider hero, spécialités, témoignages, CTA
- **À propos** : Histoire, équipe, valeurs
- **Rendez-vous** : Formulaire de prise de rendez-vous avec validation
- **Contact** : Informations pratiques et formulaire

### ⚡ Fonctionnalités Techniques
- Navigation responsive avec menu hamburger
- Slider hero avec contrôles et indicateurs
- Carousel de témoignages
- Formulaire de rendez-vous avec validation en temps réel
- FAQ interactive avec accordéon
- Lazy loading des images
- Optimisations SEO et performance

## Structure du Projet

```
gourmet-break/
├── index.html              # Page d'accueil
├── about.html              # Page À propos
├── appointment.html        # Page Rendez-vous
├── css/
│   └── style.css          # Styles principaux
├── js/
│   ├── main.js            # JavaScript principal
│   └── appointment.js     # JavaScript spécifique aux rendez-vous
├── images/                # Dossier pour les images
└── README.md              # Documentation
```

## Technologies Utilisées

- **HTML5** : Structure sémantique et accessible
- **CSS3** : Variables CSS, Grid, Flexbox, animations
- **JavaScript (Vanilla)** : Fonctionnalités interactives
- **Google Fonts** : Playfair Display & Montserrat

## Charte Graphique

### Couleurs
- **Principal** : Rose pâle (#F8D7DA)
- **Secondaire** : Beige (#F5F5DC)
- **Texte** : Brun foncé (#3C2A21)
- **Arrière-plan** : Blanc cassé (#FFFBF5)
- **Accent** : Beige doré (#D4A574)

### Typographie
- **Titres** : Playfair Display (serif élégant)
- **Corps** : Montserrat (sans-serif lisible)

## Installation et Utilisation

1. **Cloner ou télécharger** le projet
2. **Ouvrir** `index.html` dans un navigateur web
3. **Personnaliser** les contenus selon vos besoins

### Pour le développement local

```bash
# Optionnel : utiliser un serveur local
python -m http.server 8000
# ou
npx serve .
```

## Personnalisation

### Images
Remplacer les images dans le dossier `images/` :
- `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` : Images du slider
- `specialty-1.jpg` à `specialty-4.jpg` : Images des spécialités
- `about.jpg` : Image de la section À propos
- `team-*.jpg` : Photos de l'équipe
- `story-1.jpg` : Image de l'histoire

### Contenus
Modifier directement les fichiers HTML pour :
- Textes et descriptions
- Informations de contact
- Horaires d'ouverture
- Liens vers les réseaux sociaux

### Couleurs
Ajuster les variables CSS dans `css/style.css` :
```css
:root {
    --color-primary: #F8D7DA;
    --color-secondary: #F5F5DC;
    --color-text: #3C2A21;
    --color-background: #FFFBF5;
    --color-accent: #D4A574;
}
```

## Optimisations SEO

- ✅ Balisage Schema.org pour les activités locales
- ✅ Meta descriptions optimisées
- ✅ URLs sémantiques
- ✅ Images avec attributs alt
- ✅ Structure HTML sémantique
- ✅ Temps de chargement optimisé

## Performance

- ✅ Lazy loading des images
- ✅ CSS et JS minifiables
- ✅ Polices optimisées avec preload
- ✅ Animations performantes
- ✅ Code modulaire et maintenable

## Accessibilité

- ✅ Navigation au clavier
- ✅ Contraste de couleurs suffisant
- ✅ Labels ARIA appropriés
- ✅ Focus visible
- ✅ Structure sémantique
- ✅ Support des lecteurs d'écran

## Compatibilité Navigateurs

- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ✅ Mobile (iOS Safari, Chrome Mobile)

## Fonctionnalités Futures

### Intégrations Possibles
- **CMS** : WordPress ou système headless
- **Réservation** : Intégration Calendly ou système personnalisé
- **E-commerce** : Boutique en ligne pour commandes
- **Blog** : Section actualités et recettes
- **Galerie** : Portfolio interactif des créations

### Améliorations Techniques
- **PWA** : Application web progressive
- **Service Worker** : Mise en cache offline
- **Analytics** : Suivi des performances
- **A/B Testing** : Optimisation des conversions

## Support et Maintenance

### Mises à jour Recommandées
- Vérifier la compatibilité des navigateurs
- Optimiser les images régulièrement
- Mettre à jour les contenus
- Surveiller les performances

### Contact Technique
Pour toute question technique ou personnalisation avancée, consultez la documentation ou contactez un développeur web.

## Licence

Ce projet est créé pour Gourmet Break. Tous droits réservés.

---

**Développé avec ❤️ pour Gourmet Break**
