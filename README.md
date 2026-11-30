# SmarthomeFrontend

The React + Vite frontend for the Smarthome project.

## Prerequisites

Make sure you have the following software installed before you begin:

- [Node.js](https://nodejs.org/) (v20.19+, v22.12+, or the latest LTS version)
- npm (included automatically with Node.js)
- [Git](https://git-scm.com/)
- The running **smarthome-backend** API (`http://localhost:5100`) and SQL Server Docker container (see the backend README)

Verify your installed versions in the terminal:

```bash
node -v
npm -v
```

## Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Smartenvironment5/SmarthomeFrontend](https://github.com/Smartenvironment5/SmarthomeFrontend)
   cd SmarthomeFrontend
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root folder (`SmarthomeFrontend/.env`) — or copy `.env.example` if present — and set the backend URL (without a trailing slash):
   ```env
   VITE_API_BASE_URL=http://localhost:5100
   ```
   > **Note:** Restart the dev server (`Ctrl + C`, then `npm run dev`) whenever you edit `.env`.

## Running the Project

1. Make sure Docker Desktop, the database, and the backend API are running on `http://localhost:5100`.
2. Start the local frontend development server:
   ```bash
   npm run dev
   ```
3. Open the URL displayed in your terminal (default: `http://localhost:5173`). Press `Ctrl + C` in the terminal to stop the server.

## Project Structure

```text
src/
├── api/          # API client and service modules (auth, sensor, user)
├── assets/       # Static images and icons
├── components/   # Reusable UI, layout, sensor cards, and Chart.js graphs
├── context/      # React Context providers (e.g., AuthContext)
├── pages/        # Route-level pages (Landing, Login, Register, Dashboard, Profile)
└── utils/        # Helper functions (formatters, validators)
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server with hot-reload |
| `npm run build` | Builds the application for production into the `dist/` folder |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check the code for errors |

## Troubleshooting (Windows)

**PowerShell blocks `npm` (`running scripts is disabled on this system`):**
Run this once in PowerShell to allow local scripts for your user account, then try again:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Error about `Cannot find native binding`:**
Remove `node_modules` and `package-lock.json`, then reinstall dependencies:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

**`Failed to fetch` when connecting to the backend:**
- Verify `VITE_API_BASE_URL=
