<template>
  <div class="cashier-page">
    <!-- 顶栏 -->
    <header class="cashier-header">
      <div class="header-left">
        <h1>🍽️ 收银前台</h1>
        <span class="outlet-filter">
          <select v-model="filterOutlet" class="outlet-select-box">
            <option value="">全部营业点</option>
            <option v-for="o in store.outlets" :key="o.id" :value="o.id">{{ o.name }}</option>
          </select>
        </span>
        <select v-model="filterStatus" class="status-filter">
          <option value="">全部状态</option>
          <option value="待接单">待接单</option>
          <option value="制作中">制作中</option>
          <option value="已完成">已完成</option>
          <option value="已取消">已取消</option>
        </select>
      </div>
      <div class="header-right">
        <span class="auto-refresh-hint" :class="{ active: autoRefresh }">
          {{ autoRefresh ? '● 实时刷新中' : '○ 已暂停' }}
        </span>
        <button class="refresh-toggle" @click="autoRefresh = !autoRefresh">
          {{ autoRefresh ? '暂停' : '开启' }}刷新
        </button>
        <button class="back-btn" @click="$router.push('/admin')">返回后台</button>
      </div>
    </header>

    <!-- 统计栏 -->
    <div class="stats-bar">
      <div class="stat-card pending">
        <span class="stat-num">{{ store.pendingFoodOrders }}</span>
        <span class="stat-label">待接单</span>
      </div>
      <div class="stat-card cooking">
        <span class="stat-num">{{ store.cookingFoodOrders }}</span>
        <span class="stat-label">制作中</span>
      </div>
      <div class="stat-card done">
        <span class="stat-num">{{ completedCount }}</span>
        <span class="stat-label">已完成</span>
      </div>
      <div class="stat-card revenue">
        <span class="stat-num">¥{{ store.todayFoodRevenue }}</span>
        <span class="stat-label">今日营业额</span>
      </div>
    </div>

    <!-- 订单看板 -->
    <div class="order-board">
      <div class="board-column pending-col">
        <div class="col-header">
          <h2>待接单</h2>
          <span class="col-count">{{ pendingOrders.length }}</span>
        </div>
        <div class="col-body">
          <div v-for="order in pendingOrders" :key="order.id" class="order-ticket">
            <div class="ticket-top">
              <span class="ticket-no">{{ order.orderNo }}</span>
              <span class="ticket-time">{{ order.createTime }}</span>
            </div>
            <div class="ticket-customer">
              <span>{{ order.customerName }}</span>
              <span class="ticket-table">桌号: {{ order.tableNo }}</span>
            </div>
            <div class="ticket-items">
              <div v-for="item in order.items" :key="item.dishId" class="ticket-item">
                <span>{{ item.name }} x{{ item.qty }}</span>
                <span>¥{{ item.price * item.qty }}</span>
              </div>
            </div>
            <div v-if="order.remark" class="ticket-remark">备注: {{ order.remark }}</div>
            <div class="ticket-bottom">
              <span class="ticket-total">¥{{ order.totalPrice }}</span>
              <div class="ticket-actions">
                <button class="action-btn reject" @click="rejectOrder(order)">拒绝</button>
                <button class="action-btn accept" @click="acceptOrder(order)">接单</button>
              </div>
            </div>
          </div>
          <div v-if="pendingOrders.length === 0" class="empty-col">暂无待接单</div>
        </div>
      </div>

      <div class="board-column cooking-col">
        <div class="col-header">
          <h2>制作中</h2>
          <span class="col-count">{{ cookingOrders.length }}</span>
        </div>
        <div class="col-body">
          <div v-for="order in cookingOrders" :key="order.id" class="order-ticket">
            <div class="ticket-top">
              <span class="ticket-no">{{ order.orderNo }}</span>
              <span class="ticket-time">{{ order.createTime }}</span>
            </div>
            <div class="ticket-customer">
              <span>{{ order.customerName }}</span>
              <span class="ticket-table">桌号: {{ order.tableNo }}</span>
            </div>
            <div class="ticket-items">
              <div v-for="item in order.items" :key="item.dishId" class="ticket-item">
                <span>{{ item.name }} x{{ item.qty }}</span>
                <span>¥{{ item.price * item.qty }}</span>
              </div>
            </div>
            <div v-if="order.remark" class="ticket-remark">备注: {{ order.remark }}</div>
            <div class="ticket-bottom">
              <span class="ticket-total">¥{{ order.totalPrice }}</span>
              <div class="ticket-actions">
                <button class="action-btn complete" @click="completeOrder(order)">出餐完成</button>
              </div>
            </div>
          </div>
          <div v-if="cookingOrders.length === 0" class="empty-col">暂无制作中</div>
        </div>
      </div>

      <div class="board-column done-col">
        <div class="col-header">
          <h2>已完成/已取消</h2>
          <span class="col-count">{{ doneOrders.length }}</span>
        </div>
        <div class="col-body">
          <div v-for="order in doneOrders" :key="order.id" class="order-ticket done-ticket">
            <div class="ticket-top">
              <span class="ticket-no">{{ order.orderNo }}</span>
              <span class="ticket-status" :class="order.status">{{ order.status }}</span>
            </div>
            <div class="ticket-customer">
              <span>{{ order.customerName }}</span>
              <span class="ticket-table">桌号: {{ order.tableNo }}</span>
            </div>
            <div class="ticket-items">
              <div v-for="item in order.items" :key="item.dishId" class="ticket-item">
                <span>{{ item.name }} x{{ item.qty }}</span>
                <span>¥{{ item.price * item.qty }}</span>
              </div>
            </div>
            <div class="ticket-bottom">
              <span class="ticket-total">¥{{ order.totalPrice }}</span>
              <span class="ticket-time">{{ order.createTime }}</span>
            </div>
          </div>
          <div v-if="doneOrders.length === 0" class="empty-col">暂无记录</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()

