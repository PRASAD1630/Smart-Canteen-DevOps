# 🍽️ Smart Canteen Pre-Order & Queue Management System

A full-stack web application for college canteens that enables students
to pre-order food, receive digital tokens, and track order status while
providing canteen staff with an admin dashboard for queue management.

The project also demonstrates **Continuous Integration and Continuous
Delivery (CI/CD) using Jenkins and GitHub**, including automated backend
testing and frontend build verification.

## 📌 Project Overview

Traditional college canteens often experience long queues, manual order
processing, and difficulty tracking orders during peak hours.

The **Smart Canteen Pre-Order & Queue Management System** provides a
digital solution where students can browse the menu, search for food,
add items to a cart, place pre-orders, receive a unique digital token,
and track order status.

Canteen administrators can view incoming orders, monitor the queue,
update order status, and view order statistics.

The project is integrated with **Jenkins CI/CD** to automatically test
and build the application when changes are pushed to GitHub.

## 🎯 Problem Statement

College canteens commonly face:

-   Long queues during peak hours
-   Manual order management
-   Increased waiting time
-   Difficulty tracking order status
-   Unorganized token management
-   Lack of centralized order monitoring
-   Manual software testing and build processes

### Proposed Solution

A web-based Smart Canteen system that digitizes the ordering and queue
management process while applying DevOps practices for automated testing
and build validation.

## ✨ Key Features

### 👨‍🎓 Student Features

-   🍽️ Digital food menu
-   🔍 Food search
-   🛒 Shopping cart
-   📝 Pre-ordering
-   🎟️ Automatic token generation
-   📦 Order history
-   🔄 Order status tracking

### 👨‍💼 Admin Features

-   📊 Dashboard statistics
-   📋 Complete order queue
-   🔄 Update order status
-   💰 Revenue statistics
-   📦 Monitor pending and completed orders

### ⚙️ DevOps Features

-   Git version control
-   GitHub repository
-   Jenkins Pipeline
-   Automated Pytest execution
-   React production build
-   Pipeline as Code using `Jenkinsfile`
-   CI/CD workflow

## 🏗️ System Architecture

``` text
                    ┌──────────────────────┐
                    │       Student        │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    React Frontend    │
                    │                      │
                    │  • Menu              │
                    │  • Search            │
                    │  • Cart              │
                    │  • Orders            │
                    │  • Admin Dashboard   │
                    └──────────┬───────────┘
                               │
                            REST API
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Flask Backend    │
                    │                      │
                    │  • Food APIs         │
                    │  • Order APIs        │
                    │  • Token Generation  │
                    │  • Status Management │
                    │  • Statistics        │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    SQLite Database   │
                    │                      │
                    │  • Foods             │
                    │  • Orders            │
                    └──────────────────────┘
```

## 🛠️ Technology Stack

  Layer             Technology
  ----------------- --------------------
  Frontend          React.js
  Frontend Tool     Vite
  Backend           Python Flask
  API               REST API
  Database          SQLite
  Testing           Pytest
  Version Control   Git
  Repository        GitHub
  CI/CD             Jenkins
  Runtime           Python + Node.js
  IDE               Visual Studio Code

## 📁 Project Structure

``` text
Smart-Canteen-DevOps/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── test_app.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── Jenkinsfile
├── docker-compose.yml
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Install:

-   Python 3.x
-   Node.js 18+
-   npm
-   Git
-   Java 21+
-   Jenkins

Check versions:

``` bash
python --version
node --version
npm --version
git --version
java -version
```

## 🚀 Running the Backend

``` bash
cd backend
```

Create a virtual environment:

``` bash
python -m venv venv
```

Activate on Windows:

``` powershell
venv\Scriptsctivate
```

Install dependencies:

``` bash
pip install -r requirements.txt
```

Run Flask:

``` bash
python app.py
```

Backend:

``` text
http://localhost:5000
```

Health check:

``` text
http://localhost:5000/api/health
```

Expected response:

``` json
{
    "status": "healthy",
    "message": "Smart Canteen Backend is running"
}
```

## 🌐 Running the Frontend

Open a second terminal:

``` bash
cd frontend
```

Install dependencies:

``` bash
npm install
```

Start Vite:

``` bash
npm run dev
```

Frontend:

``` text
http://localhost:5173
```

## 🔌 REST API

### Health Check

``` http
GET /api/health
```

### Get Food Menu

``` http
GET /api/foods
```

### Add Food

``` http
POST /api/foods
```

Example:

``` json
{
    "name": "Pizza",
    "category": "Snacks",
    "price": 100
}
```

### Get Orders

``` http
GET /api/orders
```

### Create Order

``` http
POST /api/orders
```

Example:

``` json
{
    "customer_name": "Student",
    "items": [
        {
            "name": "Chicken Biryani",
            "price": 120,
            "quantity": 1
        }
    ]
}
```

Example response:

``` json
{
    "message": "Order placed successfully",
    "order_id": 1,
    "token_number": "C-001",
    "total_price": 120,
    "status": "Pending"
}
```

### Update Order Status

``` http
PUT /api/orders/{order_id}
```

Example:

``` json
{
    "status": "Preparing"
}
```

Supported statuses:

``` text
Pending
Preparing
Ready
Completed
Cancelled
```

### Dashboard Statistics

``` http
GET /api/stats
```

## 🧪 Automated Testing

The backend uses **Pytest**.

``` bash
cd backend
```

Activate the virtual environment:

``` powershell
venv\Scriptsctivate
```

Run:

``` bash
pytest -q
```

Expected result:

``` text
4 passed
```

Tests validate:

-   Backend health endpoint
-   Food API
-   Order creation
-   Order status update

## 🔄 Jenkins CI/CD

Jenkins automates the project's Continuous Integration and build
process.

### Pipeline Flow

``` text
                    Developer
                        │
                        │ git push
                        ▼
                   ┌─────────┐
                   │ GitHub  │
                   └────┬────┘
                        │
                        │ Poll SCM
                        ▼
                   ┌─────────┐
                   │ Jenkins │
                   └────┬────┘
                        │
                        ▼
                 Checkout Code
                        │
                        ▼
              Install Backend Packages
                        │
                        ▼
                   Run Pytest
                        │
                        ▼
             Install Frontend Packages
                        │
                        ▼
                 React Build
                        │
                        ▼
                  Build Success
