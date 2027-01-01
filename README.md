# 🌾 PaddyPay – Farmer Sales & Payment Tracking System

PaddyPay is a MERN stack web application designed to help farmers manage paddy sales, record payments, monitor outstanding balances, and track their financial transactions.

The application provides a centralized dashboard with financial summaries and reports to improve payment transparency and simplify farmer sales management.

## 🎯 Problem Statement

Farmers often depend on intermediaries when selling their agricultural produce. Delayed payments and difficulty tracking partial payments can create financial challenges.

PaddyPay addresses this problem by providing a digital platform to record sales, track payments, and monitor pending balances.

## ✨ Features

- **Dashboard:** Overview of registered farmers, total sales, collected payments, and outstanding balances.
- **Farmer Management:** Register and view farmer details.
- **Sales Management:** Record paddy sales with buyer, quantity, price, and sale date.
- **Payment Tracking:** Record partial and full payments through Cash, UPI, or Bank Transfer.
- **Payment Validation:** Prevent invalid payments and payments exceeding the outstanding balance.
- **Sales History:** Search sales by buyer and filter by payment status.
- **Farmer Reports:** View farmer-wise sales, collections, pending balances, and overdue payments.
- **Monthly Analytics:** Visualize monthly sales, received payments, and pending amounts.
- **Buyer Risk Analysis:** Identify buyers with outstanding balances based on the age of their oldest unpaid sale.
- **Dashboard Auto-refresh:** Refresh financial statistics automatically every 30 seconds.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- Recharts
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman
- Frigga Code0 extension

## 🏗️ Project Architecture

```text
PaddyPay/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/PaddyPay.git
cd PaddyPay
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/farmers` | Retrieve farmers |
| POST | `/api/farmers` | Register a farmer |
| GET | `/api/sales` | Retrieve sales records |
| POST | `/api/sales` | Record a sale |
| GET | `/api/payments` | Retrieve payment history |
| POST | `/api/payments` | Record a payment |
| GET | `/api/dashboard` | Retrieve dashboard statistics |
| GET | `/api/reports/farmer/:farmerId` | Retrieve farmer-wise report |
| GET | `/api/analytics/monthly` | Retrieve monthly analytics |
| GET | `/api/buyers/risk-report` | Retrieve buyer risk report |

## 🧪 Testing and Validation

The following API scenarios were tested during development:

- Successful farmer registration.
- Duplicate farmer phone number validation.
- Successful paddy sale creation.
- Invalid sale quantity validation.
- Successful partial payment recording.
- Rejection of negative payment amounts.
- Prevention of payments exceeding the outstanding balance.
- Retrieval of payment history.
- Dashboard and reporting API responses.

## 🤖 AI-Assisted Development – Code0

The Frigga Code0 extension was used to review and improve the application during development.

**Activity 1 – Payment Module Review**
- Reviewed payment validation, transaction handling, and overpayment prevention.
- Independently verified successful partial payments and rejection of invalid payment requests.
- Confirmed payment history retrieval through API testing.

**Activity 2 – Farmer and Sales Module Review**
- Reviewed farmer registration, duplicate phone validation, sales creation, and filtering.
- Independently verified valid and invalid API requests.
- Examined input validation and error-handling recommendations.

**Activity 3 – Dashboard Review**
- Reviewed dashboard calculations and data retrieval.
- Improved the payment transaction count to use actual payment records.
- Independently verified the dashboard statistics and empty-data handling.

Code0 was used as a development and code-review assistant. Recommendations were reviewed and tested rather than accepted without verification.

## ⚠️ Current Limitations

- User authentication and role-based access control are not yet implemented.
- The application currently uses a locally configured frontend API URL.
- Buyer risk levels are based on the age of the oldest unpaid sale and do not establish actual buyer default.

## 🚀 Future Enhancements

- Secure login and role-based access.
- Multilingual support for farmers.
- SMS or WhatsApp payment reminders.
- Deployment with a publicly accessible application URL.
- Downloadable financial reports.

## 👩‍💻 Developer

**Sneha M S**

MCA Graduate | Aspiring Java Full Stack Developer

---

*PaddyPay – Making farmer payments easier to track and manage.*