const filterOutlet = ref('')
const filterStatus = ref('')
const autoRefresh = ref(true)
let refreshTimer: any = null

const filteredOrders = computed(() => {
  let list = store.foodOrders
  if (filterOutlet.value) {
    list = list.filter(o => o.outletId === Number(filterOutlet.value))
  }
  if (filterStatus.value) {
    list = list.filter(o => o.status === filterStatus.value)
  }
  return list
})

const pendingOrders = computed(() => filteredOrders.value.filter(o => o.status === '待接单'))
const cookingOrders = computed(() => filteredOrders.value.filter(o => o.status === '制作中'))
const doneOrders = computed(() => filteredOrders.value.filter(o => o.status === '已完成' || o.status === '已取消'))
const completedCount = computed(() => store.foodOrders.filter(o => o.status === '已完成').length)

function acceptOrder(order: any) {
  store.updateFoodOrder(order.id, { status: '制作中' })
}

function rejectOrder(order: any) {
  store.updateFoodOrder(order.id, { status: '已取消' })
}

function completeOrder(order: any) {
  store.updateFoodOrder(order.id, { status: '已完成' })
}

// 模拟实时刷新（Pinia响应式已经自动更新，这里只是触发UI刷新感知）
onMounted(() => {
  refreshTimer = setInterval(() => {
    if (autoRefresh.value) {
      // Pinia store is reactive, no action needed
    }
  }, 3000)
})

onUnmounted(() => {
  if (refreshTimer) clearInterval(refreshTimer)
})
</script>

<style scoped>
.cashier-page {
  min-height: 100vh;
  background: #f0f2f5;
}

