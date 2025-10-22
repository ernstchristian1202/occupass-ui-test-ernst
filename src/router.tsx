import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import {
  CustomerDetailPage,
  CustomersPage,
  OrderDetailPage,
  OrdersPage,
} from './pages';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <CustomersPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'customers/:id', element: <CustomerDetailPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'orders/:id', element: <OrderDetailPage /> },
    ],
  },
]);
