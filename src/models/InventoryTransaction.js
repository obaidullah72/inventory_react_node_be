import mongoose from 'mongoose';

const inventoryTransactionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['purchase', 'sale', 'adjustment'], required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    note: { type: String },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('InventoryTransaction', inventoryTransactionSchema);


