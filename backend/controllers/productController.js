const Product = require('../models/Product');

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/products?page=1&limit=10&category=<id>
// Paginated list with selective field population
// ─────────────────────────────────────────────────────────────────────────────
exports.getAllProducts = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;

    // Optional category filter
    const filter = {};
    if (req.query.category) filter.category = req.query.category;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .select('name price image stock category') // Selective projection
        .populate('category', 'name')              // Only populate category name
        .lean()                                    // Plain JS objects — faster
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ]);

    res.json({
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/products/search?query=keyword
// Full-text search using MongoDB text index
// ─────────────────────────────────────────────────────────────────────────────
exports.searchProducts = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: 'query param is required' });

    const results = await Product.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }  // Include relevance score
    )
      .sort({ score: { $meta: 'textScore' } })  // Rank by relevance
      .select('name price image category')
      .populate('category', 'name')
      .lean();

    res.json({ data: results, count: results.length });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/products/:id
// ─────────────────────────────────────────────────────────────────────────────
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name description')
      .lean();

    if (!product) return res.status(404).json({ error: 'Product not found' });

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/products
// Create product (optionally with image upload via Multer/Cloudinary)
// ─────────────────────────────────────────────────────────────────────────────
exports.createProduct = async (req, res) => {
  try {
    const productData = { ...req.body };

    // If multer attached a file, req.file.path is the Cloudinary secure URL
    if (req.file) {
      productData.image = req.file.path;
    }

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /api/products/:id
// ─────────────────────────────────────────────────────────────────────────────
exports.updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.image = req.file.path;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('category', 'name');

    if (!product) return res.status(404).json({ error: 'Product not found' });

    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/products/:id
// ─────────────────────────────────────────────────────────────────────────────
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};
