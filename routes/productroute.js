const express = require('express');
const Product = require('../models/product.js');
const router = express();
const {getProducts, getProduct, createProducts, updateProduct, deleteProduct} = require('../controllers/productcontrollers.js');

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', createProducts);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;