# Project Documentation Guide

This guide provides everything you need to generate professional documentation for the **Trade Bridge** project using Claude AI and create a PDF with UML diagrams.

## 1. Prompt for Claude AI

Copy and paste the prompt below into Claude AI (claude.ai) to generate the full project documentation.

---

**Prompt:**

"I need you to generate a comprehensive technical documentation for my full-stack project called **Trade Bridge**. It is an E-Commerce / Supply Chain platform. Please use the following technical details to structure the document:

### Project Overview
- **Name:** Trade Bridge
- **Description:** A full-stack platform for managing products, orders, inventory (stock), notifications, and reports.
- **Architecture:** Monolithic Backend with a Decoupled Frontend, fully containerized using Docker.

### Technical Stack
- **Backend:** Java 21, Spring Boot 3.4.1, Spring Data JPA, Spring Security (JWT), PostgreSQL, Maven, Lombok, Validation API.
- **Frontend:** Next.js 16.1.6, React 19, Tailwind CSS 4, Framer Motion, Lucide React, Axios, TypeScript 5.
- **Infrastructure:** Docker & Docker Compose (3 services: `db`, `backend`, `frontend`).

### Core Modules & Entities
1. **Authentication:** JWT-based login/signup with Role-based access (ADMIN, USER, etc.).
2. **Product Management:** CRUD operations for products.
3. **Order Management:** Handling customer orders and status.
4. **Stock Management:** Tracking inventory levels.
5. **Notifications:** System alerts for users.
6. **Reports:** Generation of business reports.

### Deployment
- The project is fully Dockerized.
- Database: PostgreSQL 16.
- Backend Port: 8080.
- Frontend Port: 3000.

### Requirements for the Documentation:
1. **Introduction:** Overview and purpose.
2. **System Architecture:** Description of the 3-tier architecture and Docker orchestration.
3. **API Documentation:** List the main endpoints (Auth, Products, Orders, etc.).
4. **Database Schema:** Describe the relationships between User, Product, Order, Stock, and Notification.
5. **Frontend Structure:** Explain the Next.js App Router structure and state management (AuthContext).
6. **Setup Guide:** Steps to run the project using Docker Compose.
7. **Security:** Details on JWT implementation and password hashing.

Please format the output in clean Markdown so I can easily convert it to a PDF."

---

## 2. UML Diagrams (Mermaid)

You can include these diagrams in your documentation. Claude can render Mermaid diagrams directly, or you can use [Mermaid Live Editor](https://mermaid.live/) to export them as images for your PDF.

### A. System Architecture (C4 Model - simplified)
```mermaid
graph TD
    User((User))
    subgraph "Docker Compose Environment"
        Frontend[Next.js Frontend\n:3000]
        Backend[Spring Boot Backend\n:8080]
        Database[(PostgreSQL DB\n:5432)]
    end

    User -->|HTTPS| Frontend
    Frontend -->|REST API / JWT| Backend
    Backend -->|JPA / JDBC| Database
```

### B. Database ER Diagram
```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ NOTIFICATION : receives
    PRODUCT ||--|| STOCK : has
    PRODUCT ||--o{ ORDER : included_in
    USER {
        string username
        string email
        string password
        string role
    }
    PRODUCT {
        string name
        string description
        float price
    }
    ORDER {
        int id
        datetime created_at
        string status
    }
    STOCK {
        int quantity
        string location
    }
```

### C. Authentication Flow (Sequence Diagram)
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (Next.js)
    participant B as Backend (Spring Boot)
    participant D as Database

    U->>F: Enter Credentials
    F->>B: POST /api/v1/auth/login
    B->>D: Find User & Verify Password
    D-->>B: User Data
    B->>B: Generate JWT Token
    B-->>F: Return JWT + User Info
    F->>F: Store JWT in LocalStorage/Cookie
    F-->>U: Redirect to Dashboard
```

## 3. How to Generate the PDF

1. **Get the content:** Run the prompt above in Claude.
2. **Add Diagrams:** Copy the Mermaid code blocks into the documentation or use images exported from Mermaid Live Editor.
3. **Convert to PDF:**
   - **Option A (Easy):** Copy the Markdown content into a tool like [Dillinger.io](https://dillinger.io/) or [StackEdit](https://stackedit.io/) and select "Export as PDF".
   - **Option B (VS Code):** Install the "Markdown PDF" extension in VS Code, open your markdown file, and run the "Export (pdf)" command.
   - **Option C (Claude):** Ask Claude directly: "Can you provide this documentation in a format that I can print to PDF?" (Claude can't create the file, but it can format it for printing).
