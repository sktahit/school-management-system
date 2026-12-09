# School Management System

A full-stack web application designed to manage school information, public-facing content, and administrative operations through a centralized dashboard.

## Tech Stack

**Frontend:** Angular, TypeScript, HTML, SCSS, Bootstrap

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcrypt, Session Management

**Development Tools:** Git, GitHub, Postman, VS Code

## Features

### Public Website

- Responsive school homepage
- Teacher profiles
- School notices and announcements
- Upcoming events
- Photo gallery
- Contact form
- Admission form

### Administrative Dashboard

- Teacher management
- Notice management
- Event management
- Gallery management
- Contact message management
- Angular Reactive Forms
- REST API integration

### Authentication and Security

- JWT-based access and refresh tokens
- Password hashing using bcrypt
- Backend session management
- Role-based access control
- Admin, Principal, and Teacher roles
- Permission-based API authorization
- Session revocation and logout functionality
- Request validation
- Environment-based credential management

## Project Structure

```
school-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── utils/
│   │   └── validators/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── angular.json
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Angular CLI

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference. Configure your MongoDB connection string, JWT secrets, and initial admin credentials.

To create the initial admin account:

```bash
node src/seed/createAdmin.js
```

Start the backend server:

```bash
node server.js
```

Backend URL: `http://localhost:3000`

### Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm install
ng serve
```

Frontend URL: `http://localhost:4200`

## Project Status

This project is under active development. Backend authentication, authorization, REST APIs, and frontend dashboard integrations have been implemented.

### Future Improvements

- Automatic access token refresh in Angular
- Enhanced dashboard analytics
- Improved UI and user experience
- Automated testing
- Production deployment

## Author

**SK Tahit**

Full-Stack Web Developer | Angular | Node.js | Express.js | MongoDB
