<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo">
            <span class="logo-icon">H</span>
            <span>智选假日酒店</span>
          </div>
          <p class="footer-desc">郑州港区智选假日酒店，为您提供舒适便捷的住宿体验。位于郑州航空港区核心地带，交通便利，服务周到。</p>
        </div>
        <div class="footer-links">
          <h4>快速导航</h4>
          <router-link to="/rooms">房型展示</router-link>
          <router-link to="/dining">餐饮服务</router-link>
          <router-link to="/events">活动中心</router-link>
          <router-link to="/booking">在线预订</router-link>
        </div>
        <div class="footer-links">
          <h4>联系我们</h4>
          <p>地址：郑州航空港区华夏大道88号</p>
          <p>电话：0371-8888 8888</p>
          <p>邮箱：info@hotelzz.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 郑州港区智选假日酒店 版权所有</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: #0f1f33;
  color: rgba(255, 255, 255, 0.7);
  padding: 60px 0 24px;
  font-size: 14px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 40px;
}
.footer-brand .logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}
.logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #2d5a87, #1a3a5c);
  color: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
}
.footer-desc {
  line-height: 1.8;
  max-width: 360px;
}
.footer-links h4 {
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 16px;
}
.footer-links a,
.footer-links p {
  display: block;
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.2s;
}
.footer-links a:hover {
  color: #fff;
}
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 20px;
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
