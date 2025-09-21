# 🌱 BEN (Bio Energy Navigator) – Biogas Management Platform

A modern web-based and IoT-powered platform for managing, buying, and selling **biogas**.  
It connects **tenants, landlords, farmers, Lydatron (super admin), and Neza Company (developer)** in one ecosystem.  

BEN combines **biogas trading**, **real estate energy management**, and **smart distribution routing** (like Internet traffic rerouting for pipelines).  
Developed by **Neza Company**, integrated with **Repp** and **AI detection modules** for **smart monitoring of production, storage, and consumption**.  

---

## 🚀 Features

### 👥 User Roles
- **Tenants** 🏠  
  - Buy biogas directly from landlords.  
  - Track daily/weekly/monthly consumption.  
  - Receive low balance alerts.  
  - Pay via **M-Pesa** or card.  

- **Landlords** 🏢  
  - Monitor biogas storage (AI detection + IoT sensors).  
  - Track tenant purchases and payments.  
  - Access revenue and usage reports.  

- **Farmers** 🌾  
  - Monitor biogas production on their farms.  
  - Sell surplus biogas to **Lydatron** (super admin).  
  - Access analytics (production vs income).  

- **Lydatron (Super Admin)** 🏭  
  - Manage all users (farmers, landlords, tenants).  
  - Buy biogas wholesale from farmers and sell to estates.  
  - Control wholesale/retail pricing.  
  - Oversee logistics and distribution.  

- **Neza Company (Developer/Admin)** 💻  
  - Develop and maintain the platform.  
  - Provide system updates and technical support.  
  - Manage AI integration and security.  

---

## ⚡ Smart Distribution (Pipeline Routing)

BEN goes beyond transactions – it ensures **gas always reaches tenants**.  
- If a **pipeline breaks**, gas is **rerouted automatically** using graph algorithms.  
- Inspired by **network routing systems** (BFS, Dijkstra, A\*).  
- Supports **IoT monitoring** for flow, pressure, and valve control.  

---

## 🛠️ Tech Stack

### 🌐 Web Platform
- **Frontend:** Next.js, TailwindCSS, Shadcn UI, Framer Motion  
- **Backend:** Rust (Axum for APIs & marketplace logic), Python (AI modules & routing algorithms)  
- **Database:** PostgreSQL (user data, payments), Neo4j (optional for pipeline graphs)  
- **Payments:** M-Pesa Daraja API, Stripe/PayPal  
- **Analytics & Charts:** Recharts  
- **Deployment:** Vercel (Frontend), AWS/GCP/Azure (Backend)  

### 🔧 IoT & Routing
- **Hardware Layer (C++)**  
  - Runs on microcontrollers & sensors.  
  - Tracks **pressure, flow, pipe health**.  
  - Executes rerouting commands.  
  - Communicates with backend via MQTT/HTTP.  

- **Algorithm Layer (Python)**  
  - Implements **graph-based routing** (BFS, Dijkstra, A\*).  
  - AI models predict demand & optimize flow.  
  - Exposed as a microservice for the backend.  

- **Backend Layer (Rust)**  
  - Handles authentication, payments, property management, transactions.  
  - Integrates with Python service for routing.  
  - Stores logs, usage, and energy flow data.  
  - Provides REST/GraphQL APIs.  

---
## 📂 Project Structure

The BEN platform is organized into the following directories:

```bash
BEN/
├── hardware/    # C++ code for IoT sensors & valves
├── algorithm/   # Python service for routing & AI
├── backend/     # Rust server & APIs (Axum)
├── frontend/    # Next.js web portal
├── docs/        # Documentation & diagrams
└── README.md    # Project documentation

---

## 🔄 System Flow
1. **Sensors (C++)** send real-time pipeline data (pressure, flow, faults).  
2. **Backend (Rust)** logs data and requests rerouting if needed.  
3. **Algorithm Service (Python)** calculates new paths.  
4. **Backend (Rust)** dispatches updated commands.  
5. **C++ Hardware** executes rerouting physically.  
6. **Frontend (Next.js)** updates dashboards for all user roles.  

---

## 🖼️ System Architecture (Mermaid Diagram)

```mermaid
flowchart TD
    subgraph Farmers 🌾
        F1(Biogas Production) --> F2(Sell Surplus Gas)
    end

    subgraph Lydatron 🏭
        L1(Wholesale Buyer)
        L2(Manage Prices)
        L3(Control Distribution)
        F2 --> L1
    end

    subgraph Landlords 🏢
        LL1(Storage & Monitoring)
        LL2(Sell to Tenants)
        L1 --> LL1
        LL1 --> LL2
    end

    subgraph Tenants 🏠
        T1(Buy Gas)
        T2(Use & Track Consumption)
        LL2 --> T1 --> T2
    end

    subgraph IoT Layer (C++)
        S1(Sensors)
        S2(Valves & Flow Control)
        T2 -. Data .-> S1
        LL1 -. Data .-> S1
        S1 --> S2
    end

    subgraph Algorithm Service (Python)
        A1(Routing Algorithms BFS/Dijkstra/A*)
        A2(AI Demand Prediction)
        S1 --> A1 --> S2
    end

    subgraph Backend (Rust)
        B1(Authentication & Users)
        B2(Marketplace & Payments)
        B3(API Gateway)
        A1 --> B3
        B1 --> B2 --> B3
    end

    subgraph Frontend (Next.js)
        UI1(User Dashboards)
        UI2(Admin Panel)
        B3 --> UI1
        B3 --> UI2
    end

    subgraph Neza Company 💻
        N1(Development & Updates)
        N2(Security & AI Integration)
        B3 --> N1
        A2 --> N2
    end

