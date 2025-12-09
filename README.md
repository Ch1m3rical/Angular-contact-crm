# Contact CRM

Contact CRM is a small but complete contact management application built with Angular 20 and TypeScript.  
It is designed as an internal mini-CRM to manage students, partners, companies and other contacts locally, using only `localStorage` for persistence.

## Features

- Full contact management (create, edit, delete)
- Contact details with notes and metadata
- Favorite contacts and dedicated favorites view
- Categories management (CRUD) with color and validation
- Filtering by name, category and favorites
- Sorting by name or creation date
- JSON import/export for contacts & categories
- Local persistence using `localStorage`
- Reactive Forms with strict validation
- Modular routing and feature-based architecture
- Simple and clean UI without any external component library

## Technologies

- Angular 20 (TypeScript, strict mode)
- RxJS
- ESLint + Prettier
- HTML5 / CSS3 (no external UI library)
- LocalStorage API

## Installation

```bash
git clone git@rendu-git.etna-alternance.net:module-10190/activity-54560/group-1067259.git
cd group-1067259/IDV-ANGU/day03/contact-crm
npm install
```
x
## Run the project

```bash
npm start
```

The app will be available at `http://localhost:4200/` by default.
The start script automatically disables the Console Ninja devtool hook so the Angular dev server can run without needing that browser extension.

## Architecture & Design Choices

- **Feature-first structure**: `features/contacts`, `features/categories`, `features/favorites`, `features/dashboard`.
- **Core layer**: reusable services, models, validators, pipes, directives, guards and resolvers.
- **Shared layer**: shared UI components (header, footer).
- **LocalStorageService**: single responsible service for reading/writing JSON data.
- **Reactive forms only**: all forms use `FormGroup` / `FormControl` with custom validators for email and phone.
- **No external UI library**: all the layout and components are plain Angular + CSS.
- **Ready for backend migration**: contact and category services are structured to be easily replaced by HTTP calls later.
- **Backup-friendly**: a dedicated data transfer service handles JSON import/export with validation so the app can move data across devices safely.

## Author
Wiktor (https://github.com/Ch1m3rical)
