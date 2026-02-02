import MenuItem from '../models/MenuItem.js';
import mongoose from 'mongoose';

export const getMenuItems = async (req, res) => {
  try {
    const { category, isAvailable, minPrice, maxPrice } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const items = await MenuItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch menu items' });
  }
};

export const searchMenuItems = async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.json([]);

    // Prefer text search if index exists
    const items = await MenuItem.find({ $or: [ { $text: { $search: q } }, { name: { $regex: q, $options: 'i' } }, { ingredients: { $regex: q, $options: 'i' } } ] });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Search failed' });
  }
};

export const getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });
    const item = await MenuItem.findById(id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch item' });
  }
};

export const createMenuItem = async (req, res) => {
  try {
    const { name, category, price } = req.body;
    if (!name || !category || price === undefined) return res.status(400).json({ message: 'name, category and price are required' });

    const item = new MenuItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create menu item' });
  }
};

export const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await MenuItem.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Menu item not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update menu item' });
  }
};

export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await MenuItem.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Menu item not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete menu item' });
  }
};

export const toggleAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await MenuItem.findById(id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    item.isAvailable = !item.isAvailable;
    await item.save();
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to toggle availability' });
  }
};
