const express = require('express')
const multer = require('multer')
const path = require('path')
const cors = require('cors')
const fs = require('fs')

const app = express()
const PORT = 3001

// CORS
app.use(cors())

// 确保 uploads 目录存在
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// 静态文件服务
app.use('/uploads', express.static(uploadsDir))

// Multer 配置 - 磁盘存储
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const name = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, name + ext)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /\.(jpg|jpeg|png|gif|webp|svg)$/i
    if (allowedTypes.test(path.extname(file.originalname))) {
      cb(null, true)
    } else {
      cb(new Error('只允许上传图片文件 (jpg, jpeg, png, gif, webp, svg)'))
    }
  }
})

// 上传接口
app.post('/api/upload', (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: '文件上传失败: ' + err.message })
      }
      return res.status(400).json({ error: err.message })
    }
    if (!req.file) {
      return res.status(400).json({ error: '未选择文件' })
    }
    res.json({
      url: '/uploads/' + req.file.filename
    })
  })
})

// 删除图片接口（当删除营业点/菜品时可选清理无用图片）
app.delete('/api/upload', (req, res) => {
  const filePath = path.join(uploadsDir, req.query.filename || '')
  fs.unlink(filePath, () => {
    res.json({ success: true })
  })
})

app.listen(PORT, () => {
  console.log('✅ 文件上传服务运行中: http://localhost:' + PORT)
})