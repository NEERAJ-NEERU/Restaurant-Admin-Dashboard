import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDebounce } from '../hooks/useDebounce';
import MenuCard from '../components/MenuCard';

export default function MenuManagement() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [loading, setLoading] = useState(false);

  const fetchMenu = async (q = '') => {
    setLoading(true);
    try {
      const url = q ? `/api/menu/search?q=${encodeURIComponent(q)}` : '/api/menu';
      const res = await axios.get(url);
      setMenu(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMenu(debouncedSearch); }, [debouncedSearch]);

  const toggleAvailability = async (id, currentStatus) => {
    const prev = [...menu];
    const updated = menu.map(i => i._id === id ? { ...i, isAvailable: !currentStatus } : i);
    setMenu(updated);

    try {
      await axios.patch(`/api/menu/${id}/availability`);
    } catch (err) {
      console.error(err);
      setMenu(prev); // rollback
      alert('Failed to update availability');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Menu Management</h2>
      <div className="mb-4 flex gap-3">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..." className="border p-2 rounded w-full" />
        <button onClick={() => fetchMenu('')} className="px-3 py-2 bg-gray-200 rounded">Clear</button>
      </div>

      {loading ? <div>Searching...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menu.map(item => (
            <MenuCard key={item._id} item={item} onToggle={toggleAvailability} />
          ))}
        </div>
      )}
    </div>
  );
}
