<template>
  <div class="admin-container">
    <!-- Header -->
    <header class="admin-header">
      <h1>Admin Panel - Medicine Made Easy</h1>
      <div class="admin-user">
        <span>{{ authStore.user?.name }} (Admin)</span>
        <button @click="handleLogout" class="btn btn-danger">Logout</button>
      </div>
    </header>

    <!-- Admin Tabs -->
    <nav class="admin-tabs">
      <button
        v-for="tab in adminTabs"
        :key="tab"
        @click="activeTab = tab"
        :class="{ active: activeTab === tab }"
        class="admin-tab-btn"
      >
        {{ getTabLabel(tab) }}
      </button>
    </nav>

    <!-- Admin Content -->
    <main class="admin-content">
      <!-- Upload Documents Tab -->
      <section v-show="activeTab === 'upload'" class="admin-section">
        <h2>Upload Documents</h2>

        <form @submit.prevent="handleUploadDocument" class="upload-form card">
          <div class="form-group">
            <label for="doc-category">Category</label>
            <select id="doc-category" v-model="uploadForm.category" required>
              <option value="">Select Category</option>
              <option v-for="cat in documentCategories" :key="cat" :value="cat">
                {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="doc-name">Document Name</label>
            <input
              id="doc-name"
              v-model="uploadForm.name"
              type="text"
              placeholder="Enter document name"
              required
            />
          </div>

          <div class="form-group">
            <label for="doc-description">Description</label>
            <textarea
              id="doc-description"
              v-model="uploadForm.description"
              placeholder="Brief description"
              rows="3"
            ></textarea>
          </div>

          <div class="form-group">
            <label for="doc-file">Select File</label>
            <input
              id="doc-file"
              type="file"
              @change="handleFileSelect"
              accept=".pdf,.doc,.docx,.ppt,.pptx"
              required
            />
          </div>

          <button type="submit" class="btn btn-success" :disabled="isUploading">
            {{ isUploading ? 'Uploading...' : 'Upload Document' }}
          </button>

          <div v-if="uploadMessage" :class="uploadMessage.type === 'success' ? 'alert-success' : 'alert-error'"
            class="alert">
            {{ uploadMessage.text }}
          </div>
        </form>
      </section>

      <!-- Manage Documents Tab -->
      <section v-show="activeTab === 'manage'" class="admin-section">
        <h2>Manage Documents</h2>

        <div class="search-box">
          <input
            v-model="searchDocQuery"
            type="text"
            placeholder="Search documents..."
          />
          <select v-model="filterCategory" @change="loadDocuments">
            <option value="">All Categories</option>
            <option v-for="cat in documentCategories" :key="cat" :value="cat">
              {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
            </option>
          </select>
        </div>

        <div class="documents-table">
          <table v-if="filteredDocuments.length > 0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Uploaded</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="doc in filteredDocuments" :key="doc.id">
                <td>{{ doc.name }}</td>
                <td>{{ doc.category }}</td>
                <td>{{ formatDate(doc.uploadedAt) }}</td>
                <td>
                  <a :href="doc.downloadURL" target="_blank" class="btn btn-primary btn-tiny">
                    View
                  </a>
                  <button
                    @click="handleDeleteDocument(doc.id)"
                    class="btn btn-danger btn-tiny"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-else class="no-data">
            No documents found
          </div>
        </div>
      </section>

      <!-- Upload Revision Papers Tab -->
      <section v-show="activeTab === 'revision'" class="admin-section">
        <h2>Upload Revision Papers</h2>

        <form @submit.prevent="handleUploadRevision" class="upload-form card">
          <div class="form-group">
            <label for="rev-unit">Unit/Topic</label>
            <input
              id="rev-unit"
              v-model="revisionForm.unit"
              type="text"
              placeholder="e.g., Anatomy Chapter 1"
              required
            />
          </div>

          <div class="form-group">
            <label for="rev-title">Paper Title</label>
            <input
              id="rev-title"
              v-model="revisionForm.title"
              type="text"
              placeholder="Enter revision paper title"
              required
            />
          </div>

          <div class="form-group">
            <label for="rev-file">Select File</label>
            <input
              id="rev-file"
              type="file"
              @change="handleRevisionFileSelect"
              accept=".pdf,.doc,.docx"
              required
            />
          </div>

          <button type="submit" class="btn btn-success" :disabled="isUploadingRevision">
            {{ isUploadingRevision ? 'Uploading...' : 'Upload Revision Paper' }}
          </button>
        </form>
      </section>

      <!-- Upload Assignments Tab -->
      <section v-show="activeTab === 'assignments'" class="admin-section">
        <h2>Upload Assignments</h2>

        <form @submit.prevent="handleUploadAssignment" class="upload-form card">
          <div class="form-group">
            <label for="assign-unit">Unit/Topic</label>
            <input
              id="assign-unit"
              v-model="assignmentForm.unit"
              type="text"
              placeholder="e.g., Physiology Practical 1"
              required
            />
          </div>

          <div class="form-group">
            <label for="assign-title">Assignment Title</label>
            <input
              id="assign-title"
              v-model="assignmentForm.title"
              type="text"
              placeholder="Enter assignment title"
              required
            />
          </div>

          <div class="form-group">
            <label for="assign-file">Select File</label>
            <input
              id="assign-file"
              type="file"
              @change="handleAssignmentFileSelect"
              accept=".pdf,.doc,.docx"
              required
            />
          </div>

          <button type="submit" class="btn btn-success" :disabled="isUploadingAssignment">
            {{ isUploadingAssignment ? 'Uploading...' : 'Upload Assignment' }}
          </button>
        </form>
      </section>

      <!-- Manage Complaints Tab -->
      <section v-show="activeTab === 'complaints'" class="admin-section">
        <h2>Manage Complaints</h2>

        <div v-if="complaints.length === 0" class="no-data">
          No complaints submitted yet
        </div>
        <div v-else class="complaints-management">
          <div v-for="complaint in complaints" :key="complaint.id" class="complaint-card card">
            <div class="complaint-header">
              <h3>{{ complaint.subject }}</h3>
              <span :class="complaint.status" class="status-badge">{{ complaint.status }}</span>
            </div>

            <p><strong>User:</strong> {{ complaint.userEmail }}</p>
            <p><strong>Message:</strong> {{ complaint.message }}</p>
            <p class="meta">Submitted: {{ formatDate(complaint.submittedAt) }}</p>

            <div v-if="complaint.status === 'pending'" class="complaint-actions">
              <textarea
                v-model="complaintResponses[complaint.id]"
                placeholder="Type your response..."
                class="response-textarea"
              ></textarea>
              <button
                @click="handleResolveComplaint(complaint.id)"
                class="btn btn-success"
                :disabled="!complaintResponses[complaint.id]"
              >
                Resolve Complaint
              </button>
            </div>
            <div v-else class="resolved-response">
              <strong>Admin Response:</strong>
              <p>{{ complaint.adminResponse }}</p>
              <p class="resolved-date">Resolved: {{ formatDate(complaint.resolvedAt) }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- User Management Tab -->
      <section v-show="activeTab === 'users'" class="admin-section">
        <h2>User Management</h2>

        <div class="users-table">
          <table v-if="allUsers.length > 0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Access Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in allUsers" :key="user.uid">
                <td>{{ user.name }}</td>
                <td>{{ user.email }}</td>
                <td>{{ user.role }}</td>
                <td>
                  <span v-if="user.accessLevel === 1" class="badge-success">Active</span>
                  <span v-else class="badge-warning">Inactive</span>
                </td>
                <td>
                  <button
                    @click="handleToggleUserAccess(user.uid)"
                    :class="user.accessLevel === 1 ? 'btn-danger' : 'btn-success'"
                    class="btn btn-tiny"
                  >
                    {{ user.accessLevel === 1 ? 'Block' : 'Activate' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-else class="no-data">
            No users found
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import {
  uploadDocument,
  getAllDocuments,
  deleteDocument,
  uploadRevisionPaper,
  uploadAssignment,
} from '@/services/documentService'
import { getAllComplaints, updateComplaintStatus } from '@/services/complaintService'
import { logoutUser } from '@/services/authService'
import { db } from '@/services/firebase'
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore'

export default {
  name: 'AdminPanel',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const activeTab = ref('upload')
    const adminTabs = ['upload', 'manage', 'revision', 'assignments', 'complaints', 'users']
    const documentCategories = ['anatomy', 'embryology', 'histology', 'biochemistry', 'physiology', 'nursing']

    // Upload Form
    const uploadForm = ref({ category: '', name: '', description: '' })
    const selectedFile = ref(null)
    const isUploading = ref(false)
    const uploadMessage = ref(null)

    // Manage Documents
    const documents = ref([])
    const searchDocQuery = ref('')
    const filterCategory = ref('')

    // Revision Papers
    const revisionForm = ref({ unit: '', title: '' })
    const revisionFile = ref(null)
    const isUploadingRevision = ref(false)

    // Assignments
    const assignmentForm = ref({ unit: '', title: '' })
    const assignmentFile = ref(null)
    const isUploadingAssignment = ref(false)

    // Complaints
    const complaints = ref([])
    const complaintResponses = ref({})

    // Users
    const allUsers = ref([])

    const filteredDocuments = computed(() => {
      return documents.value.filter(doc => {
        const matchSearch = doc.name.toLowerCase().includes(searchDocQuery.value.toLowerCase())
        const matchCategory = !filterCategory.value || doc.category === filterCategory.value
        return matchSearch && matchCategory
      })
    })

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    const getTabLabel = (tab) => {
      const labels = {
        upload: '📤 Upload Documents',
        manage: '📋 Manage Documents',
        revision: '✍ Revision Papers',
        assignments: '📋 Assignments',
        complaints: '📝 Complaints',
        users: '👥 Users',
      }
      return labels[tab] || tab
    }

    const handleFileSelect = (event) => {
      selectedFile.value = event.target.files[0]
    }

    const handleRevisionFileSelect = (event) => {
      revisionFile.value = event.target.files[0]
    }

    const handleAssignmentFileSelect = (event) => {
      assignmentFile.value = event.target.files[0]
    }

    const handleUploadDocument = async () => {
      try {
        if (!selectedFile.value) return

        isUploading.value = true
        uploadMessage.value = null

        await uploadDocument(selectedFile.value, uploadForm.value.category, {
          name: uploadForm.value.name,
          description: uploadForm.value.description,
          uploadedBy: authStore.user.uid,
        })

        uploadForm.value = { category: '', name: '', description: '' }
        selectedFile.value = null

        uploadMessage.value = {
          type: 'success',
          text: 'Document uploaded successfully!',
        }

        // Reload documents
        await loadDocuments()
      } catch (error) {
        uploadMessage.value = {
          type: 'error',
          text: error.message,
        }
      } finally {
        isUploading.value = false
      }
    }

    const handleUploadRevision = async () => {
      try {
        if (!revisionFile.value) return

        isUploadingRevision.value = true

        await uploadRevisionPaper(revisionFile.value, revisionForm.value.unit, {
          title: revisionForm.value.title,
          uploadedBy: authStore.user.uid,
        })

        revisionForm.value = { unit: '', title: '' }
        revisionFile.value = null

        alert('Revision paper uploaded successfully!')
      } catch (error) {
        alert('Error uploading revision paper: ' + error.message)
      } finally {
        isUploadingRevision.value = false
      }
    }

    const handleUploadAssignment = async () => {
      try {
        if (!assignmentFile.value) return

        isUploadingAssignment.value = true

        await uploadAssignment(assignmentFile.value, assignmentForm.value.unit, {
          title: assignmentForm.value.title,
          uploadedBy: authStore.user.uid,
        })

        assignmentForm.value = { unit: '', title: '' }
        assignmentFile.value = null

        alert('Assignment uploaded successfully!')
      } catch (error) {
        alert('Error uploading assignment: ' + error.message)
      } finally {
        isUploadingAssignment.value = false
      }
    }

    const handleDeleteDocument = async (docId) => {
      if (confirm('Are you sure you want to delete this document?')) {
        try {
          await deleteDocument(docId)
          await loadDocuments()
        } catch (error) {
          alert('Error deleting document: ' + error.message)
        }
      }
    }

    const handleResolveComplaint = async (complaintId) => {
      try {
        await updateComplaintStatus(
          complaintId,
          'resolved',
          complaintResponses.value[complaintId]
        )
        await loadComplaints()
      } catch (error) {
        alert('Error resolving complaint: ' + error.message)
      }
    }

    const handleToggleUserAccess = async (userId) => {
      try {
        const user = allUsers.value.find(u => u.uid === userId)
        const newAccessLevel = user.accessLevel === 1 ? 0 : 1
        await updateDoc(doc(db, 'users', userId), { accessLevel: newAccessLevel })
        await loadUsers()
      } catch (error) {
        alert('Error updating user: ' + error.message)
      }
    }

    const loadDocuments = async () => {
      try {
        const docs = await getAllDocuments()
        documents.value = docs
      } catch (error) {
        console.error('Error loading documents:', error)
      }
    }

    const loadComplaints = async () => {
      try {
        const fetchedComplaints = await getAllComplaints()
        complaints.value = fetchedComplaints
      } catch (error) {
        console.error('Error loading complaints:', error)
      }
    }

    const loadUsers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'users'))
        allUsers.value = querySnapshot.docs.map(doc => ({
          uid: doc.id,
          ...doc.data(),
        }))
      } catch (error) {
        console.error('Error loading users:', error)
      }
    }

    const handleLogout = async () => {
      try {
        await logoutUser()
        authStore.logout()
        router.push('/login')
      } catch (error) {
        console.error('Logout error:', error)
      }
    }

    onMounted(async () => {
      // Verify admin access
      if (!authStore.isAdmin) {
        router.push('/dashboard')
        return
      }

      await loadDocuments()
      await loadComplaints()
      await loadUsers()
    })

    return {
      authStore,
      activeTab,
      adminTabs,
      documentCategories,
      uploadForm,
      isUploading,
      uploadMessage,
      documents,
      searchDocQuery,
      filterCategory,
      filteredDocuments,
      revisionForm,
      isUploadingRevision,
      assignmentForm,
      isUploadingAssignment,
      complaints,
      complaintResponses,
      allUsers,
      formatDate,
      getTabLabel,
      handleFileSelect,
      handleRevisionFileSelect,
      handleAssignmentFileSelect,
      handleUploadDocument,
      handleUploadRevision,
      handleUploadAssignment,
      handleDeleteDocument,
      handleResolveComplaint,
      handleToggleUserAccess,
      handleLogout,
    }
  },
}
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.admin-header {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-user {
  display: flex;
  align-items: center;
  gap: 20px;
}

.admin-tabs {
  display: flex;
  gap: 10px;
  padding: 20px 40px;
  background: white;
  border-bottom: 2px solid #e0e0e0;
  flex-wrap: wrap;
}

.admin-tab-btn {
  padding: 10px 20px;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.admin-tab-btn.active {
  color: #dc3545;
  border-bottom-color: #dc3545;
}

.admin-content {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 40px;
}

.admin-section h2 {
  margin-bottom: 20px;
  color: #333;
}

.upload-form {
  max-width: 500px;
}

.search-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.search-box input,
.search-box select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  flex: 1;
}

.documents-table {
  overflow-x: auto;
  background: white;
  border-radius: 8px;
  padding: 20px;
}

.documents-table table {
  width: 100%;
  border-collapse: collapse;
}

.documents-table thead {
  background-color: #f0f0f0;
}

.documents-table th,
.documents-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.documents-table tr:hover {
  background-color: #f9f9f9;
}

.btn-tiny {
  padding: 5px 10px;
  font-size: 0.8rem;
  margin-right: 5px;
}

.complaints-management {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
}

.complaint-card {
  padding: 20px;
}

.complaint-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 15px;
}

