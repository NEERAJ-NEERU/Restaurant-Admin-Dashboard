import React from 'react';

export default function MenuCard({ item, onToggle }) {
  return (
    <div className="border p-4 rounded shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-600">{item.category} • ${item.price}</p>
        </div>
        <div>
          <button
            onClick={() => onToggle(item._id, item.isAvailable)}
            className={`px-3 py-1 rounded ${item.isAvailable ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
            {item.isAvailable ? 'Available' : 'Unavailable'}
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-700">{item.description}</p>
    </div>
  );
}
