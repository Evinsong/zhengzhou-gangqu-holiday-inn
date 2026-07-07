<template>
  <div>
    <!-- ===== 营业点列表（顶层） ===== -->
    <div v-if="!selectedOutletId">
      <div class="toolbar">
        <div class="stats">
          <div class="stat-card">
            <span class="stat-num">{{ store.outletCount }}</span>
            <span class="stat-label">营业点数量</span>
          </div>
          <div class="stat-card">
            <span class="stat-num">{{ store.dishCount }}</span>
            <span class="stat-label">菜品总数</span>
          </div>
        </div>
        <button class="btn-add" @click="openOutletModal()">+ 添加营业点</button>
      </div>

      <div class="outlet-cards">
        <div v-for="outlet in store.outlets" :key="outlet.id" class="outlet-card">
          <img :src="outlet.image" :alt="outlet.name" class="outlet-card-img" />
          <div class="outlet-card-body">
            <h3>{{ outlet.name }}</h3>
            <p>{{ outlet.desc }}</p>
            <div class="outlet-card-meta">
              <span>{{ store.dishes.filter(d => d.outletId === outlet.id).length }} 道菜品</span>
            </div>
            <div class="outlet-card-actions">
              <button class="action-btn primary" @click="enterOutlet(outlet.id)">管理菜品</button>
              <button class="action-btn edit" @click="openOutletModal(outlet)">编辑</button>
              <button class="action-btn delete" @click="deleteOutlet(outlet.id)">删除</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== 某个营业点的菜品管理（下级） ===== -->
    <div v-else>
      <div class="breadcrumb">
        <button class="breadcrumb-link" @click="selectedOutletId = null">营业点管理</button>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">{{ currentOutletName }}</span>
      </div>

      <div class="toolbar">
        <div class="stats">
          <div class="stat-card">
            <span class="stat-num">{{ outletDishes.length }}</span>
            <span class="stat-label">{{ currentOutletName }} — 菜品数</span>
          </div>
        </div>
        <div class="toolbar-actions">
          <button class="btn-import" @click="openImportModal">📥 从其他营业点引入菜谱</button>
          <button class="btn-add" @click="openDishModal()">+ 添加菜品</button>
        </div>
      </div>

      <div class="card">
        <table class="data-table">
          <thead>
            <tr>
              <th>菜品</th>
              <th>分类</th>
              <th>价格</th>
              <th>描述</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dish in outletDishes" :key="dish.id">
              <td>
                <div class="cell-with-img">
                  <img :src="dish.image" class="thumb" />
                  <span>{{ dish.name }}</span>
                </div>
              </td>
              <td><span class="cat-badge">{{ dish.category }}</span></td>
              <td>¥{{ dish.price }}</td>
              <td class="desc-cell">{{ dish.desc }}</td>
              <td>
                <div class="actions">
                  <button class="action-btn edit" @click="openDishModal(dish)">编辑</button>
                  <button class="action-btn delete" @click="deleteDish(dish.id)">删除</button>
                </div>
              </td>
            </tr>
            <tr v-if="outletDishes.length === 0">
              <td colspan="5" class="empty-cell">暂无菜品，可以添加新菜品或从其他营业点引入菜谱</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Outlet Modal -->
    <div v-if="showOutletModal" class="modal-overlay" @click.self="showOutletModal = false">
      <div class="modal">
        <h3>{{ editingOutletId ? '编辑营业点' : '添加营业点' }}</h3>
        <div class="form-group">
          <label>营业点名称</label>
          <input v-model="outletForm.name" placeholder="如：悦味轩中餐厅" />
        </div>
        <div class="form-group">
          <label>描述</label>
          <textarea v-model="outletForm.desc" rows="2" placeholder="简要介绍营业点"></textarea>
        </div>
        <div class="form-group">
          <label>图片</label>
          <div class="upload-area" :class="{ uploading: uploadTarget === 'outlet' && uploading }" @click="triggerUpload('outlet')">
            <img v-if="outletForm.image" :src="outletForm.image" class="upload-preview" />
            <div v-else class="upload-placeholder">
              <span class="upload-icon">{{ uploadTarget === 'outlet' && uploading ? '⏳' : '+' }}</span>
              <span>{{ uploadTarget === 'outlet' && uploading ? '上传中...' : '点击上传图片' }}</span>
            </div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showOutletModal = false">取消</button>
          <button class="btn-save" @click="saveOutlet">保存</button>
        </div>
      </div>
    </div>

    <!-- Dish Modal -->
    <div v-if="showDishModal" class="modal-overlay" @click.self="showDishModal = false">
      <div class="modal">
        <h3>{{ editingDishId ? '编辑菜品' : '添加菜品' }}</h3>
        <div class="form-group">
          <label>菜品名称</label>
          <input v-model="dishForm.name" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>分类</label>
            <select v-model="dishForm.category">
              <option>中餐</option>
              <option>西餐</option>
              <option>甜品</option>
            </select>
          </div>
          <div class="form-group">
            <label>价格</label>
            <input v-model.number="dishForm.price" type="number" />
          </div>
        </div>
        <div class="form-group">
          <label>描述</label>
          <textarea v-model="dishForm.desc" rows="2"></textarea>
        </div>
        <div class="form-group">
          <label>图片</label>
          <div class="upload-area" :class="{ uploading: uploadTarget === 'dish' && uploading }" @click="triggerUpload('dish')">
            <img v-if="dishForm.image" :src="dishForm.image" class="upload-preview" />
            <div v-else class="upload-placeholder">
              <span class="upload-icon">{{ uploadTarget === 'dish' && uploading ? '⏳' : '+' }}</span>
              <span>{{ uploadTarget === 'dish' && uploading ? '上传中...' : '点击上传图片' }}</span>
            </div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="showDishModal = false">取消</button>
          <button class="btn-save" @click="saveDish">保存</button>
        </div>
      </div>
    </div>

    <!-- Import Modal -->
    <div v-if="showImportModal" class="modal-overlay" @click.self="showImportModal = false">
      <div class="modal modal-wide">
        <h3>从其他营业点引入菜谱</h3>
        <p class="import-hint">选择以下营业点中的菜品，将其复制到「{{ currentOutletName }}」的菜谱中</p>

        <div v-if="importableSources.length === 0" class="empty-import">
          其他营业点暂无菜品可引入
        </div>

        <div v-for="src in importableSources" :key="src.outlet.id" class="import-source">
          <div class="import-source-header">
            <span class="import-source-name">{{ src.outlet.name }}</span>
            <span class="import-source-count">{{ src.dishes.length }} 道菜品</span>
          </div>
          <div class="import-dish-list">
            <label v-for="d in src.dishes" :key="d.id" class="import-dish-item">
              <input type="checkbox" :value="d.id" v-model="importSelectedIds" />
              <img :src="d.image" class="import-dish-thumb" />
              <span class="import-dish-name">{{ d.name }}</span>
              <span class="import-dish-price">¥{{ d.price }}</span>
            </label>
          </div>
        </div>

        <div class="modal-actions" v-if="importableSources.length > 0">
          <button class="btn-cancel" @click="showImportModal = false">取消</button>
          <button class="btn-save" @click="confirmImport" :disabled="importSelectedIds.length === 0">
            确认引入（已选 {{ importSelectedIds.length }} 道）
          </button>
        </div>
      </div>
    </div>

    <!-- 隐藏的文件输入 -->
    <input type="file" ref="fileInput" accept="image/*" hidden @change="handleUpload" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()

