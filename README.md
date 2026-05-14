# Trade Bridge - Seamless Supply Chain Management

Trade Bridge is a comprehensive Supply Chain Management (SCM) platform designed to connect Industries, Suppliers, and Buyers. It facilitates efficient order management, inventory tracking, and real-time notifications within a secure, Dockerized environment.

## 🚀 Features

- **Multi-Role Support**: Custom dashboards for Admins, Industries, Suppliers, and Buyers.
- **Order Management**: End-to-end tracking from order creation to delivery.
- **Inventory Tracking**: Real-time stock updates for industries and products.
- **JWT Authentication**: Secure login and session management.
- **Automated Notifications**: Stay updated with order status and system alerts.
- **Dockerized Architecture**: Easy deployment with Docker and Docker Compose.
- **Database Persistence**: PostgreSQL database with volume management.

## 🛠️ Tech Stack

- **Backend**: Spring Boot 3.4, Java 21, Spring Security, Hibernate, PostgreSQL.
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Lucide Icons.
- **DevOps**: Docker, Docker Compose.

## 🏃 Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- [Git](https://git-scm.com/) installed.

### Installation & Running

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Norbertndikumanana/BESTPRACTICE_final-project_26668.git
   cd BESTPRACTICE_final-project_26668
   ```

2. **Start the application**:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the application**:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:8080/api/v1](http://localhost:8080/api/v1)

### Database Access

You can connect to the PostgreSQL database using any client (like pgAdmin or DBeaver):
- **Host**: `localhost`
- **Port**: `5444`
- **Database**: `tradebridge_db`
- **Username**: `postgres`
- **Password**: `P@ssw0rd2025`

## 🔐 Default Credentials

- **Admin**: `norbertndikumana20@gmail.com` / `admin123`

## 📁 Project Structure

```text
├── backend/            # Spring Boot application
├── frontend/           # Next.js application
├── Uml/                # System diagrams and documentation
├── docker-compose.yml  # Docker orchestration
└── README.md           # Project documentation
```

## 📊 System Architecture & Design

This project follows a professional multi-tier architecture, detailed through the following UML diagrams.

### 1. Use Case Diagram
**What it explains:** This diagram illustrates the functional requirements of the system from a user's perspective. It shows the interactions between the four main actors (Admin, Industry, Supplier, Buyer) and the core system functionalities like Order Management, Product Publishing, and User Authentication.
![Use Case Diagram](Uml/use%20case%20Diagrams.png)

### 2. Class Diagram
**What it explains:** This represents the structural blueprint of the application. It details the data models (User, Product, Order, Notification, Stock) and their relationships (e.g., One User can have many Orders). It also shows the attributes and methods for each core entity.
![Class Diagram](Uml/Class%20diagram.png)

### 3. Sequence Diagram
**What it explains:** This diagram captures the dynamic behavior of the system, specifically the "Order-to-Delivery" flow. It shows the step-by-step communication between the Frontend, Backend Controllers, Services, and Database during a transaction.
![Sequence Diagram](Uml/sequence.png)

### 4. Activity Diagram
**What it explains:** This focuses on the procedural flow of the application. It maps out the decision logic for user registration, login verification, and the lifecycle of an order from "Pending" to "Delivered."
![Activity Diagram](Uml/Axtivity%20Diagram.png)

### 5. Component Diagram
**What it explains:** This provides a high-level view of the physical software components. It shows how the **Frontend (Next.js)**, **Backend (Spring Boot)**, and **Database (PostgreSQL)** are modularized and how they interact through RESTful APIs within the Docker environment.
![Component Diagram](Uml/Componet.png)

## 📄 License

This project is for academic purposes as part of the BESTPRACTICE final project.
