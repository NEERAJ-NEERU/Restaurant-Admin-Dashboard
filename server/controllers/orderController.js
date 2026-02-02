import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import mongoose from 'mongoose';

export const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const orders = await Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });
    const order = await Order.findById(id).populate('items.menuItem');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch order' });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { items = [], customerName, tableNumber } = req.body;
    if (!items.length) return res.status(400).json({ message: 'Order must contain items' });

    // Resolve item prices and compute total
    let total = 0;
    const populatedItems = await Promise.all(items.map(async it => {
      const menu = await MenuItem.findById(it.menuItem);
      if (!menu) throw new Error('Menu item not found');
      const price = menu.price;
      total += price * it.quantity;
      return { menuItem: menu._id, quantity: it.quantity, price };
    }));

    const order = new Order({ items: populatedItems, totalAmount: total, customerName, tableNumber });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create order' });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update order status' });
  }
};

export const getTopSellers = async (req, res) => {
  try {
    const top = await Order.aggregate([
      { $unwind: '$items' },
      { $group: { _id: '$items.menuItem', totalQty: { $sum: '$items.quantity' } } },
      { $lookup: { from: 'menuitems', localField: '_id', foreignField: '_id', as: 'details' } },
      { $unwind: '$details' },
      { $sort: { totalQty: -1 } },
      { $limit: 5 },
      { $project: { _id: 0, menuItemId: '$_id', totalQty: 1, details: 1 } }
    ]);
    res.json(top);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Aggregation failed' });
  }
};
