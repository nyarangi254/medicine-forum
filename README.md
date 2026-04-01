# Medicine Made Easy - Medical Learning Platform

🏥 A comprehensive full-stack medical learning platform built with Vue 3, Firebase, and M-Pesa payments.

## 📋 Features

- **User Authentication**: Secure registration and login with OTP email verification
- **Document Management**: Organized medical materials by discipline (Anatomy, Embryology, Histology, Biochemistry, Physiology, Nursing)
- **Payment System**: M-Pesa integration for KSH 10 payments with 8-hour access window
- **AI Search**: Intelligent search across documents, revision papers, and assignments
- **Complaint System**: User complaint submission and admin resolution tracking
- **YouTube Integration**: Embedded educational videos by medical topic
- **Revision Papers**: Downloadable revision materials organized by unit
- **Assignments**: Practice assignments for each medical discipline
- **Admin Dashboard**: Complete admin panel for document uploads, user management, and complaint resolution
- **Access Control**: Automatic access locking after 8 hours with re-payment required
- **Responsive Design**: Mobile-friendly interface with medical equipment theme

## 🛠 Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | Vue 3 + Vite |
| State Management | Pinia |
| Backend | Firebase Cloud Functions |
| Database | Firestore |
| Storage | Firebase Cloud Storage |
| Authentication | Firebase Auth |
| Payments | M-Pesa (Safaricom) |
| Hosting | Netlify |
| Version Control | GitHub |

## 📁 Project Structure

```
medicine-made-easy/
├── frontend/                    # Vue 3 Vite application
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── pages/               # Page components (Login, Dashboard, AdminPanel)
│   │   ├── stores/              # Pinia state management
│   │   │   ├── authStore.js
│   │   │   ├── paymentStore.js
│   │   │   └── documentStore.js
│   │   ├── services/            # API & Firebase services
│   │   │   ├── firebase.js
│   │   │   ├── authService.js
│   │   │   ├── paymentService.js
│   │   │   ├── documentService.js
│   │   │   ├── complaintService.js
│   │   │   ├── youtubeService.js
│   │   │   └── aiSearchService.js
│   │   ├── router/
│   │   │   └── index.js         # Vue Router configuration
│   │   ├── utils/               # Utility functions
│   │   ├── assets/              # Images and static files
│   │   ├── App.vue              # Root component
│   │   ├── main.js              # App entry point
│   │   └── style.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── backend/                     # Firebase Cloud Functions
│   ├── functions/
│   │   └── index.js             # Cloud Functions
│   ├── config/
│   │   └── firebase.json        # Firebase configuration
│   └── package.json
├── firebase.config.json         # Firebase credentials template
├── .env.example                 # Environment variables template
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js v18+ and npm
- Firebase account
- Safaricom M-Pesa API credentials
- GitHub account
- Netlify account
- YouTube API key

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/medicine-made-easy.git
cd medicine-made-easy
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### 3. Backend Setup

#### Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

#### Initialize Firebase

```bash
firebase init
```

Select:
- Firestore
- Authentication
- Cloud Functions
- Cloud Storage

#### Deploy Cloud Functions

```bash
cd backend
npm install
npm run deploy
```

### 4. Environment Configuration

Create `.env.local` in the frontend directory:

```bash
# Copy from .env.example
cp .env.example frontend/.env.local
```

Fill in your credentials:

```env
# Firebase
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# M-Pesa
VITE_MPESA_API_KEY=your_mpesa_key
VITE_MPESA_SHORT_CODE=123456  # Default Safaricom short code

# YouTube
VITE_YOUTUBE_API_KEY=your_youtube_key
```

## 🔐 Authentication Setup

### Firebase Authentication

1. Go to Firebase Console
2. Enable Authentication → Sign-in methods
3. Enable Email/Password
4. Copy Web SDK credentials to `.env.local`

### Admin User Setup

To create an admin user:

1. Register a new account
2. Go to Firestore → users collection
3. Find the user document
4. Set `role: "admin"` manually

## 💳 Payment Integration

### M-Pesa Setup

1. Register with Safaricom M-Pesa API
2. Get API credentials (API key, short code, passkey)
3. Add to environment variables
4. Test with provided phone number (e.g., 0724807412)

### Payment Flow

1. User pays KSH 10
2. M-Pesa initiates STK push on user's phone
3. User enters M-Pesa PIN
4. Payment verified in Firestore
5. Access granted for 8 hours
6. Automatic locking after 8 hours

## 📚 Document Management

### For Admins

1. Navigate to Admin Panel
2. Use "Upload Documents" tab
3. Select category (Anatomy, Embryology, etc.)
4. Upload PDF/Word files
5. Documents available to users after upload

### Categories

- Anatomy
- Embryology
- Histology
- Biochemistry
- Physiology
- Nursing

## 🎓 User Workflow

```
1. Register → Verify Email (OTP)
   ↓
