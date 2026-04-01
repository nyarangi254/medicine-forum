# Quick Start Guide

Get Medicine Made Easy running locally in 5 minutes!

## 1. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

## 2. Set Environment Variables

Create `frontend/.env.local`:

```bash
cp .env.example frontend/.env.local
```

Edit and fill in your Firebase credentials.

## 3. Start Development Server

```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000`

## 4. Create Test Account

1. Register with email: `test@example.com`
2. Password: `TestPass123!@`
3. Note: OTP will be logged to console

## 5. Test Payment Flow

1. Phone: `0724807412`
2. Click "Pay KSH 10"
3. System will simulate payment

## 6. Access Admin Panel

Edit user in Firebase:
- Go to Firestore → users collection
- Set `role: "admin"` on your user
- Refresh page
- Click admin link in dashboard

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview build

# Backend
firebase emulators:start   # Start local emulators
firebase functions:log     # View function logs

# Deployment
firebase deploy --only functions
netlify deploy --prod
```

## File Structure Quick Reference

```
frontend/
├── src/
│   ├── pages/           # Page components
│   ├── components/      # Reusable UI
│   ├── services/        # Firebase & API
│   ├── stores/          # Pinia state
│   └── router/          # Vue Router
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Kill process: `lsof -i :3000 \| kill -9` |
| Firebase error | Check credentials in `.env.local` |
| Build error | Delete `node_modules`, run `npm install` |

## Next Steps

- Set up Firebase backend (see DEPLOYMENT_GUIDE.md)
- Configure M-Pesa API
- Deploy to Netlify
- Connect GitHub repository

---

Need help? See README.md for detailed documentation.
