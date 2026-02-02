import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import MenuManagement from './pages/MenuManagement';
import Orders from './pages/Orders';

function App() {
  return (
    <BrowserRouter>
      <div className="p-4 bg-gray-50 min-h-screen">
        <header className="mb-6 flex gap-4">
          <Link to="/" className="font-bold">Home</Link>
          <Link to="/menu" className="text-blue-600">Menu</Link>
          <Link to="/orders" className="text-blue-600">Orders</Link>
        </header>

        <Routes>
          <Route path="/" element={<div className="p-6">Welcome to Restaurant Admin Dashboard</div>} />
          <Route path="/menu" element={<MenuManagement />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
