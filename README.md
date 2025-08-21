# 🌱 Biogas Management Platform

A modern web-based platform for managing, buying, and selling **biogas**.  
It connects **tenants, landlords, farmers, and Lydatron (super admin)** in one ecosystem.  
The platform is developed by **Neza Company** and integrates with **Repp** and **AI detection modules** to enable smart monitoring of biogas production, storage, and consumption.  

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
  - Sell surplus biogas to **Lydatron**.
  - Access analytics (production vs income).

- **Lydatron (Super Admin)** 🏭
  - Manage all users (farmers, landlords, tenants).
  - Buy biogas wholesale from farmers and sell to apartments.
  - Control wholesale/retail pricing.
  - Oversee logistics and distribution.

- **Neza Company (Developer/Admin)** 💻
  - Develop and maintain the platform.
  - Provide system updates and technical support.
  - Manage AI integration and security.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js, TailwindCSS, Shadcn UI, Framer Motion  
- **Backend:** Rust (Axum) & Python (AI modules)  
- **Database:** PostgreSQL  
- **Payments:** M-Pesa Daraja API, Stripe/PayPal  
- **Analytics & Charts:** Recharts  
- **Deployment:** Vercel (Frontend), AWS/GCP/Azure (Backend)  

---

## 📂 Project Structure

