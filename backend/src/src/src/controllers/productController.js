const express = require('express');
const authMiddleware = require('../middlewares/auth');
const Product = require('../models/Product');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, user: req.userId });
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
