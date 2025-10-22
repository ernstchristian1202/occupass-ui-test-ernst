import { NavLink, Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white/80 border-b border-gray-200 backdrop-blur">
        <div className="container m-auto">
          <nav className="flex items-center gap-3 h-14">
            <a href="/" className="font-bold text-gray-900">Occupass UI Test</a>
            <NavLink
              to="/customers"
              className={({isActive}) =>
              `px-3 py-1.5 rounded-xl ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              Customers
            </NavLink>
            <NavLink
              to="/orders"
              className={({isActive}) =>
              `px-3 py-1.5 rounded-xl ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              Orders
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container py-6 m-auto">
        <Outlet />
      </main>
    </div>
  );
}
