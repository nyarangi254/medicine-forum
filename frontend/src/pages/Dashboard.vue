<template>
  <div class="dashboard-container">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-content">
        <h1>Medicine Made Easy</h1>
        <div class="user-info">
          <span>Welcome, {{ authStore.user?.name }}</span>
          <button @click="handleLogout" class="btn btn-danger">Logout</button>
        </div>
      </div>
    </header>

    <!-- Access Status -->
    <div class="access-status" v-if="!hasPaymentAccess">
      <p>
        <strong>⚠ Limited Access:</strong> Your access has expired. Make a payment to unlock content
        for 8 hours.
      </p>
      <button @click="activeTab = 'payment'" class="btn btn-primary">Pay Now (KSH 10)</button>
    </div>

    <div v-else class="access-status success">
      <p>✓ Access Active until: {{ formatTime(accessExpiry) }}</p>
    </div>

    <!-- Tabs Navigation -->
    <nav class="tabs-nav">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        :class="{ active: activeTab === tab }"
        class="tab-button"
      >
        {{ getTabLabel(tab) }}
      </button>
    </nav>

    <!-- Tab Content -->
    <main class="tab-content">
      <!-- Documents Tab -->
      <section v-show="activeTab === 'documents'" class="content-section">
        <h2>Medical Documents</h2>
        <div v-if="!hasPaymentAccess" class="locked-message">
          <p>Content locked. Make a payment to access.</p>
        </div>
        <div v-else>
          <div class="document-tabs">
            <button
              v-for="doc in documentCategories"
              :key="doc"
              @click="activeDocCategory = doc"
              :class="{ active: activeDocCategory === doc }"
              class="doc-tab-btn"
            >
              {{ doc.charAt(0).toUpperCase() + doc.slice(1) }}
            </button>
          </div>
          <div class="documents-list">
            <div v-if="currentDocuments.length === 0" class="no-data">
              No documents available in this category
            </div>
            <div v-for="doc in currentDocuments" :key="doc.id" class="document-item card">
              <h4>{{ doc.name }}</h4>
              <p>{{ doc.description }}</p>
              <p class="meta">Uploaded: {{ formatDate(doc.uploadedAt) }}</p>
              <a :href="doc.downloadURL" target="_blank" class="btn btn-primary btn-small">
                Download
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Payment Tab -->
      <section v-show="activeTab === 'payment'" class="content-section">
        <h2>Payment</h2>
        <div class="payment-card card">
          <h3>Access Media for 8 Hours</h3>
          <p class="price">KSH <strong>10</strong></p>
          <p>Platform: M-Pesa</p>

          <form @submit.prevent="handlePayment">
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input
                id="phone"
                v-model="paymentForm.phone"
                type="text"
                placeholder="0724807412"
                required
              />
            </div>

            <button type="submit" class="btn btn-success" :disabled="isProcessingPayment">
              {{ isProcessingPayment ? 'Processing...' : 'Pay KSH 10' }}
            </button>
          </form>

          <div v-if="paymentMessage" :class="paymentMessage.type === 'success' ? 'alert-success' : 'alert-error'"
            class="alert">
            {{ paymentMessage.text }}
          </div>

          <h4 style="margin-top: 30px">Payment History</h4>
          <div v-if="paymentHistory.length === 0" class="no-data">
            No payments yet
          </div>
          <div v-else class="payment-history">
            <div v-for="payment in paymentHistory" :key="payment.id" class="payment-item">
              <p><strong>{{ payment.amount }} KSH</strong> - {{ formatDate(payment.timestamp) }}</p>
              <p class="status" :class="payment.status">Status: {{ payment.status }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- AI Search Tab -->
      <section v-show="activeTab === 'search'" class="content-section">
        <h2>AI Search</h2>
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search documents, papers, assignments..."
            @keyup.enter="performSearch"
          />
          <button @click="performSearch" class="btn btn-primary">Search</button>
        </div>

        <div v-if="searchResults.documents" class="search-results">
          <div v-if="searchResults.documents.length > 0">
            <h3>Documents ({{ searchResults.documents.length }})</h3>
            <div class="results-list">
              <div v-for="doc in searchResults.documents" :key="doc.id" class="result-item card">
                <h4>{{ doc.name }}</h4>
                <p class="category">{{ doc.category }}</p>
                <a :href="doc.downloadURL" target="_blank" class="btn btn-primary btn-small">
                  Download
                </a>
              </div>
            </div>
          </div>

          <div v-if="searchResults.papers.length > 0">
            <h3>Revision Papers ({{ searchResults.papers.length }})</h3>
            <div class="results-list">
              <div v-for="paper in searchResults.papers" :key="paper.id" class="result-item card">
                <h4>{{ paper.title }}</h4>
                <p class="unit">Unit: {{ paper.unit }}</p>
                <a :href="paper.downloadURL" target="_blank" class="btn btn-primary btn-small">
                  Download
                </a>
              </div>
            </div>
          </div>

          <div v-if="searchResults.assignments.length > 0">
            <h3>Assignments ({{ searchResults.assignments.length }})</h3>
            <div class="results-list">
              <div v-for="assignment in searchResults.assignments" :key="assignment.id" class="result-item card">
                <h4>{{ assignment.title }}</h4>
                <p class="unit">Unit: {{ assignment.unit }}</p>
                <a :href="assignment.downloadURL" target="_blank" class="btn btn-primary btn-small">
                  Download
                </a>
              </div>
            </div>
          </div>

          <div v-if="searchResults.totalResults === 0" class="no-data">
            No results found. Try a different search term.
          </div>
        </div>
      </section>

      <!-- Complaints Tab -->
      <section v-show="activeTab === 'complaints'" class="content-section">
        <h2>Submit Complaint</h2>
        <form @submit.prevent="handleSubmitComplaint" class="complaint-form card">
          <div class="form-group">
            <label for="complaint-subject">Subject</label>
            <input
              id="complaint-subject"
              v-model="complaintForm.subject"
              type="text"
              placeholder="Brief subject of complaint"
              required
            />
          </div>

          <div class="form-group">
            <label for="complaint-message">Message</label>
            <textarea
              id="complaint-message"
              v-model="complaintForm.message"
              placeholder="Describe your complaint in detail"
              rows="6"
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary" :disabled="isSubmittingComplaint">
            {{ isSubmittingComplaint ? 'Submitting...' : 'Submit Complaint' }}
          </button>
        </form>

        <h3 style="margin-top: 30px">Your Complaints</h3>
        <div v-if="userComplaints.length === 0" class="no-data">
          No complaints submitted yet
        </div>
        <div v-else class="complaints-list">
          <div v-for="complaint in userComplaints" :key="complaint.id" class="complaint-item card">
            <h4>{{ complaint.subject }}</h4>
            <p>{{ complaint.message }}</p>
            <p class="meta">Submitted: {{ formatDate(complaint.submittedAt) }}</p>
            <p :class="complaint.status">
              <strong>Status: {{ complaint.status }}</strong>
            </p>
            <div v-if="complaint.adminResponse" class="admin-response">
              <strong>Admin Response:</strong>
              <p>{{ complaint.adminResponse }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- YouTube Tab -->
      <section v-show="activeTab === 'youtube'" class="content-section">
        <h2>Educational Videos</h2>
        <div class="search-box">
          <input
            v-model="youtubeQuery"
            type="text"
            placeholder="Search YouTube (e.g., Anatomy, Physiology)"
            @keyup.enter="searchYoutube"
          />
          <button @click="searchYoutube" class="btn btn-primary">Search</button>
        </div>

        <div v-if="youtubeVideos.length > 0" class="videos-grid">
          <div v-for="video in youtubeVideos" :key="video.id.videoId" class="video-card">
            <div class="video-thumbnail">
              <img :src="video.snippet.thumbnails.medium.url" :alt="video.snippet.title" />
              <a
                :href="`https://youtube.com/watch?v=${video.id.videoId}`"
                target="_blank"
                class="play-button"
                >▶</a>
            </div>
            <h4>{{ video.snippet.title }}</h4>
            <p class="channel">{{ video.snippet.channelTitle }}</p>
          </div>
        </div>
      </section>

      <!-- Revision Papers Tab -->
      <section v-show="activeTab === 'revision'" class="content-section">
        <h2>Revision Papers</h2>
        <div v-if="revisionPapers.length === 0" class="no-data">
          No revision papers available
        </div>
        <div v-else class="documents-list">
          <div v-for="paper in revisionPapers" :key="paper.id" class="document-item card">
            <h4>{{ paper.title }}</h4>
            <p>Unit: <strong>{{ paper.unit }}</strong></p>
            <p class="meta">Uploaded: {{ formatDate(paper.uploadedAt) }}</p>
            <a :href="paper.downloadURL" target="_blank" class="btn btn-primary btn-small">
              Download
            </a>
          </div>
        </div>
      </section>

      <!-- Assignments Tab -->
      <section v-show="activeTab === 'assignments'" class="content-section">
        <h2>Assignments</h2>
        <div v-if="assignments.length === 0" class="no-data">
          No assignments available
        </div>
        <div v-else class="documents-list">
          <div v-for="assignment in assignments" :key="assignment.id" class="document-item card">
            <h4>{{ assignment.title }}</h4>
            <p>Unit: <strong>{{ assignment.unit }}</strong></p>
            <p class="meta">Uploaded: {{ formatDate(assignment.uploadedAt) }}</p>
            <a :href="assignment.downloadURL" target="_blank" class="btn btn-primary btn-small">
              Download
            </a>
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
import { useDocumentStore } from '@/stores/documentStore'
import {
  checkPaymentAccess,
  recordPayment,
  getPaymentHistory,
} from '@/services/paymentService'
import {
  getDocumentsByCategory,
  getRevisionPapers,
  getAssignments,
} from '@/services/documentService'
import { performAISearch } from '@/services/aiSearchService'
import { submitComplaint, getUserComplaints } from '@/services/complaintService'
import { searchYoutubeVideos } from '@/services/youtubeService'
import { logoutUser } from '@/services/authService'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const documentStore = useDocumentStore()

    const activeTab = ref('documents')
    const activeDocCategory = ref('anatomy')
    const tabs = ['documents', 'payment', 'search', 'complaints', 'youtube', 'revision', 'assignments']
    const documentCategories = ['anatomy', 'embryology', 'histology', 'biochemistry', 'physiology', 'nursing']

    // Payment
    const hasPaymentAccess = ref(false)
    const accessExpiry = ref(null)
    const paymentForm = ref({ phone: '' })
    const isProcessingPayment = ref(false)
    const paymentMessage = ref(null)
    const paymentHistory = ref([])

    // Documents
    const revisionPapers = ref([])
    const assignments = ref([])

    // Search
    const searchQuery = ref('')
    const searchResults = ref({})

    // Complaints
    const complaintForm = ref({ subject: '', message: '' })
    const isSubmittingComplaint = ref(false)
    const userComplaints = ref([])

    // YouTube
    const youtubeQuery = ref('')
    const youtubeVideos = ref([])

    const currentDocuments = computed(() => documentStore.documents[activeDocCategory.value] || [])

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    const formatTime = (timeString) => {
      return new Date(timeString).toLocaleString()
    }

    const getTabLabel = (tab) => {
      const labels = {
        documents: '📚 Documents',
        payment: '💳 Payment',
        search: '🔍 AI Search',
        complaints: '📝 Complaints',
        youtube: '🎥 YouTube',
        revision: '✍ Revision Papers',
        assignments: '📋 Assignments',
      }
      return labels[tab] || tab
    }

    const checkAccess = async () => {
      try {
        const access = await checkPaymentAccess(authStore.user.uid)
        hasPaymentAccess.value = access.hasAccess
        if (access.hasAccess) {
          accessExpiry.value = access.expiryTime
          authStore.setAccessExpiry(access.expiryTime)
        }
      } catch (error) {
        console.error('Error checking access:', error)
      }
    }

    const handlePayment = async () => {
      try {
        isProcessingPayment.value = true
        paymentMessage.value = null

        // Simulate M-Pesa payment
        // In production, integrate with Safaricom M-Pesa API
        await recordPayment({
          userId: authStore.user.uid,
          phone: paymentForm.value.phone,
        })

        const expiryTime = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString()
        authStore.setAccessExpiry(expiryTime)
        hasPaymentAccess.value = true
        accessExpiry.value = expiryTime

        paymentMessage.value = {
          type: 'success',
          text: 'Payment successful! Access granted for 8 hours.',
        }

        // Refresh payment history

        const history = await getPaymentHistory(authStore.user.uid)
        paymentHistory.value = history

        paymentForm.value.phone = ''
      } catch (error) {
        paymentMessage.value = {
          type: 'error',
          text: error.message,
        }
      } finally {
        isProcessingPayment.value = false
      }
    }

    const performSearch = async () => {
      try {
        if (!searchQuery.value.trim()) return

        const results = await performAISearch(searchQuery.value)
        searchResults.value = results
      } catch (error) {
        console.error('Search error:', error)
      }
    }

    const handleSubmitComplaint = async () => {
      try {
        isSubmittingComplaint.value = true

        await submitComplaint({
          userId: authStore.user.uid,
          userEmail: authStore.user.email,
          subject: complaintForm.value.subject,
          message: complaintForm.value.message,
        })

        complaintForm.value = { subject: '', message: '' }

        // Refresh complaints
        const complaints = await getUserComplaints(authStore.user.uid)
        userComplaints.value = complaints
      } catch (error) {
        console.error('Error submitting complaint:', error)
      } finally {
        isSubmittingComplaint.value = false
      }
    }

    const searchYoutube = async () => {
      try {
        if (!youtubeQuery.value.trim()) return

        const videos = await searchYoutubeVideos(youtubeQuery.value)
        youtubeVideos.value = videos
      } catch (error) {
        console.error('YouTube search error:', error)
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

    const loadDocuments = async () => {
      try {
        for (const category of documentCategories) {
          const docs = await getDocumentsByCategory(category)
          documentStore.setDocuments(category, docs)
        }
      } catch (error) {
        console.error('Error loading documents:', error)
      }
    }

    const loadRevisionAndAssignments = async () => {
      try {
        const papers = await getRevisionPapers()
        revisionPapers.value = papers

        const assignmentsList = await getAssignments()
        assignments.value = assignmentsList
      } catch (error) {
        console.error('Error loading revision/assignments:', error)
      }
    }

    onMounted(async () => {
      authStore.initializeFromStorage()
      await checkAccess()
      await loadDocuments()
      await loadRevisionAndAssignments()

      // Load payment history
      const history = await getPaymentHistory(authStore.user.uid)
      paymentHistory.value = history

      // Load complaints
      const complaints = await getUserComplaints(authStore.user.uid)
      userComplaints.value = complaints
    })

    return {
      authStore,
      activeTab,
      activeDocCategory,
      tabs,
      documentCategories,
      hasPaymentAccess,
      accessExpiry,
      paymentForm,
      isProcessingPayment,
      paymentMessage,
      paymentHistory,
      currentDocuments,
      revisionPapers,
      assignments,
      searchQuery,
      searchResults,
      complaintForm,
      isSubmittingComplaint,
      userComplaints,
      youtubeQuery,
      youtubeVideos,
      formatDate,
      formatTime,
      getTabLabel,
      handlePayment,
      performSearch,
      handleSubmitComplaint,
      searchYoutube,
      handleLogout,
    }
  },
}
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.access-status {
  background-color: #fff3cd;
  color: #856404;
  padding: 15px 40px;
  border-left: 4px solid #ffc107;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.access-status.success {
  background-color: #d4edda;
  color: #155724;
  border-left-color: #28a745;
}

.tabs-nav {
  display: flex;
  gap: 10px;
  padding: 20px 40px;
  background: white;
  border-bottom: 2px solid #e0e0e0;
  flex-wrap: wrap;
}

.tab-button {
  padding: 10px 20px;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.tab-button.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.tab-button:hover {
  color: #667eea;
}

.tab-content {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 40px;
}

.content-section h2 {
  margin-bottom: 20px;
  color: #333;
}

.locked-message {
  background-color: #f8d7da;
  color: #721c24;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
}

.document-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.doc-tab-btn {
  padding: 10px 15px;
  background-color: #e9ecef;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.doc-tab-btn.active {
  background-color: #667eea;
  color: white;
}

.documents-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.document-item {
  cursor: pointer;
  transition: transform 0.3s ease;
}

.document-item:hover {
  transform: translateY(-5px);
}

.document-item h4 {
  color: #333;
  margin-bottom: 10px;
}

.document-item p {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.document-item .meta {
  color: #999;
  font-size: 0.85rem;
}

.btn-small {
  padding: 8px 15px;
  font-size: 0.9rem;
}

.payment-card {
  max-width: 400px;
}

.payment-card h3 {
  color: #333;
  margin-bottom: 15px;
}

.price {
  font-size: 2rem;
  color: #667eea;
  margin: 15px 0;
}

.payment-history {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.payment-item {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.payment-item .status {
  font-size: 0.9rem;
  margin-top: 5px;
}

.search-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.search-box input {
  flex: 1;
  padding: 10px 15px;
}

.search-results {
  margin-top: 30px;
}

.search-results h3 {
  margin: 20px 0 15px 0;
  color: #333;
}

.results-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
}

.result-item {
  padding: 15px;
}

.result-item .category,
.result-item .unit {
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 10px;
}

.complaint-form {
  max-width: 600px;
}

.complaints-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.complaint-item {
  padding: 20px;
}

.complaint-item h4 {
  color: #333;
  margin-bottom: 10px;
}

.complaint-item .pending {
  color: #ffc107;
}

.complaint-item .completed {
  color: #28a745;
}

.admin-response {
  background-color: #f0f0f0;
  padding: 15px;
  border-radius: 6px;
  margin-top: 15px;
}

.videos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.video-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.video-card:hover {
  transform: translateY(-5px);
}

.video-thumbnail {
  position: relative;
  overflow: hidden;
  height: 150px;
  background-color: #000;
}

.video-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50px;
  height: 50px;
  background-color: rgba(255, 0, 0, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.play-button:hover {
  background-color: rgba(255, 0, 0, 1);
}

.video-card h4 {
  padding: 15px;
  margin: 0;
  font-size: 0.95rem;
  color: #333;
}

.channel {
  padding: 0 15px 15px;
  color: #999;
  font-size: 0.85rem;
  margin: 0;
}

.no-data {
  background-color: #f0f0f0;
  padding: 40px;
  text-align: center;
  color: #999;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .dashboard-header,
  .tabs-nav,
  .tab-content {
    padding: 15px 20px;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .user-info {
    flex-direction: column;
    align-items: flex-start;
  }

  .access-status {
    flex-direction: column;
    gap: 10px;
    padding: 15px 20px;
  }

  .tabs-nav {
    gap: 5px;
  }

  .tab-button {
    padding: 8px 12px;
    font-size: 0.9rem;
  }

  .documents-list,
  .results-list,
  .complaints-list,
  .videos-grid {
    grid-template-columns: 1fr;
  }
}
</style>
