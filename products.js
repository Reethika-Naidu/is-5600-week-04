const fs = require('fs').promises;
const path = require('path');

const productsFile = path.join(__dirname, 'data/full-products.json');

async function list(options = {}) {
  const { offset = 0, limit = 25, tag } = options;
  const data = await fs.readFile(productsFile);
  let products = JSON.parse(data);

  if (tag) {
    products = products.filter((p) =>
      p.tags && p.tags.some((t) => t.title.toLowerCase() === tag.toLowerCase())
    );
  }

  return products.slice(offset, offset + limit);
}

async function get(id) {
  const data = await fs.readFile(productsFile);
  const products = JSON.parse(data);
  return products.find((p) => p.id === id);
}

async function create(body) {
  console.log('fake create:', body);
  return body;
}

async function deleteProduct(id) {
  console.log('fake delete:', id);
  return id;
}

async function update(id, body) {
  console.log('fake update:', id, body);
  return { id, ...body };
}

module.exports = {
  list,
  get,
  create,
  delete: deleteProduct,
  update
};
