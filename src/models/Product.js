import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    barcode: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    unit: { type: String, default: 'pcs' },
    costPrice: { type: Number, default: 0 },
    salePrice: { type: Number, default: 0 },
    reorderLevel: { type: Number, default: 0 },
    stockOnHand: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);


