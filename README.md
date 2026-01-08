<div align="center">

# 📦 InApp - Inventory Management System

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[![GitHub Stars](https://img.shields.io/github/stars/0-Zahard-0/Inventario?style=social)](https://github.com/0-Zahard-0/Inventario)
[![GitHub Forks](https://img.shields.io/github/forks/0-Zahard-0/Inventario?style=social)](https://github.com/0-Zahard-0/Inventario/fork)
[![GitHub Issues](https://img.shields.io/github/issues/0-Zahard-0/Inventario)](https://github.com/0-Zahard-0/Inventario/issues)

**A modern, responsive inventory management application built with React and TypeScript**

[🚀 Features](#-features) •
[📦 Installation](#-installation) •
[🔑 Usage](#-usage) •
[🛠 Tech Stack](#-tech-stack) •
[📁 Project Structure](#-project-structure)

<br />

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="line" width="100%">

</div>

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Key Highlights](#-key-highlights)
- [🚀 Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📦 Installation](#-installation)
- [🔑 Usage](#-usage)
- [📁 Project Structure](#-project-structure)
- [🗃️ API Endpoints](#️-api-endpoints)
- [🎨 Screenshots](#-screenshots)
- [🔧 Environment Variables](#-environment-variables)
- [❓ Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [📝 License](#-license)

---

## 🎯 Overview

**InApp** is a sleek and intuitive inventory management system designed to help businesses track products, monitor stock levels, and generate insightful reports. Built with modern web technologies, it offers a seamless user experience with dark mode support and responsive design.

<div align="center">

### ✨ Key Highlights

| 🔐 Secure Auth | 📊 Dashboard | 📦 Inventory | 📈 Reports |
|:--------------:|:------------:|:------------:|:----------:|
| User authentication with session management | Real-time overview of inventory stats | Full CRUD operations for products | Visual analytics and insights |

</div>

---

## 🚀 Features

<details>
<summary><b>🔐 Authentication</b></summary>

- ✅ Secure login system
- ✅ Session persistence with localStorage
- ✅ Protected routes for authenticated users
- ✅ Auto-redirect for unauthenticated users

</details>

<details>
<summary><b>📊 Dashboard</b></summary>

- ✅ Real-time inventory statistics
- ✅ Quick overview of stock levels
- ✅ Low stock alerts
- ✅ Category distribution charts
- ✅ Total inventory value calculation

</details>

<details>
<summary><b>📦 Inventory Management</b></summary>

- ✅ **Create** - Add new products with details
- ✅ **Read** - View all products in a sortable table
- ✅ **Update** - Edit existing product information
- ✅ **Delete** - Remove products from inventory
- ✅ Search and filter functionality
- ✅ Category-based organization
- ✅ Stock status indicators

</details>

<details>
<summary><b>📈 Reports</b></summary>

- ✅ Inventory value analysis
- ✅ Stock level monitoring
- ✅ Category-wise distribution
- ✅ Product performance metrics

</details>

<details>
<summary><b>🎨 User Experience</b></summary>

- ✅ 🌙 Dark/Light mode toggle
- ✅ 📱 Fully responsive design
- ✅ ⚡ Fast and smooth animations
- ✅ 🎯 Intuitive navigation
- ✅ 🔔 Notification system ready

</details>

---

## 🛠 Tech Stack

<div align="center">

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br><b>React 19</b>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" />
<br><b>TypeScript</b>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=vite" width="48" height="48" alt="Vite" />
<br><b>Vite</b>
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="Tailwind" />
<br><b>Tailwind v4</b>
</td>
</tr>
</table>

</div>

### 📚 Dependencies

| Package | Version | Description |
|---------|:-------:|-------------|
| `react` | ^19.2.0 | UI Library |
| `react-router-dom` | ^7.12.0 | Client-side routing |
| `axios` | ^1.13.2 | HTTP Client |
| `lucide-react` | ^0.562.0 | Beautiful icon library |
| `json-server` | ^1.0.0-beta.3 | Mock REST API |

### 🔧 Dev Dependencies

| Package | Version | Description |
|---------|:-------:|-------------|
| `typescript` | ~5.9.3 | Type safety |
| `eslint` | ^9.39.1 | Code linting |
| `@tailwindcss/postcss` | ^4.1.18 | CSS processing |
| `autoprefixer` | ^10.4.23 | CSS vendor prefixing |

---

## 📦 Installation

### Prerequisites

> ⚠️ Make sure you have the following installed:

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0 or **yarn** >= 1.22.0

### 🚀 Quick Start

```bash
# 1️⃣ Clone the repository
git clone https://github.com/0-Zahard-0/Inventario.git

# 2️⃣ Navigate to project directory
cd Inventario

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the development server
npm run dev

# 5️⃣ In a new terminal, start the backend
npm run backend
```

### 🌐 Access the Application

| Service | URL |
|---------|-----|
| 🖥️ Frontend | http://localhost:5173 |
| 🗄️ Backend API | http://localhost:3000 |

---

## 🔑 Usage

### 👤 Default Credentials

```
📧 Email:    admin@inventario.com
🔒 Password: admin123
```

### 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | 🚀 Start development server |
| `npm run backend` | 🗄️ Start JSON Server API |
| `npm run build` | 📦 Build for production |
| `npm run preview` | 👁️ Preview production build |
| `npm run lint` | 🔍 Run ESLint |

---

## 📁 Project Structure

```
📦 Inventario
├── 📂 public/                    # Static assets
├── 📂 src/
│   ├── 📂 components/
│   │   ├── 📂 atoms/             # Basic UI components
│   │   │   └── ThemeToggle.tsx   # Dark/Light mode toggle
│   │   ├── 📂 molecules/         # Composite components
│   │   └── 📂 organisms/         # Complex components
│   │       └── Sidebar.tsx       # Navigation sidebar
│   ├── 📂 layouts/
│   │   └── DashboardLayout.tsx   # Main layout wrapper
│   ├── 📂 pages/
│   │   ├── Login.tsx             # Authentication page
│   │   ├── Dashboard.tsx         # Main dashboard
│   │   ├── Inventory.tsx         # Product management
│   │   └── Reports.tsx           # Analytics & reports
│   ├── 📂 services/
│   │   └── authService.ts        # Authentication logic
│   ├── 📂 types/                 # TypeScript definitions
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── 📄 db.json                    # Mock database
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 vite.config.ts
└── 📄 README.md
```

---

## 🗃️ API Endpoints

The application uses **JSON Server** to simulate a REST API:

### Products

| Method | Endpoint | Description |
|:------:|----------|-------------|
| `GET` | `/products` | 📋 Get all products |
| `GET` | `/products/:id` | 🔍 Get product by ID |
| `POST` | `/products` | ➕ Create new product |
| `PUT` | `/products/:id` | ✏️ Update product |
| `DELETE` | `/products/:id` | 🗑️ Delete product |

### Users

| Method | Endpoint | Description |
|:------:|----------|-------------|
| `GET` | `/users` | 👥 Get all users |

### 📊 Sample Product Object

```json
{
  "id": "1",
  "name": "MacBook Pro 16 M3",
  "sku": "APP-MBP-16",
  "price": 2499,
  "stock": 12,
  "category": "Electronics",
  "status": "In Stock"
}
```

---

## 🎨 Screenshots

<div align="center">

### 🔐 Login Page
> *Modern and secure authentication interface with dark mode support*

<img src="public/Screenshots/login.png" alt="Login Page" width="80%" style="border-radius: 10px; margin: 20px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">

<br />

### 📊 Dashboard
> *Real-time inventory overview with statistics and charts*

<img src="public/Screenshots/dashboard.png" alt="Dashboard" width="80%" style="border-radius: 10px; margin: 20px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">

<br />

### 📦 Inventory Management
> *Full-featured product management with search and filters*

<img src="public/Screenshots/inventory.png" alt="Inventory Management" width="80%" style="border-radius: 10px; margin: 20px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">

<br />

### 📈 Reports
> *Visual analytics and insights for better decision making*

<img src="public/Screenshots/reports.png" alt="Reports" width="80%" style="border-radius: 10px; margin: 20px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">

</div>

---

## 🔧 Environment Variables

Create a `.env` file in the root directory (optional):

```env
# API Configuration
VITE_API_URL=http://localhost:3000

# App Configuration
VITE_APP_NAME=InApp
```

---

## ❓ Troubleshooting

<details>
<summary><b>🔴 Port 3000 already in use</b></summary>

```bash
# Find and kill the process using port 3000
npx kill-port 3000

# Or change the backend port
npm run backend -- --port 3001
```

</details>

<details>
<summary><b>🔴 Node modules issues</b></summary>

```bash
# Remove node_modules and reinstall
rm -rf node_modules
npm install
```

</details>

<details>
<summary><b>🔴 TypeScript errors</b></summary>

```bash
# Clear TypeScript cache
npx tsc --build --clean
npm run build
```

</details>

---

## 🤝 Contributing

Contributions are what make the open source community amazing! Any contributions you make are **greatly appreciated**.

<details>
<summary><b>📝 Contribution Guidelines</b></summary>

1. **Fork** the project
2. **Create** your feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

</details>

### 💡 Feature Requests

Have an idea? [Open an issue](https://github.com/0-Zahard-0/Inventario/issues/new) with the tag `enhancement`.

### 🐛 Bug Reports

Found a bug? [Report it here](https://github.com/0-Zahard-0/Inventario/issues/new) with the tag `bug`.

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

## 🌟 Show Your Support

<a href="https://github.com/0-Zahard-0/Inventario/stargazers">
  <img src="https://img.shields.io/badge/⭐_Star_this_repo-If_you_find_it_useful!-yellow?style=for-the-badge" alt="Star Badge"/>
</a>

<br /><br />

### 📬 Contact

[![GitHub](https://img.shields.io/badge/GitHub-0--Zahard--0-181717?style=for-the-badge&logo=github)](https://github.com/0-Zahard-0)

---

<sub>Made with ❤️ and ☕ by <a href="https://github.com/0-Zahard-0">Zahard</a></sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer" width="100%"/>

</div>