// --- 上传功能 ---
const uploading = ref(false)
const uploadTarget = ref<'outlet' | 'dish'>('outlet')
const fileInput = ref<HTMLInputElement | null>(null)

function triggerUpload(target: 'outlet' | 'dish') {
  uploadTarget.value = target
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
    if (data.url) {
      if (uploadTarget.value === 'outlet') {
        outletForm.image = data.url
      } else {
        dishForm.image = data.url
      }
    }
  } catch (err) {
    alert('图片上传失败，请重试')
  } finally {
    uploading.value = false
    input.value = '' // 允许重复选择同一文件
  }
}

// --- Navigation ---
const selectedOutletId = ref<number | null>(null)

const currentOutlet = computed(() => store.outlets.find(o => o.id === selectedOutletId.value))
const currentOutletName = computed(() => currentOutlet.value?.name || '')
const outletDishes = computed(() => store.dishes.filter(d => d.outletId === selectedOutletId.value))

function enterOutlet(id: number) {
  selectedOutletId.value = id
}

// --- Outlet CRUD ---
const showOutletModal = ref(false)
const editingOutletId = ref<number | null>(null)
const outletForm = reactive({ name: '', desc: '', image: '' })

function openOutletModal(outlet?: any) {
  if (outlet) {
    editingOutletId.value = outlet.id
    Object.assign(outletForm, outlet)
  } else {
    editingOutletId.value = null
    Object.assign(outletForm, { name: '', desc: '', image: '' })
  }
  showOutletModal.value = true
}

