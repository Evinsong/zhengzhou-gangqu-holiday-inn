<template>
  <div class="page">
    <LayoutHeader />
    <div class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="餐饮服务" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="page-hero-content container">
        <h1>餐饮服务</h1>
        <p>汇聚中西美食精华，为您呈现难忘的味蕾之旅</p>
      </div>
    </div>

    <section class="section container">
      <!-- Outlet tabs -->
      <div class="outlet-tabs">
        <button
          v-for="outlet in store.outlets"
          :key="outlet.id"
          class="outlet-tab"
          :class="{ active: activeOutletId === outlet.id }"
          @click="activeOutletId = outlet.id"
        >
          <img :src="outlet.image" :alt="outlet.name" />
          <div class="outlet-tab-text">
            <span class="outlet-name">{{ outlet.name }}</span>
            <span class="outlet-desc">{{ outlet.desc }}</span>
          </div>
        </button>
      </div>

      <!-- Category filter -->
      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat"
          class="tab-btn"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Dishes grid -->
      <div class="dishes-grid">
        <div v-for="dish in filteredDishes" :key="dish.id" class="dish-card">
          <div class="dish-image">
            <img :src="dish.image" :alt="dish.name" />
          </div>
          <div class="dish-info">
            <div class="dish-header">
              <h3>{{ dish.name }}</h3>
              <span class="dish-price">¥{{ dish.price }}</span>
            </div>
            <p class="dish-desc">{{ dish.desc }}</p>
            <button class="order-btn" @click="handleOrder(dish)">预订菜品</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 点餐入口 -->
    <section class="order-cta container">
      <div class="cta-inner">
        <div class="cta-text">
          <h3>在线点餐</h3>
          <p>手机扫码即可点餐，下单后前台实时接收</p>
        </div>
        <router-link to="/order" class="order-btn">前往点餐 →</router-link>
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
const activeOutletId = ref(store.outlets[0]?.id || 0)
const categories = ['全部', '中餐', '西餐', '甜品']
const activeCategory = ref('全部')

const filteredDishes = computed(() => {
  let list = store.dishes.filter(d => d.outletId === activeOutletId.value)
  if (activeCategory.value !== '全部') {
    list = list.filter(d => d.category === activeCategory.value)
  }
  return list
})

function handleOrder(dish: any) {
  const outlet = store.outlets.find(o => o.id === activeOutletId.value)
  alert(`已将「${dish.name}」（${outlet?.name}）加入餐饮预订清单，请前往预订页提交订单。`)
}
</script>

<style scoped>
.page { padding-top: 0; }
.page-hero {
  position: relative;
  height: 380px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.page-hero-bg { position: absolute; inset: 0; }
.page-hero-bg img { width: 100%; height: 100%; object-fit: cover; }
.page-hero-overlay { position: absolute; inset: 0; background: rgba(15, 31, 51, 0.7); }
.page-hero-content { position: relative; z-index: 2; color: #fff; }
.page-hero-content h1 { font-size: 40px; font-weight: 700; margin-bottom: 12px; }
.page-hero-content p { font-size: 16px; opacity: 0.8; }

.section { padding: 60px 0 80px; }

/* Outlet tabs */
.outlet-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}
.outlet-tab {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  border: 2px solid #e8e8e8;
  cursor: pointer;
  transition: all 0.25s;
  text-align: left;
}
.outlet-tab:hover {
  border-color: #b0c4de;
}
.outlet-tab.active {
  border-color: #1a3a5c;
  background: rgba(26, 58, 92, 0.04);
}
.outlet-tab img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}
.outlet-tab-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.outlet-name {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}
.outlet-desc {
  font-size: 12px;
  color: #888;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category-tabs {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 40px;
}
.tab-btn {
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  color: #666;
  background: #f5f5f5;
  transition: all 0.2s;
}
.tab-btn.active {
  background: #0f1f33;
  color: #fff;
}

.dishes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.dish-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
}
.dish-card:hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  transform: translateY(-4px);
}
.dish-image {
  height: 200px;
  overflow: hidden;
}
.dish-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.dish-card:hover .dish-image img {
  transform: scale(1.05);
}
.dish-info { padding: 20px; }
.dish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.dish-header h3 { font-size: 17px; font-weight: 600; }
.dish-price { font-size: 20px; font-weight: 700; color: #1a3a5c; }
.dish-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 16px;
}
.order-btn {
  width: 100%;
  padding: 12px;
  background: #0f1f33;
  color: #fff;
  border-radius: 8px;
  font-weight: 500;
  transition: background 0.3s;
}
.order-btn:hover { background: #1a3a5c; }

/* Order CTA */
.order-cta {
  padding: 0 0 60px;
}
.cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #0f1f33;
  border-radius: 16px;
  padding: 32px 40px;
  color: #fff;
}
.cta-text h3 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 6px;
}
.cta-text p {
  font-size: 14px;
  opacity: 0.7;
}
.order-btn {
  padding: 14px 32px;
  background: #e63946;
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  font-size: 15px;
  transition: opacity 0.2s;
}
.order-btn:hover {
  opacity: 0.85;
}

@media (max-width: 768px) {
  .outlet-tabs { grid-template-columns: 1fr; }
  .dishes-grid { grid-template-columns: 1fr; }
  .cta-inner { flex-direction: column; gap: 20px; padding: 24px; text-align: center; }
}
</style>