<template>
  <div class="ordering-page">
    <!-- 顶部栏 -->
    <header class="order-header">
      <button class="back-btn" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
      </button>
      <span class="header-title">{{ currentOutlet ? currentOutlet.name : '选择餐厅' }}</span>
      <span class="header-spacer"></span>
    </header>

    <!-- 营业点选择 -->
    <div v-if="!currentOutlet" class="outlet-select">
      <div class="outlet-banner">
        <h2>选择餐厅</h2>
        <p>挑选您喜欢的营业点开始点餐</p>
      </div>
      <div class="outlet-list">
        <div v-for="outlet in store.outlets" :key="outlet.id" class="outlet-pick" @click="selectOutlet(outlet)">
          <img :src="outlet.image" :alt="outlet.name" />
          <div class="outlet-info">
            <h3>{{ outlet.name }}</h3>
            <p>{{ outlet.desc }}</p>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
    </div>

    <!-- 菜品浏览 -->
    <div v-else class="menu-view">
      <!-- 分类标签 -->
      <div class="category-bar">
        <button
          v-for="cat in categories"
          :key="cat"
          class="cat-btn"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>

      <!-- 菜品列表 -->
      <div class="dish-list">
        <div v-for="dish in filteredDishes" :key="dish.id" class="dish-row">
          <img :src="dish.image" :alt="dish.name" class="dish-img" />
          <div class="dish-detail">
            <h3>{{ dish.name }}</h3>
            <p class="dish-desc">{{ dish.desc }}</p>
            <div class="dish-bottom">
              <span class="dish-price">¥{{ dish.price }}</span>
              <div class="qty-control">
                <button v-if="getQty(dish.id) > 0" class="qty-btn" @click="decreaseQty(dish)">-</button>
                <span v-if="getQty(dish.id) > 0" class="qty-num">{{ getQty(dish.id) }}</span>
                <button class="qty-btn add" @click="increaseQty(dish)">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部购物车栏 -->
    <div v-if="currentOutlet && cartTotalQty > 0" class="cart-bar">
      <div class="cart-left" @click="showCart = true">
        <div class="cart-badge">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="cart-count">{{ cartTotalQty }}</span>
        </div>
        <span class="cart-total">¥{{ cartTotalPrice }}</span>
      </div>
      <button class="submit-btn" @click="showCart = true">去结算</button>
    </div>

    <!-- 购物车弹窗 -->
    <div v-if="showCart" class="cart-modal" @click.self="showCart = false">
      <div class="cart-panel">
        <div class="cart-header">
          <h3>购物车</h3>
          <button class="close-btn" @click="showCart = false">✕</button>
        </div>
        <div class="cart-items">
          <div v-if="cartItems.length === 0" class="empty-cart">购物车空空如也</div>
          <div v-for="item in cartItems" :key="item.dishId" class="cart-item">
            <div class="ci-name">{{ item.name }}</div>
            <div class="ci-right">
              <span class="ci-price">¥{{ item.price * item.qty }}</span>
              <div class="qty-control">
                <button class="qty-btn" @click="decreaseCartItem(item)">-</button>
                <span class="qty-num">{{ item.qty }}</span>
                <button class="qty-btn add" @click="increaseCartItem(item)">+</button>
              </div>
            </div>
          </div>
        </div>
        <div v-if="cartItems.length > 0" class="cart-footer">
          <div class="order-form">
            <div class="form-row">
              <label>姓名</label>
              <input v-model="orderForm.customerName" placeholder="请输入您的姓名" />
            </div>
            <div class="form-row">
              <label>手机号</label>
              <input v-model="orderForm.phone" placeholder="请输入手机号" maxlength="11" />
            </div>
            <div class="form-row">
              <label>桌号</label>
              <input v-model="orderForm.tableNo" placeholder="如 A5 或 房间号 808" />
            </div>
            <div class="form-row">
              <label>备注</label>
              <textarea v-model="orderForm.remark" placeholder="口味、忌口等（选填）" rows="2"></textarea>
            </div>
          </div>
          <div class="cart-summary">
            <span>合计</span>
            <span class="summary-price">¥{{ cartTotalPrice }}</span>
          </div>
          <button class="submit-btn" @click="submitOrder">提交订单</button>
        </div>
      </div>
    </div>

    <!-- 订单成功弹窗 -->
    <div v-if="orderSuccess" class="success-modal" @click="orderSuccess = false">
      <div class="success-panel">
        <div class="success-icon">✓</div>
        <h3>下单成功</h3>
        <p>订单号: {{ successOrderNo }}</p>
        <p class="success-hint">请等待前台确认</p>
        <button class="submit-btn" @click="orderSuccess = false">知道了</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useHotelStore } from '../../stores'