function saveOutlet() {
  if (editingOutletId.value) store.updateOutlet(editingOutletId.value, { ...outletForm })
  else store.addOutlet({ ...outletForm })
  showOutletModal.value = false
}

function deleteOutlet(id: number) {
  const count = store.dishes.filter(d => d.outletId === id).length
  if (count > 0 && !confirm(`该营业点下有 ${count} 个菜品，删除营业点将同时删除这些菜品，确定吗？`)) return
  if (!confirm('确定删除该营业点吗？')) return
  store.deleteOutlet(id)
  if (selectedOutletId.value === id) selectedOutletId.value = null
}

// --- Dish CRUD ---
const showDishModal = ref(false)
const editingDishId = ref<number | null>(null)
const dishForm = reactive({ name: '', category: '中餐', price: 0, desc: '', image: '' })

function openDishModal(dish?: any) {
  if (dish) {
    editingDishId.value = dish.id
    Object.assign(dishForm, dish)
  } else {
    editingDishId.value = null
    Object.assign(dishForm, { name: '', category: '中餐', price: 0, desc: '', image: '' })
  }
  showDishModal.value = true
}

function saveDish() {
  const payload = { ...dishForm, outletId: selectedOutletId.value! }
  if (editingDishId.value) store.updateDish(editingDishId.value, payload)
  else store.addDish(payload)
  showDishModal.value = false
}

function deleteDish(id: number) {
  if (confirm('确定删除该菜品吗？')) store.deleteDish(id)
}

// --- Import from other outlets ---
const showImportModal = ref(false)
const importSelectedIds = ref<number[]>([])

const importableSources = computed(() => {
  return store.outlets
    .filter(o => o.id !== selectedOutletId.value)
    .map(outlet => ({
      outlet,
      dishes: store.dishes.filter(d => d.outletId === outlet.id)
    }))
    .filter(s => s.dishes.length > 0)
})

function openImportModal() {
  importSelectedIds.value = []
  showImportModal.value = true
}

