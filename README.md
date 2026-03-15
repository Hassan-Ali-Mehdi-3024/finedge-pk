<div align="center">

# 🏦 FinEdge PK
**A Modern Banking Dashboard Frontend**

[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-%23f69220.svg?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)

</div>

---

## 📖 Overview

**FinEdge PK** is a comprehensive, responsive, and robust banking dashboard frontend. Created with a focus on clean architecture, the dashboard handles mock banking data flawlessly with type safety, providing polished user experiences for managing accounts, viewing transfers, paying bills, and exploring financial products.

---

## ✨ Key Features

- **📱 Fully Responsive Layout**: Adaptive Sidebar & Header catering perfectly to both mobile and desktop screens.
- **🛣️ Dynamic Routing**: Client-side routing managed by React Router v6.
- **🎨 Accessible UI Components**: Built on top of Radix UI primitives, coupled with `class-variance-authority` (CVA) for scalable, variant-driven components.
- **💅 Utility-First Styling**: Styled entirely with Tailwind CSS using a custom design token palette (`src/index.css`).
- **🛡️ Type-Safe Data**: Strongly typed static domain interfaces mapping mock banking structures seamlessly.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/en/main)
- **Formatting & Linting**: ESLint + Prettier
- **Package Manager**: [pnpm](https://pnpm.io/) *(Mandatory)*

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── layout/       # App shell components (Header, Sidebar, MainLayout)
│   └── ui/           # Reusable UI primitives (Buttons, Cards, Inputs, etc.)
├── data/             # Static mock banking data & TypeScript domain interfaces
├── hooks/            # Custom React hooks (e.g., use-mobile)
├── lib/              # Utility functions (e.g., cn() merging tool)
├── pages/            # Routable feature pages (Dashboard, Transfers, etc.)
├── App.tsx           # Route definitions and global wrappers
└── index.css         # Global Tailwind directives & custom CSS variables
```

---

## 🚀 Getting Started

### Prerequisites

This project enforces the use of **pnpm** for strict dependency management. Do not use `npm` or `yarn`.

```bash
# Install pnpm globally if you haven't already
npm install -g pnpm
```

### Installation & Development

1. **Clone the repository** and navigate into the directory.
2. **Install dependencies**:
   ```bash
   pnpm install --prefer-offline
   ```
3. **Start the local development server**:
   ```bash
   pnpm dev
   ```
4. **Open your browser** at `http://localhost:5173`.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Vite development server. |
| `pnpm build` | Compiles TypeScript and builds the app for production. |
| `pnpm build:prod`| Specially builds with `BUILD_MODE=prod` for Vite plugins. |
| `pnpm lint` | Runs ESLint to check for code quality and errors. |
| `pnpm preview` | Boots up a local web server to preview the production build. |
| `pnpm clean` | Removes `node_modules` cache, lockfiles, and cleans the store. |

---

## ⚠️ OS-Specific Notes (Windows)

Some build scripts in `package.json` utilize Linux/Mac commands like `rm -rf`. These will fail silently or explicitly in native **Windows PowerShell**. 

If `pnpm build` fails while running on PowerShell, we highly recommend using **Git Bash** or **WSL**. Alternatively, you can run the safe PowerShell equivalent manually:

```powershell
if (Test-Path node_modules/.vite-temp) { Remove-Item -Recurse -Force node_modules/.vite-temp } ; pnpm exec tsc -b ; pnpm exec vite build
```

---

## 🤝 Contributing

When contributing to this project, please adhere to the internal UI style conventions. Review the workspace instructions at `.github/copilot-instructions.md` for details surrounding architecture boundaries, safe window-friendly command structures, and best practices.
