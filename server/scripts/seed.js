import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import MenuItem from '../models/MenuItem.js';
import Order from '../models/Order.js';

dotenv.config();

const seed = async () => {
  await connectDB();

  // Clear existing data
  await MenuItem.deleteMany({});
  await Order.deleteMany({});

  const menu = [
    { name: 'Margherita Pizza', category: 'Main Course', price: 10.5, ingredients: ['tomato', 'mozzarella', 'basil'], preparationTime: 15 },
    { name: 'Pepperoni Pizza', category: 'Main Course', price: 12, ingredients: ['pepperoni', 'mozzarella'], preparationTime: 18 },
    { name: 'Caesar Salad', category: 'Appetizer', price: 7.5, ingredients: ['lettuce', 'parmesan', 'croutons'], preparationTime: 8 },
    { name: 'Bruschetta', category: 'Appetizer', price: 6, ingredients: ['tomato', 'bread', 'garlic'], preparationTime: 7 },
    { name: 'Tiramisu', category: 'Dessert', price: 6.5, ingredients: ['mascarpone', 'coffee', 'cocoa'], preparationTime: 10 },
    { name: 'Chocolate Lava Cake', category: 'Dessert', price: 7, ingredients: ['chocolate', 'butter', 'sugar'], preparationTime: 12 },
    { name: 'Iced Tea', category: 'Beverage', price: 3, ingredients: ['tea', 'lemon'], preparationTime: 2 },
    { name: 'Lemonade', category: 'Beverage', price: 3.5, ingredients: ['lemon', 'sugar'], preparationTime: 2 },
    { name: 'Spaghetti Bolognese', category: 'Main Course', price: 11, ingredients: ['pasta', 'beef', 'tomato'], preparationTime: 20 },
    { name: 'Garlic Bread', category: 'Appetizer', price: 4, ingredients: ['bread', 'garlic', 'butter'], preparationTime: 6 },
    { name: 'Grilled Salmon', category: 'Main Course', price: 15, ingredients: ['salmon', 'lemon'], preparationTime: 18 },
    { name: 'Mango Smoothie', category: 'Beverage', price: 4.5, ingredients: ['mango', 'yogurt'], preparationTime: 3 },
    { name: 'Chicken Wings', category: 'Appetizer', price: 9, ingredients: ['chicken', 'bbq'], preparationTime: 14 },
    { name: 'Cheeseburger', category: 'Main Course', price: 10, ingredients: ['beef', 'cheese', 'bun'], preparationTime: 12 },
    { name: 'Panna Cotta', category: 'Dessert', price: 5.5, ingredients: ['cream', 'sugar'], preparationTime: 6 }
  ];

  const createdMenu = await MenuItem.insertMany(menu);

  // Create sample orders
  const orders = [];
  for (let i = 0; i < 10; i++) {
    const items = [];
    const count = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < count; j++) {
      const mi = createdMenu[Math.floor(Math.random() * createdMenu.length)];
      const qty = Math.floor(Math.random() * 3) + 1;
      items.push({ menuItem: mi._id, quantity: qty, price: mi.price });
    }
    const total = items.reduce((s, it) => s + it.quantity * it.price, 0);
    orders.push({ items, totalAmount: total, status: ['Pending', 'Preparing', 'Ready', 'Delivered'][Math.floor(Math.random() * 4)], customerName: `Customer ${i+1}`, tableNumber: (i % 10) + 1 });
  }

  await Order.insertMany(orders);

  console.log('Seed complete');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
