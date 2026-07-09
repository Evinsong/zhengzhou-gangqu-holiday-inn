<template>
  <div class="home-page">
    <LayoutHeader />

    <!-- Hero Carousel -->
    <section class="hero">
      <div class="hero-bg">
        <transition-group name="fade">
          <img
            v-for="(slide, idx) in slides"
            v-show="currentSlide === idx"
            :key="idx"
            :src="slide"
            alt="酒店外观"
          />
        </transition-group>
        <div class="hero-overlay"></div>
      </div>
      <div class="hero-content container">
        <div class="hero-badge">郑州航空港区 · 四星级商务酒店</div>
        <h1 class="hero-title">
          智选假日酒店
          <span class="hero-sub">舒适每一刻，尊享每一程</span>
        </h1>
        <p class="hero-desc">位于郑州航空港区核心地带，为您提供高品质的住宿、餐饮与会议服务。无论是商务出行还是休闲度假，我们都将竭诚为您打造难忘的体验。</p>
        <div class="hero-actions">
          <router-link to="/booking" class="btn-primary">立即预订</router-link>
          <router-link to="/rooms" class="btn-secondary">探索房型</router-link>
        </div>
      </div>
      <div class="carousel-indicators">
        <button
          v-for="(_, idx) in slides"
          :key="idx"
          :class="{ active: currentSlide === idx }"
          @click="currentSlide = idx"
        />
      </div>
      <button class="carousel-arrow prev" @click="prevSlide">&#8249;</button>
      <button class="carousel-arrow next" @click="nextSlide">&#8250;</button>
    </section>

    <!-- Quick Nav -->
    <section class="quick-nav">
      <div class="container">
        <div class="nav-links">
          <router-link to="/booking" class="nav-link">
            <span class="nav-text">立即预订</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </router-link>
          <router-link to="/dining" class="nav-link">
            <span class="nav-text">探索美食</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </router-link>
          <router-link to="/events" class="nav-link">
            <span class="nav-text">近期活动</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Featured Rooms -->
    <section class="featured-rooms">
      <div class="container">
        <div class="section-header">
          <span class="section-label">精选房型</span>
          <h2 class="section-title">为您甄选舒适空间</h2>
          <p class="section-desc">多种房型满足不同需求，每一间都经过精心设计与布置</p>
        </div>
        <div class="rooms-grid">
          <router-link v-for="room in store.rooms.slice(0, 3)" :key="room.id" to="/booking" class="room-item">
            <div class="room-image-wrap">
              <img :src="room.image" :alt="room.name" />
              <div class="room-price">
                <span class="price">¥{{ room.price }}</span>
                <span class="original">¥{{ room.originalPrice }}</span>
              </div>
            </div>
            <div class="room-info">
              <h3>{{ room.name }}</h3>
              <div class="room-meta">
                <span>{{ room.area }}</span>
                <span>{{ room.bed }}</span>
                <span>可住{{ room.capacity }}人</span>
              </div>
              <div class="room-tags">
                <span v-for="tag in room.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </router-link>
        </div>
        <div class="section-more">
          <router-link to="/rooms" class="btn-outline">查看全部房型</router-link>
        </div>
      </div>
    </section>

    <!-- Dining Preview -->
    <section class="dining-preview">
      <div class="container">
        <div class="dining-grid">
          <div class="dining-content">
            <span class="section-label">餐饮美食</span>
            <h2 class="section-title">味蕾的极致享受</h2>
            <p class="section-desc">汇聚中西美食精华，我们的厨师团队精选新鲜食材，为您呈现色香味俱全的佳肴。无论是商务宴请还是家庭聚餐，都能在这里找到满意的选择。</p>
            <div class="dining-stats">
              <div class="stat">
                <span class="stat-num">3</span>
                <span class="stat-label">特色餐厅</span>
              </div>
              <div class="stat">
                <span class="stat-num">50+</span>
                <span class="stat-label">精品菜品</span>
              </div>
              <div class="stat">
                <span class="stat-num">24h</span>
                <span class="stat-label">客房送餐</span>
              </div>
            </div>
            <router-link to="/dining" class="btn-primary">探索美食</router-link>
          </div>
          <div class="dining-images">
            <img class="dining-img-main" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="餐厅环境" />
            <img class="dining-img-sub" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" alt="精美菜品" />
          </div>
        </div>
      </div>
    </section>

    <!-- Events -->
    <section class="events-section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">精彩活动</span>
          <h2 class="section-title">近期活动与优惠</h2>
        </div>
        <div class="events-grid">
          <router-link v-for="evt in store.events" :key="evt.id" to="/events" class="event-item">
            <div class="event-image-wrap">
              <img :src="evt.image" :alt="evt.title" />
              <span class="event-status" :class="evt.status">{{ evt.status }}</span>
            </div>
            <h3>{{ evt.title }}</h3>
            <p class="event-date">{{ evt.date }}</p>
            <p class="event-desc">{{ evt.content }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="final-cta">
      <div class="cta-bg">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="酒店夜景" />
        <div class="cta-overlay"></div>
      </div>
      <div class="cta-content container">
        <h2>开启您的尊享之旅</h2>
        <p>即刻预订，享受专属优惠与贴心服务</p>
        <router-link to="/booking" class="btn-primary btn-large">立即预订</router-link>
      </div>
    </section>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import LayoutHeader from '../../components/LayoutHeader.vue'
import LayoutFooter from '../../components/LayoutFooter.vue'
import { useHotelStore } from '../../stores'

const store = useHotelStore()

const slides = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80'
]
const currentSlide = ref(0)
let timer: any = null

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}
function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