.complaint-header h3 {
  margin: 0;
}

.status-badge {
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.pending {
  background-color: #ffc107;
  color: #333;
}

.status-badge.resolved {
  background-color: #28a745;
  color: white;
}

.complaint-actions {
  margin-top: 15px;
}

.response-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 10px;
  font-family: 'Poppins', sans-serif;
}

.resolved-response {
  background-color: #d4edda;
  padding: 15px;
  border-radius: 6px;
  margin-top: 15px;
}

.resolved-date {
  font-size: 0.85rem;
  color: #666;
  margin: 10px 0 0 0;
}

.users-table {
  overflow-x: auto;
  background: white;
  border-radius: 8px;
  padding: 20px;
}

.users-table table {
  width: 100%;
  border-collapse: collapse;
}

.users-table tr:hover {
  background-color: #f9f9f9;
}

.badge-success {
  background-color: #d4edda;
  color: #155724;
  padding: 5px 10px;
  border-radius: 4px;
}

.badge-warning {
  background-color: #fff3cd;
  color: #856404;
  padding: 5px 10px;
  border-radius: 4px;
}

.no-data {
  background-color: #f0f0f0;
  padding: 40px;
  text-align: center;
  color: #999;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .admin-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .admin-tabs,
  .admin-content {
    padding: 15px 20px;
  }

  .complaints-management {
    grid-template-columns: 1fr;
  }

  .documents-table {
    padding: 10px;
  }
}
</style>
