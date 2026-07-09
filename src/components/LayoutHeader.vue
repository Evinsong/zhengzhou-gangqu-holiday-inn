<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="container header-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">H</span>
        <span class="logo-text">智选假日酒店</span>
      </router-link>

      <nav class="main-nav" :class="{ 'is-open': mobileMenuOpen }">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: $route.path === item.path }"
          @click="mobileMenuOpen = false"
        >
          {{ item.name }}
        </router-link>
        <router-link v-if="store.currentUser" to="/profile" class="nav-link profile-link">
          {{ store.currentUser.name }}
        </router-link>
        <router-link v-else to="/login" class="nav-link">登录</router-link>
        <router-link to="/admin" class="nav-link admin-link">后台管理</router-link>
      </nav>

      <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen" aria-label="菜单">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useHotelStore } from '../stores'

const store = useHotelStore()

const navItems = [
  { name: '首页', path: '/' },
  { name: '房型', path: '/rooms' },
  { name: '餐饮', path: '/dining' },
  { name: '活动', path: '/events' },
  { name: '预订', path: '/booking' },
  { name: '关于我们', path: '/about' }
]

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

function onScroll() {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: transparent;
  transition: background 0.3s, box-shadow 0.3s;
}
/* When not scrolled (transparent header over dark hero), use light colors */
.site-header:not(.is-scrolled) .logo,
.site-header:not(.is-scrolled) .nav-link {
  color: rgba(255, 255, 255, 0.9);
}
.site-header:not(.is-scrolled) .logo-icon {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.site-header:not(.is-scrolled) .nav-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}
.site-header:not(.is-scrolled) .nav-link.active {
  color: #fff;
}
.site-header:not(.is-scrolled) .mobile-toggle span {
  background: #fff;
}
.site-header:not(.is-scrolled) .admin-link {
  background: rgba(255, 255, 255, 0.9);
  color: #0f1f33 !important;
}
.site-header:not(.is-scrolled) .admin-link:hover {
  background: #fff;
}
.site-header.is-scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.06);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 18px;
  color: #1a3a5c;
}
.logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #1a3a5c, #2d5a87);
  color: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}
.nav-link {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  color: #444;
  transition: all 0.2s;
  white-space: nowrap;
}
.nav-link:hover {
  color: #1a3a5c;
  background: rgba(26, 58, 92, 0.06);
}
.nav-link.active {
  color: #1a3a5c;
  font-weight: 500;
}
.admin-link {
  margin-left: 8px;
  background: #1a3a5c;
  color: #fff !important;
}
.admin-link:hover {
  background: #2d5a87;
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 6px;
}
.mobile-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: #1a3a5c;
  transition: 0.3s;
}

@media (max-width: 768px) {
  .main-nav {
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 16px;
    gap: 4px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    transform: translateY(-10px);
    opacity: 0;
    pointer-events: none;
    transition: 0.3s;
  }
  .main-nav.is-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
  .nav-link {
    width: 100%;
    text-align: center;
    padding: 12px;
  }
  .admin-link {
    margin-left: 0;
    margin-top: 8px;
  }
  .mobile-toggle {
    display: flex;
  }
}
</style>
