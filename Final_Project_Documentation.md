# Final Exam Project: BEST PROGRAMMING PRACTICES AND DESIGN PATTERNS

**Course:** Best Programming Practices and Design Patterns  
**Instructor:** RUTARINDWA JEAN PIERRE  
**Project Topic:** Trade Bridge - B2B Supply Chain & Inventory Management Platform  

---

## PHASE 1: System Analysis and Design

### 1. General Description and Analysis of the Case Study
**Case Study Chosen:** Trade Bridge B2B Supply Chain Platform

**Description:** Trade Bridge is a comprehensive B2B supply chain and inventory management software application. It connects different business entities, primarily Manufacturers, Wholesalers, and Retailers, facilitating seamless business-to-business commerce. The platform acts as a bridge where suppliers can list their inventory and buyers can browse catalogs, place wholesale orders, and track shipments in real-time. It includes role-based access control, integrated inventory management, and notification systems to ensure smooth trading operations.

### 2. Functional Diagram (Internal Working)

The functional architecture of Trade Bridge follows a modern Full-Stack model:
- **Presentation Layer (Frontend):** Developed using Next.js (React) and TailwindCSS. It provides dedicated dashboards for different roles (Admin, Supplier, Buyer).
- **Application Logic Layer (Backend):** Developed using Java with Spring Boot. It exposes RESTful APIs to handle business rules, authentication (JWT), order processing, and inventory calculations.
- **Data Persistence Layer:** Uses PostgreSQL as the relational database to store users, products, orders, locations, and transactions securely.

### 3. Problem Faced by the Case Study
Traditional supply chain operations face several critical issues:
1. **Lack of Transparency:** Buyers often struggle to know the real-time stock levels of suppliers.
2. **Manual Order Processing:** Processing orders via emails or phone calls leads to human errors and delays.
3. **Fragmented Communication:** Lack of a centralized notification system causes miscommunication regarding order statuses (e.g., Pending, Shipped, Delivered).
4. **Inefficient Inventory Management:** Suppliers lack automated tools to deduct stock when an order is placed, leading to overselling.

**Trade Bridge Solves This By:** Providing a centralized digital marketplace where inventory is automatically synced, orders are processed via standard APIs, and all parties receive automated notifications at every step of the transaction.

### 4. Object-Oriented System Analysis and Design Diagrams


#### 4.1 Use Case Diagram

![Use Case Diagram](./Uml/use%20case%20Diagrams.png)

#### 4.2 Class Diagram

![Class Diagram](./Uml/Class%20diagram.png)

#### 4.3 Activity Diagram

![Activity Diagram](./Uml/Axtivity%20Diagram.png)

#### 4.4 Sequence Diagram

![Sequence Diagram](./Uml/sequence.png)

#### 4.5 Component Diagram

![Component Diagram](./Uml/Componet.png)

---

## PHASE 2: Software Development Prototype

### Software Development Prototype Summary
The Trade Bridge platform is developed as a working prototype to validate the B2B marketplace concept. 
- **Frontend Prototype:** Built with React/Next.js. It features a responsive UI, state management for user sessions, and interactive forms for placing orders and managing inventory.
- **Backend Prototype:** Built with Java Spring Boot. It features robust REST API endpoints, secure JWT authentication, and automated database schema generation using Hibernate (JPA).