const router = useRouter()
const store = useHotelStore()

const currentOutlet = ref<any>(null)
const activeCategory = ref('全部')
const showCart = ref(false)
const orderSuccess = ref(false)
const successOrderNo = ref('')

// 购物车：{ dishId, name, price, qty }
const cart = ref<any[]>([])
const orderForm = reactive({
  customerName: store.currentUser?.name || '',
  phone: store.currentUser?.phone || '',
  tableNo: '',
  remark: ''
})

const categories = computed(() => {
  const cats = ['全部']
  if (!currentOutlet.value) return cats
  const dishList = store.dishes.filter(d => d.outletId === currentOutlet.value.id)
  dishList.forEach(d => {
    if (d.category && !cats.includes(d.category)) cats.push(d.category)
  })
  return cats
})

const filteredDishes = computed(() => {
  if (!currentOutlet.value) return []
  const list = store.dishes.filter(d => d.outletId === currentOutlet.value.id)
  if (activeCategory.value === '全部') return list
  return list.filter(d => d.category === activeCategory.value)
})

const cartItems = computed(() => cart.value.filter(i => i.qty > 0))
const cartTotalQty = computed(() => cart.value.reduce((s, i) => s + i.qty, 0))
const cartTotalPrice = computed(() => cart.value.reduce((s, i) => s + i.price * i.qty, 0))

function selectOutlet(outlet: any) {
  currentOutlet.value = outlet
  activeCategory.value = '全部'
}

function getQty(dishId: number) {
  const item = cart.value.find(i => i.dishId === dishId)
  return item ? item.qty : 0
}

function increaseQty(dish: any) {
  const item = cart.value.find(i => i.dishId === dish.id)
  if (item) {
    item.qty++
  } else {
    cart.value.push({ dishId: dish.id, name: dish.name, price: dish.price, qty: 1 })
  }
}

function decreaseQty(dish: any) {
  const item = cart.value.find(i => i.dishId === dish.id)
  if (item) {
    item.qty--
    if (item.qty <= 0) {
      cart.value = cart.value.filter(i => i.dishId !== dish.id)
    }
  }
}

function increaseCartItem(item: any) {
  item.qty++
}

function decreaseCartItem(item: any) {
  item.qty--
  if (item.qty <= 0) {
    cart.value = cart.value.filter(i => i.dishId !== item.dishId)
  }
}

function submitOrder() {
  if (!orderForm.customerName.trim()) {
    alert('请输入姓名')
    return
  }
  if (!/^1\d{10}$/.test(orderForm.phone)) {
    alert('请输入正确的手机号')
    return
  }
  if (!orderForm.tableNo.trim()) {
    alert('请输入桌号或房间号')
    return
  }

  store.addFoodOrder({
    outletId: currentOutlet.value.id,
    outletName: currentOutlet.value.name,
    customerName: orderForm.customerName,
    phone: orderForm.phone,
    tableNo: orderForm.tableNo,
    items: cart.value.map(i => ({ dishId: i.dishId, name: i.name, price: i.price, qty: i.qty })),
    totalPrice: cartTotalPrice.value,
    remark: orderForm.remark
  })

  successOrderNo.value = 'FO' + Date.now().toString().slice(-8)
  orderSuccess.value = true
  cart.value = []
  showCart.value = false
  orderForm.tableNo = ''
  orderForm.remark = ''
}

function goBack() {
  if (currentOutlet.value) {
    currentOutlet.value = null
  } else {
    router.push('/dining')
  }
}
</script>

<style scoped>
.ordering-page {
  max-width: 500px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f5f6f8;
  padding-bottom: 80px;
}

/* Header */
.order-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #0f1f33;
  color: #fff;
}
.back-btn {
  background: none;
  border: none;
  color: #fff;
  padding: 4px;
  cursor: pointer;
  display: flex;
}
.header-title {
  flex: 1;
  text-align: center;
  font-size: 17px;
  font-weight: 500;
}
.header-spacer { width: 28px; }

