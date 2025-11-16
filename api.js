const path = require('path');
const Products = require('./products');
const autoCatch = require('./lib/auto-catch');

function handleRoot(req, res) {
  res.sendFile(path.join(__dirname, 'index.html'));
}

async function listProducts(req, res) {
  const { limit = 25, offset = 0, tag } = req.query;
  const products = await Products.list({ limit, offset, tag });
  res.json(products);
}

async function getProduct(req, res, next) {
  const product = await Products.get(req.params.id);
  if (!product) return next();
  res.json(product);
}

async function createProduct(req, res) {
  res.json(req.body);
}

async function deleteProduct(req, res) {
  res.status(202).json({ message: 'Deleted', id: req.params.id });
}

async function updateProduct(req, res) {
  res.json({ id: req.params.id, ...req.body });
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  deleteProduct,
  updateProduct
});
