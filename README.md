# Justify API - Tictactrip Technical Test

Cette API développée avec **NestJS** et **TypeScript** permet de justifier un texte brut à 80 caractères par ligne, tout en gérant une authentification par token et une limite de consommation journalière.

## 🚀 Fonctionnalités

- **Justification de texte** : Algorithme natif (sans bibliothèque externe) garantissant exactement 80 caractères par ligne.
- **Authentification** : Génération de tokens uniques basés sur l'email (SHA-256 avec sel aléatoire).
- **Rate Limiting** : Limite stricte de **80 000 mots par jour** par token.
- **Gestion d'erreur 402** : Retourne automatiquement un code `402 Payment Required` une fois le quota dépassé.
- **Documentation Swagger** : Interface interactive disponible pour tester les endpoints.

## 🛠 Installation

```bash
# Installation des dépendances
$ pnpm install

# Lancement en mode développement
$ pnpm run start:dev
```

## 📖 Documentation API

Une fois le serveur lancé, l'interface interactive Swagger est accessible sur :  
`http://localhost:3000/api/docs`

### Endpoints principaux :

#### 1. Génération de Token
- **URL** : `/api/token`
- **Méthode** : `POST`
- **Body** : `{ "email": "user@example.com" }`
- **Description** : Retourne un token unique lié à l'email. Ce token est indispensable pour utiliser le service de justification.

#### 2. Justification de texte
- **URL** : `/api/justify`
- **Méthode** : `POST`
- **Headers** : 
  - `Content-Type: text/plain`
  - `Authorization: Bearer <votre_token>`
- **Body** : Texte brut à formater.
- **Description** : Justifie le texte à 80 caractères. Retourne un code `402 Payment Required` si le quota de 80 000 mots/jour est dépassé.

[Image of Swagger UI interface showing POST routes and authorize button]

## 🧪 Tests & Qualité

Le projet suit une pyramide de tests rigoureuse pour garantir la stabilité de l'algorithme et la fiabilité du Rate Limiter.

### Commandes de test
```bash
# Exécuter les tests unitaires et d'intégration (E2E)
$ pnpm run test

# Générer le rapport de couverture détaillé
$ pnpm run test:cov
```

## 🔒 Sécurité & Typage

### Strict Type Checking
- **Zéro `any`** : L'intégralité du code source et des suites de tests a été développée avec un typage strict. 
- **Conformité ESLint** : Respect rigoureux des règles `@typescript-eslint/no-unsafe-*`, garantissant une robustesse maximale et évitant les erreurs silencieuses à l'exécution.

### Validation & Parsing
- **Support `text/plain`** : Configuration spécifique de NestJS via `body-parser` pour traiter nativement le texte brut, évitant les erreurs de parsing JSON sur les caractères spéciaux.
- **Sanitisation** : Les entrées sont nettoyées et les espaces superflus sont gérés par le service de justification pour garantir la consistance du résultat.

### Architecture du Rate Limit
- **Isolation par Token** : Le système de limitation n'utilise pas l'adresse IP mais le token unique (Bearer). Cela permet à un même utilisateur d'avoir des quotas distincts selon ses besoins.
- **Gestion Granulaire** : Le décompte est effectué au niveau du mot (et non du caractère ou de la requête), conformément aux exigences métier.