import Product from '../models/Product.js';
import InventoryTransaction from '../models/InventoryTransaction.js';
import Invoice from '../models/Invoice.js';

export async function dashboardMetrics(_req, res) {
  const [productsCount, stockSumAgg, salesAgg, purchaseAgg, receivables, payables] = await Promise.all([
    Product.countDocuments(),
    Product.aggregate([{ $group: { _id: null, stock: { $sum: '$stockOnHand' } } }]),
    InventoryTransaction.aggregate([{ $match: { type: 'sale' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    InventoryTransaction.aggregate([{ $match: { type: 'purchase' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Invoice.aggregate([{ $match: { type: 'sales' } }, { $group: { _id: null, balance: { $sum: '$balance' } } }]),
    Invoice.aggregate([{ $match: { type: 'purchase' } }, { $group: { _id: null, balance: { $sum: '$balance' } } }]),
  ]);

  res.json({
    productsCount,
    totalStockOnHand: stockSumAgg[0]?.stock || 0,
    totalSales: salesAgg[0]?.total || 0,
    totalPurchases: purchaseAgg[0]?.total || 0,
    totalReceivables: receivables[0]?.balance || 0,
    totalPayables: payables[0]?.balance || 0,
  });
}

export async function salesReport(req, res) {
  const { from, to } = req.query;
  const match = { type: 'sale' };
  if (from || to) match.date = {};
  if (from) match.date.$gte = new Date(from);
  if (to) match.date.$lte = new Date(to);
  const data = await InventoryTransaction.aggregate([
    { $match: match },
    { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }, total: { $sum: '$total' }, qty: { $sum: '$quantity' } } },
    { $sort: { _id: 1 } },
  ]);
  res.json({ data });
}


