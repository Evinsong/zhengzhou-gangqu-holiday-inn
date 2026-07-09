import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  mockOutlets,
  mockRooms,
  mockDishes,
  mockEvents,
  mockUsers,
  mockOrders,
  mockNews,
  mockFoodOrders
} from '../data/mock'

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key: string, data: any) {
  localStorage.setItem(key, JSON.stringify(data))
}

export const useHotelStore = defineStore('hotel', () => {
  const outlets = ref(loadFromStorage('hotel_outlets', mockOutlets))
  const rooms = ref(loadFromStorage('hotel_rooms', mockRooms))
  const dishes = ref(loadFromStorage('hotel_dishes', mockDishes))
  const events = ref(loadFromStorage('hotel_events', mockEvents))
  const users = ref(loadFromStorage('hotel_users', mockUsers))
  const orders = ref(loadFromStorage('hotel_orders', mockOrders))
  const news = ref(loadFromStorage('hotel_news', mockNews))
  const foodOrders = ref(loadFromStorage('hotel_foodOrders', mockFoodOrders))

  // Auth state
  const currentUser = ref<{ id: number; name: string; phone: string; email: string; role: string } | null>(
    loadFromStorage('hotel_currentUser', null)
  )
  const isAdminLoggedIn = ref(loadFromStorage('hotel_adminLoggedIn', false))

  const roomCount = computed(() => rooms.value.length)
  const outletCount = computed(() => outlets.value.length)
  const dishCount = computed(() => dishes.value.length)
  const eventCount = computed(() => events.value.length)
  const userCount = computed(() => users.value.length)
  const orderCount = computed(() => orders.value.length)
  const todayOrders = computed(() => orders.value.filter(o => o.status === '待确认').length)
  const todayCheckin = computed(() => orders.value.filter(o => o.status === '已确认').length)
  const totalRevenue = computed(() => orders.value.reduce((sum, o) => sum + o.amount, 0))
  const pendingFoodOrders = computed(() => foodOrders.value.filter(o => o.status === '待接单').length)
  const cookingFoodOrders = computed(() => foodOrders.value.filter(o => o.status === '制作中').length)
  const todayFoodRevenue = computed(() => foodOrders.value.filter(o => o.status !== '已取消').reduce((sum, o) => sum + o.totalPrice, 0))

  function sync() {
    saveToStorage('hotel_outlets', outlets.value)
    saveToStorage('hotel_rooms', rooms.value)
    saveToStorage('hotel_dishes', dishes.value)
    saveToStorage('hotel_events', events.value)
    saveToStorage('hotel_users', users.value)
    saveToStorage('hotel_orders', orders.value)
    saveToStorage('hotel_news', news.value)
    saveToStorage('hotel_foodOrders', foodOrders.value)
  }

  function addRoom(room: any) {
    rooms.value.push({ ...room, id: Date.now() })
    sync()
  }
  function updateRoom(id: number, room: any) {
    const idx = rooms.value.findIndex(r => r.id === id)
    if (idx !== -1) rooms.value[idx] = { ...rooms.value[idx], ...room }
    sync()
  }
  function deleteRoom(id: number) {
    rooms.value = rooms.value.filter(r => r.id !== id)
    sync()
  }

  function addOutlet(outlet: any) {
    outlets.value.push({ ...outlet, id: Date.now() })
    sync()
  }
  function updateOutlet(id: number, outlet: any) {
    const idx = outlets.value.findIndex(o => o.id === id)
    if (idx !== -1) outlets.value[idx] = { ...outlets.value[idx], ...outlet }
    sync()
  }
  function deleteOutlet(id: number) {
    outlets.value = outlets.value.filter(o => o.id !== id)
    dishes.value = dishes.value.filter(d => d.outletId !== id)
    sync()
  }

  function addDish(dish: any) {
    dishes.value.push({ ...dish, id: Date.now() })
    sync()
  }
  function updateDish(id: number, dish: any) {
    const idx = dishes.value.findIndex(d => d.id === id)
    if (idx !== -1) dishes.value[idx] = { ...dishes.value[idx], ...dish }
    sync()
  }
  function deleteDish(id: number) {
    dishes.value = dishes.value.filter(d => d.id !== id)
    sync()
  }

  function addEvent(evt: any) {
    events.value.push({ ...evt, id: Date.now() })
    sync()
  }
  function updateEvent(id: number, evt: any) {
    const idx = events.value.findIndex(e => e.id === id)
    if (idx !== -1) events.value[idx] = { ...events.value[idx], ...evt }
    sync()
  }
  function deleteEvent(id: number) {
    events.value = events.value.filter(e => e.id !== id)
    sync()
  }

  function addNews(item: any) {
    news.value.push({ ...item, id: Date.now() })
    sync()
  }
  function updateNews(id: number, item: any) {
    const idx = news.value.findIndex(n => n.id === id)
    if (idx !== -1) news.value[idx] = { ...news.value[idx], ...item }
    sync()
  }
  function deleteNews(id: number) {
    news.value = news.value.filter(n => n.id !== id)
    sync()
  }

  function addOrder(order: any) {
    orders.value.push({ ...order, id: Date.now() })
    sync()
  }
  function updateOrder(id: number, order: any) {
    const idx = orders.value.findIndex(o => o.id === id)
    if (idx !== -1) orders.value[idx] = { ...orders.value[idx], ...order }
    sync()
  }
  function deleteOrder(id: number) {
    orders.value = orders.value.filter(o => o.id !== id)
    sync()
  }

  // Food order actions
  function addFoodOrder(order: any) {
    const now = new Date()
    const pad = (n: number) => String(n).padStart(2, '0')
    const timeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
    const seq = String(foodOrders.value.length + 1).padStart(3, '0')
    foodOrders.value.unshift({
      ...order,
      id: Date.now(),
      orderNo: `FO${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${seq}`,
      status: '待接单',
      createTime: timeStr
    })
    sync()
  }
  function updateFoodOrder(id: number, updates: any) {
    const idx = foodOrders.value.findIndex(o => o.id === id)
    if (idx !== -1) {
      foodOrders.value[idx] = { ...foodOrders.value[idx], ...updates }
      sync()
    }
  }
  function deleteFoodOrder(id: number) {
    foodOrders.value = foodOrders.value.filter(o => o.id !== id)
    sync()
  }

  // Auth actions
  function register(user: any) {
    const newUser = { ...user, id: Date.now(), role: '普通用户' }
    users.value.push(newUser)
    currentUser.value = newUser
    saveToStorage('hotel_users', users.value)
    saveToStorage('hotel_currentUser', currentUser.value)
  }
  function login(phone: string, _password: string) {
    const user = users.value.find(u => u.phone === phone)
    if (user) {
      currentUser.value = user
      saveToStorage('hotel_currentUser', currentUser.value)
      return true
    }
    return false
  }
  function logout() {
    currentUser.value = null
    saveToStorage('hotel_currentUser', null)
  }
  function adminLogin(password: string) {
    if (password === 'admin123') {
      isAdminLoggedIn.value = true
      saveToStorage('hotel_adminLoggedIn', true)
      return true
    }
    return false
  }
  function adminLogout() {
    isAdminLoggedIn.value = false
    saveToStorage('hotel_adminLoggedIn', false)
  }

  return {
    rooms, outlets, dishes, events, users, orders, news, foodOrders,
    currentUser, isAdminLoggedIn,
    roomCount, outletCount, dishCount, eventCount, userCount, orderCount,
    todayOrders, todayCheckin, totalRevenue,
    pendingFoodOrders, cookingFoodOrders, todayFoodRevenue,
    addRoom, updateRoom, deleteRoom,
    addOutlet, updateOutlet, deleteOutlet,
    addDish, updateDish, deleteDish,
    addEvent, updateEvent, deleteEvent,
    addNews, updateNews, deleteNews,
    addOrder, updateOrder, deleteOrder,
    addFoodOrder, updateFoodOrder, deleteFoodOrder,
    register, login, logout, adminLogin, adminLogout
  }
})
