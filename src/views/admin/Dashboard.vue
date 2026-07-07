<template>
  <div>
    <div class="dashboard-stats">
      <div class="dash-card">
        <div class="dash-icon">📋</div>
        <div class="dash-info">
          <span class="dash-num">{{ store.todayOrders }}</span>
          <span class="dash-label">待处理订单</span>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon">🏨</div>
        <div class="dash-info">
          <span class="dash-num">{{ store.todayCheckin }}</span>
          <span class="dash-label">今日入住</span>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon">💰</div>
        <div class="dash-info">
          <span class="dash-num">¥{{ store.totalRevenue }}</span>
          <span class="dash-label">总营收</span>
        </div>
      </div>
      <div class="dash-card">
        <div class="dash-icon">👤</div>
        <div class="dash-info">
          <span class="dash-num">{{ store.userCount }}</span>
          <span class="dash-label">注册用户</span>
        </div>
      </div>
    </div>

    <div class="dashboard-sections">
      <div class="section-card">
        <h3>最近订单</h3>
        <table class="mini-table">
          <thead>
            <tr><th>类型</th><th>客户</th><th>金额</th><th>状态</th></tr>
          </thead>
          <tbody>
            <tr v-for="order in store.orders.slice(-5).reverse()" :key="order.id">
              <td>{{ order.type }}</td>
              <td>{{ order.customer }}</td>
              <td>¥{{ order.amount }}</td>
              <td><span class="status-tag" :class="order.status">{{ order.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="section-card">
        <h3>快捷入口</h3>
        <div class="quick-links">
          <router-link to="/admin/orders" class="quick-link">📋 处理订单</router-link>
          <router-link to="/admin/rooms" class="quick-link">🏨 管理房型</router-link>
          <router-link to="/admin/dining" class="quick-link">🍽️ 更新菜单</router-link>
          <router-link to="/admin/events" class="quick-link">🎉 发布活动</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHotelStore } from '../../stores'
const store = useHotelStore()
</script>

<style scoped>
.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}
.dash-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  gap: 16px;
}
.dash-icon {
  font-size: 28px;
  width: 48px;
  height: 48px;
  background: #f5f7fa;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dash-info {
  display: flex;
  flex-direction: column;
}
.dash-num {
  font-size: 24px;
  font-weight: 700;
  color: #1a3a5c;
}
.dash-label {
  font-size: 13px;
  color: #888;
  margin-top: 2px;
}

.dashboard-sections {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
.section-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e8e8e8;
}
.section-card h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
}
.mini-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.mini-table th {
  text-align: left;
  padding: 10px 12px;
  font-weight: 500;
  color: #666;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
}
.mini-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.status-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}
.status-tag.待确认 { background: #fff3e0; color: #e65100; }
.status-tag.已确认 { background: #e6f4ea; color: #1e7e34; }
.status-tag.已入住 { background: #e3f2fd; color: #1565c0; }

.quick-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.quick-link {
  padding: 12px 16px;
  background: #f5f7fa;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  transition: all 0.2s;
}
.quick-link:hover {
  background: #e8ecf1;
}

@media (max-width: 768px) {
  .dashboard-stats { grid-template-columns: repeat(2, 1fr); }
  .dashboard-sections { grid-template-columns: 1fr; }
}
</style>
