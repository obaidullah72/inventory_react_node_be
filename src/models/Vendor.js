import mongoose from 'mongoose';

const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    contactPerson: { type: String },
    email: { type: String },
    phone: { type: String },
    address: { type: String },
    isActive: { type: Boolean, default: true },
    balance: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Vendor', vendorSchema);


