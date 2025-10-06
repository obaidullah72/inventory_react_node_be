import Category from '../models/Category.js';

export async function listCategories(_req, res) {
  const categories = await Category.find();
  res.json({ categories });
}

export async function createCategory(req, res) {
  const category = await Category.create(req.body);
  res.status(201).json({ category });
}

export async function getCategory(req, res) {
  const category = await Category.findById(req.params.id);
  if (!category) return res.status(404).json({ error: 'Not found' });
  res.json({ category });
}

export async function updateCategory(req, res) {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return res.status(404).json({ error: 'Not found' });
  res.json({ category });
}

export async function deleteCategory(req, res) {
  await Category.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


