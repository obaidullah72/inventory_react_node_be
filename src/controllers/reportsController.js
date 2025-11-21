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

export async function graphStats(req, res) {
  try {
    const { from, to } = req.query;
    
    // Build match filter for date range
    const matchFilter = {};
    if (from || to) {
      matchFilter.date = {};
      if (from) matchFilter.date.$gte = new Date(from);
      if (to) matchFilter.date.$lte = new Date(to);
    }

    // Aggregate sales by month
    const salesData = await Invoice.aggregate([
      { $match: { ...matchFilter, type: 'sales' } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
          total: { $sum: '$total' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Aggregate purchases by month
    const purchasesData = await Invoice.aggregate([
      { $match: { ...matchFilter, type: 'purchase' } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
          total: { $sum: '$total' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Convert to maps for easier lookup
    const salesMap = new Map(salesData.map(item => [item._id, item.total]));
    const purchasesMap = new Map(purchasesData.map(item => [item._id, item.total]));

    // Get all unique months
    const allMonths = new Set([...salesMap.keys(), ...purchasesMap.keys()]);
    const sortedMonths = Array.from(allMonths).sort();

    // Build the result array
    const stats = sortedMonths.map(month => {
      const sales = salesMap.get(month) || 0;
      const purchases = purchasesMap.get(month) || 0;
      const profitLoss = sales - purchases;
      
      return {
        month,
        sales,
        purchases,
        profit: profitLoss > 0 ? profitLoss : 0,
        loss: profitLoss < 0 ? Math.abs(profitLoss) : 0,
        profitLoss, // Net amount (can be positive or negative)
      };
    });

    res.json({ data: stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