/* Header */
.cashier-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: #0f1f33;
  color: #fff;
  flex-wrap: wrap;
  gap: 12px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.header-left h1 {
  font-size: 20px;
  font-weight: 600;
}
.outlet-select-box,
.status-filter {
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
}
.outlet-select-box option,
.status-filter option {
  background: #0f1f33;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.auto-refresh-hint {
  font-size: 12px;
  opacity: 0.7;
}
.auto-refresh-hint.active {
  color: #4caf50;
  opacity: 1;
}
.refresh-toggle {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}
.refresh-toggle:hover {
  background: rgba(255, 255, 255, 0.25);
}
.back-btn {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}
.back-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* Stats */
.stats-bar {
  display: flex;
  gap: 16px;
  padding: 20px 24px;
}
.stat-card {
  flex: 1;
  background: #fff;
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-left: 4px solid #0f1f33;
}
.stat-card.pending { border-left-color: #ff9800; }
.stat-card.cooking { border-left-color: #2196f3; }
.stat-card.done { border-left-color: #4caf50; }
.stat-card.revenue { border-left-color: #9c27b0; }
.stat-num {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
}
.stat-label {
  font-size: 13px;
  color: #888;
}

/* Board */
.order-board {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
  padding: 0 24px 24px;
  align-items: start;
}
.board-column {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  min-height: 400px;
}
.col-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 2px solid #f0f0f0;
}
.col-header h2 {
  font-size: 15px;
  font-weight: 600;
}
.pending-col .col-header { border-bottom-color: #ff9800; }
.cooking-col .col-header { border-bottom-color: #2196f3; }
.done-col .col-header { border-bottom-color: #4caf50; }
.col-count {
  background: #f5f5f5;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  color: #666;
}
.col-body {
  padding: 12px;
  max-height: calc(100vh - 280px);
  overflow-y: auto;
}
.empty-col {
  text-align: center;
  padding: 40px 0;
  color: #ccc;
  font-size: 14px;
}

/* Order ticket */
.order-ticket {
  background: #fafafa;
  border-radius: 10px;
  padding: 12px 14px;
  margin-bottom: 10px;
  border-left: 3px solid #ff9800;
  transition: box-shadow 0.2s;
}
.order-ticket:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.cooking-col .order-ticket {
  border-left-color: #2196f3;
}
.done-col .order-ticket {
  border-left-color: #ccc;
  opacity: 0.7;
}
.done-ticket {
  background: #f9f9f9;
}
.ticket-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.ticket-no {
  font-size: 13px;
  font-weight: 600;
  color: #1a3a5c;
}
.ticket-time {
  font-size: 12px;
  color: #999;
}
.ticket-customer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
}
.ticket-table {
  font-size: 13px;
  color: #666;
  font-weight: 400;
}
.ticket-items {
  border-top: 1px dashed #e0e0e0;
  padding-top: 8px;
  margin-bottom: 8px;
}
.ticket-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #555;
  padding: 2px 0;
}
.ticket-remark {
  font-size: 12px;
  color: #e65100;
  background: #fff3e0;
  padding: 4px 8px;
  border-radius: 4px;
  margin-bottom: 8px;
}
.ticket-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #eee;
  padding-top: 8px;
}
.ticket-total {
  font-size: 18px;
  font-weight: 700;
  color: #e63946;
}
.ticket-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 500;
}
.ticket-status.已完成 {
  background: #e8f5e9;
  color: #2e7d32;
}
.ticket-status.已取消 {
  background: #ffebee;
  color: #c62828;
}
.ticket-actions {
  display: flex;
  gap: 6px;
}
.action-btn {
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;
}
.action-btn:hover {
  opacity: 0.85;
}
.action-btn.accept {
  background: #4caf50;
  color: #fff;
}
.action-btn.reject {
  background: #f5f5f5;
  color: #c62828;
  border: 1px solid #e0e0e0;
}
.action-btn.complete {
  background: #2196f3;
  color: #fff;
}

/* Responsive */
@media (max-width: 1024px) {
  .order-board {
    grid-template-columns: 1fr;
  }
  .stats-bar {
    flex-wrap: wrap;
  }
  .stat-card {
    min-width: calc(50% - 8px);
  }
}
@media (max-width: 768px) {
  .cashier-header {
    flex-direction: column;
    align-items: stretch;
  }
  .header-left,
  .header-right {
    flex-wrap: wrap;
  }
}
</style>
