<template>
  <div class="page">
    <LayoutHeader />
    <div class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1920&q=80" alt="房型展示" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="page-hero-content container">
        <h1>房型展示</h1>
        <p>多种房型满足不同出行需求，为您提供舒适惬意的居住体验</p>
      </div>
    </div>

    <section class="section container">
      <div class="rooms-list">
        <div v-for="room in store.rooms" :key="room.id" class="room-detail-card">
          <div class="room-gallery">
            <img :src="room.image" :alt="room.name" />
          </div>
          <div class="room-content">
            <div class="room-header">
              <h2>{{ room.name }}</h2>
              <div class="room-price-box">
                <span class="price">¥{{ room.price }}</span>
                <span class="original">原价 ¥{{ room.originalPrice }}</span>
              </div>
            </div>
            <div class="room-specs">
              <div class="spec">
                <span class="spec-label">面积</span>
                <span class="spec-value">{{ room.area }}</span>
              </div>
              <div class="spec">
                <span class="spec-label">床型</span>
                <span class="spec-value">{{ room.bed }}</span>
              </div>
              <div class="spec">
                <span class="spec-label">可住</span>
                <span class="spec-value">{{ room.capacity }}人</span>
              </div>
            </div>
            <div class="room-facilities">
              <span v-for="f in room.facilities" :key="f" class="facility-tag">{{ f }}</span>
            </div>
            <div class="room-actions">
              <router-link to="/booking" class="btn-primary">立即预订</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import LayoutHeader from '../../components/LayoutHeader.vue'
import LayoutFooter from '../../components/LayoutFooter.vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()
</script>

<style scoped>
.page {
  padding-top: 64px;
}
.page-hero {
  position: relative;
  height: 320px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.page-hero-bg {
  position: absolute;
  inset: 0;
}
.page-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 31, 51, 0.7);
}
.page-hero-content {
  position: relative;
  z-index: 2;
  color: #fff;
}
.page-hero-content h1 {
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 12px;
}
.page-hero-content p {
  font-size: 16px;
  opacity: 0.8;
  max-width: 480px;
}

.section {
  padding: 60px 0 80px;
}

.room-detail-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 32px;
  transition: box-shadow 0.3s;
}
.room-detail-card:hover {
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}
.room-gallery {
  height: 360px;
  overflow: hidden;
}
.room-gallery img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.room-detail-card:hover .room-gallery img {
  transform: scale(1.03);
}
.room-content {
  padding: 36px 36px 36px 0;
  display: flex;
  flex-direction: column;
}
.room-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.room-header h2 {
  font-size: 24px;
  font-weight: 700;
}
.room-price-box {
  text-align: right;
}
.room-price-box .price {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #1a3a5c;
}
.room-price-box .original {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}
.room-specs {
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}
.spec {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.spec-label {
  font-size: 12px;
  color: #999;
}
.spec-value {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}
.room-facilities {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}
.facility-tag {
  padding: 6px 14px;
  background: #f5f7fa;
  color: #4a6582;
  font-size: 13px;
  border-radius: 6px;
}
.room-actions {
  margin-top: auto;
}
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 36px;
  background: #0f1f33;
  color: #fff;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s;
}
.btn-primary:hover {
  background: #1a3a5c;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .room-detail-card {
    grid-template-columns: 1fr;
  }
  .room-content {
    padding: 24px;
  }
  .room-gallery {
    height: 240px;
  }
}
</style>
