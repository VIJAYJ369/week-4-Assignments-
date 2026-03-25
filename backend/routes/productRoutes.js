const express = require('express');
const router  = express.Router();
const upload  = require('../middleware/upload');
const {
  getAllProducts,
  searchProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// Search must come before /:id to avoid route conflict
router.get('/search', searchProducts);

router.get('/',    getAllProducts);
router.get('/:id', getProductById);

// upload.single('image') — field name must match frontend FormData key
router.post('/',    upload.single('image'), createProduct);
router.put('/:id',  upload.single('image'), updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
