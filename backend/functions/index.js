import admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import express from 'express'
import axios from 'axios'

// Initialize Firebase Admin
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT) : null

if (serviceAccount) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  })
} else {
  admin.initializeApp()
}

const db = admin.firestore()
const auth = admin.auth()

// Express app for HTTP functions
const app = express()
app.use(express.json())

// M-Pesa Payment Initiation
app.post('/initiate', async (req, res) => {
  try {
    const { phone, amount, userId } = req.body

    // Validate input
    if (!phone || !amount || !userId) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Here you would integrate with Safaricom M-Pesa API
    // For now, we'll just log the payment intent
    const paymentRef = await db.collection('payments').add({
      phone,
      amount,
      userId,
      status: 'pending',
      timestamp: new Date().toISOString(),
    })

    res.json({
      success: true,
      paymentId: paymentRef.id,
      message: 'Payment initiated',
    })
  } catch (error) {
    console.error('Payment initiation error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Verify Payment
app.get('/verify/:transactionId', async (req, res) => {
  try {
    const { transactionId } = req.params

    // Get payment from Firestore
    const paymentDoc = await db.collection('payments').doc(transactionId).get()

    if (!paymentDoc.exists) {
      return res.status(404).json({ error: 'Payment not found' })
    }

    const paymentData = paymentDoc.data()

    res.json({
      success: true,
      payment: paymentData,
    })
  } catch (error) {
    console.error('Payment verification error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Send OTP Email (Mock)
app.post('/send-otp', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email required' })
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000)

    // In production, send via email service (SendGrid, Firebase Email, etc.)
    // For now, we'll store it and return it
    await db.collection('otps').doc(email).set({
      otp: otp.toString(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    })

    res.json({
      success: true,
      message: 'OTP sent to email',
      otp: otp.toString(), // Remove in production
    })
  } catch (error) {
    console.error('OTP send error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Verify OTP
app.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body

    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP required' })
    }

    // Get stored OTP
    const otpDoc = await db.collection('otps').doc(email).get()

    if (!otpDoc.exists) {
      return res.status(400).json({ error: 'OTP not found or expired' })
    }

    const otpData = otpDoc.data()

    // Verify OTP
    if (otpData.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' })
    }

    // Check expiry
    if (new Date() > new Date(otpData.expiresAt)) {
      return res.status(400).json({ error: 'OTP expired' })
    }

    // OTP is valid
    await db.collection('otps').doc(email).delete()

    res.json({
      success: true,
      message: 'OTP verified',
    })
  } catch (error) {
    console.error('OTP verification error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get all users (Admin only)
app.get('/users', async (req, res) => {
  try {
    const authToken = req.headers.authorization?.split('Bearer ')[1]

    if (!authToken) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    // Verify token
    const decodedToken = await auth.verifyIdToken(authToken)
    const uid = decodedToken.uid

    // Check if user is admin
    const userDoc = await db.collection('users').doc(uid).get()
    if (!userDoc.data()?.isAdmin) {
      return res.status(403).json({ error: 'Not authorized' })
    }

    // Get all users
    const usersSnapshot = await db.collection('users').get()
    const users = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))

    res.json({ users })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Export HTTP functions
export const payments = functions.https.onRequest(app)

// Scheduled function to lock access after 8 hours
export const lockExpiredAccess = functions.pubsub
  .schedule('every 1 hour')
  .onRun(async context => {
    try {
      const paysnapshots = await db.collection('payments').where('status', '==', 'completed').get()

      for (const doc of paysnapshots.docs) {
        const payment = doc.data()
        const paymentTime = new Date(payment.timestamp)
        const now = new Date()
        const hoursDiff = (now.getTime() - paymentTime.getTime()) / (1000 * 60 * 60)

        if (hoursDiff > 8) {
          await db.collection('payments').doc(doc.id).update({
            status: 'expired',
          })

          // Update user access
          await db.collection('users').doc(payment.userId).update({
            accessLevel: 0,
          })
        }
      }

      console.log('Access expiry check completed')
    } catch (error) {
      console.error('Error locking expired access:', error)
    }
  })
