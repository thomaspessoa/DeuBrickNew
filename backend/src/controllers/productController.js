const express = require('express');
const authMiddleware = require('../middlewares/auth');
const Product = require('../models/Product');
const multer = require('multer');
const multerConfig = require('../config/multer');

const router = express.Router();
const upload = multer(multerConfig);

router.use(authMiddleware);

router.post('/', upload.array('images'), async (req, res) => {
  try {
    const { name, price, description, city } = req.body;
    const images = req.files.map((file) => file.filename);

    const product = await Product.create({
      name,
      price,
      description,
      city,
      images,
      user: req.userId,
    });

    return res.send({ product });
  } catch (err) {
    return res.status(400).send({ error: 'Error creating new product' });
  }
});

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('user');
    return res.send({ products });
  } catch (err) {
    return res.status(400).send({ error: 'Error loading products' });
  }
});

router.get('/:productId', async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId).populate('user');
    return res.send({ product });
  } catch (err) {
    return res.status(400).send({ error: 'Error loading product' });
  }
});

module.exports = (app) => app.use('/products', router);
