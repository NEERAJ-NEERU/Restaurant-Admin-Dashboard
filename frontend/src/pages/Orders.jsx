import React, { useEffect, useState } from 'react';
import axios from 'axios';
import OrderRow from '../components/OrderRow';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');

  const fetchOrders = async () => {
    try {
      const url = `/api/orders?page=${page}&limit=10${status ? `&status=${status}` : ''}`;
      const res = await axios.get(url);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchOrders(); }, [page, status]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Orders</h2>

      <div className="mb-4 flex gap-3">
        <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded">
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
          <option value="Ready">Ready</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button onClick={() => setPage(1)} className="px-3 py-2 bg-gray-200 rounded">Refresh</button>
      </div>

      <div>
        {orders.map(o => <OrderRow key={o._id} order={o} />)}
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-2 bg-gray-100 rounded">Prev</button>
        <div className="px-3 py-2">Page {page}</div>
        <button onClick={() => setPage(p => p + 1)} className="px-3 py-2 bg-gray-100 rounded">Next</button>
      </div>
    </div>
  );
}