onMounted(() => {
  timer = setInterval(nextSlide, 5000)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.home-page {
  padding-top: 0;
}

/* Hero */
.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
}
.hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: kenburns 8s ease-out forwards;
}
@keyframes kenburns {
  from { transform: scale(1.1); }
  to { transform: scale(1); }
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(15, 31, 51, 0.85) 0%, rgba(15, 31, 51, 0.4) 100%);
}
.hero-content {
  position: relative;
  z-index: 2;
  color: #fff;
  max-width: 640px;
}
.hero-badge {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  font-size: 13px;
  letter-spacing: 1px;
  margin-bottom: 24px;
  backdrop-filter: blur(4px);
  animation: fadeUp 0.8s 0.1s both;
}
.hero-title {
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 700;
  line-height: 1.15;
  margin-bottom: 20px;
  animation: fadeUp 0.8s 0.3s both;
}
.hero-sub {
  display: block;
  font-size: 0.5em;
  font-weight: 400;
  opacity: 0.85;
  margin-top: 12px;
}
.hero-desc {
  font-size: 16px;
  line-height: 1.8;
  opacity: 0.8;
  margin-bottom: 32px;
  max-width: 520px;
  animation: fadeUp 0.8s 0.5s both;
}
.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  animation: fadeUp 0.8s 0.7s both;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  background: #fff;
  color: #0f1f33;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  background: transparent;
  color: #fff;
  font-weight: 500;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  transition: all 0.3s;
}
.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.7);
}
.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  border: 1.5px solid #0f1f33;
  color: #0f1f33;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s;
}
.btn-outline:hover {
  background: #0f1f33;
  color: #fff;
}
.btn-large {
  padding: 16px 40px;
  font-size: 16px;
}

/* Quick Nav */
.quick-nav {
  padding: 40px 0;
  background: #f8f9fa;
}
.nav-links {
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: wrap;
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 28px;
  background: #fff;
  color: #0f1f33;
  text-decoration: none;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s;
  border: 1px solid #e5e5e5;
}
.nav-link:hover {
  border-color: #0f1f33;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(15, 31, 51, 0.08);
}
.nav-text {
  font-size: 15px;
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 48px;
}
.section-label {
  display: inline-block;
  padding: 4px 14px;
  background: rgba(26, 58, 92, 0.08);
  color: #1a3a5c;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 1px;
  border-radius: 4px;
  margin-bottom: 12px;
}
.section-title {
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
}
.section-desc {
  font-size: 15px;
  color: #666;
  max-width: 520px;
  margin: 0 auto;
  line-height: 1.7;
}
.section-more {
  text-align: center;
  margin-top: 40px;
}

