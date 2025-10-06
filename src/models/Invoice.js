import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
    type: { type: String, enum: ['sales', 'purchase'], required: true },
    date: { type: Date, default: Date.now },
    dueDate: { type: Date },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
        total: { type: Number, required: true },
      },
    ],
    subTotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    balance: { type: Number, required: true },
    status: { type: String, enum: ['draft', 'issued', 'paid', 'partial'], default: 'issued' },
  },
  { timestamps: true }
);

export default mongoose.model('Invoice', invoiceSchema);


