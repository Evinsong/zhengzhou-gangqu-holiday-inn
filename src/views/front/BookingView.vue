<template>
  <div class="page">
    <LayoutHeader />
    <div class="page-hero small">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="预订" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="page-hero-content container">
        <h1>在线预订</h1>
        <p>选择您心仪的服务，我们将为您安排完美的体验</p>
      </div>
    </div>

    <section class="section container">
      <div class="booking-tabs">
        <button
          class="tab-btn"
          :class="{ active: bookingType === 'room' }"
          @click="bookingType = 'room'"
        >
          房型预订
        </button>
        <button
          class="tab-btn"
          :class="{ active: bookingType === 'dining' }"
          @click="bookingType = 'dining'"
        >
          餐饮预订
        </button>
      </div>

      <!-- Room Booking -->
      <div v-if="bookingType === 'room'" class="booking-form">
        <div class="form-section">
          <h3>选择房型</h3>
          <div class="room-options">
            <label
              v-for="room in store.rooms"
              :key="room.id"
              class="room-option"
              :class="{ selected: roomForm.roomId === room.id }"
            >
              <input type="radio" v-model="roomForm.roomId" :value="room.id" />
              <img :src="room.image" :alt="room.name" />
              <div class="room-option-info">
                <span class="room-name">{{ room.name }}</span>
                <span class="room-price">¥{{ room.price }}/晚</span>
              </div>
            </label>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>入住日期</label>
            <input type="date" v-model="roomForm.checkIn" />
          </div>
          <div class="form-group">
            <label>退房日期</label>
            <input type="date" v-model="roomForm.checkOut" />
          </div>
          <div class="form-group">
            <label>入住人数</label>
            <select v-model="roomForm.guests">
              <option v-for="n in 4" :key="n" :value="n">{{ n }}人</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>联系人姓名</label>
          <input type="text" v-model="roomForm.name" placeholder="请输入姓名" />
        </div>
        <div class="form-group">
          <label>联系电话</label>
          <input type="tel" v-model="roomForm.phone" placeholder="请输入手机号" />
        </div>

        <div class="order-summary" v-if="selectedRoom">
          <h4>订单汇总</h4>
          <div class="summary-row">
            <span>{{ selectedRoom.name }} x {{ nights }}晚</span>
            <span>¥{{ selectedRoom.price * nights }}</span>
          </div>
          <div class="summary-row total">
            <span>合计</span>
            <span>¥{{ selectedRoom.price * nights }}</span>
          </div>
        </div>

        <button class="submit-btn" @click="submitRoomBooking">提交订单</button>
      </div>

      <!-- Dining Booking -->
      <div v-else class="booking-form">
        <div class="form-section">
          <h3>选择营业点</h3>
          <div class="room-options">
            <label
              v-for="outlet in store.outlets"
              :key="outlet.id"
              class="room-option"
              :class="{ selected: diningForm.outletId === outlet.id }"
            >
              <input type="radio" :value="outlet.id" v-model="diningForm.outletId" />
              <img :src="outlet.image" :alt="outlet.name" />
              <div class="room-option-info">
                <span class="room-name">{{ outlet.name }}</span>
                <span class="room-price">{{ outlet.desc }}</span>
              </div>
            </label>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>用餐日期</label>
            <input type="date" v-model="diningForm.date" />
          </div>
          <div class="form-group">
            <label>用餐时间</label>
            <select v-model="diningForm.time">
              <option>11:30</option>
              <option>12:00</option>
              <option>17:30</option>
              <option>18:00</option>
              <option>18:30</option>
              <option>19:00</option>
            </select>
          </div>
          <div class="form-group">
            <label>用餐人数</label>
            <select v-model="diningForm.people">
              <option v-for="n in 10" :key="n" :value="n">{{ n }}人</option>
            </select>
          </div>
        </div>

        <div class="form-section">
          <h3>选择菜品（可选）</h3>
          <div class="dish-checkboxes">
            <template v-for="outlet in store.outlets" :key="outlet.id">
              <div class="dish-group-label" v-if="outletDishes(outlet.id).length > 0">
                {{ outlet.name }}
              </div>
              <label
                v-for="dish in outletDishes(outlet.id)"
                :key="dish.id"
                class="dish-check"
              >
                <input type="checkbox" :value="dish.id" v-model="diningForm.dishes" />
                <span class="check-name">{{ dish.name }}</span>
                <span class="check-price">¥{{ dish.price }}</span>
              </label>
            </template>
          </div>
        </div>

        <div class="form-group">
          <label>联系人姓名</label>
          <input type="text" v-model="diningForm.name" placeholder="请输入姓名" />
        </div>
        <div class="form-group">
          <label>联系电话</label>
          <input type="tel" v-model="diningForm.phone" placeholder="请输入手机号" />
        </div>

        <div class="order-summary" v-if="diningTotal > 0">
          <h4>订单汇总</h4>
          <div v-for="dish in selectedDishes" :key="dish.id" class="summary-row">
            <span>{{ dish.name }}</span>
            <span>¥{{ dish.price }}</span>
          </div>
          <div class="summary-row total">
            <span>合计</span>
            <span>¥{{ diningTotal }}</span>
          </div>
        </div>

        <button class="submit-btn" @click="submitDiningBooking">提交订单</button>
      </div>
    </section>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import LayoutHeader from '../../components/LayoutHeader.vue'
import LayoutFooter from '../../components/LayoutFooter.vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()
const bookingType = ref('room')

const roomForm = ref({
  roomId: 1,
  checkIn: '',
  checkOut: '',
  guests: 2,
  name: '',
  phone: ''
})

