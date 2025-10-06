import Customer from '../models/Customer.js';

export async function listCustomers(req, res) {
  const { q } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  const customers = await Customer.find(filter);
  res.json({ customers });
}

export async function createCustomer(req, res) {
  const payload = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    city: req.body.city,
    state: req.body.state,
    zipCode: req.body.zipCode,
    customerType: req.body.customerType,
    isActive: req.body.isActive !== undefined ? req.body.isActive : true,
  };
  const customer = await Customer.create(payload);
  res.status(201).json({ customer });
}

export async function getCustomer(req, res) {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ error: 'Not found' });
  res.json({ customer });
}

export async function updateCustomer(req, res) {
  const payload = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    city: req.body.city,
    state: req.body.state,
    zipCode: req.body.zipCode,
    customerType: req.body.customerType,
    isActive: req.body.isActive,
  };
  const customer = await Customer.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!customer) return res.status(404).json({ error: 'Not found' });
  res.json({ customer });
}

export async function deleteCustomer(req, res) {
  await Customer.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


