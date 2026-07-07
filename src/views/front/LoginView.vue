<template>
  <div class="page">
    <LayoutHeader />
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-tabs">
          <button :class="{ active: mode === 'login' }" @click="mode = 'login'">登录</button>
          <button :class="{ active: mode === 'register' }" @click="mode = 'register'">注册</button>
        </div>

        <form v-if="mode === 'login'" @submit.prevent="handleLogin">
          <div class="form-group">
            <label>手机号</label>
            <input v-model="loginForm.phone" placeholder="请输入手机号" maxlength="11" required />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input v-model="loginForm.password" type="password" placeholder="请输入密码" required />
          </div>
          <p class="hint">演示账号：13800138001 / 任意密码</p>
          <button type="submit" class="submit-btn">登录</button>
        </form>

        <form v-else @submit.prevent="handleRegister">
          <div class="form-group">
            <label>姓名</label>
            <input v-model="registerForm.name" placeholder="请输入姓名" required />
          </div>
          <div class="form-group">
            <label>手机号</label>
            <input v-model="registerForm.phone" placeholder="请输入手机号" maxlength="11" required />
          </div>
          <div class="form-group">
            <label>邮箱</label>
            <input v-model="registerForm.email" type="email" placeholder="请输入邮箱" required />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input v-model="registerForm.password" type="password" placeholder="请设置密码" required />
          </div>
          <button type="submit" class="submit-btn">注册</button>
        </form>
      </div>
    </div>
    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import LayoutHeader from '../../components/LayoutHeader.vue'
import LayoutFooter from '../../components/LayoutFooter.vue'
import { useHotelStore } from '../../stores'

const router = useRouter()
const store = useHotelStore()
const mode = ref<'login' | 'register'>('login')

const loginForm = reactive({ phone: '', password: '' })
const registerForm = reactive({ name: '', phone: '', email: '', password: '' })

function handleLogin() {
  if (!/^1[3-9]\d{9}$/.test(loginForm.phone)) {
    alert('请输入正确的手机号')
    return
  }
  const success = store.login(loginForm.phone, loginForm.password)
  if (success) {
    alert('登录成功')
    router.push('/profile')
  } else {
    alert('手机号不存在，请先注册')
  }
}

function handleRegister() {
  if (!/^1[3-9]\d{9}$/.test(registerForm.phone)) {
    alert('请输入正确的手机号')
    return
  }
  if (registerForm.password.length < 6) {
    alert('密码至少6位')
    return
  }
  store.register({ ...registerForm })
  alert('注册成功，已自动登录')
  router.push('/profile')
}
</script>

<style scoped>
.page { padding-top: 64px; min-height: 100vh; display: flex; flex-direction: column; }
.auth-container { flex: 1; display: flex; align-items: center; justify-content: center; padding: 60px 24px; background: #f5f7fa; }
.auth-card { background: #fff; padding: 40px; border-radius: 16px; width: 100%; max-width: 420px; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
.auth-tabs { display: flex; gap: 16px; margin-bottom: 28px; border-bottom: 1px solid #f0f0f0; }
.auth-tabs button { flex: 1; padding: 12px; font-size: 15px; font-weight: 500; color: #999; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.2s; }
.auth-tabs button.active { color: #0f1f33; border-bottom-color: #0f1f33; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; color: #555; margin-bottom: 6px; font-weight: 500; }
.form-group input { width: 100%; padding: 12px 14px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; transition: border-color 0.2s; }
.form-group input:focus { outline: none; border-color: #1a3a5c; }
.hint { font-size: 12px; color: #999; margin-bottom: 16px; }
.submit-btn { width: 100%; padding: 14px; background: #0f1f33; color: #fff; font-size: 15px; font-weight: 500; border-radius: 8px; transition: all 0.3s; }
.submit-btn:hover { background: #1a3a5c; }

@media (max-width: 768px) {
  .auth-container { padding: 40px 16px; }
  .auth-card { padding: 28px 20px; border-radius: 12px; }
  .auth-tabs button { font-size: 14px; padding: 10px; }
}
</style>
