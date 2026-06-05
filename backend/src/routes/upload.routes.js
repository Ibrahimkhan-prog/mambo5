const express = require('express');
const router = express.Router();
const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const { authenticate, requireAdmin } = require('../middleware/auth.middleware');
const { AppError } = require('../utils/errors');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: 'mambo5/menu',
    public_id: `item_${Date.now()}`,
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [
      { width: 800, height: 600, crop: 'fill', quality: 'auto:good', format: 'webp' },
    ],
  }),
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new AppError('Only images are allowed', 400));
    }
    cb(null, true);
  },
});

router.post('/image', authenticate, requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) throw new AppError('No file uploaded', 400);
  res.json({
    success: true,
    data: { url: req.file.path, public_id: req.file.filename },
  });
});

module.exports = router;
