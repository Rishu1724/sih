# SAI Sports Talent Assessment System

A comprehensive frontend and backend system for managing athlete registration, video submission, and performance evaluation.

## System Architecture

### Backend (Node.js/Express)
- **Database**: MongoDB with Mongoose ODM
- **API**: RESTful endpoints with JSON
- **Features**: Athlete registration, assessment submission, AI processing simulation, evaluation management

### Frontend (React.js)
- **UI Library**: Material-UI components
- **Routing**: React Router for navigation
- **API Communication**: Axios for HTTP requests
- **Features**: Registration forms, assessment submission, admin dashboard

## Prerequisites

Before running the application, ensure you have the following installed:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (v5 or higher) - [Download here](https://www.mongodb.com/try/download/community)
3. **npm** (comes with Node.js)

## Setup Instructions

### Step 1: Install MongoDB and Start Service

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows (if installed as service)
   net start MongoDB
   
   # Or run manually
   mongod
   ```
3. Verify MongoDB is running (default port: 27017)

### Step 2: Setup Backend

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Or production mode
   npm start
   ```

4. Backend will start on http://localhost:5000
5. Test the API health check: http://localhost:5000/api/health

### Step 3: Setup Frontend

1. Open a new terminal and navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

4. Frontend will start on http://localhost:3000

## Complete Testing Guide

### 1. Test Athlete Registration

1. Go to http://localhost:3000
2. Click "Register New Athlete" or navigate to "Register Athlete"
3. Fill out the form:
   - Name: John Doe
   - Email: john.doe@example.com
   - Age: 22
   - State: Maharashtra
   - District: Mumbai
4. Click "Register Athlete"
5. Verify success message appears

### 2. Test Assessment Submission

1. Navigate to "Submit Assessment"
2. Select the athlete you just registered from the dropdown
3. Choose an assessment type (e.g., "Sit-ups")
4. Select a video file (any video file for testing)
5. Click "Submit Assessment"
6. Verify submission success and AI processing message

### 3. Test SAI Dashboard

1. Navigate to "SAI Dashboard"
2. Go to "Assessment Evaluations" tab:
   - View the submitted assessment
   - Check AI analysis results (after processing completes)
   - Click "Evaluate" button
   - Enter a score (0-100) and evaluation notes
   - Submit the evaluation

3. Go to "Talent Rankings" tab:
   - View the ranked list of athletes
   - Check statistics and scores

## API Endpoints

### Athletes
- `POST /api/athletes/register` - Register new athlete
- `GET /api/athletes` - Get all athletes with rankings
- `GET /api/athletes/:id` - Get specific athlete

### Assessments
- `POST /api/assessments/submit` - Submit assessment
- `GET /api/assessments` - Get all assessments (with filters)
- `GET /api/assessments/:id` - Get specific assessment
- `PUT /api/assessments/:id/evaluate` - Evaluate assessment

### Health Check
- `GET /api/health` - Backend health status

## Features Implemented

### Core User Flow
✅ **Athlete Registration** - Complete registration form with validation
✅ **Video Submission** - Assessment submission with athlete selection
✅ **AI Processing Simulation** - Mock AI analysis with realistic delay
✅ **Dashboard Evaluation** - Official evaluation interface
✅ **Talent Ranking** - Comprehensive ranking system

### Technical Features
✅ **Data Persistence** - MongoDB with proper schemas
✅ **Error Handling** - Comprehensive error handling throughout
✅ **Input Validation** - Frontend and backend validation
✅ **Responsive UI** - Material-UI responsive components
✅ **Real-time Updates** - State management and data refresh
✅ **API Integration** - Complete frontend-backend communication

### Mock AI Integration
✅ **Simulated Processing** - 2-3 second delay simulation
✅ **Mock Analysis Data** - AI rep count, technique score, and notes
✅ **Processing Status** - Status tracking through AI workflow

## Project Structure

```
SAI-Sports-Talent-Assessment/
├── backend/
│   ├── models/
│   │   ├── Athlete.js
│   │   └── Assessment.js
│   ├── routes/
│   │   ├── athletes.js
│   │   └── assessments.js
│   ├── package.json
│   ├── server.js
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── AthleteRegistrationForm.js
    │   │   ├── AssessmentSubmission.js
    │   │   ├── SAIDashboard.js
    │   │   ├── AssessmentList.js
    │   │   ├── EvaluationModal.js
    │   │   └── TalentRanking.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB service is running
   - Check if port 27017 is available
   - Verify MongoDB installation

2. **Port Already in Use**
   - Backend (port 5000): Kill existing process or change PORT in .env
   - Frontend (port 3000): React will offer to use different port

3. **API Connection Error**
   - Ensure backend is running before starting frontend
   - Check CORS configuration if running on different ports

4. **Dependency Installation Issues**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and package-lock.json, then reinstall

### Development Tips

1. **Backend Logs**: Check terminal running backend for API request logs
2. **Frontend Console**: Use browser developer tools to check for errors
3. **Database**: Use MongoDB Compass to view database collections
4. **Network**: Use browser Network tab to monitor API calls

## Next Steps

For production deployment:

1. **Environment Variables**: Configure production database URL
2. **File Upload**: Implement actual video upload to cloud storage
3. **Authentication**: Add user authentication and authorization
4. **Real AI Integration**: Replace mock AI with actual video analysis
5. **Deployment**: Deploy to cloud platforms (AWS, Azure, etc.)

The system is now fully functional with complete data flow from registration to evaluation!