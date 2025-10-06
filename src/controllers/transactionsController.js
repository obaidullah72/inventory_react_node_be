import InventoryTransaction from '../models/InventoryTransaction.js';
import Product from '../models/Product.js';

export async function listTransactions(req, res) {
  const { type } = req.query;
  const filter = {};
  if (type) filter.type = type;
  const txns = await InventoryTransaction.find(filter)
    .populate('product')
    .populate('vendor')
    .populate('customer')
    .sort({ date: -1 });
  res.json({ transactions: txns });
}

async function adjustStock(productId, deltaQuantity) {
  const product = await Product.findById(productId);
  if (!product) throw Object.assign(new Error('Product not found'), { status: 404 });
  product.stockOnHand = (product.stockOnHand || 0) + deltaQuantity;
  if (product.stockOnHand < 0) throw Object.assign(new Error('Insufficient stock'), { status: 400 });
  await product.save();
}

export async function createPurchase(req, res, next) {
  try {
    const { product, vendor, quantity, unitPrice, note, date } = req.body;
    const total = (unitPrice || 0) * quantity;
    const txn = await InventoryTransaction.create({ type: 'purchase', product, vendor, quantity, unitPrice, total, note, date });
    await adjustStock(product, quantity);
    res.status(201).json({ transaction: txn });
  } catch (err) {
    next(err);
  }
}

export async function createSale(req, res, next) {
  try {
    const { product, customer, quantity, unitPrice, note, date } = req.body;
    const total = (unitPrice || 0) * quantity;
    const txn = await InventoryTransaction.create({ type: 'sale', product, customer, quantity, unitPrice, total, note, date });
    await adjustStock(product, -quantity);
    res.status(201).json({ transaction: txn });
  } catch (err) {
    next(err);
  }
}

export async function createAdjustment(req, res, next) {
  try {
    const { product, quantity, note, date } = req.body;
    const txn = await InventoryTransaction.create({ type: 'adjustment', product, quantity, unitPrice: 0, total: 0, note, date });
    await adjustStock(product, quantity);
    res.status(201).json({ transaction: txn });
  } catch (err) {
    next(err);
  }
}

export async function updateTransaction(req, res, next) {
  try {
    const { id } = req.params;
    const allowed = ['quantity', 'unitPrice', 'note', 'reference', 'date', 'vendor', 'customer', 'product'];
    const payload = {};
    for (const key of allowed) if (req.body[key] !== undefined) payload[key] = req.body[key];
    if (payload.quantity !== undefined && payload.unitPrice !== undefined) payload.total = payload.quantity * payload.unitPrice;
    const txn = await InventoryTransaction.findByIdAndUpdate(id, payload, { new: true })
      .populate('product').populate('vendor').populate('customer');
    if (!txn) return res.status(404).json({ error: 'Not found' });
    res.json({ transaction: txn });
  } catch (err) {
    next(err);
  }
}

export async function deleteTransaction(req, res, next) {
  try {
    const { id } = req.params;
    await InventoryTransaction.findByIdAndDelete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}


