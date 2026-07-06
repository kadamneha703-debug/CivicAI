# 🇮🇳 CivicAI – AI Powered Civic Complaint Management System

> Making citizen-government communication faster, smarter, and transparent using Artificial Intelligence.

![Python](https://img.shields.io/badge/Python-3.11-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Groq](https://img.shields.io/badge/Groq-Llama3-orange)
![License](https://img.shields.io/badge/License-MIT-success)

---

# 📖 Overview

CivicAI is an AI-powered civic complaint management platform that enables citizens to report civic issues through images, voice recordings, or text descriptions.

Instead of manually reading complaints and forwarding them to departments, CivicAI automatically analyzes complaints using AI, identifies the issue, assigns the correct department, determines priority, detects duplicate complaints, and provides a centralized dashboard for government officers.

The system significantly reduces manual effort and improves complaint resolution efficiency.

---

# 🚨 Problem Statement

Traditional civic complaint systems suffer from:

- Slow manual verification
- Wrong department assignment
- No intelligent prioritization
- Duplicate complaint flooding
- Lack of transparency
- Poor complaint tracking

These issues delay resolution and reduce citizen satisfaction.

---

# 💡 Solution

CivicAI automates the complete complaint workflow using AI.

Citizen submits complaint

↓

Vision + Speech AI

↓

Complaint Analysis

↓

Issue Detection

↓

Department Prediction

↓

Priority Classification

↓

Duplicate Detection

↓

Government Dashboard

↓

Officer Assignment

↓

Complaint Resolution

---

# ✨ Features

## 👤 Citizen Portal

- Submit complaint using image
- Upload voice recording
- Text complaint support
- GPS location support
- Complaint tracking using Complaint ID
- Complaint status updates
- Hindi & English support

---

## 🤖 AI Features

- Image Analysis
- Speech Processing
- AI Summary Generation
- Department Prediction
- Priority Detection
- Duplicate Complaint Detection
- Confidence Score Generation
- AI Complaint Insights

---

## 🏛 Government Officer Dashboard

- Secure JWT Login
- Dashboard Statistics
- Complaint Analytics
- Complaint Filtering
- Complaint Details
- AI Analysis Viewer
- Officer Assignment
- Status Updates
- Estimated Resolution Time
- Critical Complaint Monitoring

---

# 🏗 System Architecture

```
Citizen

│

├── Upload Image

├── Upload Audio

└── Write Complaint

↓

FastAPI Backend

↓

Groq Llama 3 AI

↓

AI Processing

├── Issue Detection

├── Summary Generation

├── Department Routing

├── Priority Detection

├── Duplicate Detection

└── Confidence Score

↓

SQLite Database

↓

Government Dashboard

↓

Officer Updates

↓

Citizen Tracking Portal
```

---

# 🧠 AI Pipeline

### Step 1

Citizen uploads complaint.

↓

### Step 2

Image and voice are processed.

↓

### Step 3

Groq Llama analyzes complaint.

↓

### Step 4

AI extracts

- Issue
- Department
- Priority
- Summary
- Duplicate
- Confidence

↓

### Step 5

Complaint stored in database.

↓

### Step 6

Officer reviews complaint.

↓

### Step 7

Officer updates status.

↓

### Step 8

Citizen tracks complaint.

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- i18next

---

## Backend

- Python
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- Uvicorn

---

## AI

- Groq API
- Llama 3
- Prompt Engineering

---

# 📂 Project Structure

```
CivicAI

├── backend

│ ├── auth

│ ├── database

│ ├── routers

│ ├── schemas

│ ├── services

│ ├── utils

│ ├── uploads

│ └── app.py

│

├── frontend

│ ├── src

│ │ ├── components

│ │ ├── pages

│ │ ├── routes

│ │ ├── services

│ │ ├── i18n

│ │ └── App.tsx

│

└── README.md
```

---

# 🔐 Authentication

Government Officer Login is protected using JWT Authentication.

Current Demo Credentials

```
Email:
admin@civicai.in

Password:
admin123
```

---

# 📊 Dashboard

Dashboard provides

- Total Complaints
- Submitted Complaints
- Processing Complaints
- Resolved Complaints
- Complaint Analytics
- Department Distribution
- Priority Distribution
- AI Insights
- Complaint Table
- Complaint Map

---

# 🌐 Multi-language Support

Supported Languages

- English
- Hindi

Language switching is available directly from the landing page.

---

# 📷 Screens

- Landing Page
- Report Complaint
- Complaint Result
- Complaint Tracking
- Officer Login
- Dashboard
- Complaint Details
- Analytics

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/kadamneha703-debug/CivicAI.git
```

---

## Backend

```bash
cd backend

python -m venv venv
```

Activate

Windows

```bash
venv\Scripts\activate
```

Install

```bash
pip install -r requirements.txt
```

Create

```
.env
```

Add

```
GROQ_API_KEY=YOUR_GROQ_API_KEY

JWT_SECRET=YOUR_SECRET_KEY
```

Run

```bash
uvicorn app:app --reload
```

Backend

```
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend

```
http://localhost:5173
```

---

# API Endpoints

## Authentication

```
POST

/auth/login
```

---

## Complaints

```
POST /complaints

GET /complaints

GET /complaints/{id}

PATCH /complaints/{id}
```

---

## Dashboard

```
GET /dashboard/stats

GET /dashboard/analytics

GET /dashboard/activity

GET /dashboard/critical
```

---

# Future Enhancements

- PostgreSQL Integration
- Email Notifications
- SMS Notifications
- AI Chat Assistant
- OCR for Documents
- GIS Mapping
- Mobile Application
- Government ERP Integration

---

# Team

Hackathon Project

Developed by

- Neha Kadam
- Gauri Deo
- Team CivicAI

---

# License

MIT License

---

# ⭐ If you like this project

Give the repository a ⭐ on GitHub.
