<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <h1>404</h1>
      <p class="message">Page Not Found</p>
      <p class="description">The page you're looking for doesn't exist.</p>
      <router-link to="/dashboard" class="btn btn-primary">
        Go Back to Dashboard
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
}
</script>

<style scoped>
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.not-found-content {
  text-align: center;
  background: white;
  padding: 60px 40px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.not-found-content h1 {
  font-size: 5rem;
  margin: 0;
  color: #dc3545;
}

.message {
  font-size: 1.5rem;
  margin: 20px 0 10px 0;
  color: #333;
}

.description {
  color: #666;
  margin-bottom: 30px;
}

.btn {
  text-decoration: none;
  display: inline-block;
}

@media (max-width: 768px) {
  .not-found-content {
    padding: 40px 20px;
  }

  .not-found-content h1 {
    font-size: 3rem;
  }

  .message {
    font-size: 1.2rem;
  }
}
</style>