2. Login with credentials
   ↓
3. Dashboard home
   ↓
4. Make payment for access (KSH 10)
   ↓
5. Access medical documents (8 hours)
   ↓
6. Use AI Search, watch YouTube videos
   ↓
7. Submit complaints if needed
   ↓
8. Access expires → Need to re-pay
```

## 📱 Admin Workflow

```
Admin Dashboard
├── Upload Documents
│   ├── Select category
│   ├── Upload file
│   └── Manage documents
├── Manage Complaints
│   ├── View user complaints
│   ├── Provide responses
│   └── Mark as resolved
├── Upload Revision Papers
│   └── Organize by unit
├── Upload Assignments
│   └── Manage assignments
└── User Management
    ├── View all users
    ├── Toggle access
    └── Manage roles
```

## 🌐 Deployment

### Deploy Frontend to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy

# For production
netlify deploy --prod
```

### Configure Netlify

1. Connect GitHub repository
2. Build command: `cd frontend && npm run build`
3. Publish directory: `frontend/dist`
4. Add environment variables in Netlify settings

### Deploy Backend (Firebase)

```bash
cd backend
firebase deploy --only functions
```

## 🔑 Firebase Firestore Collections

### users
```javascript
{
  uid: string,
  name: string,
  email: string,
  role: "user" | "admin",
  accessLevel: 0 | 1,
  createdAt: timestamp,
  accessExpiry: timestamp
}
```

### documents
```javascript
{
  id: string,
  name: string,
  category: string,
  downloadURL: string,
  description: string,
  uploadedBy: string,
  uploadedAt: timestamp
}
```

### payments
```javascript
{
  id: string,
  userId: string,
  phone: string,
  amount: number,
  status: "pending" | "completed" | "expired",
  timestamp: timestamp
}
```

### complaints
```javascript
{
  id: string,
  userId: string,
  userEmail: string,
  subject: string,
  message: string,
  status: "pending" | "resolved",
  adminResponse: string,
  submittedAt: timestamp,
  resolvedAt: timestamp
}
```

## 🛡 Security Features

- Firebase Authentication for secure login
- OTP verification for new accounts
- Role-based access control (user/admin)
- Automatic session locking after 8 hours
- Data validation on both client and server
- CORS protection
- Firestore security rules

## 📊 Database Queries

### Get user's documents

```javascript
documents.where("userId", "==", currentUserId)
```

### Get recent complaints

```javascript
complaints.where("status", "==", "pending").orderBy("submittedAt", "desc")
```

### Check payment access

```javascript
payments.where("userId", "==", userId)
            .where("status", "==", "completed")
```

## 🐛 Troubleshooting

### Firebase Connection Issues

- Verify API key in `.env.local`
- Check Firebase project settings
- Ensure Firestore is enabled
- Check security rules

### Payment Issues

- Verify M-Pesa credentials
- Test with provided phone number
- Check M-Pesa API documentation
- Enable M-Pesa in Firebase

### Build Issues

```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📖 API Endpoints

### Firebase Cloud Functions

- `POST /payments/initiate` - Start M-Pesa payment
- `GET /payments/verify/:id` - Verify payment status
- `POST /send-otp` - Send OTP to email
- `POST /verify-otp` - Verify OTP
- `GET /users` - Get all users (admin only)

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

**Desmond**

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review Firebase documentation
- Contact admin support

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Video streaming integration
- [ ] Live chat support
- [ ] Certification system
- [ ] Progress tracking
- [ ] Offline mode
- [ ] Multi-language support

## 🙏 Acknowledgments

- Firebase for backend services
- Vue 3 community
- Safaricom M-Pesa API
- Netlify for hosting

---

**Status**: Production Ready ✅  
**Last Updated**: April 2026  
**Version**: 1.0.0
