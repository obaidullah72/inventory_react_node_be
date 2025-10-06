import Vendor from '../models/Vendor.js';

export async function listVendors(req, res) {
  const { q } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  const vendors = await Vendor.find(filter);
  res.json({ vendors });
}

export async function createVendor(req, res) {
  const payload = {
    name: req.body.name,
    contactPerson: req.body.contactPerson,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    isActive: req.body.isActive !== undefined ? req.body.isActive : true,
  };
  const vendor = await Vendor.create(payload);
  res.status(201).json({ vendor });
}

export async function getVendor(req, res) {
  const vendor = await Vendor.findById(req.params.id);
  if (!vendor) return res.status(404).json({ error: 'Not found' });
  res.json({ vendor });
}

export async function updateVendor(req, res) {
  const payload = {
    name: req.body.name,
    contactPerson: req.body.contactPerson,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    isActive: req.body.isActive,
  };
  const vendor = await Vendor.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!vendor) return res.status(404).json({ error: 'Not found' });
  res.json({ vendor });
}

export async function deleteVendor(req, res) {
  await Vendor.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


