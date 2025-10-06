import Setting from '../models/Setting.js';

export async function listSettings(_req, res) {
  const settings = await Setting.find();
  res.json({ settings });
}

export async function upsertSetting(req, res) {
  const { key, value } = req.body;
  const setting = await Setting.findOneAndUpdate({ key }, { value }, { new: true, upsert: true });
  res.json({ setting });
}

export async function deleteSetting(req, res) {
  await Setting.findOneAndDelete({ key: req.params.key });
  res.status(204).send();
}


