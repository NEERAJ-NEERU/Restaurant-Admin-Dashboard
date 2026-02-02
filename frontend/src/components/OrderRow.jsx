import React from 'react';

export default function OrderRow({ order }) {
  return (
    <div className="border p-3 rounded mb-2 flex justify-between items-center">
      <div>
        <div className="font-medium">{order.orderNumber || order._id}</div>
        <div className="text-sm text-gray-600">{order.customerName || 'Guest'} • Table {order.tableNumber || '-'}</div>
      </div>
      <div>
        <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 text-sm">{order.status}</span>
      </div>
    </div>
  );
}
