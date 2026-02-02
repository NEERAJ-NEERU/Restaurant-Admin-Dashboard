import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  items: [orderItemSchema],
  totalAmount: { type: Number },
  status: { type: String, enum: ['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'], default: 'Pending' },
  customerName: { type: String },
  tableNumber: { type: Number }
}, { timestamps: true });

// Auto-generate order number before save if missing
orderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    this.orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
  }
  next();
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
