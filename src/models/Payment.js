import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    invoice: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true },
    amount: { type: Number, required: true },
    method: { type: String, default: 'cash' },
    date: { type: Date, default: Date.now },
    note: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);


