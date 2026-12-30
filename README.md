# Focus

[![CI](https://github.com/Matayoh14/Focus/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Matayoh14/Focus/actions/workflows/ci.yml)

A productivity web application to help users manage workloads. Its main features include the ability to save & re-use multi-stage routines, playing locally stored music during focus sessions and keeping a record of session history.

## Status

In-Progress --- Look to [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md) for more details on individual steps.

- [ ] Discovery and technical spikes
- [ ] Project foundation
- [ ] Accounts and task management
- [ ] Timer engine
- [ ] Timer routines
- [ ] Local music
- [ ] Integrated focus sessions
- [ ] History and statistics
- [ ] PWA and multi-device polish
- [ ] Portfolio release

## Tech Stack (PLANNED)

- Frontend - React/TypeScript
- Backend - Java + Spring Boot
- Build Tooling - Vite
- API - REST
- ORM - Spring Data JPA / Hibernate
- Persistence - PostgreSQL
- Packaging - Docker

## Getting Started

### Prerequisites

- Java 25
- Node.js 24
- Docker Desktop

Maven isn't required as the project includes the Maven Wrapper.

### 1. Clone the Repository

```powershell
git clone https://github.com/Matayoh14/Focus.git
cd Focus
```

### 2. Start the Database

Create your local settings file from the repository root:

```powershell
Copy-Item .env.example .env
```

Open `.env` and set `DB_PASSWORD` to any password you like. It's only used by your local database.

| Variable      | Purpose               | Default               |
| ------------- | --------------------- | --------------------- |
| `DB_USERNAME` | Database user         | `focus`               |
| `DB_PASSWORD` | Database password     | None, you must set it |
| `DB_PORT`     | Port on your computer | `5433`                |

With Docker Desktop running, start PostgreSQL:

```powershell
docker compose up -d
```

The tables are created automatically when the backend starts.

### 3. Start the Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The API runs at http://localhost:8081.
On macOS or Linux, use `./mvnw` instead of `.\mvnw.cmd`.

### 4. Start the Frontend

In a second terminal, from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5174. The page shows **Online** when it can reach the backend.

## Running Checks

| Folder     | Command           | Purpose              |
| ---------- | ----------------- | -------------------- |
| `backend`  | `.\mvnw.cmd test` | Run backend tests    |
| `frontend` | `npm run lint`    | Check code quality   |
| `frontend` | `npm run build`   | Type-check and build |

Note: Backend tests need Docker to be running.

## Other Helpful Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [Technical Design](docs/TECHNICAL_DESIGN.md)
