import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePaymentStore = defineStore('payment', () => {
  const paymentStatus = ref(null)
  const paymentHistory = ref([])

  const recordPayment = (paymentData) => {
    paymentHistory.value.push({
      ...paymentData,
      timestamp: new Date(),
    })
  }

  const setPaymentStatus = (status) => {
    paymentStatus.value = status
  }

  return {
    paymentStatus,
    paymentHistory,
    recordPayment,
    setPaymentStatus,
  }
})
