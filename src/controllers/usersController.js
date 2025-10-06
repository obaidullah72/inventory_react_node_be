import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function listUsers(_req, res) {
  const users = await User.find().select('-passwordHash');
  res.json({ users });
}

export async function createUser(req, res) {
  const { name, email, password, role } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ error: 'Email already in use' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role });
  res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

export async function getUser(req, res) {
  const user = await User.findById(req.params.id).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ user });
}

export async function updateUser(req, res) {
  const { name, email, role, password } = req.body;
  const update = { name, email, role };
  if (password) update.passwordHash = await bcrypt.hash(password, 10);
  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ user });
}

export async function deleteUser(req, res) {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).send();
}


