<template>
  <div>
    <div class="toolbar">
      <div class="stats">
        <div class="stat-card">
          <span class="stat-num">{{ store.orderCount }}</span>
          <span class="stat-label">总订单数</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">{{ store.todayOrders }}</span>
          <span class="stat-label">待确认</span>
        </div>
      </div>
    </div>

    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>订单号</th>
            <th>类型</th>
            <th>客户</th>
            <th>预订内容</th>
            <th>日期</th>
            <th>金额</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in store.orders.slice().reverse()" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.type }}</td>
            <td>{{ order.customer }}</td>
            <td>{{ order.item }}</td>
            <td>{{ order.date }}</td>
            <td>¥{{ order.amount }}</td>
            <td>
              <select v-model="order.status" @change="updateStatus(order.id, order.status)">
                <option>待确认</option>
                <option>已确认</option>
                <option>已入住</option>
                <option>已取消</option>
              </select>
            </td>
            <td>
              <button class="action-btn delete" @click="deleteOrder(order.id)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHotelStore } from '../../stores'

const store = useHotelStore()

function updateStatus(id: number, status: string) {
  store.updateOrder(id, { status })
}

function deleteOrder(id: number) {
  if (confirm('确定删除该订单吗？')) {
    store.deleteOrder(id)
  }
}
</script>

<style scoped>
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.stats { display: flex; gap: 16px; }
.stat-card { background: #fff; padding: 20px 28px; border-radius: 10px; border: 1px solid #e8e8e8; min-width: 160px; }
.stat-num { display: block; font-size: 28px; font-weight: 700; color: #1a3a5c; }
.stat-label { font-size: 13px; color: #666; }
.card { background: #fff; border-radius: 10px; border: 1px solid #e8e8e8; overflow: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.data-table th { text-align: left; padding: 14px 20px; font-weight: 500; color: #666; border-bottom: 1px solid #e8e8e8; background: #fafafa; }
.data-table td { padding: 14px 20px; border-bottom: 1px solid #f0f0f0; color: #333; }
.data-table tr:hover td { background: #fafafa; }
.data-table select { padding: 6px 10px; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 13px; }
.action-btn { padding: 6px 14px; border-radius: 6px; font-size: 13px; font-weight: 500; }
.action-btn.delete { background: #ffebee; color: #c62828; }

@media (max-width: 768px) {
  .toolbar { flex-wrap: wrap; gap: 12px; }
  .stats { flex-wrap: wrap; width: 100%; }
  .stat-card { flex: 1; min-width: 120px; padding: 16px 20px; }
  .stat-num { font-size: 22px; }
  .data-table th,
  .data-table td { padding: 10px 12px; font-size: 13px; white-space: nowrap; }
  .data-table select { font-size: 12px; }
}
</style>
