# Deployment Guide - Medicine Made Easy

This guide walks you through deploying Medicine Made Easy to production using Firebase, Netlify, and GitHub.

## Prerequisites

- GitHub account with repository access
- Firebase project
- Netlify account
- Safaricom M-Pesa API credentials
- Domain name (optional)

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Name: `medicine-made-easy`
4. Enable Google Analytics (optional)
5. Create project

### 1.2 Enable Services

1. **Firestore Database**
   - Navigation → Firestore Database
   - Create Database
   - Select: Start in production mode
   - Region: Choose closest to your users (e.g., us-central1)

2. **Authentication**
   - Authentication → Sign-in method
   - Enable: Email/Password
   - Enable: Email link sign-in (optional)

3. **Cloud Storage**
   - Storage → Create bucket
   - Use default settings
   - Region: Same as Firestore

4. **Cloud Functions**
   - Functions → Create Function
   - Runtime: Node.js 18
   - Memory: 256MB
   - Timeout: 60 seconds

### 1.3 Get Firebase Credentials

1. Project Settings → Service Accounts
2. Generate new private key
3. Save as `serviceAccountKey.json` (keep secret!)
4. Copy Web API credentials

### 1.4 Set Firestore Security Rules

1. Firestore → Rules
2. Replace with content from `firestore.rules`
3. Publish

### 1.5 Set Storage Rules

1. Storage → Rules
2. Replace with content from `storage.rules`
3. Publish

## Step 2: Push Code to GitHub

### 2.1 Initialize Git Repository

```bash
cd medicine-made-easy
git init
git add .
git commit -m "Initial commit: Medicine Made Easy project"
git branch -M main
```

### 2.2 Create GitHub Repository

1. Go to GitHub.com
2. Create new repository: `medicine-made-easy`
3. **Do NOT initialize with README** (we already have one)

### 2.3 Push to GitHub

```bash
git remote add origin https://github.com/yourusername/medicine-made-easy.git
git push -u origin main
```

### 2.4 Add Secrets to GitHub

1. Repository → Settings → Secrets and variables → Actions
2. Add these secrets:

```
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_TOKEN=your_firebase_token
NETLIFY_AUTH_TOKEN=your_netlify_token
NETLIFY_SITE_ID=your_site_id
```

#### Get Firebase Token

```bash
firebase login:ci
# Copy the token that's generated
```

#### Get Netlify Token

1. Netlify → Applications → New access token
2. Copy the token

## Step 3: Deploy Frontend to Netlify

### 3.1 Connect GitHub to Netlify

