# Node.js Express + Sequelize Boilerplate

A clean and production-ready boilerplate for building REST APIs using **Node.js**, **Express**, **Sequelize ORM**, and **express-validator**, with environment management via **dotenv** and a **Quick Test REST Client** setup for **Visual Studio Code**.

---

## 🚀 Features

* Express.js REST API structure
* Sequelize ORM (MySQL / PostgreSQL / SQLite supported)
* Request validation using express-validator
* Environment-based configuration using dotenv
* Centralized error handling
* Modular folder structure (routes, controllers, models)
* Ready-to-use REST Client tests for VS Code

---

## 📁 Project Structure

```
project-root/
│
├── config/
│   │   └── envConfig.js
│   │   └── migrationConfig.js
├── env/
│   │   ├── env.development.js
│   │   └── env.production.js
│── src/│   
│   ├── controllers/
│   │   └──authController.js
│   │   └──userController.js
│   ├── models/
│   │   ├── index.js
│   │   └── profileModel.js
│   │   └── roleModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   └── authRoutes.js
│   │   └── userRoutes.js
│   ├── validator/
│   │   └── userValidator.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   │   └── errorMiddleware.js
│   │   └── validatorMiddleware.js
│   ├── utils/
│   │   └── auth
│   │   └── error
│   └── server.js
├── rest-client/
│   └──auth.rest
│── public/
│   └──index.html
│── seeders/
│   └──data.js
├── .sequelizerc
├── package.json
├── server.js
└── README.md
```

---

## 🧩 Tech Stack

* **Node.js**
* **Express.js**
* **Sequelize ORM**
* **express-validator**
* **dotenv**
* **VS Code REST Client Extension**

---

## ⚙️ Installation

```bash
npm install
```
## 🔐 Environment Variables

Develpment and production based environment variable(PORT, Database credentials...) configured at `env/.env.development` and `env/.env.production`

---

## 🗄️ Sequelize Configuration

`src/model/index.js`

* Automatically loads DB config from `.env`
* Supports multiple dialects
* Syncs models on startup (configurable)


🌱 Sequelize Seeders (Initial Roles)

This boilerplate includes support for Sequelize seeders to create initial master data such as roles (admin, manager, user). This ensures required roles are available as soon as the application starts.

```bash
npm run seed:up
```
---

## ▶️ Running the App

```bash
npm run start
```

Server will start at:

```
http://localhost:4000
```

---

## ✅ Validation with express-validator

Validators are placed inside the `validators/` folder and used directly in routes.

Example:

* Validates required fields
* Sanitizes request body
* Returns structured validation errors

---

## 🧪 Quick Test REST Client (VS Code)

This project includes ready-to-use REST API tests using the **REST Client** extension.

### 📌 Prerequisite

Install VS Code Extension:

👉 **REST Client** (by Huachao Mao)

---

### 📂 REST Client Folder

```
rest-client/
└── auth.rest
```

---

## 🛑 Error Handling

* Centralized error middleware
* Handles validation, DB, and runtime errors
* Consistent API error response format

---

---

## 🔐 Authentication & Authorization

The boilerplate supports **JWT-based authentication** with **role-based authorization (RBAC)**.

---

## 🧠 Best Practices Included

* Environment-based configs
* Clean separation of concerns
* Scalable folder structure
* Easy-to-extend validation layer

---

Happy coding! 💻🚀


