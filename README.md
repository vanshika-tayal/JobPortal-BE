# Job Portal Backend 🚀

A modern, feature-rich RESTful API backend for a Job Portal application built with Node.js, Express, TypeScript, and PostgreSQL.

## 📋 Table of Contents

-   [Features](#features)
-   [Tech Stack](#tech-stack)
-   [Prerequisites](#prerequisites)
-   [Installation](#installation)
-   [Environment Variables](#environment-variables)
-   [Database Setup](#database-setup)
-   [API Endpoints](#api-endpoints)
-   [Project Structure](#project-structure)
-   [Scripts](#scripts)

## ✨ Features

### Core Features

-   **CRUD Operations**: Complete Create, Read, Update, Delete functionality for job listings
-   **RESTful API**: Well-structured REST API following best practices
-   **Database Integration**: PostgreSQL with TypeORM for robust data management
-   **Auto Schema Sync**: Automatic database table creation and synchronization
-   **Type Safety**: Full TypeScript implementation for better code quality
-   **CORS Support**: Cross-Origin Resource Sharing enabled for frontend integration
-   **Environment Configuration**: Secure environment variable management with dotenv
-   **Error Handling**: Comprehensive error handling for all API endpoints

### Job Management Features

-   Create new job postings with detailed information
-   Update existing job listings
-   Delete job postings
-   Retrieve all jobs with sorting by creation date
-   Get individual job details by ID
-   Support for multiple job attributes:
    -   Job title
    -   Company name
    -   Location
    -   Job description
    -   Job type (Full-time, Part-time, Contract, Remote, Hybrid)
    -   Experience level
    -   Salary range
    -   Automatic timestamp tracking (created/updated dates)

## 🛠️ Tech Stack

### Core Technologies

-   **Node.js** - JavaScript runtime environment
-   **Express.js** - Web application framework
-   **TypeScript** - Type-safe JavaScript superset
-   **PostgreSQL** - Relational database system
-   **TypeORM** - Object-Relational Mapping tool

### Dependencies

-   **cors** (^2.8.5) - CORS middleware for Express
-   **dotenv** (^16.3.1) - Environment variable management
-   **express** (^4.18.2) - Web framework
-   **pg** (^8.11.3) - PostgreSQL client for Node.js
-   **reflect-metadata** (^0.1.13) - Metadata reflection API for decorators
-   **typeorm** (^0.3.17) - ORM for TypeScript and JavaScript

### Development Dependencies

-   **@types/cors** (^2.8.17) - TypeScript definitions for CORS
-   **@types/express** (^4.17.21) - TypeScript definitions for Express
-   **@types/node** (^20.10.5) - TypeScript definitions for Node.js
-   **ts-node** (^10.9.2) - TypeScript execution environment
-   **ts-node-dev** (^2.0.0) - Development server with auto-restart
-   **typescript** (^5.3.3) - TypeScript compiler

## 📦 Prerequisites

-   Node.js (v14 or higher)
-   PostgreSQL (v12 or higher)
-   npm or yarn package manager

## 🚀 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd JobPortalBE
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

4. Configure your environment variables (see Environment Variables section)

5. Start the development server:

```bash
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=5010

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_NAME=JobPortal
```

## 🗄️ Database Setup

### Automatic Setup

The application uses TypeORM with `synchronize: true`, which automatically creates database tables on first run.

### Manual Setup

1. Create a PostgreSQL database:

```sql
CREATE DATABASE JobPortal;
```

2. The application will automatically create the following table structure:

```sql
jobs
├── id (Primary Key, Auto-increment)
├── title (VARCHAR 255)
├── company (VARCHAR 255)
├── location (VARCHAR 255)
├── description (TEXT, nullable)
├── type (VARCHAR 100, nullable)
├── experience (VARCHAR 100, nullable)
├── salary (VARCHAR 100, nullable)
├── createdAt (TIMESTAMP)
└── updatedAt (TIMESTAMP)
```

## 🔌 API Endpoints

### Base URL

```
http://localhost:5010/api
```

### Endpoints

#### Health Check

-   **GET** `/health` - Check server status

#### Job Management

| Method | Endpoint    | Description                           | Request Body |
| ------ | ----------- | ------------------------------------- | ------------ |
| GET    | `/jobs`     | Get all jobs (sorted by newest first) | -            |
| GET    | `/jobs/:id` | Get job by ID                         | -            |
| POST   | `/jobs`     | Create new job                        | Job object   |
| PUT    | `/jobs/:id` | Update existing job                   | Job object   |
| DELETE | `/jobs/:id` | Delete job                            | -            |

### Request/Response Examples

#### Create Job (POST /api/jobs)

```json
{
	"title": "Senior Full Stack Developer",
	"company": "Tech Corp",
	"location": "San Francisco, CA",
	"description": "We are looking for an experienced developer...",
	"type": "Full-time",
	"experience": "5+ years",
	"salary": "$120,000 - $180,000"
}
```

#### Response

```json
{
	"id": 1,
	"title": "Senior Full Stack Developer",
	"company": "Tech Corp",
	"location": "San Francisco, CA",
	"description": "We are looking for an experienced developer...",
	"type": "Full-time",
	"experience": "5+ years",
	"salary": "$120,000 - $180,000",
	"createdAt": "2024-01-15T10:30:00.000Z",
	"updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## 📁 Project Structure

```
JobPortalBE/
├── src/
│   ├── config/
│   │   └── database.ts       # Database configuration and connection
│   ├── controllers/
│   │   └── jobController.ts  # Job-related request handlers
│   ├── entities/
│   │   └── Job.ts            # Job entity model
│   ├── routes/
│   │   └── jobRoutes.ts      # API route definitions
│   └── index.ts              # Application entry point
├── dist/                     # Compiled JavaScript output
├── .env                      # Environment variables
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## 📜 Scripts

```json
{
  "build": "tsc",                    # Compile TypeScript to JavaScript
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",  # Development server with auto-reload
  "start": "node dist/index.js",     # Production server
  "typeorm": "typeorm-ts-node-commonjs"  # TypeORM CLI
}
```

## 🔧 Configuration Files

### tsconfig.json

-   Target: ES2020
-   Module: CommonJS
-   Strict mode enabled
-   Decorators enabled for TypeORM
-   Source maps for debugging

## 🚦 CORS Configuration

The API is configured to accept requests from:

-   Origin: `http://localhost:3000` (React frontend)
-   Allowed Methods: GET, POST, PUT, DELETE
-   Allowed Headers: Content-Type, Authorization
-   Credentials: Enabled

## 📊 Database Features

-   **Auto-sync**: Tables are automatically created/updated based on entity definitions
-   **Timestamps**: Automatic tracking of creation and update times
-   **Type Safety**: Full TypeScript support with TypeORM decorators
-   **Connection Pooling**: Efficient database connection management

## 🔒 Security Features

-   Environment variable protection for sensitive data
-   Input validation on all endpoints
-   Error message sanitization
-   CORS policy implementation

## 🎯 Best Practices Implemented

-   **MVC Architecture**: Separation of concerns with controllers, routes, and entities
-   **TypeScript**: Full type safety and better IDE support
-   **Async/Await**: Modern asynchronous code patterns
-   **Error Handling**: Try-catch blocks with appropriate HTTP status codes
-   **RESTful Design**: Proper HTTP methods and status codes
-   **Code Organization**: Modular structure for scalability

## 📈 Performance Features

-   Efficient database queries with TypeORM
-   Connection pooling for database optimization
-   Lightweight Express server
-   Development hot-reload with ts-node-dev
