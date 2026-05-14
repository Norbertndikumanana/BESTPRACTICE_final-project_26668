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

### Use Case Diagram
![Use Case Diagram](Uml/use%20case%20Diagrams.png)

### Class Diagram
![Class Diagram](Uml/Class%20diagram.png)

### Sequence Diagram
![Sequence Diagram](Uml/sequence.png)

### Activity Diagram
![Activity Diagram](Uml/Axtivity%20Diagram.png)

### Component Diagram
![Component Diagram](Uml/Componet.png)

## 📄 License

This project is for academic purposes as part of the BESTPRACTICE final project.
