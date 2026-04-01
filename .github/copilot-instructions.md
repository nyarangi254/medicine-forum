# Medicine Made Easy - Project Setup Guide

## Project Overview
Full-stack medical learning platform with authentication, payments, document management, AI search, and YouTube integration.

**Tech Stack:**
- Frontend: Vue 3 + Vite
- Backend: Firebase
- Payments: M-Pesa API (Safaricom)
- Hosting: Netlify
- Database: Firestore

## Project Structure

```
medicine-made-easy/
├── frontend/                    # Vue 3 application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── stores/              # Pinia state management
│   │   ├── services/            # API services
│   │   └── assets/
│   └── package.json
├── backend/                     # Firebase Cloud Functions
│   ├── functions/
│   │   ├── auth/
│   │   ├── payments/
│   │   ├── documents/
│   │   └── index.js
│   └── package.json
├── firebase.config.js           # Firebase configuration
├── .env.example                 # Environment variables template
└── README.md
```

## Features Implemented
- User authentication (email, password, OTP verification)
- Dashboard with document tabs (Anatomy, Embryology, Histology, Biochemistry, Physiology, Nursing)
- Payment system (M-Pesa KSH 10 for 8-hour access)
- Admin panel for document uploads
- AI search functionality
- Complaint submission
- YouTube video integration
- Revision papers and assignments
- Automatic access locking after 8 hours

## Environment Setup Guide

### Prerequisites
- Node.js (v18+)
- Firebase account
- Safaricom M-Pesa API credentials
- GitHub account
- Netlify account

### Installation Steps

1. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Firebase Setup:**
   - Create Firebase project
   - Enable Firestore, Authentication, Storage
   - Generate credentials and configure `.env.local`

3. **Environment Variables (.env.local):**
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_MPESA_API_KEY=your_mpesa_key
   VITE_MPESA_SHORT_CODE=your_short_code
   ```

## Deployment
- Netlify handles frontend deployment
- Firebase Cloud Functions handle backend
- GitHub Actions for CI/CD

## Admin Credentials
- Only admins can upload documents
- Admin role managed via Firestore

---
Status: Setup in progress ✓
