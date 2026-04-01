import { db } from './firebase'
import { collection, addDoc, getDocs, query, where, updateDoc, doc } from 'firebase/firestore'

// Submit complaint
export const submitComplaint = async (complaintData) => {
  try {
    const docRef = await addDoc(collection(db, 'complaints'), {
      ...complaintData,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    })
    return docRef.id
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get user complaints
export const getUserComplaints = async (userId) => {
  try {
    const q = query(collection(db, 'complaints'), where('userId', '==', userId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get all complaints (Admin)
export const getAllComplaints = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'complaints'))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Update complaint status
export const updateComplaintStatus = async (complaintId, status, adminResponse = '') => {
  try {
    await updateDoc(doc(db, 'complaints', complaintId), {
      status,
      adminResponse,
      resolvedAt: new Date().toISOString(),
    })
  } catch (error) {
    throw new Error(error.message)
  }
}
