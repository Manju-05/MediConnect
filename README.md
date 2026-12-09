# MediConnect - Doctor Appointment Web App

**MediConnect** is a full-stack doctor appointment booking web application built with **React** on the frontend and **Java Spring Boot + MySQL / H2** on the backend. It uses a clean **two-role architecture (Patient & Admin)** so patients can easily browse doctors and book time slots while administrators manage doctors and platform bookings.

---

## Tech Stack

- **Patient Frontend (`frontend/`):** React 19, Vite, Tailwind CSS, React Router, Axios, React Toastify
- **Admin Portal (`admin/`):** React 19, Vite, Tailwind CSS, React Router, Axios, React Toastify
- **Backend API (`backend-springboot/`):** Java 21+, Spring Boot 3.4.3 (Spring Web, Spring Data JPA / Hibernate, `spring-security-crypto` BCrypt, JJWT 0.12.6)
- **Database:** MySQL (with H2 in-memory MySQL-compatibility mode preconfigured for zero-setup local demos)

*(Note: A simplified legacy Node.js/Express backend is also present in `backend/`.)*

---

## Key Features

### 1. Patient Portal (`frontend/`)
- **Authentication:** Sign up and log in with BCrypt password hashing and JWT authentication.
- **Browse & Filter Doctors:** View all doctors and filter by medical specialty (General Physician, Gynecologist, Dermatologist, Pediatricians, Neurologist, Gastroenterologist).
- **7-Day Slot Booking:** Select a date and available 30-minute time slot (`10:00 AM` – `9:00 PM`). Booked slots are locked to prevent double-booking.
- **My Appointments:** View booked appointments and cancel upcoming bookings (which automatically releases the doctor's time slot).
- **My Profile:** View and edit personal details (name, phone, address, gender, date of birth).

### 2. Admin Portal (`admin/`)
- **Admin Login:** Role-protected JWT authentication.
- **Dashboard:** View total doctors, total patients, total appointments, and latest bookings.
- **Add Doctor:** Add new doctors with specialty, degree, experience, fees, address, bio, and optional image URL.
- **Doctors List:** View all doctors and toggle their availability status.
- **All Appointments:** View all patient bookings and cancel any appointment (automatically freeing the doctor's slot).

---

## Project Structure

```text
MediConnect/
├── frontend/             # Patient React application (Port 5173)
├── admin/                # Admin React application (Port 5174)
├── backend-springboot/   # Java Spring Boot REST API (Port 4000)
│   ├── pom.xml
│   └── src/main/java/com/mediconnect/
│       ├── config/       # CORS, BCrypt bean, DataSeeder
│       ├── controller/   # UserController, DoctorController, AdminController, HealthController
│       ├── entity/       # User, Doctor, Appointment JPA entities
│       ├── repository/   # Spring Data JPA repositories
│       └── util/         # JwtUtil, AuthHelper, JsonUtil
└── backend/              # Legacy Node.js/Express backend (simplified)
```

---

## Getting Started (Local Setup)

### 1. Start the Spring Boot Backend (Port 4000)
By default, `backend-springboot/src/main/resources/application.properties` uses **H2 in-memory MySQL mode** so you can run it immediately without configuring MySQL.
*(To use persistent MySQL instead, swap the commented `spring.datasource.*` lines in `application.properties` with your MySQL credentials.)*

```bash
cd backend-springboot
mvn spring-boot:run
```

On first startup, `DataSeeder` automatically seeds **4 sample doctors** and a **demo patient account**.

### 2. Start the Patient Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```

### 3. Start the Admin Portal (Port 5174)
```bash
cd admin
npm install
npm run dev -- --port 5174
```

---

## Demo Credentials

- **Patient Login (`http://localhost:5173/login`):**
  - Email: `patient@mediconnect.com`
  - Password: `password123`
- **Admin Login (`http://localhost:5174/`):**
  - Email: `admin@mediconnect.com`
  - Password: `admin12345`