```

## 📜 Jenkins Pipeline Stages

The `Jenkinsfile` contains:

### 1. Checkout

Jenkins retrieves the latest code from GitHub.

### 2. Backend Dependencies

``` bash
python -m pip install -r requirements.txt
```

### 3. Backend Tests

``` bash
python -m pytest -q
```

### 4. Frontend Dependencies

``` bash
npm install
```

### 5. Frontend Build

``` bash
npm run build
```

### 6. CI/CD Success

Jenkins reports the final pipeline status.

## 🔁 CI/CD Workflow

``` text
Developer
    │
    │ Code Changes
    ▼
Git
    │
    │ git push
    ▼
GitHub
    │
    │ Poll SCM
    ▼
Jenkins
    │
    ├── Checkout
    ├── Install Dependencies
    ├── Run Automated Tests
    ├── Build React Application
    └── Report Build Status
             │
             ▼
       BUILD SUCCESS
```

## 🧑‍💻 Git Commands

Clone:

``` bash
git clone https://github.com/PRASAD1630/Smart-Canteen-DevOps.git
```

Navigate:

``` bash
cd Smart-Canteen-DevOps
```

Check status:

``` bash
git status
```

Add changes:

``` bash
git add .
```

Commit:

``` bash
git commit -m "Update Smart Canteen application"
```

Push:

``` bash
git push origin main
```

## 🔐 Security Considerations

For production deployment, the following improvements are recommended:

-   Student and admin authentication
-   Password hashing
-   Role-based access control
-   JWT authentication
-   Environment variables for secrets
-   HTTPS
-   API rate limiting
-   Database backups
-   Secure Jenkins authentication

Sensitive credentials and secrets should never be committed to GitHub.

## 📈 Future Enhancements

### 👤 Authentication

-   Student login
-   Admin login
-   Role-based access control

### 💳 Online Payments

Potential integrations:

-   UPI
-   Razorpay
-   Stripe

### 🔔 Notifications

-   Order-ready notifications
-   Email notifications
-   SMS notifications

### 📱 Mobile Application

Potential technologies:

-   Flutter
-   React Native

### 📊 Advanced Analytics

-   Daily revenue
-   Most ordered food
-   Peak ordering hours
-   Weekly/monthly reports

### 🤖 AI-Based Food Recommendations

Recommendations based on:

-   Previous orders
-   Popular food items
-   Time of day
-   User preferences

### 🐳 Containerization

Docker can be integrated in a future version for:

-   Backend containerization
-   Frontend containerization
-   Environment consistency
-   Deployment automation

## 🎓 DevOps Concepts Demonstrated

  Concept                  Implementation
  ------------------------ ----------------
  Version Control          Git
  Source Code Management   GitHub
  Continuous Integration   Jenkins
  Automated Testing        Pytest
  Build Automation         Jenkins
  Pipeline as Code         Jenkinsfile
  Dependency Management    pip / npm
  Frontend Build           Vite
  Build Monitoring         Jenkins

## 📊 Project Benefits

-   Reduced canteen waiting time
-   Digital ordering process
-   Automatic token generation
-   Better queue management
-   Centralized order monitoring
-   Automated testing
-   Automated frontend build
-   Repeatable CI/CD workflow
-   Improved development efficiency

## 🧪 Application Workflow

``` text
Student
   │
   ▼
Open Smart Canteen
   │
   ▼
Browse Menu
   │
   ▼
Add Food to Cart
   │
   ▼
Enter Name
   │
   ▼
Place Order
   │
   ▼
Generate Digital Token
   │
   ▼
C-001
   │
   ▼
Admin Receives Order
   │
   ├── Pending
   ├── Preparing
   ├── Ready
   └── Completed
```

## 📸 Screenshots

Add screenshots of:

1.  Student Menu
2.  Shopping Cart
3.  Generated Digital Token
4.  Admin Dashboard
5.  Jenkins Pipeline
6.  Jenkins Successful Build

## 🎯 DevOps Assignment -- 1

### Objective

To develop a full-stack web application and implement a CI/CD pipeline
using Jenkins.

### Project

**Smart Canteen Pre-Order & Queue Management System**

### Technologies

``` text
Frontend        → React + Vite
Backend         → Flask
Database        → SQLite
Testing         → Pytest
Version Control → Git + GitHub
CI/CD           → Jenkins
Build Tool      → Vite
Runtime         → Python + Node.js
```

## 👨‍💻 Author

**Prasad**

B.E. Artificial Intelligence & Machine Learning

## 📄 License

This project is developed for academic and educational purposes.

## ⭐ Project Highlights

``` text
🍽️ Smart Canteen Management
🛒 Digital Pre-Ordering
🎟️ Automatic Token Generation
📊 Admin Dashboard
🔄 Queue Management
⚛️ React Frontend
🐍 Flask Backend
🗄️ SQLite Database
🧪 Pytest Automation
🔧 Git + GitHub
⚙️ Jenkins CI/CD
```
