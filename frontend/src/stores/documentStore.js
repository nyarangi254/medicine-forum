import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDocumentStore = defineStore('document', () => {
  const documents = ref({
    anatomy: [],
    embryology: [],
    histology: [],
    biochemistry: [],
    physiology: [],
    nursing: [],
  })

  const revisionPapers = ref([])
  const assignments = ref([])

  const setDocuments = (category, docs) => {
    if (documents.value.hasOwnProperty(category)) {
      documents.value[category] = docs
    }
  }

  const setRevisionPapers = (papers) => {
    revisionPapers.value = papers
  }

  const setAssignments = (assignments_data) => {
    assignments.value = assignments_data
  }

  return {
    documents,
    revisionPapers,
    assignments,
    setDocuments,
    setRevisionPapers,
    setAssignments,
  }
})