/* Featured Rooms */
.featured-rooms {
  padding: 100px 0;
}
.rooms-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}
.room-item {
  display: block;
  color: inherit;
  text-decoration: none;
}
.room-image-wrap {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
}
.room-image-wrap img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  transition: transform 0.4s;
}
.room-item:hover .room-image-wrap img {
  transform: scale(1.03);
}
.room-price {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.75);
  color: #fff;
  padding: 6px 14px;
  border-radius: 6px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.room-price .price {
  font-size: 18px;
  font-weight: 600;
}
.room-price .original {
  font-size: 12px;
  text-decoration: line-through;
  opacity: 0.6;
}
.room-info h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #1a1a1a;
}
.room-meta {
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
}
.room-meta span {
  position: relative;
}
.room-meta span:not(:last-child)::after {
  content: '·';
  margin-left: 12px;
}
.room-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.tag {
  padding: 3px 8px;
  background: #f5f5f5;
  color: #555;
  font-size: 11px;
  border-radius: 3px;
}

/* Dining Preview */
.dining-preview {
  padding: 100px 0;
  background: #f8f9fa;
}
.dining-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}
.dining-content .section-title {
  text-align: left;
}
.dining-content .section-desc {
  margin: 0 0 28px;
  text-align: left;
}
.dining-stats {
  display: flex;
  gap: 40px;
  margin-bottom: 32px;
}
.stat {
  text-align: center;
}
.stat-num {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #1a3a5c;
  line-height: 1;
}
.stat-label {
  font-size: 13px;
  color: #666;
  margin-top: 6px;
}
.dining-images {
  position: relative;
}
.dining-img-main {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 20px;
}
.dining-img-sub {
  position: absolute;
  bottom: -24px;
  left: -24px;
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 16px;
  border: 4px solid #f8f9fa;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

/* Events */
.events-section {
  padding: 100px 0;
}
.events-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}
.event-item {
  display: block;
  color: inherit;
  text-decoration: none;
}
.event-image-wrap {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 14px;
}
.event-image-wrap img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.4s;
}
.event-item:hover .event-image-wrap img {
  transform: scale(1.03);
}
.event-status {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}
.event-status.进行中 {
  background: rgba(30, 126, 52, 0.9);
  color: #fff;
}
.event-status.即将开始 {
  background: rgba(230, 81, 0, 0.9);
  color: #fff;
}
.event-status.报名中 {
  background: rgba(21, 101, 192, 0.9);
  color: #fff;
}
.event-item h3 {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #1a1a1a;
}
.event-date {
  font-size: 13px;
  color: #1a3a5c;
  font-weight: 500;
  margin-bottom: 6px;
}
.event-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Final CTA */
.final-cta {
  position: relative;
  padding: 140px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
}
.cta-bg {
  position: absolute;
  inset: 0;
}
.cta-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cta-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 31, 51, 0.75);
}
.cta-content {
  position: relative;
  z-index: 2;
  color: #fff;
}
.cta-content h2 {
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 700;
  margin-bottom: 12px;
}
.cta-content p {
  font-size: 16px;
  opacity: 0.8;
  margin-bottom: 32px;
}

/* Carousel */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.carousel-indicators {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 3;
}
.carousel-indicators button {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}
.carousel-indicators button.active {
  background: #fff;
  width: 28px;
  border-radius: 5px;
}
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
  transition: all 0.3s;
  cursor: pointer;
}
.carousel-arrow:hover {
  background: rgba(255, 255, 255, 0.3);
}
.carousel-arrow.prev { left: 24px; }
.carousel-arrow.next { right: 24px; }

@media (max-width: 768px) {
  .rooms-grid,
  .events-grid {
    grid-template-columns: 1fr;
  }
  .dining-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .dining-img-sub {
    display: none;
  }
  .hero-actions {
    flex-direction: column;
  }
  .dining-stats {
    gap: 24px;
  }
  .nav-links {
    flex-direction: column;
    align-items: stretch;
  }
  .carousel-arrow { display: none; }
}
</style>
