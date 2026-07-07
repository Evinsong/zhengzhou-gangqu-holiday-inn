<template>
  <div>
    <div class="toolbar">
      <div class="stats">
        <div class="stat-card">
          <span class="stat-num">{{ store.news.length }}</span>
          <span class="stat-label">内容数量</span>
        </div>
      </div>
      <button class="btn-add" @click="openModal()">+ 添加内容</button>
    </div>

    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>标题</th>
            <th>分类</th>
            <th>发布日期</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in store.news" :key="item.id">
            <td>{{ item.title }}</td>
            <td><span class="cat-badge">{{ item.category }}</span></td>
            <td>{{ item.date }}</td>
            <td>
              <div class="actions">
                <button class="action-btn edit" @click="openModal(item)">编辑</button>
                <button class="action-btn delete" @click="deleteItem(item.id)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal">
        <h3>{{ editingId ? '编辑内容' : '添加内容' }}</h3>
        <div class="form-group">
          <label>标题</label>
          <input v-model="form.title" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>分类</label>
            <select v-model="form.category">
              <option>新闻</option>
              <option>公告</option>
              <option>荣誉</option>
              <option>活动</option>
            </select>
          </div>
          <div class="form-group">
            <label>日期</label>
            <input v-model="form.date" type="date" />
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showModal = false">取消</button>
          <button class="btn-save" @click="saveItem">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()
const showModal = ref(false)
const editingId = ref<number | null>(null)
const form = reactive({ title: '', category: '新闻', date: '' })

function openModal(item?: any) {
  if (item) {
    editingId.value = item.id
    Object.assign(form, item)
  } else {
    editingId.value = null
    Object.assign(form, { title: '', category: '新闻', date: '' })
  }
  showModal.value = true
}
function saveItem() {
  if (editingId.value) store.updateNews(editingId.value, { ...form })
  else store.addNews({ ...form })
  showModal.value = false
}
function deleteItem(id: number) {
  if (confirm('确定删除该内容吗？')) store.deleteNews(id)
}
</script>

<style scoped>
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.stats { display: flex; gap: 16px; }
.stat-card { background: #fff; padding: 20px 28px; border-radius: 10px; border: 1px solid #e8e8e8; min-width: 160px; }
.stat-num { display: block; font-size: 28px; font-weight: 700; color: #1a3a5c; }
.stat-label { font-size: 13px; color: #666; }
.btn-add { padding: 12px 24px; background: #0f1f33; color: #fff; border-radius: 8px; font-weight: 500; }
.card { background: #fff; border-radius: 10px; border: 1px solid #e8e8e8; overflow: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.data-table th { text-align: left; padding: 14px 20px; font-weight: 500; color: #666; border-bottom: 1px solid #e8e8e8; background: #fafafa; }
.data-table td { padding: 14px 20px; border-bottom: 1px solid #f0f0f0; color: #333; }
.data-table tr:hover td { background: #fafafa; }
.cat-badge { padding: 4px 10px; background: #f0f4f8; color: #4a6582; font-size: 12px; border-radius: 4px; }
.actions { display: flex; gap: 8px; }
.action-btn { padding: 6px 14px; border-radius: 6px; font-size: 13px; font-weight: 500; }
.action-btn.edit { background: #e3f2fd; color: #1565c0; }
.action-btn.delete { background: #ffebee; color: #c62828; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 2000; }
.modal { background: #fff; padding: 32px; border-radius: 12px; width: 100%; max-width: 520px; }
.modal h3 { font-size: 18px; font-weight: 600; margin-bottom: 20px; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; color: #555; margin-bottom: 6px; font-weight: 500; }
.form-group input, .form-group select { width: 100%; padding: 10px 14px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; }
.form-group input:focus, .form-group select:focus { outline: none; border-color: #1a3a5c; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.modal-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
.btn-cancel { padding: 10px 24px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; }
.btn-save { padding: 10px 24px; background: #0f1f33; color: #fff; border-radius: 8px; font-size: 14px; font-weight: 500; }

@media (max-width: 768px) {
  .toolbar { flex-wrap: wrap; gap: 12px; }
  .stats { flex-wrap: wrap; width: 100%; }
  .stat-card { flex: 1; min-width: 120px; padding: 16px 20px; }
  .stat-num { font-size: 22px; }
  .data-table th,
  .data-table td { padding: 10px 12px; font-size: 13px; white-space: nowrap; }
  .modal { max-width: 92vw; padding: 24px; }
  .form-row { grid-template-columns: 1fr; }
}
</style>
