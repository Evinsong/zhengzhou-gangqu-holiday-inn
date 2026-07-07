<template>
  <div class="admin-login-page">
    <div class="login-box">
      <div class="login-brand">
        <span class="logo-icon">H</span>
        <h2>后台管理系统</h2>
        <p>郑州港区智选假日酒店</p>
      </div>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>管理密码</label>
          <input v-model="password" type="password" placeholder="请输入管理密码" required />
        </div>
        <p class="hint">默认密码：admin123</p>
        <button type="submit" class="login-btn">登录</button>
      </form>
      <router-link to="/" class="back-link">返回官网首页</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHotelStore } from '../../stores'

const router = useRouter()
const store = useHotelStore()
const password = ref('')

function handleLogin() {
  const success = store.adminLogin(password.value)
  if (success) {
    router.push('/admin')
  } else {
    alert('密码错误')
  }
}
</script>

<style scoped>
.admin-login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f1f33 0%, #1a3a5c 100%);
}
.login-box {
  background: #fff;
  padding: 48px;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.login-brand {
  text-align: center;
  margin-bottom: 32px;
}
.logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #1a3a5c, #2d5a87);
  color: #fff;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 16px;
}
.login-brand h2 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
.login-brand p { font-size: 13px; color: #888; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; color: #555; margin-bottom: 6px; font-weight: 500; }
.form-group input { width: 100%; padding: 12px 14px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; }
.form-group input:focus { outline: none; border-color: #1a3a5c; }
.hint { font-size: 12px; color: #999; margin-bottom: 20px; }
.login-btn { width: 100%; padding: 14px; background: #0f1f33; color: #fff; font-size: 15px; font-weight: 500; border-radius: 8px; transition: all 0.3s; }
.login-btn:hover { background: #1a3a5c; }
.back-link { display: block; text-align: center; margin-top: 20px; font-size: 13px; color: #888; }
.back-link:hover { color: #1a3a5c; }

@media (max-width: 768px) {
  .login-box { padding: 32px 24px; margin: 0 16px; max-width: 100%; }
  .login-brand h2 { font-size: 18px; }
}
</style>
