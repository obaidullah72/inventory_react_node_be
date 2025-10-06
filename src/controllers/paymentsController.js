import Payment from '../models/Payment.js';
import Invoice from '../models/Invoice.js';
import Customer from '../models/Customer.js';
import Vendor from '../models/Vendor.js';

export async function listPayments(req, res) {
  const payments = await Payment.find().populate('invoice');
  res.json({ payments });
}

export async function createPayment(req, res, next) {
  try {
    const { invoice: invoiceId, amount, method, date, note } = req.body;
    const invoice = await Invoice.findById(invoiceId);
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
    const payment = await Payment.create({ invoice: invoiceId, amount, method, date, note });
    invoice.balance = Math.max(0, (invoice.balance || 0) - amount);
    invoice.status = invoice.balance === 0 ? 'paid' : 'partial';
    await invoice.save();

    if (invoice.type === 'sales' && invoice.customer) {
      await Customer.findByIdAndUpdate(invoice.customer, { $inc: { balance: -amount } });
    }
    if (invoice.type === 'purchase' && invoice.vendor) {
      await Vendor.findByIdAndUpdate(invoice.vendor, { $inc: { balance: -amount } });
    }

    res.status(201).json({ payment });
  } catch (err) {
    next(err);
  }
}

export async function deletePayment(req, res) {
  await Payment.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


