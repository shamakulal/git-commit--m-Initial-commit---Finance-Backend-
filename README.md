Finance Dashboard Backend

Overview

This project is a backend system for a finance dashboard that allows users to manage financial records with role-based access control, secure authentication, and analytics APIs.

The system is designed to demonstrate backend architecture, API design, data handling, and access control mechanisms.

---

Features
Authentication & Authorization

- JWT-based authentication
- Role-based access control (RBAC)
- Protected routes using middleware

User Management

- Create users
- Assign roles (Admin, Analyst, Viewer)
- Login functionality
- User status handling

Financial Records

- Create, Read, Update, Delete (CRUD)
- Fields:
  - Amount
  - Type (Income / Expense)
  - Category
  - Date
  - Notes

- Records linked to authenticated user

Filtering & Pagination

- Filter by:
  - Type
  - Category

- Pagination support:
  - `?page=1`

Dashboard Analytics

- Total Income
- Total Expense
- Net Balance
- Category-wise breakdown (Aggregation)

---

Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (Authentication)
- bcrypt (Password hashing)

---

User Roles & Permissions

| Action           | Admin | Analyst | Viewer |
| ---------------- | ----- | ------- | ------ |
| Create User      | ✅    | ❌      | ❌     |
| View Users       | ✅    | ❌      | ❌     |
| Create Record    | ✅    | ❌      | ❌     |
| View Records     | ✅    | ✅      | ✅     |
| Update Record    | ✅    | ❌      | ❌     |
| Delete Record    | ✅    | ❌      | ❌     |
| Dashboard Access | ✅    | ✅      | ✅     |

---

Authentication Flow

1. User logs in:

   ```
   POST /api/users/login
   ```

2. Server returns JWT token

3. Use token in headers:
   ```
   Authorization: Bearer <token>
   ```

---

API Endpoints

Auth

- `POST /api/users` → Create user
- `POST /api/users/login` → Login

---

Users

- `GET /api/users` → Get all users (**Admin only**)

---

Records

- `POST /api/records` → Create record (**Admin only**)
- `GET /api/records` → Get records (with filters + pagination)
- `PUT /api/records/:id` → Update record (**Admin only**)
- `DELETE /api/records/:id` → Delete record (**Admin only**)

---

Dashboard

- `GET /api/dashboard/summary` → Income, Expense, Balance
- `GET /api/dashboard/categories` → Category-wise totals

---

Postman Testing

### 1. Login

```
POST /api/users/login
```

Body:

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

---

### 2. Create Record (Admin)

```
POST /api/records
```

Headers:

```
Authorization: Bearer TOKEN
```

---

### 3. Get Records

```
GET /api/records?page=1
```

---

### 4. Filter Records

```
GET /api/records?type=expense
GET /api/records?category=food
```

---

### 5. Update Record

```
PUT /api/records/:id
```

---

### 6. Delete Record

```
DELETE /api/records/:id
```

---

### 7. Dashboard APIs

```
GET /api/dashboard/summary
GET /api/dashboard/categories
```

---

Security Features

- JWT authentication
- Role-based access control
- Protected routes
- Password hashing (bcrypt)
- Ownership validation:
  - Users can modify only their own records

---



 Create `.env` file

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

 Run the server

```
nodemon server.js
```

---

Author: Shama

---


