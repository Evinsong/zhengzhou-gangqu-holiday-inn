<template>
  <div>
    <div class="toolbar">
      <div class="stats">
        <div class="stat-card">
          <span class="stat-num">{{ store.userCount }}</span>
          <span class="stat-label">总用户数</span>
        </div>
      </div>
    </div>

    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>手机号</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>注册日期</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in store.users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.phone }}</td>
            <td>{{ user.email }}</td>
            <td><span class="role-badge" :class="user.role">{{ user.role }}</span></td>
            <td>{{ user.registerDate }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHotelStore } from '../../stores'
const store = useHotelStore()
</script>

<style scoped>
.toolbar {
  margin-bottom: 24px;
}
.stats {
  display: flex;
  gap: 16px;
}
.stat-card {
  background: #fff;
  padding: 20px 28px;
  border-radius: 10px;
  border: 1px solid #e8e8e8;
  min-width: 160px;
}
.stat-num {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: #1a3a5c;
}
.stat-label {
  font-size: 13px;
  color: #666;
}

.card {
  background: #fff;
  border-radius: 10px;
  border: 1px solid #e8e8e8;
  overflow: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.data-table th {
  text-align: left;
  padding: 14px 20px;
  font-weight: 500;
  color: #666;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
}
.data-table td {
  padding: 14px 20px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
}
.data-table tr:hover td {
  background: #fafafa;
}
.role-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}
.role-badge.VIP {
  background: #fff3e0;
  color: #e65100;
}
.role-badge.会员 {
  background: #e3f2fd;
  color: #1565c0;
}
.role-badge.普通用户 {
  background: #f5f5f5;
  color: #666;
}

@media (max-width: 768px) {
  .stats { flex-wrap: wrap; }
  .stat-card { flex: 1; min-width: 120px; padding: 16px 20px; }
  .stat-num { font-size: 22px; }
  .data-table th,
  .data-table td { padding: 10px 12px; font-size: 13px; white-space: nowrap; }
}
</style>
