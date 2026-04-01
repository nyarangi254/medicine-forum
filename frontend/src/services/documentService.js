import { db, storage } from './firebase'
import { collection, addDoc, getDocs, query, where, updateDoc, doc, deleteDoc } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

const CATEGORIES = ['anatomy', 'embryology', 'histology', 'biochemistry', 'physiology', 'nursing']

// Upload document (Admin only)
export const uploadDocument = async (file, category, metadata) => {
  try {
    if (!CATEGORIES.includes(category)) {
      throw new Error('Invalid category')
    }

    // Upload file to Storage
    const fileRef = ref(storage, `documents/${category}/${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    const downloadURL = await getDownloadURL(fileRef)

    // Save metadata to Firestore
    const docRef = await addDoc(collection(db, 'documents'), {
      name: metadata.name || file.name,
      category,
      downloadURL,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
      uploadedBy: metadata.uploadedBy,
      description: metadata.description || '',
    })

    return { id: docRef.id, url: downloadURL }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get documents by category
export const getDocumentsByCategory = async (category) => {
  try {
    const q = query(collection(db, 'documents'), where('category', '==', category))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get all documents
export const getAllDocuments = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'documents'))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Delete document (Admin only)
export const deleteDocument = async (docId) => {
  try {
    await deleteDoc(doc(db, 'documents', docId))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Upload revision paper
export const uploadRevisionPaper = async (file, unit, metadata) => {
  try {
    const fileRef = ref(storage, `revision-papers/${unit}/${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    const downloadURL = await getDownloadURL(fileRef)

    const docRef = await addDoc(collection(db, 'revisionPapers'), {
      title: metadata.title || file.name,
      unit,
      downloadURL,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
      uploadedBy: metadata.uploadedBy,
    })

    return { id: docRef.id, url: downloadURL }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get revision papers
export const getRevisionPapers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'revisionPapers'))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}

// Upload assignment
export const uploadAssignment = async (file, unit, metadata) => {
  try {
    const fileRef = ref(storage, `assignments/${unit}/${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    const downloadURL = await getDownloadURL(fileRef)

    const docRef = await addDoc(collection(db, 'assignments'), {
      title: metadata.title || file.name,
      unit,
      downloadURL,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
      uploadedBy: metadata.uploadedBy,
    })

    return { id: docRef.id, url: downloadURL }
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get assignments
export const getAssignments = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'assignments'))
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (error) {
    throw new Error(error.message)
  }
}
