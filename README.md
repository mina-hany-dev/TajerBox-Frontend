# TajerBox — Frontend

Frontend for TajerBox, a SaaS platform that lets Egyptian merchants create and run independent
online stores on their own domains, with a fixed subscription and no sales commission.

This repository is the frontend half of the product. The backend lives in a separate repository,
`TajerBox-Backend`. The frontend is not embedded in the backend repository, and the two are never
merged.

> **Status: structure and architecture only.** There is no application yet: no pages, no components,
> no business logic. This repository defines where the code will live and why, so that the first
> feature has an obvious place to go.

## Technology stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 |
| Language | Vanilla JavaScript (ES6+), ES modules |
| Framework | None. No React, Vue, Angular or any other framework |
| Build step | None at this stage |
| Backend | Separate repository, called over HTTP |

The constraint is deliberate: no framework, no bundler, no package manager. The product needs a
dashboard and a storefront that render fast and stay understandable to a small team. A framework can
be adopted later if a concrete need appears, and that would be an explicit decision.

## Proposed architecture

The frontend is split into **two applications that share one codebase**:

1. **Storefront** — what a merchant's customers see. Public, anonymous, one store per domain, driven
   by the store's chosen template and business category.
2. **Merchant dashboard** — what a merchant sees after signing in. Authenticated, operational:
   products, orders, customers, store settings, subscription.

They are separated because they differ in nearly everything that matters: audience, routing, data
access, authentication, performance budget and how often they change. Sharing one giant application
would couple a storefront release to a dashboard release for no benefit.

What they *do* share is plumbing: the API client, formatting and DOM helpers, and a small set of
generic UI components. That shared code sits in `src/api`, `src/utils` and `src/components` — outside
both applications, so neither depends on the other.

Three more decisions shape the layout:

- **API communication is isolated in one layer.** Nothing outside `src/api` calls `fetch` or knows a
  URL. When the backend contract changes, one folder changes.
- **Storefront templates are data, not code.** A template is a folder under
  `src/storefront/templates`, and the store's business category selects which one loads. Adding a
  template for a new category must not require editing storefront logic.
- **Modules use ES modules**, so each file declares what it exports and imports what it needs. No
  globals beyond a single, explicit bootstrap entry point per application.

## Folder structure

```
TajerBox-Frontend/
├── src/
│   ├── api/                    # All communication with the backend
│   │   ├── http.js             # Fetch wrapper: base URL, headers, errors, JSON
│   │   └── endpoints/          # One module per backend area (products, orders, …)
│   ├── components/             # Shared, application-agnostic UI pieces
│   │                           # (button, modal, table, toast, empty state)
│   ├── config/                 # Runtime configuration: API base URL, feature flags
│   ├── utils/                  # Helpers with no UI and no HTTP: formatting,
│   │                           # date and currency, DOM helpers, storage
│   ├── styles/                 # Base CSS: reset, design tokens, shared layout
│   │                           # and typography primitives
│   ├── storefront/             # Customer-facing application
│   │   ├── pages/              # Store pages: home, catalog, product, cart, checkout, order
│   │   ├── templates/          # Per-category storefront templates
│   │   │                       # (food, fashion, electronics, …), selected by the store's category
│   │   └── components/         # Storefront-only pieces: product card, cart line, category nav
│   └── dashboard/              # Merchant dashboard application
│       ├── pages/              # Dashboard screens: products, orders, customers,
│       │                       # store settings, subscription
│       └── components/         # Dashboard-only pieces: data table, side nav, form controls
├── .editorconfig
├── .gitignore
└── README.md
```

Folder responsibilities in one line each:

| Folder | Owns | Must not contain |
| --- | --- | --- |
| `src/api` | URLs, request shape, error mapping | UI, DOM access |
| `src/components` | Generic, reusable UI | Business rules |
| `src/config` | Environment values | Secrets |
| `src/utils` | Pure helpers | Fetch calls, DOM markup |
| `src/styles` | Tokens and shared CSS | Page-specific rules |
| `src/storefront` | Everything a customer sees | Dashboard code |
| `src/dashboard` | Everything a merchant sees | Storefront code |

## Running the frontend locally

There is nothing to run yet — the folders are empty on purpose. When the first storefront and
dashboard entry points exist, they will be plain static files, served by any static file server from
the repository root, for example:

```
python3 -m http.server 8080
```

then open `http://localhost:8080`. No install step, no build step, no environment variables.

## How the frontend will talk to the backend

The backend is a separate service in `TajerBox-Backend` (ASP.NET Core Web API). The frontend will
call it over HTTPS with `fetch`, and every call goes through `src/api`:

- `src/api/http.js` owns the base URL (read from `src/config`), default headers, JSON handling and
  turning HTTP errors into one consistent error shape.
- `src/api/endpoints/*` exposes one function per operation — `listProducts(storeSlug)`,
  `createOrder(payload)` — so pages never assemble URLs themselves.
- The dashboard sends the merchant's credentials with its requests; the storefront reads public
  store data and submits guest checkout orders.
- Which store a request belongs to is decided by the **host name** the storefront is served on, not
  by an id the browser chooses. The frontend never sends a store identifier it selected itself.

The concrete API contract does not exist yet. It will be defined in the backend repository, and this
layer is where the frontend will follow it.

## Storefront and dashboard, side by side

| | Storefront | Dashboard |
| --- | --- | --- |
| Audience | The merchant's customers | The merchant |
| Access | Public, anonymous, guest checkout | Authenticated |
| Look | Chosen template + brand identity of that store | One consistent product UI |
| Varies by business category | Yes — templates per category | No |
| Lives in | `src/storefront` | `src/dashboard` |

## Working in this repository

- `main` is the default branch and is protected: changes arrive through pull requests from feature
  branches, never as direct pushes.
- Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, …).
- Force pushes to `main` and deletion of `main` are blocked.
- Keep the storefront and the dashboard independent. Shared code belongs in the shared folders, and
  only when at least two places genuinely need it.
