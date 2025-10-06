import Invoice from '../models/Invoice.js';
import Customer from '../models/Customer.js';
import Vendor from '../models/Vendor.js';

export async function listInvoices(req, res) {
  const { type } = req.query;
  const filter = {};
  if (type) filter.type = type;
  const invoices = await Invoice.find(filter).populate('customer vendor items.product');
  res.json({ invoices });
}

export async function createInvoice(req, res) {
  const invoice = await Invoice.create(req.body);
  // Update balances
  if (invoice.type === 'sales' && invoice.customer) {
    await Customer.findByIdAndUpdate(invoice.customer, { $inc: { balance: invoice.total } });
  }
  if (invoice.type === 'purchase' && invoice.vendor) {
    await Vendor.findByIdAndUpdate(invoice.vendor, { $inc: { balance: invoice.total } });
  }
  res.status(201).json({ invoice });
}

export async function getInvoice(req, res) {
  const invoice = await Invoice.findById(req.params.id).populate('customer vendor items.product');
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json({ invoice });
}

export async function updateInvoice(req, res) {
  const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('customer vendor items.product');
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json({ invoice });
}

export async function deleteInvoice(req, res) {
  await Invoice.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


