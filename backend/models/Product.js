const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    image: {
      type: String, // Stores Cloudinary URL
      default: null,
    },
    stock: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Text search index for name and description
productSchema.index({ name: 'text', description: 'text' });

// Index for common query fields
productSchema.index({ price: 1 });
productSchema.index({ category: 1 });

module.exports = mongoose.model('Product', productSchema);
