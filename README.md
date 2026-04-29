
#  Full-Stack Task Manager 

**Project Name:** Full-Stack Development Course - Week 8  
**Developer:** K.N.V.S.R Abijith  
**Date:** April 29, 2026  
**Tech Stack:** React 18, TypeScript, Tailwind CSS, Java 21, Spring Boot 3.x, Spring Data JPA, PostgreSQL 15, Vite  

---

##  1. Project Overview & Objectives

**Project Description**
The Full-Stack Task Manager is a modern, web-based application developed using a decoupled architecture. It serves as an interactive Kanban-style workflow manager, handling the creation, retrieval, updating, and deletion (CRUD) of personal tasks. The system utilizes React for a dynamic, drag-and-drop frontend and Java Spring Boot for a robust RESTful backend, ensuring data is permanently stored in a PostgreSQL relational database.

**Core Objectives**
* **Interactive Frontend UI:** Responsive, dark-mode React frontend featuring drag-and-drop task management using `@hello-pangea/dnd`.
* **RESTful Architecture:** Clean, resource-oriented API endpoints to manage task states and handle Cross-Origin Resource Sharing (CORS) securely.
* **Authentication & Routing:** Secure, token-based authentication system with a React "Bouncer" enforcing protected routing.
* **Object-Relational Mapping (ORM):** Spring Data JPA and Hibernate map Java objects to PostgreSQL database tables for data persistence.

---

##  2. Setup and Installation

### Prerequisites
* **Java 21+** installed and configured on your system path.
* **Node.js & npm** installed to run the Vite development server.
* **PostgreSQL 15+** installed and running locally.

### Installation Steps

1. **Extract and Open the Project:**
   * Extract the `week8-task-manager-fullstack` folder.
   * Open the root folder in VS Code.

2. **Database Setup:**
   * Open pgAdmin and create a new database named `task_management`.
   * Ensure the credentials in `backend/src/main/resources/application.properties` match your local PostgreSQL setup.

3. **Run the Backend (Spring Boot):**
   ```bash
   cd backend
   .\mvnw.cmd spring-boot:run
   # The API will start on http://localhost:8080
   ```

4. **Run the Frontend (React/Vite):**
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   npm run dev
   # The UI will start on http://localhost:5173
   ```

---

##  3. Code Structure

The project strictly adheres to separation of concerns, dividing the application into distinct Client and Server layers:

```text
week8-task-manager-fullstack/
├── backend/                              # Spring Boot Server
│    ├── src/main/java/com/taskmanager/
│    │    ├── controller/                 # API Routing Layer 
│    │    ├── model/                      # DB Mapping classes (Hibernate)
│    │    └── repository/                 # Data Access Layer 
│    └── src/main/resources/
│         └── application.properties      # DB configurations
│
└── frontend/                             # React Web Client
     ├── src/
     │    ├── pages/                      # View Layer (Login, Dashboard)
     │    ├── App.tsx                     # Main Router & ProtectedRoute Bouncer
     │    └── main.tsx                    # React Entry Point
     └── package.json                     # Frontend dependencies
```

---

## 📸 4. Visual Documentation

### A. Invalid Login Handling (401 Unauthorized)
The system intercepts incorrect credentials and prevents access.
![Invalid Login](1.jpeg)

### B. Secure Login Process
Authorized users enter their registered credentials to request an access token.
![Secure Login](2.jpeg)

### C. The Empty Dashboard (Protected Route)
Upon successful authentication, the user is routed to the Task Board, initialized by fetching data from PostgreSQL.
![Empty Dashboard](3.jpeg)

### D. Task Creation & Drag-and-Drop Management
Users populate the board by creating tasks, which can be smoothly dragged between columns. The backend updates the database in real-time.
![Task Management](4.jpeg)

### E. Task Deletion Confirmation
To prevent accidental data loss, a browser-level confirmation prompt triggers before executing the database DELETE query.
![Delete Confirmation](5.jpeg)

### F. Successful Deletion & Live Statistics
Upon confirmation, the task is permanently removed. The top-left statistics counter automatically updates.
![Live Stats](6.jpeg)

### G. Secure Logout
Clicking the red "Logout" button destroys the local authentication token and immediately redirects back to the public login screen.
![Logout](7.jpeg)

---

##  5. Technical Details & Advanced Implementation

* **Protected Routing:** A `ProtectedRoute` wrapper component intercepts routing attempts and checks `localStorage` for a valid session token.
* **Optimistic UI Updates:** React state is updated instantly upon a task drop to maintain a fluid user experience, while an asynchronous Axios `PUT` request runs in the background.
* **CORS Configuration:** Spring Boot controllers implement `@CrossOrigin(origins = "http://localhost:5173")` to explicitly whitelist the frontend domain.

---

##  6. Testing Evidence

| Endpoint / Action | Method | Scenario | Expected Status | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/api/auth/login` | POST | Invalid credentials | 401 Unauthorized |  Pass |
| `/api/auth/login` | POST | Valid credentials | 200 OK (Token Given) |  Pass |
| React Router | URL | Direct access to `/dashboard` | Redirect to `/` |  Pass |
| `/api/tasks` | POST | Create new task | 200 OK | ✅ Pass |
| `/api/tasks/{id}/status` | PUT | Drag task to new column | 200 OK |  Pass |
| `/api/tasks/{id}` | DELETE | Click trash icon on a task | 200 OK |  Pass |

---

##  7. Conclusion
This project successfully demonstrates advanced full-stack development competencies using the React and Spring Boot ecosystems. Transitioning from isolated frontend or backend applications to a fully integrated system required a deep understanding of stateless REST communication, Cross-Origin policies, and asynchronous state management.
