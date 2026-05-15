# Employee Management System (Spring Boot + JWT + React)

A professional full-stack application built to manage employee records securely using JWT authentication and a premium React dashboard.

## 🚀 Key Features
- **Secure Authentication**: JWT-based login and registration.
- **Role-Based Access**: Admins can manage employees; Users can only view.
- **Advanced CRUD**: Create, Read, Update, and Delete with Pagination and Sorting.
- **Premium UI**: Modern, responsive dashboard with animations and glass-morphism.

---

## 🧱 Step 1: Check your "Tools" (Prerequisites)
Before we start, ensure your computer has the right tools. You can use **PowerShell** (recommended) or **CMD**. Run:
- **Java**: `java -version`
- **Maven**: `mvn -version`
- **Node/npm**: `node -v` and `npm -v`
- **MySQL**: `mysql --version`

## 🗄️ Step 2: Create the Database via Terminal
You don't need MySQL Workbench. Use your terminal:
1. **Log into MySQL**: `mysql -u root -p`
   *(If you are in PowerShell, ensure you are in a standard session)*
2. **Create Database**: `CREATE DATABASE employee_db;`
3. **Exit**: `exit;`
4. **Link to Code**: Open `src/main/resources/application.properties` and update the `username` and `password` to match your MySQL credentials.

## ⚙️ Step 3: Start the Backend (The "Brain")
1. Open a terminal in the root folder (`e:\Java_SpringBoot_Assignment`).
2. Run: `mvn spring-boot:run`
3. **What's happening?**: Maven downloads dependencies and Hibernate automatically creates the tables in MySQL. The server starts at `http://localhost:8080`.

## 🎨 Step 4: Start the Frontend (The "Face")
1. Open a **NEW** terminal (Keep the backend running!).
2. Go to the frontend folder: `cd frontend`
3. **Install** (First time only): `npm install`
4. **Run**: `npm run dev`
5. **View**: Open `http://localhost:5173` in your browser.

## 🧪 Step 5: Test with Postman (The "Audit")
1. **Import**: Drag and drop `Postman_Collection.json` into Postman.
2. **Signup**: Run the "Signup" request to create an Admin user.
3. **Signin**: Run "Signin" to get your JWT Token. Postman saves this automatically.
4. **Create**: Run "Create Employee" to add your first record!

---

## 📂 Project Structure Simplified
- **Entities**: Blueprints for your database tables.
- **Repositories**: Connectors that talk to MySQL.
- **Security (JWT)**: The "Lock and Key" ensuring data safety.
- **Controllers**: The "Waiters" handling requests between the screen and the backend.

---

## 👤 Author
Developed as part of the Spring Boot Professional Assignment.
