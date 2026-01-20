# Cypress + GitLab CI + POM (TypeScript)

Projet d'automatisation E2E avec **Cypress**, une **pipeline GitLab CI**, et une structure **Page Object Model (POM)** orientée "best practices".

- Langage: **TypeScript**
- Tests: **Cypress E2E**
- CI: **GitLab CI** (`.gitlab-ci.yml`)
- Reporting: **Mochawesome** (JSON + génération HTML)

## Objectifs

- Avoir une base réutilisable et maintenable (POM)
- Exécution locale simple (open/run)
- Exécution CI fiable (headless + artifacts)
- Structure claire: `pages/`, `utils/`, `fixtures/`, specs par "domain"

## Pré-requis

- Node.js 18+ (recommandé: Node 20)
- npm

## Installation

```bash
npm ci
```

## Exécution locale

Interface Cypress:

```bash
npm run cy:open
```

Mode headless:

```bash
npm run cy:run
```

Chrome headless (si Chrome est disponible):

```bash
npm run cy:run:chrome
```

## Lint & format

```bash
npm run lint
npm run format
```

## Structure du projet

```
.
├── cypress/
│   ├── e2e/
│   │   ├── smoke/
│   │   └── regression/
│   ├── fixtures/
│   ├── support/
│   │   ├── pages/            # POM
│   │   ├── utils/
│   │   ├── commands.ts       # commandes custom (minimalistes)
│   │   └── e2e.ts            # hooks/support global
│   ├── reports/              # mochawesome outputs (CI artifacts)
│   ├── screenshots/
│   └── videos/
├── cypress.config.ts
├── .gitlab-ci.yml
└── package.json
```

## Page Object Model (POM)

- Chaque page encapsule ses sélecteurs + actions.
- Les tests restent lisibles et orientés "comportement".

Exemple:

```ts
const home = new HomePage();
home.visit();
home.openCommandsPage();
```

## Best practices incluses

- **Sélecteurs stables**: convention `data-cy` (voir `selectorAttr` et `byCy()` dans `utils/selectors.ts`)
- **Pas de waits arbitraires**: privilégier `should()` / assertions explicites
- **Retries** en run mode (`retries.runMode = 2`) pour réduire le bruit CI (à ajuster selon votre contexte)
- **Reporting** CI-friendly (JSON) + génération HTML possible
- **Artifacts GitLab**: vidéos, screenshots, reports
- **Linting** (ESLint) + **Prettier**

## Pipeline GitLab CI

Le fichier `.gitlab-ci.yml` contient:

- Stage `lint`
- Stage `test` (Cypress headless)
- Cache `npm` + `Cypress binary`
- Artifacts (vidéos, screenshots, reports)

### Notes importantes

- L'image Docker `cypress/browsers:node20.11.1-chrome120-ff121` est un **choix standard**. Si votre GitLab Runner ne la supporte pas ou si vous préférez Electron:
  - Remplacez `npm run cy:run:chrome` par `npm run cy:run`.
- Pour générer un rapport HTML après l'exécution:

```bash
npm run report
```

Le rapport sera généré dans:

- `cypress/reports/html/report.html`

## Personnalisation rapide

- Modifier `baseUrl` dans `cypress.config.ts`
- Ajouter des pages dans `cypress/support/pages/`
- Organiser vos specs selon vos domaines fonctionnels

## License

MIT (si vous souhaitez la publier sur GitHub, ajoutez un fichier LICENSE).
