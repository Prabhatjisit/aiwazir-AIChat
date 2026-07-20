# AIWazir - Enterprise AI Solutions for Modern Businesses

A production-ready enterprise AI chat platform built with **.NET 9** (Web API) and **Angular 20** (standalone components). It includes JWT authentication, real-time streaming chat via SignalR, multi-model AI selection, file uploads, dashboards, and an admin panel.

## Features

- 🔐 **JWT Authentication** with refresh tokens, role-based access (User/Admin), and Google/Microsoft OAuth placeholders.
- 💬 **Real-time AI Chat** with SignalR streaming, conversation history, pin/rename/delete, and Markdown rendering.
- 🤖 **Multi-Model Support** for GPT, Claude, Gemini, Llama, Mistral, DeepSeek, and Qwen.
- 📁 **Secure File Uploads** for documents (PDF, DOCX, TXT, XLSX) and images.
- 📊 **Dashboards** with Chart.js analytics for users and administrators.
- 🎨 **Modern UI** with Angular Material, dark/light themes, responsive design.
- 🏗️ **Clean Architecture** with Domain, Application, Infrastructure, and API layers.
- ✅ **Rate limiting**, global error handling, CORS, and Swagger documentation.

## Project Structure

```
aiwazir/
├── src/
│   ├── Aiwazir.Api/              # ASP.NET Core 9 Web API
│   ├── Aiwazir.Application/      # Business logic, DTOs, interfaces, services
│   ├── Aiwazir.Domain/           # Entities, enums
│   └── Aiwazir.Infrastructure/   # EF Core, repositories, identity, AI providers
├── tests/Aiwazir.Tests/          # xUnit tests
├── client/                       # Angular 20 frontend
└── Aiwazir.sln
```

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/) and npm
- [SQL Server](https://www.microsoft.com/en-us/sql-server) or [SQL Server Express](https://go.microsoft.com/fwlink/?linkid=2216019) (or use Docker)

## Quick Start

### 1. Clone and Configure

```bash
cd aiwazir
```

Edit `src/Aiwazir.Api/appsettings.json` with your SQL Server connection string and a strong JWT key.

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=AiwazirDb;User Id=sa;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  },
  "JwtSettings": {
    "Key": "YOUR_LONG_RANDOM_KEY_MIN_32_CHARS",
    "Issuer": "AIWazir",
    "Audience": "AIWazirUsers",
    "ExpiryMinutes": 15,
    "RefreshExpiryDays": 7
  }
}
```

### 2. Run the Backend

```bash
cd src/Aiwazir.Api
dotnet ef database update
dotnet run
```

The API will be available at `https://localhost:5001` and `http://localhost:5000`.

Swagger UI: `https://localhost:5001/swagger`

### 3. Run the Frontend

```bash
cd client
npm install
npm start
```

The Angular app will be available at `http://localhost:4200`.

### 4. Seed an Admin User (optional)

Register via the UI or create a user directly in the database, then set `Role = 'Admin'` in the `Users` table.

## Environment Variables

For production, override these environment variables instead of editing `appsettings.json`:

| Variable | Purpose |
|----------|---------|
| `ConnectionStrings__DefaultConnection` | SQL Server connection string |
| `JwtSettings__Key` | JWT signing key (min 32 chars) |
| `OpenAI__ApiKey` | OpenAI API key |
| `Anthropic__ApiKey` | Anthropic API key |
| `Google__ClientId` | Google OAuth client ID |
| `Microsoft__ClientId` | Microsoft OAuth client ID |

## AI Provider Integration

The `ChatService` uses `IAiProviderFactory` to select an AI client based on the chosen model. The factory currently contains stub implementations for OpenAI, Anthropic, and Gemini. To connect to real providers:

1. Add the corresponding NuGet package (e.g., `OpenAI`, `Anthropic.SDK`, `Google_GenerativeAI`).
2. Implement `StreamAsync` in the client class under `src/Aiwazir.Infrastructure/Services/`.
3. Add API keys to `appsettings.json` or environment variables.

## Deployment

### Backend

```bash
cd src/Aiwazir.Api
dotnet publish -c Release -o ./publish
```

Run the published app:

```bash
cd ./publish
./Aiwazir.Api
```

### Frontend

```bash
cd client
npm run build
```

Serve the contents of `client/dist/aiwazir-client/` with any static web server or host it directly from the ASP.NET backend.

### Docker (future)

A `Dockerfile` and `docker-compose.yml` can be added to containerize the API, frontend, and SQL Server.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Revoke refresh token |
| GET | `/api/conversations` | List conversations |
| GET | `/api/conversations/{id}` | Get conversation details |
| POST | `/api/conversations/{id}/pin` | Pin/unpin conversation |
| POST | `/api/uploads/document` | Upload a document |
| POST | `/api/uploads/image` | Upload an image |
| GET | `/api/dashboard/user` | User dashboard stats |
| GET | `/api/dashboard/admin` | Admin dashboard stats |
| GET | `/api/admin/users` | List users (admin) |
| GET | `/api/admin/stats` | Platform stats (admin) |
| WS | `/hubs/chat` | SignalR real-time chat hub |

## Screenshots

(Include screenshots of the landing page, chat, dashboard, and admin panel here.)

## License

MIT