const diningForm = ref({
  date: '',
  time: '18:00',
  people: 2,
  outletId: store.outlets[0]?.id || 0,
  dishes: [] as number[],
  name: '',
  phone: ''
})

const selectedRoom = computed(() => store.rooms.find(r => r.id === roomForm.value.roomId))
const nights = computed(() => {
  if (!roomForm.value.checkIn || !roomForm.value.checkOut) return 1
  const diff = new Date(roomForm.value.checkOut).getTime() - new Date(roomForm.value.checkIn).getTime()
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)))
})

const selectedDishes = computed(() => store.dishes.filter(d => diningForm.value.dishes.includes(d.id)))
const diningTotal = computed(() => selectedDishes.value.reduce((sum, d) => sum + d.price, 0))

function outletDishes(outletId: number) {
  return store.dishes.filter(d => d.outletId === outletId)
}

function validatePhone(phone: string) {
  return /^1[3-9]\d{9}$/.test(phone)
}

function validateDate(date: string) {
  return !!date && new Date(date) >= new Date(new Date().toDateString())
}

function submitRoomBooking() {
  if (!roomForm.value.name.trim()) {
    alert('请输入联系人姓名')
    return
  }
  if (!validatePhone(roomForm.value.phone)) {
    alert('请输入正确的11位手机号')
    return
  }
  if (!validateDate(roomForm.value.checkIn)) {
    alert('请选择有效的入住日期')
    return
  }
  if (!validateDate(roomForm.value.checkOut) || roomForm.value.checkOut <= roomForm.value.checkIn) {
    alert('退房日期必须晚于入住日期')
    return
  }
  store.addOrder({
    type: '房型预订',
    customer: roomForm.value.name,
    item: selectedRoom.value?.name,
    date: roomForm.value.checkIn,
    amount: (selectedRoom.value?.price || 0) * nights.value,
    status: '待确认'
  })
  alert('房型预订提交成功！我们会尽快与您确认。')
  roomForm.value = { roomId: 1, checkIn: '', checkOut: '', guests: 2, name: '', phone: '' }
}

function submitDiningBooking() {
  if (!diningForm.value.name.trim()) {
    alert('请输入联系人姓名')
    return
  }
  if (!validatePhone(diningForm.value.phone)) {
    alert('请输入正确的11位手机号')
    return
  }
  if (!validateDate(diningForm.value.date)) {
    alert('请选择有效的用餐日期')
    return
  }
  const dishNames = selectedDishes.value.map(d => d.name).join('、') || '未选菜品'
  store.addOrder({
    type: '餐饮预订',
    customer: diningForm.value.name,
    item: dishNames,
    date: diningForm.value.date,
    amount: diningTotal.value,
    status: '待确认'
  })
  alert('餐饮预订提交成功！我们会尽快与您确认。')
  diningForm.value = { date: '', time: '18:00', people: 2, outletId: store.outlets[0]?.id || 0, dishes: [], name: '', phone: '' }
}
</script>

<style scoped>
.page { padding-top: 64px; }
.page-hero {
  position: relative;
  height: 320px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.page-hero.small { height: 260px; }
.page-hero-bg { position: absolute; inset: 0; }
.page-hero-bg img { width: 100%; height: 100%; object-fit: cover; }
.page-hero-overlay { position: absolute; inset: 0; background: rgba(15, 31, 51, 0.7); }
.page-hero-content { position: relative; z-index: 2; color: #fff; }
.page-hero-content h1 { font-size: 40px; font-weight: 700; margin-bottom: 12px; }
.page-hero-content p { font-size: 16px; opacity: 0.8; }

.section { padding: 60px 0 80px; max-width: 800px; }

.booking-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}
.tab-btn {
  flex: 1;
  padding: 14px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  background: #f5f5f5;
  color: #666;
  transition: all 0.2s;
}
.tab-btn.active {
  background: #0f1f33;
  color: #fff;
}

.booking-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.form-section h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
}
.form-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-group label {
  font-size: 14px;
  color: #555;
  font-weight: 500;
}
.form-group input,
.form-group select {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  transition: border-color 0.2s;
}
.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #1a3a5c;
}

.room-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.room-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
}
.room-option input { display: none; }
.room-option.selected {
  border-color: #1a3a5c;
  background: rgba(26, 58, 92, 0.04);
}
.room-option img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}
.room-option-info {
  display: flex;
  flex-direction: column;
}
.room-name { font-weight: 500; font-size: 14px; }
.room-price { font-size: 13px; color: #1a3a5c; font-weight: 600; }

.dish-checkboxes {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.dish-check {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}
.dish-check:hover { border-color: #1a3a5c; }
.check-name { flex: 1; font-size: 14px; }
.check-price { font-weight: 600; color: #1a3a5c; }
.dish-group-label {
  grid-column: 1 / -1;
  font-size: 13px;
  font-weight: 600;
  color: #1a3a5c;
  padding: 8px 4px 0;
  border-top: 1px solid #f0f0f0;
  margin-top: 4px;
}
.dish-group-label:first-of-type {
  border-top: none;
  margin-top: 0;
}

.order-summary {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
}
.order-summary h4 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  color: #555;
}
.summary-row.total {
  border-top: 1px solid #e0e0e0;
  margin-top: 8px;
  padding-top: 12px;
  font-size: 18px;
  font-weight: 700;
  color: #1a3a5c;
}

.submit-btn {
  padding: 16px;
  background: #0f1f33;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  border-radius: 10px;
  transition: all 0.3s;
}
.submit-btn:hover {
  background: #1a3a5c;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .form-row { grid-template-columns: 1fr; }
  .room-options { grid-template-columns: 1fr; }
  .dish-checkboxes { grid-template-columns: 1fr; }
}
</style>
