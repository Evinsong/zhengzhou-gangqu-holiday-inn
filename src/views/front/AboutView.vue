<template>
  <div class="page">
    <LayoutHeader />
    <div class="page-hero small">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80" alt="关于我们" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="page-hero-content container">
        <h1>关于我们</h1>
        <p>了解智选假日酒店的故事与团队</p>
      </div>
    </div>

    <section class="section container">
      <div class="about-grid">
        <div class="about-content">
          <span class="section-label">酒店简介</span>
          <h2>致力于为每一位宾客打造难忘体验</h2>
          <p>郑州港区智选假日酒店坐落于郑州航空港区核心地带，地理位置优越，交通便利。酒店拥有各类豪华客房、特色餐厅及多功能会议厅，是商务出行与休闲度假的理想之选。</p>
          <p>自开业以来，我们始终秉承"宾客至上，服务第一"的经营理念，不断提升服务品质，致力于为每一位宾客提供温馨、舒适、便捷的住宿体验。</p>
          <div class="highlights">
            <div class="highlight">
              <span class="highlight-num">2018</span>
              <span class="highlight-label">开业年份</span>
            </div>
            <div class="highlight">
              <span class="highlight-num">200+</span>
              <span class="highlight-label">豪华客房</span>
            </div>
            <div class="highlight">
              <span class="highlight-num">50k+</span>
              <span class="highlight-label">年接待宾客</span>
            </div>
          </div>
        </div>
        <div class="about-image">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" alt="酒店外观" />
        </div>
      </div>
    </section>

    <section class="section honors-section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">荣誉资质</span>
          <h2 class="section-title">酒店所获荣誉</h2>
        </div>
        <div class="honors-grid">
          <div v-for="(honor, idx) in honors" :key="idx" class="honor-card">
            <div class="honor-year">{{ honor.year }}</div>
            <h3>{{ honor.title }}</h3>
            <p>{{ honor.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section team-section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">管理团队</span>
          <h2 class="section-title">专业服务团队</h2>
        </div>
        <div class="team-grid">
          <div v-for="member in team" :key="member.name" class="team-card">
            <img :src="member.avatar" :alt="member.name" />
            <h3>{{ member.name }}</h3>
            <p>{{ member.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section map-section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">地理位置</span>
          <h2 class="section-title">酒店位置</h2>
        </div>
        <div class="map-wrapper">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=113.78%2C34.50%2C113.88%2C34.58&layer=mapnik&marker=34.54%2C113.83"
            style="border:0; width:100%; height:400px; border-radius:12px;"
            loading="lazy"
          ></iframe>
        </div>
        <div class="map-info">
          <div class="map-item">
            <strong>地址</strong>
            <p>郑州航空港区华夏大道88号</p>
          </div>
          <div class="map-item">
            <strong>交通指引</strong>
            <p>地铁：城郊线港区北站步行10分钟</p>
            <p>机场：新郑国际机场车程15分钟</p>
            <p>高铁：郑州航空港站车程8分钟</p>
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

const honors = [
  { year: '2026', title: '年度最佳服务奖', desc: '荣获河南省旅游饭店业协会颁发的年度最佳服务奖' },
  { year: '2025', title: '四星级认证', desc: '通过国家旅游局四星级酒店资质认证' },
  { year: '2024', title: '绿色酒店称号', desc: '获评河南省绿色环保示范酒店' },
  { year: '2023', title: '宾客满意度金奖', desc: '在第三方平台宾客满意度评选中获得金奖' }
]

const team = [
  { name: '陈明远', role: '酒店总经理', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: '林雅琴', role: '运营总监', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { name: '王志强', role: '餐饮总监', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: '张丽华', role: '客房部经理', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' }
]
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

.section { padding: 80px 0; }

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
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
.about-content h2 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1a1a1a;
}
.about-content p {
  font-size: 15px;
  color: #555;
  line-height: 1.8;
  margin-bottom: 16px;
}
.highlights {
  display: flex;
  gap: 40px;
  margin-top: 32px;
}
.highlight {
  text-align: center;
}
.highlight-num {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #1a3a5c;
}
.highlight-label {
  font-size: 13px;
  color: #666;
  margin-top: 4px;
}
.about-image img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 16px;
}

.honors-section { background: #f8f9fa; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-title { font-size: 32px; font-weight: 700; color: #1a1a1a; }
.honors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.honor-card {
  background: #fff;
  padding: 28px;
  border-radius: 12px;
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.04);
}
.honor-year {
  display: inline-block;
  padding: 4px 14px;
  background: #0f1f33;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  border-radius: 4px;
  margin-bottom: 16px;
}
.honor-card h3 {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 8px;
}
.honor-card p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.team-card {
  text-align: center;
}
.team-card img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 16px;
  border: 3px solid #f0f0f0;
}
.team-card h3 {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 4px;
}
.team-card p {
  font-size: 14px;
  color: #666;
}

.map-section { background: #f8f9fa; }
.map-wrapper { margin-bottom: 24px; }
.map-info {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
}
.map-item {
  background: #fff;
  padding: 20px 24px;
  border-radius: 10px;
}
.map-item strong {
  display: block;
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1a1a1a;
}
.map-item p {
  font-size: 14px;
  color: #555;
  line-height: 1.8;
  margin-bottom: 4px;
}

@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; gap: 40px; }
  .honors-grid { grid-template-columns: repeat(2, 1fr); }
  .team-grid { grid-template-columns: repeat(2, 1fr); }
  .highlights { gap: 24px; }
  .map-info { grid-template-columns: 1fr; }
}
</style>