/* Outlet selection */
.outlet-banner {
  padding: 40px 24px 24px;
  text-align: center;
}
.outlet-banner h2 {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}
.outlet-banner p {
  font-size: 14px;
  color: #888;
}
.outlet-list {
  padding: 0 16px;
}
.outlet-pick {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
  padding: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}
.outlet-pick:active {
  transform: scale(0.98);
}
.outlet-pick img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}
.outlet-info {
  flex: 1;
  min-width: 0;
}
.outlet-info h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}
.outlet-info p {
  font-size: 12px;
  color: #888;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* Category bar */
.category-bar {
  position: sticky;
  top: 49px;
  z-index: 90;
  display: flex;
  gap: 4px;
  padding: 8px 16px;
  background: #fff;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.category-bar::-webkit-scrollbar { display: none; }
.cat-btn {
  padding: 8px 16px;
  background: #f5f6f8;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
}
.cat-btn.active {
  background: #0f1f33;
  color: #fff;
}

/* Dish list */
.dish-list {
  padding: 12px 16px;
}
.dish-row {
  display: flex;
  gap: 12px;
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 12px;
}
.dish-img {
  width: 96px;
  height: 96px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}
.dish-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.dish-detail h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
}
.dish-desc {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.dish-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}
.dish-price {
  font-size: 18px;
  font-weight: 700;
  color: #e63946;
}

/* Qty control */
.qty-control {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qty-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1.5px solid #0f1f33;
  background: #fff;
  color: #0f1f33;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  line-height: 1;
}
.qty-btn.add {
  background: #0f1f33;
  color: #fff;
}
.qty-btn:active {
  transform: scale(0.9);
}
.qty-num {
  font-size: 15px;
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}

/* Cart bar */
.cart-bar {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 500px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #1a1a1a;
  z-index: 80;
  box-sizing: border-box;
}
.cart-left {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}
.cart-badge {
  position: relative;
  color: #fff;
}
.cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #e63946;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  border-radius: 10px;
  padding: 1px 6px;
  min-width: 18px;
  text-align: center;
}
.cart-total {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
}
.submit-btn {
  background: #e63946;
  color: #fff;
  border: none;
  padding: 12px 28px;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}
.submit-btn:active {
  opacity: 0.8;
}

/* Cart modal */
.cart-modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.cart-panel {
  width: 100%;
  max-width: 500px;
  background: #fff;
  border-radius: 16px 16px 0 0;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
}
@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}
.cart-header h3 {
  font-size: 17px;
  font-weight: 600;
}
.close-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #999;
  cursor: pointer;
}
.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 8px 20px;
}
.empty-cart {
  text-align: center;
  padding: 40px 0;
  color: #ccc;
  font-size: 14px;
}
.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.ci-name {
  font-size: 14px;
  font-weight: 500;
}
.ci-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ci-price {
  font-size: 15px;
  font-weight: 700;
  color: #e63946;
}

/* Order form */
.cart-footer {
  border-top: 1px solid #f0f0f0;
  padding: 16px 20px;
}
.order-form {
  margin-bottom: 16px;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  gap: 12px;
}
.form-row label {
  width: 48px;
  font-size: 14px;
  color: #666;
  flex-shrink: 0;
}
.form-row input,
.form-row textarea {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  font-family: inherit;
  resize: none;
}
.form-row input:focus,
.form-row textarea:focus {
  border-color: #0f1f33;
}
.cart-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 16px;
}
.summary-price {
  font-size: 22px;
  font-weight: 700;
  color: #e63946;
}
.cart-footer .submit-btn {
  width: 100%;
  padding: 14px;
  font-size: 16px;
}

/* Success modal */
.success-modal {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}
.success-panel {
  background: #fff;
  border-radius: 16px;
  padding: 40px 32px 24px;
  text-align: center;
  width: 300px;
}
.success-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 16px;
  background: #4caf50;
  color: #fff;
  border-radius: 50%;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.success-panel h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
}
.success-panel p {
  font-size: 14px;
  color: #888;
  margin-bottom: 4px;
}
.success-hint {
  margin-bottom: 24px !important;
  color: #e63946 !important;
}
.success-panel .submit-btn {
  width: 100%;
}
</style>