### Software Programming Best Practices
The software complies with modern coding standards (such as Google Java Style Guide and TypeScript Best Practices):
1. **Clean Code & Naming Conventions:** Variables are strictly camelCase (e.g., `orderDate`), classes are PascalCase (`ProductService`), and database tables use snake_case.
2. **DRY Principle (Don't Repeat Yourself):** Reusable React components (like standard buttons and form inputs) and abstracted backend services prevent code duplication.
3. **RESTful Routing:** API endpoints use standard HTTP verbs (GET, POST, PUT, DELETE) and resource-oriented URLs (e.g., `GET /api/products`).
4. **Environment Configuration:** Sensitive data (DB passwords, JWT secrets) are stored in `.env` and `application.yml` files, never hardcoded in the source code.

### Software Design Patterns Applied

1. **MVC (Model-View-Controller) Pattern:**
   - **Model:** Java Entities (e.g., `User.java`, `Product.java`) mapped to the database.
   - **View:** Next.js React components rendering the UI.
   - **Controller:** Spring Boot `@RestController` classes (e.g., `AuthController.java`, `OrderController.java`) handling HTTP requests and responses.

2. **Singleton Pattern:**
   - Applied by the Spring IoC (Inversion of Control) container. All `@Service` and `@Repository` classes are instantiated as Singletons, ensuring only one instance handles business logic and database connections, saving memory and improving performance.

3. **Dependency Injection (DI):**
   - Used extensively in the backend to inject repositories into services (`@Autowired` or constructor injection). This decouples the classes and makes unit testing significantly easier.

---

## PHASE 3: Dockerization & Version Control

### Dockerization Process
Dockerizing the application involves packaging the software and its dependencies into a single, portable container image.
1. **Dockerfile Creation:** We created a `Dockerfile` for the Spring Boot backend. It uses a base Java image, copies the compiled `.jar` file, and sets the entry point to run the application.
2. **Build Process:** We run `docker build -t trade-bridge-backend .` to create the container image.
3. **Execution:** We run `docker run -p 8080:8080 trade-bridge-backend` to start the application in an isolated environment, ensuring it behaves identically on any machine.

**Backend Dockerfile Snippet Used:**
```dockerfile
FROM openjdk:21-jdk-slim
WORKDIR /app
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Version Control System (VCS) Configuration - Git
Git is used as the Version Control System to track code changes, enable collaboration, and secure the source code repository.

**Configuration Steps:**
1. **Initialization:** Run `git init` in the project root to create the local repository.
2. **Environment Configuration (.gitignore):** A `.gitignore` file is created to ensure the VCS only captures necessary source code and ignores heavy/compiled files:
   ```text
   # .gitignore
   node_modules/
   target/
   .env
   *.log
   ```
3. **Capturing Changes:**
   - `git add .` (Stages all necessary files).
   - `git commit -m "Initial commit for Trade Bridge prototype"` (Saves the state).
4. **Remote Repository:** The code is pushed to a remote repository (like GitHub or GitLab) acting as a secure backup and collaboration hub.

---

## PHASE 4: Software Test Plan

Below is the detailed Software Test Plan outlining how the Trade Bridge application will be tested.

### 1. Test Plan Objective
The objective of this test plan is to define the testing strategy, scope, resources, and schedule for the Trade Bridge platform to ensure it meets functional, performance, and security requirements before deployment.

### 2. Scope of Testing
**In-Scope:**
- **Authentication:** User Registration, Login, JWT Token generation and validation.
- **Role-Based Access Control:** Verifying Admin, Supplier, and Buyer permissions.
- **Core CRUD Operations:** Creating, reading, updating, and deleting Products and Locations.
- **Business Logic:** Order placement and accurate inventory deduction.
- **UI/UX:** Responsive design and form validation on the React frontend.

**Out-of-Scope:**
- Third-party payment gateway integration testing (simulated for the prototype).
- Load testing beyond 500 concurrent users.

### 3. Testing Strategies & Methodologies

#### 3.1 Unit Testing
- **Goal:** Test individual components or functions in isolation.
- **Backend:** Use **JUnit 5** and **Mockito** to test Spring Boot Services (e.g., verifying `ProductService.updateStock()` calculates math correctly without hitting the database).
- **Frontend:** Use **Jest** and **React Testing Library** to test UI components (e.g., ensuring a button is disabled when a form is incomplete).

#### 3.2 Integration Testing
- **Goal:** Test the interaction between the frontend, backend, and database.
- **Backend APIs:** Use Spring's `@SpringBootTest` and `MockMvc` to send HTTP requests to controllers and verify JSON responses and HTTP status codes (e.g., `200 OK`, `404 Not Found`).
- **Database Integration:** Use an in-memory H2 database or Testcontainers to ensure JPA repositories query PostgreSQL correctly.

#### 3.3 End-to-End (E2E) Testing
- **Goal:** Simulate real user flows from start to finish.
- **Tool:** **Cypress**.
- **Scenario Example:** A script that automates opening the browser, logging in as a Buyer, adding a product to the cart, placing the order, and verifying the success notification appears on the screen.

### 4. Test Environment Setup
- **Development Environment:** Localhost (React on port 3000, Spring Boot on port 8080).
- **Testing Database:** A separate PostgreSQL database (`tradebridge_test_db`) isolated from production data.
- **CI/CD Pipeline:** Tests will be configured to run automatically on GitHub Actions whenever new code is pushed.

### 5. Roles & Responsibilities
- **Developer:** Writes Unit Tests and Integration Tests alongside the code.
- **QA Tester:** Writes E2E Cypress tests and performs Manual Exploratory Testing.
- **Project Manager (Instructor):** Reviews the test results and validates the final prototype.

### 6. Defect Management (Bug Tracking)
If a test fails or a bug is found:
1. The bug is documented (e.g., "Order total calculates incorrectly if quantity > 100").
2. Steps to reproduce the bug are recorded.
3. The developer debugs the issue, patches the code, and writes a new Unit Test to ensure the bug never returns (Regression Testing).
