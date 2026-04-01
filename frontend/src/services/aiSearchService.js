import { db } from './firebase'
import { collection, getDocs, query, where } from 'firebase/firestore'

// AI Search across documents and content
export const aiSearchDocuments = async (searchQuery) => {
  try {
    // Split query into keywords
    const keywords = searchQuery.toLowerCase().split(' ')

    // Get all documents
    const querySnapshot = await getDocs(collection(db, 'documents'))
    const documents = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))

    // Filter based on keywords
    const results = documents.filter(doc => {
      const searchableText = `${doc.name} ${doc.description}`.toLowerCase()
      return keywords.some(keyword => searchableText.includes(keyword))
    })

    return results
  } catch (error) {
    throw new Error(error.message)
  }
}

// Search revision papers
export const searchRevisionPapers = async (searchQuery) => {
  try {
    const keywords = searchQuery.toLowerCase().split(' ')

    const querySnapshot = await getDocs(collection(db, 'revisionPapers'))
    const papers = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))

    const results = papers.filter(paper => {
      const searchableText = `${paper.title} ${paper.unit}`.toLowerCase()
      return keywords.some(keyword => searchableText.includes(keyword))
    })

    return results
  } catch (error) {
    throw new Error(error.message)
  }
}

// Search assignments
export const searchAssignments = async (searchQuery) => {
  try {
    const keywords = searchQuery.toLowerCase().split(' ')

    const querySnapshot = await getDocs(collection(db, 'assignments'))
    const assignments = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }))

    const results = assignments.filter(assignment => {
      const searchableText = `${assignment.title} ${assignment.unit}`.toLowerCase()
      return keywords.some(keyword => searchableText.includes(keyword))
    })

    return results
  } catch (error) {
    throw new Error(error.message)
  }
}

// Combined search
export const performAISearch = async (searchQuery) => {
  try {
    const [documents, papers, assignments] = await Promise.all([
      aiSearchDocuments(searchQuery),
      searchRevisionPapers(searchQuery),
      searchAssignments(searchQuery),
    ])

    return {
      documents,
      papers,
      assignments,
      totalResults: documents.length + papers.length + assignments.length,
    }
  } catch (error) {
    throw new Error(error.message)
  }
}
