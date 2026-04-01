import axios from 'axios'
import { db } from './firebase'
import { doc, setDoc, collection, addDoc, getDocs, query, where } from 'firebase/firestore'

const MPESA_API_KEY = import.meta.env.VITE_MPESA_API_KEY || 'YOUR_MPESA_KEY'
const MPESA_SHORT_CODE = import.meta.env.VITE_MPESA_SHORT_CODE || '123456'
const PAYMENT_AMOUNT = 10 // KSH

// Initiate M-Pesa payment
export const initiateMpesaPayment = async (phoneNumber, userId) => {
  try {
    const response = await axios.post('/api/payments/initiate', {
      phone: phoneNumber,
      amount: PAYMENT_AMOUNT,
      userId,
    })
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message)
  }
}

// Verify payment (Mock - in production, this would be a webhook from M-Pesa)
export const verifyPayment = async (transactionId) => {
  try {
    const response = await axios.get(`/api/payments/verify/${transactionId}`)
    return response.data
  } catch (error) {
    throw new Error(error.message)
  }
}

// Record payment in Firestore
export const recordPayment = async (paymentData) => {
  try {
    const docRef = await addDoc(collection(db, 'payments'), {
      ...paymentData,
      amount: PAYMENT_AMOUNT,
      currency: 'KSH',
      status: 'completed',
      timestamp: new Date().toISOString(),
    })
    return docRef.id
  } catch (error) {
    throw new Error(error.message)
  }
}

// Check user payment access
export const checkPaymentAccess = async (userId) => {
  try {
    const q = query(
      collection(db, 'payments'),
      where('userId', '==', userId),
      where('status', '==', 'completed')
    )
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) return { hasAccess: false }

    const latestPayment = querySnapshot.docs[0].data()
    const expiryTime = new Date(latestPayment.timestamp).getTime() + 8 * 60 * 60 * 1000
    const hasAccess = new Date().getTime() < expiryTime

    return {
      hasAccess,
      expiryTime: new Date(expiryTime).toISOString(),
    }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get payment history
export const getPaymentHistory = async (userId) => {
  try {
    const q = query(collection(db, 'payments'), where('userId', '==', userId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data())
  } catch (error) {
    throw new Error(error.message)
  }
}
