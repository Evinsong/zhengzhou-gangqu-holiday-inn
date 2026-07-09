import { createRouter, createWebHistory } from 'vue-router'
import { useHotelStore } from '../stores'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/front/HomeView.vue')
  },
  {
    path: '/rooms',
    name: 'rooms',
    component: () => import('../views/front/RoomsView.vue')
  },
  {
    path: '/dining',
    name: 'dining',
    component: () => import('../views/front/DiningView.vue')
  },
  {
    path: '/order',
    name: 'order',
    component: () => import('../views/front/OrderingView.vue')
  },
  {
    path: '/events',
    name: 'events',
    component: () => import('../views/front/EventsView.vue')
  },
  {
    path: '/booking',
    name: 'booking',
    component: () => import('../views/front/BookingView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/front/AboutView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/front/LoginView.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/front/ProfileView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-login',
    name: 'admin-login',
    component: () => import('../views/admin/AdminLogin.vue')
  },
  {
    path: '/admin',
    component: () => import('../views/admin/AdminLayout.vue'),
    meta: { requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', name: 'admin-dashboard', component: () => import('../views/admin/Dashboard.vue') },
      { path: 'orders', name: 'admin-orders', component: () => import('../views/admin/OrderManage.vue') },
      { path: 'users', name: 'admin-users', component: () => import('../views/admin/UserManage.vue') },
      { path: 'rooms', name: 'admin-rooms', component: () => import('../views/admin/RoomManage.vue') },
      { path: 'dining', name: 'admin-dining', component: () => import('../views/admin/DiningManage.vue') },
      { path: 'cashier', name: 'admin-cashier', component: () => import('../views/admin/CashierView.vue') },
      { path: 'events', name: 'admin-events', component: () => import('../views/admin/EventManage.vue') },
      { path: 'content', name: 'admin-content', component: () => import('../views/admin/ContentManage.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, _from, next) => {
  const store = useHotelStore()
  if (to.meta.requiresAuth && !store.currentUser) {
    next('/login')
  } else if (to.meta.requiresAdmin && !store.isAdminLoggedIn) {
    next('/admin-login')
  } else {
    next()
  }
})

export default router
