# Employee Management System (Full-Stack)

A professional Full-Stack application built with **Spring Boot** and **React**, featuring secure **JWT Authentication**, CRUD operations, and advanced data handling (Pagination & Sorting).

## 🎯 Objective
To build a secure and scalable system for managing employee records, demonstrating proficiency in Spring Boot, JPA/Hibernate, MySQL, and modern Frontend development.

## 🚀 Technology Stack
- **Backend:** Java 11+, Spring Boot, Spring Data JPA, Spring Security
- **Frontend:** React, TypeScript, Vite, Framer Motion (Animations)
- **Database:** MySQL
- **Security:** JWT (JSON Web Tokens), BCrypt Password Hashing
- **Build Tool:** Maven
- **Testing:** JUnit 5, Mockito, Postman

## ✨ Key Features
- **User Management:** Secure Signup and Login with encrypted passwords.
- **JWT Authorization:** Role-based access control to protect sensitive data.
- **Employee CRUD:** Create, Read, Update, and Delete employee profiles.
- **Advanced Listing:** Dynamic pagination and sorting for large datasets.
- **Modern UI:** Responsive "Glass-morphism" design with smooth transitions.

---

## 🛠️ How to Run Locally

### 1. Database Setup (MySQL) (I have open MySQL in terminal)
1. Open your MySQL terminal or Workbench. (I have open MySQL in terminal)
   ```sql
   mysql -u root -p
   ```
3. Create the database:
   ```sql
   CREATE DATABASE employee_db;
   ```
   ```sql
   exit;
   ```
   ```powershell
   mvn spring-boot:run
   ```
4. Update `src/main/resources/application.properties` with your MySQL username and password.

### 2. Start Backend
1. Open a terminal in the project root.
2. Run the command:
   ```powershell
   mvn spring-boot:run
   ```
   *The backend will start on `http://localhost:8080`.*

### 3. Start Frontend
1. Open a new terminal in the `frontend` folder.
   ```powershell
   cd frontend
   ```
3. Install dependencies:
   ```powershell
   npm install
   ```
4. Start the dev server:
   ```powershell
   npm run dev
   ```
   *The frontend will start on `http://localhost:5173`.*

---

## 🧪 Testing

### API Testing (Postman)
- Use the provided `Postman_Collection.json` file.
- It is pre-configured to handle the JWT token automatically after login.
- **Flow:** `Signup` -> `Signin` -> `Manage Employees`.

### Unit Tests
- **Repository Layer:** `EmployeeRepositoryTest.java` (JPA verification)
- **Service Layer:** `EmployeeServiceTest.java` (Business logic verification)
- Run tests using:
  ```powershell
  mvn test
  ```

---

## 📋 API Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/signup` | Public | Register a new user |
| POST | `/api/auth/signin` | Public | Login and get JWT Token |
| GET | `/api/employees` | Authenticated | List employees (Paginated) |
| POST | `/api/employees` | Admin | Create new employee |
| GET | `/api/employees/{id}` | Authenticated | Get employee by ID |
| PUT | `/api/employees/{id}` | Admin | Update employee details |
| DELETE | `/api/employees/{id}` | Admin | Delete an employee |

---

## 👨‍💻 Author
**Samruddhi Kangude**  
*Full-Stack Developer | Spring Boot & React Specialist*
