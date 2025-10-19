# 🚀 A Dynamic Full-Stack Blog Platform

### **Developed by Aotmick Hassan**

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

---

## 🌟 Welcome!

Welcome to this high-performance, full-stack blog project. This isn't just a simple blog; it's a demonstration of a modern, decoupled web architecture.

The project is intelligently separated into two distinct parts:

1.  **A powerful, API-driven backend** built with **Laravel (PHP)**.
2.  **A beautiful, reactive frontend** built with **Vue.js**.

This separation means the backend can serve data to any client (web, mobile app, etc.), while the frontend provides a blazing-fast, app-like user experience.

---

## ✨ Core Features

* **Decoupled Architecture:** A true API-first design.
* **Full Blog Functionality:** Complete CRUD (Create, Read, Update, Delete) for posts.
* **User Authentication:** Secure user registration and login (ready for JWT or Sanctum).
* **Reactive UI:** A seamless and fast user experience powered by Vue.js, with no full-page reloads.
* **Lightweight Database:** Uses **SQLite** for simple setup and portability.

---

## 🛠️ The Tech Vault: Stack & Architecture

This project's power comes from its "headless" or "decoupled" structure. The two pieces communicate over a RESTful API.

### 🔌 **Backend (The "Engine")**

* **Framework:** [Laravel (PHP)](https://laravel.com/)
* **Purpose:** Serves as a pure JSON API. It handles all business logic, database interactions, and authentication.
* **Templating:** [Blade](https://laravel.com/docs/blade) (Used for core logic, email templates, or initial bootstrapping if needed).

### 🖥️ **Frontend (The "Cockpit")**

* **Framework:** [Vue.js](https://vuejs.org/)
* **Purpose:** Acts as the client. It consumes the Laravel API to display data and manage all user interactions.
* **Language:** [JavaScript (ES6+)](https://www.javascript.com/)

### 🗃️ **Database**

* **DB:** [SQLite](https://www.sqlite.org/index.html)
* **Why?** It's a serverless, zero-configuration, file-based database. This makes the project incredibly easy to set up and run locally without needing a separate database server.

---

## 🔥 Fire It Up: Local Installation

Since the frontend and backend are separate, you'll need to run them in two separate terminal sessions.

### 1. Backend Setup (Laravel API)

First, let's get the engine running.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-project.git](https://github.com/your-username/your-project.git)
    cd your-project/backend-directory
    ```

2.  **Install PHP dependencies:**
    ```bash
    composer install
    ```

3.  **Create your environment file:**
    ```bash
    cp .env.example .env
    ```

4.  **Generate your application key:**
    ```bash
    php artisan key:generate
    ```

5.  **Set up your database (SQLite):**
    * Create the database file:
        ```bash
        touch database/database.sqlite
        ```
    * In your `.env` file, make sure the database connection is set to `sqlite` and the path is correct. It should look like this (remove all other `DB_` variables):
        ```env
        DB_CONNECTION=sqlite
        DB_DATABASE=YOUR_ABSOLUTE_PATH_TO/database/database.sqlite
        ```
        *(Tip: Run `pwd` in your terminal to get the absolute path to your project's root.)*

6.  **Run the database migrations (and seed, if you have it):**
    ```bash
    php artisan migrate --seed
    ```

7.  **Start the server:**
    ```bash
    php artisan serve
    ```
    🎉 **Your Laravel API is now running at `http://localhost:8000`!**

---

### 2. Frontend Setup (Vue.js Client)

Now, in a **new terminal**, let's get the user interface running.

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../frontend-directory
    ```

2.  **Install Node.js dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your environment file:**
    * Create a `.env.local` file in the frontend directory.
    * Add the URL of your backend API so Vue knows where to send requests:
        ```env
        # .env.local
        VITE_API_BASE_URL=http://localhost:8000
        ```
        *(Note: The variable name `VITE_API_BASE_URL` might be different based on your project. Adjust as needed.)*

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open your browser:**
    🎉 **Your Vue.js frontend is now live at `http://localhost:5173` (or a similar port)!**

---

## 👤 Credits

This project was architected and developed with ❤️ by **Aotmick Hassan**.
