import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  description: { type: String },
  category: {
    type: String,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'],
    required: true
  },
  price: { type: Number, required: true },
  ingredients: [{ type: String }],
  isAvailable: { type: Boolean, default: true },
  preparationTime: { type: Number },
  imageUrl: { type: String }
}, { timestamps: true });

// Text index for searching name and ingredients
menuItemSchema.index({ name: 'text', ingredients: 'text' });

const MenuItem = mongoose.model('MenuItem', menuItemSchema);
export default MenuItem;
