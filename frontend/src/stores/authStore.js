import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const isAdmin = ref(false)
  const accessExpiry = ref(null)
  const loading = ref(false)

  const login = (userData) => {
    user.value = userData
    isAuthenticated.value = true
    isAdmin.value = userData.role === 'admin'
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    isAdmin.value = false
    accessExpiry.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('accessToken')
  }

  const setAccessExpiry = (expiryTime) => {
    accessExpiry.value = expiryTime
    localStorage.setItem('accessExpiry', expiryTime)
  }

  const checkAccessExpiry = () => {
    if (accessExpiry.value && new Date() > new Date(accessExpiry.value)) {
      accessExpiry.value = null
      localStorage.removeItem('accessExpiry')
      return false
    }
    return true
  }

  const initializeFromStorage = () => {
    const storedUser = localStorage.getItem('user')
    const storedExpiry = localStorage.getItem('accessExpiry')
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      login(userData)
      if (storedExpiry) {
        accessExpiry.value = storedExpiry
      }
    }
  }

  return {
    user,
    isAuthenticated,
    isAdmin,
    accessExpiry,
    loading,
    login,
    logout,
    setAccessExpiry,
    checkAccessExpiry,
    initializeFromStorage,
  }
})
