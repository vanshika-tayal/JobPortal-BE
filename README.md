# Job Portal Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Make sure PostgreSQL is running and the database "JobPortal" exists

3. Start the development server:
```bash
npm run dev
```

The server will run on http://localhost:5000

## API Endpoints

- GET `/api/jobs` - Get all jobs
- GET `/api/jobs/:id` - Get job by ID
- POST `/api/jobs` - Create new job
- PUT `/api/jobs/:id` - Update job
- DELETE `/api/jobs/:id` - Delete job

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server