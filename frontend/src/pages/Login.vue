<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Medicine Made Easy</h1>
      <p class="subtitle">Medical Learning Platform</p>

      <div v-if="!showOtpInput" class="login-form">
        <h2>Create Account / Login</h2>

        <div v-if="showError" class="alert alert-error">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleRegister" v-if="isRegisterMode">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Strong Password</label>
            <input
              id="password"
              v-model="formData.password"
              type="password"
              placeholder="At least 8 characters (uppercase, lowercase, number, symbol)"
              required
            />
            <small>Requirements: 8+ chars, uppercase, lowercase, number, symbol</small>
          </div>

          <button type="submit" class="btn btn-primary" :disabled="isLoading">
            {{ isLoading ? 'Processing...' : 'Send OTP' }}
          </button>

          <p class="toggle-mode">
            Already have an account?
            <button type="button" @click="isRegisterMode = false" class="link-btn">
              Login
            </button>
          </p>
        </form>

        <form @submit.prevent="handleLogin" v-else>
          <div class="form-group">
            <label for="login-email">Email Address</label>
            <input
              id="login-email"
              v-model="formData.email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div class="form-group">
            <label for="login-password">Password</label>
            <input
              id="login-password"
              v-model="formData.password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary" :disabled="isLoading">
            {{ isLoading ? 'Processing...' : 'Login' }}
          </button>

          <p class="toggle-mode">
            Don't have an account?
            <button type="button" @click="isRegisterMode = true" class="link-btn">
              Register
            </button>
          </p>
        </form>
      </div>

      <div v-else class="otp-form">
        <h2>Verify Email</h2>
        <p>Enter the OTP sent to <strong>{{ formData.email }}</strong></p>

        <div class="form-group">
          <label for="otp">One-Time Password (OTP)</label>
          <input
            id="otp"
            v-model="formData.otp"
            type="text"
            placeholder="Enter 6-digit OTP"
            maxlength="6"
            required
          />
        </div>

        <button @click="handleVerifyOtp" class="btn btn-success" :disabled="isLoading">
          {{ isLoading ? 'Verifying...' : 'Verify OTP' }}
        </button>

        <button @click="showOtpInput = false" class="btn btn-secondary" style="margin-top: 10px">
          Back
        </button>
      </div>
    </div>

    <div class="info-section">
      <h3>Why Choose Medicine Made Easy?</h3>
      <ul>
        <li>⚕ Comprehensive medical learning materials</li>
        <li>📚 Organized by medical disciplines</li>
        <li>💰 Affordable access (KSH 10 for 8 hours)</li>
        <li>🔐 Secure authentication</li>
        <li>🎥 YouTube video integration</li>
        <li>🔍 AI-powered search</li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { registerUser, loginUser, sendOTP, verifyOTP } from '@/services/authService'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const formData = ref({
      name: '',
      email: '',
      password: '',
      otp: '',
    })

    const isRegisterMode = ref(true)
    const showOtpInput = ref(false)
    const isLoading = ref(false)
    const showError = ref(false)
    const errorMessage = ref('')

    const validatePassword = (password) => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
      return regex.test(password)
    }

    const handleRegister = async () => {
      try {
        showError.value = false

        if (!validatePassword(formData.value.password)) {
          throw new Error('Password must be at least 8 characters with uppercase, lowercase, number, and symbol')
        }

        isLoading.value = true
        await sendOTP(formData.value.email)
        showOtpInput.value = true
      } catch (error) {
        showError.value = true
        errorMessage.value = error.message
      } finally {
        isLoading.value = false
      }
    }

    const handleVerifyOtp = async () => {
      try {
        showError.value = false
        isLoading.value = true

        const isValid = verifyOTP(formData.value.email, formData.value.otp)
        if (!isValid) {
          throw new Error('Invalid OTP')
        }

        const userData = await registerUser({
          name: formData.value.name,
          email: formData.value.email,
          password: formData.value.password,
        })

        authStore.login(userData)
        router.push('/dashboard')
      } catch (error) {
        showError.value = true
        errorMessage.value = error.message
      } finally {
        isLoading.value = false
      }
    }

    const handleLogin = async () => {
      try {
        showError.value = false
        isLoading.value = true

        const userData = await loginUser(formData.value.email, formData.value.password)
        authStore.login(userData)
        router.push('/dashboard')
      } catch (error) {
        showError.value = true
        errorMessage.value = error.message
      } finally {
        isLoading.value = false
      }
    }

    return {
      formData,
      isRegisterMode,
      showOtpInput,
      isLoading,
      showError,
      errorMessage,
      handleRegister,
      handleVerifyOtp,
      handleLogin,
    }
  },
}
</script>

<style scoped>
.login-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.login-card h1 {
  color: #007bff;
  margin-bottom: 10px;
  font-size: 2.5rem;
}

.subtitle {
  color: #666;
  margin-bottom: 30px;
  font-size: 0.95rem;
}

.login-form h2,
.otp-form h2 {
  margin-bottom: 20px;
  color: #333;
}

.form-group small {
  color: #999;
  font-size: 0.85rem;
  display: block;
  margin-top: 5px;
}

.toggle-mode {
  margin-top: 20px;
  text-align: center;
  color: #666;
}

.link-btn {
  background: none;
  border: none;
  color: #007bff;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 600;
}

.info-section {
  color: white;
}

.info-section h3 {
  margin-bottom: 20px;
  font-size: 1.8rem;
}

.info-section ul {
  list-style: none;
}

.info-section li {
  margin-bottom: 15px;
  font-size: 1.1rem;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .login-container {
    grid-template-columns: 1fr;
    padding: 20px;
  }

  .login-card {
    padding: 30px;
  }

  .login-card h1 {
    font-size: 1.8rem;
  }

  .info-section {
    display: none;
  }
}
</style>
