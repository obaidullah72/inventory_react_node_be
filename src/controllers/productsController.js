import Product from '../models/Product.js';

export async function listProducts(req, res) {
  const { q } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  const products = await Product.find(filter).populate('category');
  res.json({ products });
}

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id).populate('category');
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json({ product });
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('category');
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json({ product });
}

export async function deleteProduct(req, res) {
  await Product.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


