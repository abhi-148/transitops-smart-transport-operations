# 🚛 TransitOps – Smart Transport Operations Platform

A modern Transport Management System developed for the **Odoo Hackathon** that digitizes fleet operations including vehicle management, driver management, trip planning, maintenance, fuel tracking, expense management, reporting, analytics, and document management.

---

# 📌 Problem Statement

Many transport companies still manage operations using spreadsheets and manual registers, leading to:

- Scheduling conflicts
- Vehicle underutilization
- Driver assignment issues
- Missed maintenance
- Fuel leakage
- Poor expense tracking
- Lack of operational visibility

TransitOps solves these problems through a centralized web platform.

---

# 🚀 Features

## 🔐 Authentication & Security

- JWT Authentication
- Secure Login
- Role Based Access Control (RBAC)
- Protected Routes

---

## 🚚 Vehicle Management

- Add Vehicle
- View Vehicles
- Update Vehicle
- Delete Vehicle
- Vehicle Status Tracking

Status:
- Available
- On Trip
- Maintenance

---

## 👨 Driver Management

- Add Driver
- View Drivers
- Driver License Validation
- Driver Status Tracking

---

## 🛣 Trip Management

- Create Trip
- Complete Trip

### Validations

- Vehicle Availability
- Driver Availability
- Cargo Capacity Validation
- License Expiry Validation

Automatic Status Update

Vehicle

Available
⬇
On Trip
⬇
Available

Driver

Available
⬇
On Trip
⬇
Available

---

## 🔧 Maintenance Management

- Create Maintenance
- Complete Maintenance

Automatic Workflow

Vehicle

Available
⬇
Maintenance
⬇
Available

---

## ⛽ Fuel Management

- Fuel Log
- Fuel Cost Tracking
- Fuel Analytics

---

## 💰 Expense Management

Track

- Fuel Expense
- Repair Expense
- Other Expenses

---

## 📊 Dashboard

Real Time KPIs

- Total Vehicles
- Total Drivers
- Active Trips
- Maintenance Vehicles
- Fuel Logs
- Total Expenses

---

## 📈 Reports & Analytics

- Fleet Utilization
- Vehicle Status Distribution
- Expense Analytics
- CSV Export
- Email Reminder

---

## 📂 Vehicle Documents

- Upload Document
- View Document
- Download Document
- Delete Document

Supported Files

- PDF
- PNG
- JPG
- JPEG

---

## 📧 Email Reminder

Automatic License Expiry Reminder using

- Nodemailer
- Gmail SMTP

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router
- Tailwind CSS
- React Icons
- Axios
- React Toastify
- Recharts

---

## Backend

- Node.js
- Express.js
- JWT
- Bcrypt
- Multer
- Nodemailer

---

## Database

MySQL

---

# 📂 Project Structure

```
client/
│
├── components/
├── pages/
├── layouts/
├── services/
├── context/

server/
│
├── controllers/
├── routes/
├── middleware/
├── uploads/
├── config/
```

---

# ⚙ Installation

## Backend

```bash
cd server

npm install

npm start
```

## Frontend

```bash
cd client

npm install

npm run dev
```

---

# Environment Variables

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=transitops_db

JWT_SECRET=your_secret

EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_app_password
```

---

# Default Admin Login

Email

```
admin@transitops.com
```

Password

```
Admin@123
```

---

# Business Rules Implemented

✅ Vehicle Registration Number Unique

✅ Cargo Validation

✅ Driver Availability Validation

✅ Vehicle Availability Validation

✅ License Expiry Validation

✅ Maintenance Workflow

✅ Automatic Status Changes

✅ Fuel Tracking

✅ Expense Tracking

---

# Bonus Features

✅ Dashboard Charts

✅ CSV Export

✅ Email Reminder

✅ Vehicle Documents Upload

✅ Responsive UI

✅ Loading Spinner

✅ Toast Notifications

---

# Future Enhancements

- PDF Export
- Dark Mode Improvements
- GPS Tracking
- Live Vehicle Tracking
- AI Route Optimization
- Predictive Maintenance
- Mobile Application

---

# Developed By

**Abhishek Kumar**

B.Tech Computer Science Engineering

Parul University

GitHub

https://github.com/abhi-148

LinkedIn

https://linkedin.com/in/abhishek-kumar-25b756260

Portfolio

https://my-perosnal-portfolio.vercel.app/

---

# Odoo Hackathon 2026

**TransitOps – Smart Transport Operations Platform**

Digitizing Fleet Operations with Modern Web Technologies 🚛