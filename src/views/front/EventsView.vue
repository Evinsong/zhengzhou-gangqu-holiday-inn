<template>
  <div class="page">
    <LayoutHeader />
    <div class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1530103862676-de3c9a59aa38?w=1920&q=80" alt="活动中心" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="page-hero-content container">
        <h1>活动中心</h1>
        <p>精彩活动不断，为您的旅程增添难忘回忆</p>
      </div>
    </div>

    <section class="section container">
      <div class="events-list">
        <div v-for="evt in store.events" :key="evt.id" class="event-detail-card">
          <div class="event-image">
            <img :src="evt.image" :alt="evt.title" />
            <span class="event-status" :class="evt.status">{{ evt.status }}</span>
          </div>
          <div class="event-content">
            <h2>{{ evt.title }}</h2>
            <div class="event-meta">
              <div class="meta-item">
                <span class="meta-label">时间</span>
                <span class="meta-value">{{ evt.date }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">地点</span>
                <span class="meta-value">{{ evt.location }}</span>
              </div>
            </div>
            <p class="event-desc">{{ evt.content }}</p>
            <button class="register-btn" @click="register(evt)">立即报名</button>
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

function register(evt: any) {
  alert(`报名成功！活动：${evt.title}\n我们会将详细信息发送至您的手机。`)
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
.page-hero-bg { position: absolute; inset: 0; }
.page-hero-bg img { width: 100%; height: 100%; object-fit: cover; }
.page-hero-overlay { position: absolute; inset: 0; background: rgba(15, 31, 51, 0.7); }
.page-hero-content { position: relative; z-index: 2; color: #fff; }
.page-hero-content h1 { font-size: 40px; font-weight: 700; margin-bottom: 12px; }
.page-hero-content p { font-size: 16px; opacity: 0.8; }

.section { padding: 60px 0 80px; }

.event-detail-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 32px;
}
.event-image {
  position: relative;
  height: 340px;
  overflow: hidden;
}
.event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.event-status {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
}
.event-status.进行中 { background: #e6f4ea; color: #1e7e34; }
.event-status.即将开始 { background: #fff3e0; color: #e65100; }
.event-status.报名中 { background: #e3f2fd; color: #1565c0; }
.event-content {
  padding: 36px 36px 36px 0;
  display: flex;
  flex-direction: column;
}
.event-content h2 {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 20px;
}
.event-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}
.meta-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.meta-label { font-size: 12px; color: #999; }
.meta-value { font-size: 15px; font-weight: 500; color: #333; }
.event-desc {
  font-size: 15px;
  color: #555;
  line-height: 1.8;
  margin-bottom: 24px;
}
.register-btn {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 36px;
  background: #0f1f33;
  color: #fff;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s;
  align-self: flex-start;
}
.register-btn:hover {
  background: #1a3a5c;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .event-detail-card { grid-template-columns: 1fr; }
  .event-content { padding: 24px; }
  .event-image { height: 220px; }
}
</style>
