export const mockOutlets = [
  {
    id: 1,
    name: '悦味轩中餐厅',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    desc: '提供正宗中餐菜品，环境优雅，适合商务宴请与家庭聚餐'
  },
  {
    id: 2,
    name: '西雅图西餐厅',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    desc: '经典西式料理，精选进口食材，浪漫用餐氛围'
  },
  {
    id: 3,
    name: '甜心烘焙坊',
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80',
    desc: '每日新鲜烘焙，精致甜品与手工咖啡'
  }
]

export const mockDishes = [
  { id: 1, name: '港式烧鹅', outletId: 1, category: '中餐', price: 128, image: 'https://images.unsplash.com/photo-1541544537156-21c5299228d8?w=800&q=80', desc: '选用优质鹅肉，皮脆肉嫩，搭配秘制酱料' },
  { id: 2, name: '清蒸鲈鱼', outletId: 1, category: '中餐', price: 98, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80', desc: '鲜活鲈鱼，清蒸保留原味，淋上葱油' },
  { id: 3, name: '河南烩面', outletId: 1, category: '中餐', price: 38, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&q=80', desc: '正宗河南风味，汤鲜味美，面条筋道' },
  { id: 4, name: '黑椒牛柳', outletId: 2, category: '西餐', price: 168, image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?w=800&q=80', desc: '进口澳洲牛柳，佐以现磨黑胡椒汁' },
  { id: 5, name: '凯撒沙拉', outletId: 2, category: '西餐', price: 58, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80', desc: '新鲜罗马生菜，帕玛森芝士，自制凯撒酱' },
  { id: 6, name: '提拉米苏', outletId: 3, category: '甜品', price: 48, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80', desc: '意大利经典甜品，马斯卡彭芝士与咖啡的完美融合' },
  { id: 7, name: '草莓慕斯', outletId: 3, category: '甜品', price: 42, image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=800&q=80', desc: '新鲜草莓搭配丝滑慕斯，清新甜蜜' }
]

export const mockRooms = [
  { id: 1, name: '标准大床房', area: '28m²', bed: '1.8m 大床', capacity: 2, price: 399, originalPrice: 499, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80', tags: ['无早餐', '免费WiFi', '可取消'], facilities: ['空调', '独立卫浴', '液晶电视', '迷你吧', '保险箱'] },
  { id: 2, name: '豪华双床房', area: '32m²', bed: '1.2m 双床', capacity: 2, price: 459, originalPrice: 559, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', tags: ['双早', '免费WiFi', '可取消'], facilities: ['空调', '独立卫浴', '液晶电视', '迷你吧', '保险箱', '咖啡机'] },
  { id: 3, name: '商务套房', area: '45m²', bed: '2.0m 大床', capacity: 2, price: 699, originalPrice: 899, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', tags: ['双早', '行政酒廊', '延迟退房'], facilities: ['空调', '独立卫浴', '液晶电视', '迷你吧', '保险箱', '咖啡机', '独立客厅'] },
  { id: 4, name: '家庭连通房', area: '55m²', bed: '1.8m+1.2m', capacity: 4, price: 799, originalPrice: 999, image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80', tags: ['三早', '儿童设施', '可取消'], facilities: ['空调', '独立卫浴', '液晶电视', '迷你吧', '儿童用品', '游戏区'] }
]

export const mockEvents = [
  { id: 1, title: '暑期亲子嘉年华', image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59aa38?w=800&q=80', date: '2026-07-10 至 2026-08-20', location: '酒店花园及多功能厅', content: '丰富多彩的亲子活动，包括手工DIY、户外探险、亲子烘焙等，让您和孩子共度美好时光。', status: '进行中' },
  { id: 2, title: '中秋赏月晚宴', image: 'https://images.unsplash.com/photo-1514219037667-a27469f09b74?w=800&q=80', date: '2026-09-17', location: '酒店顶层露台餐厅', content: '中秋佳节，邀请您与家人在顶层露台共赏明月，品尝精美月饼与应季佳肴。', status: '即将开始' },
  { id: 3, title: '商务精英论坛', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', date: '2026-07-25', location: '酒店国际会议中心', content: '汇聚行业精英，探讨最新商业趋势与发展机遇，提供高端商务交流平台。', status: '报名中' }
]

export const mockUsers = [
  { id: 1, name: '张三', phone: '13800138001', email: 'zhangsan@example.com', role: '普通用户', registerDate: '2026-01-15' },
  { id: 2, name: '李四', phone: '13900139002', email: 'lisi@example.com', role: '会员', registerDate: '2026-02-20' },
  { id: 3, name: '王五', phone: '13700137003', email: 'wangwu@example.com', role: 'VIP', registerDate: '2026-03-10' },
  { id: 4, name: '赵六', phone: '13600136004', email: 'zhaoliu@example.com', role: '普通用户', registerDate: '2026-04-05' }
]

export const mockOrders = [
  { id: 1001, type: '房型预订', customer: '张三', item: '标准大床房', date: '2026-07-15', amount: 399, status: '已确认' },
  { id: 1002, type: '餐饮预订', customer: '李四', item: '中秋赏月晚宴 x2', date: '2026-09-17', amount: 1996, status: '待确认' },
  { id: 1003, type: '房型预订', customer: '王五', item: '商务套房', date: '2026-07-20', amount: 699, status: '已入住' }
]

export const mockNews = [
  { id: 1, title: '酒店荣获2026年度最佳服务奖', date: '2026-06-20', category: '荣誉' },
  { id: 2, title: '暑期特惠活动正式开启', date: '2026-07-01', category: '活动' },
  { id: 3, title: '新餐厅「悦味轩」盛大开业', date: '2026-06-15', category: '新闻' }
]

export const mockFoodOrders = [
  {
    id: 20001,
    orderNo: 'FO20260709001',
    outletId: 1,
    outletName: '悦味轩中餐厅',
    customerName: '张三',
    phone: '13800138001',
    tableNo: 'A5',
    items: [
      { dishId: 1, name: '港式烧鹅', price: 128, qty: 1 },
      { dishId: 3, name: '河南烩面', price: 38, qty: 2 }
    ],
    totalPrice: 204,
    status: '待接单',
    remark: '少辣',
    createTime: '2026-07-09 12:05'
  },
  {
    id: 20002,
    orderNo: 'FO20260709002',
    outletId: 2,
    outletName: '西雅图西餐厅',
    customerName: '李四',
    phone: '13900139002',
    tableNo: 'B3',
    items: [
      { dishId: 4, name: '黑椒牛柳', price: 168, qty: 1 },
      { dishId: 5, name: '凯撒沙拉', price: 58, qty: 1 }
    ],
    totalPrice: 226,
    status: '制作中',
    remark: '',
    createTime: '2026-07-09 12:10'
  }
]