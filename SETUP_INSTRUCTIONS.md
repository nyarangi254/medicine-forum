# Setup Instructions - Medicine Made Easy

Welcome to Medicine Made Easy! Follow these step-by-step instructions to get your project fully set up and running.

## 📋 Phase 1: Initial Environment Setup (Required Before Building)

### Step 1: Install Node.js

1. Download from [nodejs.org](https://nodejs.org/)
2. Choose **LTS version** (v18+)
3. Run installer and follow prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Open Project in VS Code

1. Open VS Code
2. File → Open Folder
3. Select `c:\Users\DESMOND\New folder`
4. Wait for VS Code to index files

### Step 3: Open Terminal in VS Code

1. Terminal → New Terminal
2. Or press `Ctrl + \``

## 📱 Phase 2: Frontend Setup

### Step 4: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:
- Vue 3
- Vite
- Pinia (state management)
- Firebase
- Axios

### Step 5: Create Environment File

1. Duplicate `.env.example` in frontend directory
2. Rename to `.env.local`
3. Fill in placeholder values:
   ```
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### Step 6: Start Development Server

```bash
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
```

Click the link or visit http://localhost:3000 in your browser.

## 🔥 Phase 3: Firebase Setup

### Step 7: Create Firebase Project

1. Go to [firebase.google.com/console](https://console.firebase.google.com)
2. Click "Add Project"
3. Name: `medicine-made-easy`
4. Create project

### Step 8: Enable Firestore

1. Firebase Console → Firestore Database
2. Create Database
3. Select "Start in production mode"
4. Choose region closest to you
5. Create

### Step 9: Enable Authentication

1. Firebase Console → Authentication
2. Sign-in method tab
3. Enable "Email/Password"
4. Save

### Step 10: Enable Storage

1. Firebase Console → Storage
2. Get Started
3. Use default settings
4. Create bucket

### Step 11: Get Firebase Credentials

1. Project Settings (⚙️ icon)
2. Service Accounts tab
3. "Generate New Private Key" → saves JSON file
4. Also copy Web API credentials from Project Settings

### Step 12: Add Credentials to Frontend

In `frontend/.env.local`, update with values from Firebase Console:

```
VITE_FIREBASE_API_KEY=AIzaSy...          # From Web API key
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
```

### Step 13: Deploy Firestore Rules

1. Firebase Console → Firestore → Rules
2. Copy content from `firestore.rules` file (in project root)
3. Replace existing rules
4. Publish

### Step 14: Deploy Storage Rules

1. Firebase Console → Storage → Rules
2. Copy content from `storage.rules` file
3. Replace existing rules
4. Publish

## 🛠️ Phase 4: Backend Setup

### Step 15: Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

This will open browser for authentication. Authorize Firebase CLI.

### Step 16: Initialize Firebase in Project

```bash
cd [project-root]
firebase init
```

Select:
- Firestore (space to select)
- Cloud Functions
- Storage

### Step 17: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 18: Deploy Cloud Functions

```bash
npm run deploy
```

Or:
```bash
firebase deploy --only functions
```

## 💳 Phase 5: M-Pesa Configuration

### Step 19: Get M-Pesa Credentials

1. Register at [Safaricom Developer Portal](https://developer.safaricom.co.ke)
2. Create application
3. Get:
   - API Key
   - Short Code
   - Passkey

### Step 20: Add M-Pesa to Environment

In `frontend/.env.local`:

```
VITE_MPESA_API_KEY=your_mpesa_api_key
VITE_MPESA_SHORT_CODE=123456  # Your short code
```

## 🎮 Phase 6: Testing & Verification

### Step 21: Create Test Account

1. Visit http://localhost:3000
2. Click "Create Account"
3. Fill form:
   - Name: Your Name
   - Email: test@example.com
   - Password: TestPass123!@
4. System will generate OTP (check console)
5. Enter OTP
6. Account created!

### Step 22: Test Payment Flow

1. Login with test account
2. Go to Dashboard
3. Click "Payment" tab
4. Enter phone: 0724807412
5. Click "Pay KSH 10"
6. System simulates payment

### Step 23: Test Admin Functions

1. Go to Firebase Console
2. Firestore → users collection
3. Find your user document
4. Edit: Set `role: "admin"`
5. Refresh browser
6. Admin Panel link appears in dashboard

### Step 24: Upload Test Document

1. As admin, go to Admin Panel
2. Upload Documents tab
3. Select category: Anatomy
4. Upload a PDF
5. Refresh dashboard
6. See document in Documents tab

## 🌐 Phase 7: GitHub Setup

### Step 25: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Medicine Made Easy"
```

### Step 26: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `medicine-made-easy`
3. Do NOT initialize with README
4. Create

### Step 27: Connect GitHub

```bash
git remote add origin https://github.com/yourusername/medicine-made-easy.git
git branch -M main
git push -u origin main
```

## 🚀 Phase 8: Deployment (Optional)

### Step 28: Deploy to Netlify Frontend

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site"
3. Select GitHub repository
4. Build command: `cd frontend && npm run build`
5. Publish directory: `frontend/dist`
6. Deploy

### Step 29: Add GitHub Secrets (for CI/CD)

In GitHub repository:
1. Settings → Secrets and variables → Actions
2. Add:
   - FIREBASE_PROJECT_ID
   - FIREBASE_TOKEN
   - NETLIFY_AUTH_TOKEN
   - NETLIFY_SITE_ID

## ✅ Verification Checklist

After setup, verify all these work:

- [ ] Frontend runs locally: `npm run dev`
- [ ] Can register new account
- [ ] OTP verification works
- [ ] Can login
- [ ] Payment tab appears
- [ ] Can switch to admin (with admin role)
- [ ] Can upload documents as admin
- [ ] Can view documents as user
- [ ] YouTube search works
- [ ] Can submit complaints
- [ ] Can search with AI Search

## 🆘 Troubleshooting

### Port 3000 Already in Use

```bash
# Find process
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

### Firebase Connection Error

1. Verify `.env.local` has correct credentials
2. Check Firebase Console project settings
3. Ensure Firestore is enabled
4. Try clearing browser cache

### npm install Gets Stuck

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -r node_modules
npm install
```

### Build Fails

```bash
# Try this:
rm -r frontend/dist
npm run build
```

## 📚 What's Next?

After setup:

1. **Customize**: Edit styles in `style.css`
2. **Add Content**: Upload medical documents
3. **Configure**: Adjust payment amounts in services
4. **Deploy**: Follow DEPLOYMENT_GUIDE.md
5. **Scale**: Monitor Firebase usage

## 📖 Documentation

Reference these files:
- **README.md** - Full documentation
- **QUICK_START.md** - Quick reference
- **DEPLOYMENT_GUIDE.md** - Production deployment
- **CONTRIBUTING.md** - Contributing guide

## 🎯 Next Steps

1. Complete all phases above
2. Test all features
3. Deploy to production (see DEPLOYMENT_GUIDE.md)
4. Configure custom domain
5. Set up monitoring

## 📞 Need Help?

- Check README.md troubleshooting section
- Review Firebase documentation
- Check Vue.js documentation
- Search existing GitHub issues

---

**Congrats!** Your Medicine Made Easy platform is ready! 🎉

For production deployment, see **DEPLOYMENT_GUIDE.md**
