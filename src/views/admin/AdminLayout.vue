<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-brand">
        <span class="logo-icon">H</span>
        <span>后台管理系统</span>
      </div>
      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: $route.path === item.path }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.name }}</span>
        </router-link>
        <a href="https://ai.hxnjd.cloud:8443" target="_blank" class="nav-item">
          <span class="nav-icon">🚗</span>
          <span>接送机系统</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <button class="logout-btn" @click="handleLogout">退出登录</button>
        <router-link to="/" class="back-link">返回官网</router-link>
      </div>
    </aside>
    <main class="admin-main">
      <header class="admin-header">
        <h2>{{ pageTitle }}</h2>
        <div class="header-actions">
          <span class="admin-user">管理员</span>
        </div>
      </header>
      <div class="admin-content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHotelStore } from '../../stores'

const route = useRoute()
const router = useRouter()
const store = useHotelStore()

const menuItems = [
  { name: '仪表盘', path: '/admin/dashboard', icon: '📊' },
  { name: '订单管理', path: '/admin/orders', icon: '📋' },
  { name: '用户管理', path: '/admin/users', icon: '👤' },
  { name: '房型管理', path: '/admin/rooms', icon: '🏨' },
  { name: '餐饮管理', path: '/admin/dining', icon: '🍽️' },
  { name: '收银前台', path: '/admin/cashier', icon: '🧾' },
  { name: '活动管理', path: '/admin/events', icon: '🎉' },
  { name: '内容管理', path: '/admin/content', icon: '📰' }
]

const pageTitle = computed(() => {
  const item = menuItems.find(i => i.path === route.path)
  return item?.name || '管理后台'
})

function handleLogout() {
  store.adminLogout()
  router.push('/admin-login')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f5f7fa;
}
.admin-sidebar {
  width: 240px;
  background: #0f1f33;
  color: #fff;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
}
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.logo-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #2d5a87, #1a3a5c);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
}
.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  transition: all 0.2s;
}
.nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}
.nav-item.active {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.nav-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}
.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.logout-btn {
  padding: 10px;
  text-align: center;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  transition: all 0.2s;
}
.logout-btn:hover {
  background: rgba(244, 67, 54, 0.2);
  color: #fff;
}
.back-link {
  display: block;
  padding: 10px;
  text-align: center;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  transition: all 0.2s;
}
.back-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
.admin-main {
  flex: 1;
  margin-left: 240px;
  display: flex;
  flex-direction: column;
}
.admin-header {
  background: #fff;
  padding: 20px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e8e8e8;
}
.admin-header h2 {
  font-size: 20px;
  font-weight: 600;
}
.admin-user {
  font-size: 14px;
  color: #666;
}
.admin-content {
  flex: 1;
  padding: 32px;
  overflow: auto;
}

@media (max-width: 768px) {
  .admin-sidebar {
    width: 100%;
    position: relative;
    height: auto;
  }
  .admin-main {
    margin-left: 0;
  }
  .admin-layout {
    flex-direction: column;
  }
}
</style>
