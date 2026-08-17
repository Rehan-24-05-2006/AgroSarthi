# 🌱 AgroSarthi – Smart Agriculture Platform

> **A full-stack Microservices-based Smart Agriculture Platform built using Spring Boot, React.js, Apache Kafka, Redis, MongoDB, JWT, and Google Gemini AI to provide farmers with intelligent, personalized, and real-time agricultural assistance.**

<p align="center">

![Java](https://img.shields.io/badge/Java-21-orange?style=for-the-badge\&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge\&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react)
![Kafka](https://img.shields.io/badge/Apache_Kafka-000000?style=for-the-badge\&logo=apachekafka)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge\&logo=redis)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge\&logo=jsonwebtokens)
![Gemini AI](https://img.shields.io/badge/Google_Gemini_AI-4285F4?style=for-the-badge\&logo=google)

</p>

---

# 📖 Overview

**AgroSarthi** is a modern Smart Agriculture Platform designed to help farmers make better agricultural decisions using **Artificial Intelligence, real-time weather information, personalized crop advisory, and event-driven microservices**.

The platform provides dedicated modules for **Farmers, Crops, Weather, AI Assistance, Notifications, Orders, and Authentication**.

The system follows a **Microservices Architecture** to provide scalability, independent service development, and reliable communication between different modules.

---

# ✨ Features

## 👨‍🌾 Farmer Module

* Farmer Registration
* Secure Login using JWT
* Farmer Profile Management
* Farming Type Management
* Location Management
* Land Area Management
* Soil Type Management
* Personalized Farmer Dashboard

---

## 🌾 Crop Management

* Crop Information
* Crop Recommendations
* Crop-based Advisory
* Crop Planning
* Crop Root Map
* Treatment Scheduling
* Fertilizer Recommendations
* Personalized Crop Guidance

---

## 🌦️ Weather Module

* Current Weather Information
* Weather Forecast
* Location-based Weather
* Temperature Monitoring
* Humidity Information
* Rainfall Information
* Rain Probability
* Weather History

---

## 🤖 AI Agriculture Assistant

AgroSarthi integrates **Google Gemini AI** to provide intelligent agricultural assistance.

### AI Features

* AI-based Crop Advisory
* Personalized Farming Recommendations
* Crop Disease Assistance
* Crop Treatment Suggestions
* Fertilizer Recommendations
* Weather-based Agricultural Advice
* Crop Root Map Advice
* AI-powered Farming Assistance

---

## 🗺️ Personalized Crop Roadmap

The system provides farmers with a personalized roadmap according to their crop and farming conditions.

* Crop Growth Planning
* Treatment Schedule
* Fertilizer Schedule
* Periodic Farming Tasks
* Task Completion Tracking
* Next Task Recommendation
* Personalized Crop Roadmap

---

## 🔔 Notification Service

The notification system provides farmers with important alerts and updates.

### Notifications Include

* Weather Alerts
* Temperature Alerts
* Rain Alerts
* Crop-related Notifications
* Farming Task Notifications
* System Notifications

---

## ⚡ Apache Kafka Integration

Apache Kafka is used for **event-driven and asynchronous communication** between microservices.

### Implemented Events

* ✅ Temperature Alert Events
* ✅ Rain Alert Events
* ✅ Farmer-related Events
* ✅ Notification Events
* ✅ User Events
* ✅ Asynchronous Service Communication

Kafka helps decouple services and allows events to be processed independently.

---

## ⚡ Redis Caching

Redis is used to improve application performance and reduce unnecessary database operations.

### Redis Usage

* OTP Storage
* Frequently Accessed Data
* Caching
* Faster API Responses
* Reduced Database Load
* Performance Optimization

---

## 🔐 Authentication & Authorization

AgroSarthi uses **Spring Security and JWT** to secure APIs and manage user access.

* JWT Authentication
* Spring Security
* Role-Based Authorization
* Secure REST APIs
* Password Encryption
* Token-based Authentication
* Protected Endpoints

---

# 🛠 Tech Stack

## 💻 Backend

* Java
* Spring Boot
* Spring Cloud
* Spring Security
* REST APIs
* Spring Data MongoDB
* Maven

---

## 🌐 Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Bootstrap

---

## 🗄 Database

* MongoDB

---

## ⚡ Messaging

* Apache Kafka

---

## 🚀 Cache

* Redis

---

## 🤖 Artificial Intelligence

* Google Gemini API

---

## 🔧 Development Tools

* Git
* GitHub
* Postman
* IntelliJ IDEA
* VS Code
* Docker

---

# 📂 Microservices

AgroSarthi follows a distributed Microservices Architecture.

### Core Services

* 🔐 Auth Service
* 👤 User Service
* 👨‍🌾 Farmer Service
* 🌾 Crop Service
* 🌦️ Weather Service
* 🤖 AI Service
* 🔔 Notification Service
* 🛒 Order Service

### Infrastructure Services

* 🌐 API Gateway
* 🔎 Eureka Server
* ⚙️ Config Server

---

# 📡 REST APIs

✔ Authentication APIs

✔ Farmer APIs

✔ User APIs

✔ Crop APIs

✔ Weather APIs

✔ AI Advisory APIs

✔ Notification APIs

✔ Order APIs

✔ Crop Roadmap APIs

✔ Treatment & Fertilizer APIs

---

# 📈 System Architecture

```text
                       React Frontend
                              │
                              ▼
                       API Gateway
                              │
               ┌──────────────┼──────────────┐
               │              │              │
               ▼              ▼              ▼
          Auth Service   User Service   Farmer Service
               │              │              │
               └──────────────┼──────────────┘
                              │
               ┌──────────────┼──────────────┐
               │              │              │
               ▼              ▼              ▼
         Crop Service   Weather Service   AI Service
               │              │              │
               └──────────────┼──────────────┘
                              │
                         Apache Kafka
                              │
                ┌─────────────┴─────────────┐
                ▼                           ▼
       Notification Service           Order Service

                              │
               ┌──────────────┼──────────────┐
               ▼              ▼              ▼
           MongoDB          Redis          Gemini AI
```

---

# 🚀 Languages & Tools

<p align="center">

<img src="https://skillicons.dev/icons?i=java,spring,react,js,html,css,bootstrap,mongodb,mysql,redis,kafka,git,github,postman,maven,vscode,idea" />

</p>

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/Rehan-24-05-2006/AgroSarthi.git
```

```bash
cd AgroSarthi
```

---

## Run Backend Services

Run each Spring Boot microservice using:

```bash
mvn spring-boot:run
```

Make sure the following services are running:

```text
Config Server
Eureka Server
API Gateway
Auth Service
User Service
Farmer Service
Crop Service
Weather Service
AI Service
Notification Service
Order Service
```

---

## Run Frontend

```bash
npm install
```

```bash
npm run dev
```

---

# 📊 Project Highlights

✅ Microservices Architecture

✅ Spring Boot Backend

✅ React.js Frontend

✅ JWT Authentication

✅ Role-Based Authorization

✅ Spring Security

✅ Apache Kafka Event-Driven Communication

✅ Redis Caching

✅ MongoDB

✅ REST APIs

✅ Google Gemini AI Integration

✅ AI-powered Crop Advisory

✅ Weather Monitoring

✅ Weather Alerts

✅ Crop Roadmap

✅ Treatment & Fertilizer Scheduling

✅ Notification System

✅ Eureka Service Discovery

✅ API Gateway

✅ Config Server

✅ Docker Support

---

# 🔮 Future Enhancements

* 📱 Mobile Application
* ☁️ AWS Cloud Deployment
* ☸️ Kubernetes Deployment
* 📊 Advanced Farmer Analytics
* 🤖 Advanced AI Recommendation Engine
* 🌾 IoT-based Farm Monitoring
* 📈 Crop Price Prediction
* 🛰️ Satellite-based Crop Monitoring

---

# 👨‍💻 Developer

## Rehan Khan

**Java Full-Stack Developer | Backend Focused | AI Enthusiast**

Passionate about building scalable applications using **Java, Spring Boot, Microservices, Apache Kafka, Redis, MongoDB, React.js, and Artificial Intelligence**.

---

# 🌐 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Rehan_Khan-blue?style=for-the-badge\&logo=linkedin)](https://linkedin.com/in/rehankhan6261)

[![GitHub](https://img.shields.io/badge/GitHub-Rehan_Khan-black?style=for-the-badge\&logo=github)](https://github.com/Rehan-24-05-2006)

---

# 💡 Quote

> **"Technology is best when it brings people together and solves real-world problems."**

---

<div align="center">

### ⭐ If you like AgroSarthi, don't forget to Star the Repository ⭐

Made with ❤️ by **Rehan Khan**

</div>
