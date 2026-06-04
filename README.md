# Football League Manager

Proiect realizat pentru gestionarea unei ligi de fotbal.

## Tehnologii Utilizate

### Backend:
* **Framework:** ASP.NET Core Web API
* **Bază de date:** Entity Framework Core (SQLite)
* **Autentificare:** ASP.NET Core Identity & JWT (JSON Web Tokens)
* **Arhitectură:** Clean Architecture (DTOs, Repository, Service Layer)

### Frontend:
* **Framework:** Angular (SPA)
* **Comunicare:** HttpClient (RxJS)
* **Securitate:** AuthGuard & LocalStorage token management

##  Funcționalități Implementate

*  **Rest API:** Endpoint-uri securizate pentru CRUD (Echipe & Jucători).
*  **Autentificare:** Roluri `Admin` și `User`.
*  **Middleware:** Gestionare globală a erorilor.
*  **Logging:** Monitorizarea activității în controllere (`ILogger`).
*  **Data Seeding:** Creare automată a contului de Admin.
*  **Frontend Protejat:** Rute securizate prin AuthGuard.

##  Structura Proiectului

```text
FootballLeagueManager/
├── Controllers/          # API Endpoints
├── Services/             # Logica de business
├── Repositories/         # Accesul la date
├── DTOs/                 # Data Transfer Objects
├── Middlewares/          # Exception Handling
├── FootballLeagueFrontend/ # Aplicația Angular
└── Program.cs            # Configurarea serviciilor și DI
```

##  Instrucțiuni de Rulare

### 1. Backend (.NET)
1. Deschide soluția `.sln` în Visual Studio 2022.
2. Asigură-te că `DefaultConnection` din `appsettings.json` pointează către un fișier local valid.
3. Rulează aplicația apăsând butonul de **Run**. API-ul va porni pe `https://localhost:7xxx`.

### 2. Frontend (Angular)
1. Deschide un terminal în folderul `FootballLeagueFrontend`.
2. Pornește aplicația:
```ng serve```
3. Accesează `http://localhost:4200` în browser.

## Autentificare (Admin implicit)

Aplicația creează automat un cont de administrator la prima rulare:
* **Email:** `admin@liga.com`
* **Parolă:** `Admin123!`
