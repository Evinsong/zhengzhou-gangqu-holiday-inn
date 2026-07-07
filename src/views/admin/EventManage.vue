<template>
  <div>
    <div class="toolbar">
      <div class="stats">
        <div class="stat-card">
          <span class="stat-num">{{ store.eventCount }}</span>
          <span class="stat-label">活动数量</span>
        </div>
      </div>
      <button class="btn-add" @click="openModal()">+ 添加活动</button>
    </div>

    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>活动</th>
            <th>时间</th>
            <th>地点</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="evt in store.events" :key="evt.id">
            <td>
              <div class="room-cell">
                <img :src="evt.image" class="room-thumb" />
                <span>{{ evt.title }}</span>
              </div>
            </td>
            <td>{{ evt.date }}</td>
            <td>{{ evt.location }}</td>
            <td><span class="status-badge" :class="evt.status">{{ evt.status }}</span></td>
            <td>
              <div class="actions">
                <button class="action-btn edit" @click="openModal(evt)">编辑</button>
                <button class="action-btn delete" @click="deleteEvent(evt.id)">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal">
        <h3>{{ editingId ? '编辑活动' : '添加活动' }}</h3>
        <div class="form-group">
          <label>活动标题</label>
          <input v-model="form.title" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>时间</label>
            <input v-model="form.date" />
          </div>
          <div class="form-group">
            <label>地点</label>
            <input v-model="form.location" />
          </div>
        </div>
        <div class="form-group">
          <label>状态</label>
          <select v-model="form.status">
            <option>进行中</option>
            <option>即将开始</option>
            <option>报名中</option>
          </select>
        </div>
        <div class="form-group">
          <label>内容描述</label>
          <textarea v-model="form.content" rows="3"></textarea>
        </div>
        <div class="form-group">
          <label>图片</label>
          <div class="upload-area" @click="triggerUpload">
            <img v-if="form.image" :src="form.image" class="upload-preview" />
            <div v-else class="upload-placeholder">
              <span class="upload-icon">{{ uploading ? '⏳' : '+' }}</span>
              <span>{{ uploading ? '上传中...' : '点击上传图片' }}</span>
            </div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showModal = false">取消</button>
          <button class="btn-save" @click="saveEvent">保存</button>
        </div>
      </div>
    </div>

    <!-- 隐藏的文件输入 -->
    <input type="file" ref="fileInput" accept="image/*" hidden @change="handleUpload" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()
const showModal = ref(false)
const editingId = ref<number | null>(null)

// --- 上传功能 ---
const uploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

function triggerUpload() {
  fileInput.value?.click()
}

async function handleUpload(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  uploading.value = true
  try {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.url) form.image = data.url
  } catch {
    alert('图片上传失败，请重试')
  } finally {
    uploading.value = false
    input.value = ''
  }
}

const form = reactive({ title: '', date: '', location: '', status: '报名中', content: '', image: '' })

function openModal(evt?: any) {
  if (evt) {
    editingId.value = evt.id
    Object.assign(form, evt)
  } else {
    editingId.value = null
    Object.assign(form, { title: '', date: '', location: '', status: '报名中', content: '', image: '' })
  }
  showModal.value = true
}
function saveEvent() {
  if (editingId.value) store.updateEvent(editingId.value, { ...form })
  else store.addEvent({ ...form })
  showModal.value = false
}
function deleteEvent(id: number) {
  if (confirm('确定删除该活动吗？')) store.deleteEvent(id)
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
.room-cell { display: flex; align-items: center; gap: 12px; }
.room-thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 6px; }
.status-badge { padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: 500; }
.status-badge.进行中 { background: #e6f4ea; color: #1e7e34; }
.status-badge.即将开始 { background: #fff3e0; color: #e65100; }
.status-badge.报名中 { background: #e3f2fd; color: #1565c0; }
.actions { display: flex; gap: 8px; }
.action-btn { padding: 6px 14px; border-radius: 6px; font-size: 13px; font-weight: 500; }
.action-btn.edit { background: #e3f2fd; color: #1565c0; }
.action-btn.delete { background: #ffebee; color: #c62828; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 2000; }
.modal { background: #fff; padding: 32px; border-radius: 12px; width: 100%; max-width: 520px; }
.modal h3 { font-size: 18px; font-weight: 600; margin-bottom: 20px; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; color: #555; margin-bottom: 6px; font-weight: 500; }
.form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 14px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: #1a3a5c; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.modal-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
.btn-cancel { padding: 10px 24px; border: 1px solid #e0e0e0; border-radius: 8px; font-size: 14px; }
.btn-save { padding: 10px 24px; background: #0f1f33; color: #fff; border-radius: 8px; font-size: 14px; font-weight: 500; }

/* Upload area */
.upload-area {
  border: 2px dashed #ccc;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.upload-area:hover {
  border-color: #1a3a5c;
  background: rgba(26, 58, 92, 0.03);
}
.upload-preview {
  max-width: 100%;
  max-height: 160px;
  border-radius: 8px;
  object-fit: cover;
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #999;
}
.upload-icon {
  font-size: 32px;
  font-weight: 300;
  color: #bbb;
  line-height: 1;
}
.upload-placeholder span:last-child {
  font-size: 13px;
}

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
