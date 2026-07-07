<template>
  <div class="page">
    <LayoutHeader />
    <div class="profile-container container">
      <div class="profile-sidebar">
        <div class="profile-avatar">
          <div class="avatar">{{ store.currentUser?.name?.[0] || 'U' }}</div>
          <h3>{{ store.currentUser?.name }}</h3>
          <p class="role">{{ store.currentUser?.role }}</p>
        </div>
        <div class="profile-info">
          <div class="info-row">
            <span class="info-label">手机号</span>
            <span>{{ store.currentUser?.phone }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">邮箱</span>
            <span>{{ store.currentUser?.email }}</span>
          </div>
        </div>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
      <div class="profile-main">
        <h2>我的订单</h2>
        <div v-if="myOrders.length === 0" class="empty">暂无订单</div>
        <div v-else class="order-list">
          <div v-for="order in myOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-type">{{ order.type }}</span>
              <span class="order-status" :class="order.status">{{ order.status }}</span>
            </div>
            <div class="order-body">
              <p class="order-item">{{ order.item }}</p>
              <p class="order-date">日期：{{ order.date }}</p>
            </div>
            <div class="order-footer">
              <span>订单号：{{ order.id }}</span>
              <span class="order-amount">¥{{ order.amount }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import LayoutHeader from '../../components/LayoutHeader.vue'
import LayoutFooter from '../../components/LayoutFooter.vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()
const router = useRouter()

const myOrders = computed(() => {
  if (!store.currentUser) return []
  return store.orders.filter(o => o.customer === store.currentUser?.name).reverse()
})

function handleLogout() {
  store.logout()
  router.push('/')
}
</script>

<style scoped>
.page { padding-top: 64px; min-height: 100vh; display: flex; flex-direction: column; }
.profile-container { display: grid; grid-template-columns: 300px 1fr; gap: 32px; padding: 40px 24px; flex: 1; }
.profile-sidebar { background: #fff; border-radius: 12px; padding: 28px; border: 1px solid #e8e8e8; height: fit-content; }
.profile-avatar { text-align: center; margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid #f0f0f0; }
.avatar { width: 72px; height: 72px; background: linear-gradient(135deg, #1a3a5c, #2d5a87); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 600; margin: 0 auto 12px; }
.profile-avatar h3 { font-size: 18px; font-weight: 600; }
.role { font-size: 13px; color: #888; margin-top: 4px; }
.info-row { display: flex; justify-content: space-between; padding: 10px 0; font-size: 14px; border-bottom: 1px solid #f8f8f8; }
.info-label { color: #888; }
.logout-btn { width: 100%; margin-top: 20px; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; color: #666; transition: all 0.2s; }
.logout-btn:hover { background: #ffebee; color: #c62828; border-color: #ffcdd2; }

.profile-main h2 { font-size: 22px; font-weight: 700; margin-bottom: 20px; }
.empty { text-align: center; padding: 60px; color: #999; font-size: 14px; }
.order-list { display: flex; flex-direction: column; gap: 16px; }
.order-card { background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e8e8e8; }
.order-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.order-type { font-size: 13px; color: #666; }
.order-status { padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: 500; }
.order-status.待确认 { background: #fff3e0; color: #e65100; }
.order-status.已确认 { background: #e6f4ea; color: #1e7e34; }
.order-status.已入住 { background: #e3f2fd; color: #1565c0; }
.order-body { margin-bottom: 12px; }
.order-item { font-size: 15px; font-weight: 500; margin-bottom: 4px; }
.order-date { font-size: 13px; color: #888; }
.order-footer { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #888; border-top: 1px solid #f0f0f0; padding-top: 12px; }
.order-amount { font-size: 18px; font-weight: 700; color: #1a3a5c; }

@media (max-width: 768px) {
  .profile-container { grid-template-columns: 1fr; }
}
</style>