1. Go to [Netlify](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Select "GitHub"
4. Search for `medicine-made-easy`
5. Authorize Netlify on GitHub

### 3.2 Configure Build Settings

1. **Build command**: `cd frontend && npm run build`
2. **Publish directory**: `frontend/dist`
3. **Node version**: 18

### 3.3 Add Environment Variables

Deploy → Environment → Add environment variables:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_MPESA_API_KEY=your_mpesa_key
VITE_MPESA_SHORT_CODE=123456
VITE_YOUTUBE_API_KEY=your_youtube_key
```

### 3.4 Deploy

Click "Deploy site" - Netlify will automatically build and deploy

## Step 4: Deploy Backend to Firebase

### 4.1 Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
firebase init
```

### 4.2 Configure Project

```bash
firebase use --add
# Select your Firebase project
```

### 4.3 Deploy Functions

```bash
cd backend
npm install
npm run build
firebase deploy --only functions
```

### 4.4 Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules
```

### 4.5 Deploy Storage Rules

```bash
firebase deploy --only storage
```

## Step 5: Configure M-Pesa

### 5.1 Get M-Pesa Credentials

1. Register with Safaricom M-Pesa API:
   - Go to [Safaricom Developer Portal](https://developer.safaricom.co.ke)
2. Create app
3. Get credentials:
   - API Key
   - Short Code
   - Passkey

### 5.2 Add to Environment Variables

Frontend `.env.local`:
```
VITE_MPESA_API_KEY=your_key
VITE_MPESA_SHORT_CODE=your_short_code
```

## Step 6: Post-Deployment Setup

### 6.1 Create Admin User

1. Register a new account on the platform
2. Go to Firebase Console → Firestore → users collection
3. Find your user document
4. Edit: `role: "admin"`

### 6.2 Test Payment Flow

1. Login with admin account
2. Navigate to Dashboard → Payment tab
3. Enter test phone number: `0724807412`
4. Complete M-Pesa payment
5. Verify access is granted

### 6.3 Upload Test Documents

1. Admin Panel → Upload Documents
2. Select category
3. Upload sample PDFs
4. Test downloading as regular user

### 6.4 Configure Custom Domain (Optional)

1. Netlify → Domain management → Add custom domain
2. Point domain DNS to Netlify nameservers
3. Configure SSL certificate (automatic)

## Step 7: Monitoring & Maintenance

### 7.1 Monitor Performance

**Firebase Console:**
- Functions → Monitor function performance
- Firestore → View read/write counts
- Storage → Monitor usage

**Netlify:**
- Analytics → Monitor traffic
- Deploys → View deployment history
- Functions → Monitor Edge Functions

### 7.2 Enable Backups

```bash
# Schedule daily Firestore backups
firebase firestore:delete 'backups/daily-$(date +%Y-%m-%d)' --enable-delete
```

### 7.3 Set Up Alerts

Firebase Console → Monitoring:
- CPU usage alerts
- Quota alerts
- Error alerts

## Troubleshooting

### Build Failures

```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Firebase Connection Issues

1. Check `.env.local` credentials
2. Verify Firestore is enabled
3. Check security rules
4. View Firebase Console Logs

### Payment Issues

1. Verify M-Pesa credentials
2. Test with provided phone number
3. Check M-Pesa API documentation
4. View Firebase Functions logs

### Storage Issues

1. Verify Storage bucket exists
2. Check storage rules
3. Ensure file size limits are set
4. Verify authentication

## Production Checklist

- [ ] Firebase project created and configured
- [ ] Firestore security rules deployed
- [ ] Storage rules deployed
- [ ] Cloud Functions deployed
- [ ] GitHub repository created
- [ ] Netlify connected and configured
- [ ] Environment variables set
- [ ] M-Pesa credentials configured
- [ ] Admin user created
- [ ] Test payment successful
- [ ] Test documents uploaded
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate enabled
- [ ] Monitoring alerts configured
- [ ] Backups configured

## Rollback Procedure

### Rollback Frontend

```bash
# Netlify automatically keeps deployment history
# Click "Deploys" → Select previous deployment → "Publish deploy"
```

### Rollback Backend

```bash
firebase functions:delete functionName --force
firebase deploy --only functions
```

## Performance Optimization

### Frontend

```bash
# Enable compression
# Vite automatically minifies on build

# Optimize images
# Use WebP format for images
# Set lazy loading on images
```

### Backend

```bash
# Monitor function cold starts
# Increase memory if needed
# Use scheduled functions for cleanup
```

### Database

```bash
# Create Firestore indexes for queries
# Use pagination for large datasets
# Implement caching strategies
```

## Security Hardening

1. Enable two-factor authentication on Firebase
2. Restrict IP access to Cloud Functions
3. Use environment variables for secrets
4. Enable Firestore audit logs
5. Regular security reviews
6. Keep dependencies updated
7. Use HTTPS only URLs

## Next Steps

1. Configure email notifications
2. Implement error logging (Sentry, LogRocket)
3. Set up analytics (Google Analytics, Mixpanel)
4. Configure CDN for images
5. Implement rate limiting
6. Set up automated backups
7. Configure monitoring dashboards

## Support

For deployment issues:
- Check Firebase documentation
- Review error logs in Firebase Console
- Check Netlify build logs
- Review function logs

---

Last Updated: April 2026
