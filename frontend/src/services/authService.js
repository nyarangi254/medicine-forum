import { auth, db } from './firebase'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { doc, setDoc, getDoc, query, collection, where, getDocs } from 'firebase/firestore'

// Send OTP (Mock implementation - actual SMS via third-party service)
export const sendOTP = async (email) => {
  // In production, integrate with an email service like SendGrid or Firebase Email
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  localStorage.setItem(`otp_${email}`, otp)
  console.log(`OTP for ${email}: ${otp}`)
  return otp
}

// Verify OTP
export const verifyOTP = (email, otp) => {
  const storedOTP = localStorage.getItem(`otp_${email}`)
  return storedOTP === otp
}

// Register user
export const registerUser = async (userData) => {
  try {
    const { email, password, name } = userData
    
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const uid = userCredential.user.uid

    // Save user data to Firestore
    await setDoc(doc(db, 'users', uid), {
      name,
      email,
      role: 'user', // Default role
      createdAt: new Date().toISOString(),
      accessLevel: 0, // 0: no access, 1: active access
    })

    return { uid, ...userData }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Login user
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const uid = userCredential.user.uid

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', uid))
    if (!userDoc.exists()) {
      throw new Error('User data not found')
    }

    return { uid, ...userDoc.data() }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Logout user
export const logoutUser = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    throw new Error(error.message)
  }
}

// Update user access level (admin only)
export const updateUserAccess = async (userId, accessLevel, accessExpiry) => {
  try {
    await setDoc(
      doc(db, 'users', userId),
      {
        accessLevel,
        accessExpiry: accessExpiry || new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
      },
      { merge: true }
    )
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get user data
export const getUserData = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId))
    return userDoc.exists() ? userDoc.data() : null
  } catch (error) {
    throw new Error(error.message)
  }
}