function confirmImport() {
  const sourceDishes = store.dishes.filter(d => importSelectedIds.value.includes(d.id))
  let count = 0
  for (const d of sourceDishes) {
    store.addDish({
      name: d.name,
      outletId: selectedOutletId.value!,
      category: d.category,
      price: d.price,
      image: d.image,
      desc: d.desc
    })
    count++
  }
  showImportModal.value = false
  alert(`成功从其他营业点引入 ${count} 道菜品至「${currentOutletName.value}」`)
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.stats { display: flex; gap: 16px; }
.stat-card {
  background: #fff;
  padding: 20px 28px;
  border-radius: 10px;
  border: 1px solid #e8e8e8;
  min-width: 140px;
}
.stat-num { display: block; font-size: 28px; font-weight: 700; color: #1a3a5c; }
.stat-label { font-size: 13px; color: #666; }
.toolbar-actions { display: flex; gap: 10px; }
.btn-add {
  padding: 12px 24px;
  background: #0f1f33;
  color: #fff;
  border-radius: 8px;
  font-weight: 500;
}
.btn-import {
  padding: 12px 24px;
  background: #fff;
  color: #1a3a5c;
  border: 1.5px solid #1a3a5c;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-import:hover {
  background: #f0f4f8;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 14px;
}
.breadcrumb-link {
  color: #1a3a5c;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background 0.2s;
}
.breadcrumb-link:hover { background: #e8ecf1; }
.breadcrumb-sep { color: #ccc; }
.breadcrumb-current { color: #888; font-weight: 500; }

/* Outlet cards */
.outlet-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.outlet-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e8e8e8;
  transition: box-shadow 0.3s;
}
.outlet-card:hover {
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}
.outlet-card-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}
.outlet-card-body {
  padding: 20px;
}
.outlet-card-body h3 {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 6px;
}
.outlet-card-body p {
  font-size: 13px;
  color: #888;
  line-height: 1.5;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.outlet-card-meta {
  font-size: 12px;
  color: #1a3a5c;
  font-weight: 500;
  margin-bottom: 14px;
}
.outlet-card-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.action-btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
}
.action-btn.primary {
  background: #0f1f33;
  color: #fff;
}
.action-btn.primary:hover {
  background: #1a3a5c;
}
.action-btn.edit { background: #e3f2fd; color: #1565c0; }
.action-btn.edit:hover { background: #bbdefb; }
.action-btn.delete { background: #ffebee; color: #c62828; }
.action-btn.delete:hover { background: #ffcdd2; }

/* Table */
.card {
  background: #fff;
  border-radius: 10px;
  border: 1px solid #e8e8e8;
  overflow: auto;
}
.data-table { width: 100%; border-collapse: collapse; font-size: 14px; }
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
.data-table tr:hover td { background: #fafafa; }
.cell-with-img { display: flex; align-items: center; gap: 12px; }
.thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 6px; }
.desc-cell { max-width: 260px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #888; }
.cat-badge { padding: 4px 10px; background: #f0f4f8; color: #4a6582; font-size: 12px; border-radius: 4px; }
.actions { display: flex; gap: 8px; }
.empty-cell { text-align: center; color: #999; padding: 40px 20px !important; }

/* Modals */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.modal {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow: auto;
}
.modal-wide {
  max-width: 640px;
}
.modal h3 { font-size: 18px; font-weight: 600; margin-bottom: 6px; }
.import-hint { font-size: 13px; color: #888; margin-bottom: 20px; }
.form-group { margin-bottom: 16px; }
.form-group label {
  display: block;
  font-size: 13px;
  color: #555;
  margin-bottom: 6px;
  font-weight: 500;
}
.form-group input, .form-group select, .form-group textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none;
  border-color: #1a3a5c;
}
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}
.btn-cancel {
  padding: 10px 24px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
}
.btn-save {
  padding: 10px 24px;
  background: #0f1f33;
  color: #fff;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
}
.btn-save:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Import section */
.empty-import {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 14px;
}
.import-source {
  margin-bottom: 16px;
}
.import-source-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: #f5f7fa;
  border-radius: 8px;
  margin-bottom: 8px;
}
.import-source-name {
  font-weight: 600;
  font-size: 14px;
  color: #1a1a1a;
}
.import-source-count {
  font-size: 12px;
  color: #888;
}
.import-dish-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-left: 8px;
}
.import-dish-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}
.import-dish-item:hover {
  border-color: #1a3a5c;
  background: rgba(26,58,92,0.03);
}
.import-dish-thumb {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 6px;
}
.import-dish-name {
  flex: 1;
  font-size: 14px;
}
.import-dish-price {
  font-size: 14px;
  font-weight: 600;
  color: #1a3a5c;
}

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
.upload-area.uploading {
  opacity: 0.6;
  pointer-events: none;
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
  .outlet-cards { grid-template-columns: 1fr; }
  .toolbar-actions { flex-direction: column; }
  .form-row { grid-template-columns: 1fr; }
}
</style>