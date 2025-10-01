import Product from '../models/Product.js';
import axios from 'axios';

// Create a single product
const createProduct = async (req, res) => {
  let { title, description, price, category, image, stock } = req.body;

  try {
    if (!image) {
      // Reliable random image
      image = `https://picsum.photos/400/300?random=${Math.floor(Math.random() * 1000)}`;
    }

    const product = await Product.create({ title, description, price, category, image, stock });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products (with filtering support)
const getProducts = async (req, res) => {
  try {
    const queryFilters = {};

    if (req.query.category) queryFilters.category = req.query.category;

    if (req.query.minPrice || req.query.maxPrice) {
      queryFilters.price = {};
      if (req.query.minPrice) queryFilters.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) queryFilters.price.$lte = Number(req.query.maxPrice);
    }

    const products = await Product.find(queryFilters);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get single product by ID
const getProductById = async (req, res) => {
  const productId = req.params.id;

  try {
    const product = await Product.findById(productId).exec();
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update product
const updateProductById = async (req, res) => {
  const productId = req.params.id;
  const updateData = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(productId, updateData, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(updatedProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete a product
const deleteProductById = async (req, res) => {
  const { id: productId } = req.params;

  try {
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const bulkCreateProducts = async (req, res) => {
  try {
    const response = await axios.get('https://dummyjson.com/products?limit=10');
    const productsData = response.data.products;

    const productsToCreate = productsData.map(p => ({
      title: p.title,
      description: p.description,
      price: p.price,
      category: p.category,
      image: p.images?.[0] || `https://picsum.photos/400/300?random=${Math.floor(Math.random()*1000)}`,
      stock: p.stock || 10,
    }));

    const createdProducts = await Product.insertMany(productsToCreate);

    res.status(201).json({
      message: 'Products created in bulk',
      count: createdProducts.length,
      products: createdProducts
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export {
  createProduct,
  getProducts,
  getProductById,
  updateProductById,
  deleteProductById,
  bulkCreateProducts,
};