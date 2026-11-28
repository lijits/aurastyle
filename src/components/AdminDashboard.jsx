import { useState } from 'react';
import { PRODUCTS } from '../data/products';

const ORDER_STATUSES = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminDashboard({ user, orders = [], setOrders, onLogout }) {
  const [activeTab, setActiveTab] = useState('orders');
  const [statusFilter, setStatusFilter] = useState('All');

  const handleStatusChange = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.orderId === orderId ? { ...ord, status: newStatus } : ord
      )
    );
  };

  // Summary metrics
  const totalRevenueCollected = orders.reduce(
    (sum, ord) => sum + (ord.payableToday || 0),
    0
  );
  const pendingDepositBalance = orders.reduce(
    (sum, ord) => sum + (ord.remainingBalance || 0),
    0
  );

  const filteredOrders =
    statusFilter === 'All'
      ? orders
      : orders.filter((ord) => (ord.status || 'Processing') === statusFilter);

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#f7f3f0' }}>
      {/* Header */}
      <header className="bg-white border-bottom shadow-sm sticky-top">
        <div className="container py-3 d-flex justify-content-between align-items-center">
          <div>
            <h5
              className="mb-0 fw-bold"
              style={{ color: '#4a1c24', letterSpacing: '2px' }}
            >
              AURASTYLE <span className="badge bg-dark ms-1">ADMIN</span>
            </h5>
            <small className="text-muted">
              Logged in as {user?.name || user?.username || 'Admin'}
            </small>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className="btn btn-sm"
              style={{
                backgroundColor: activeTab === 'orders' ? '#4a1c24' : '#f7f3f0',
                color: activeTab === 'orders' ? '#fff' : '#3b1d24',
              }}
            >
              Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className="btn btn-sm"
              style={{
                backgroundColor: activeTab === 'products' ? '#4a1c24' : '#f7f3f0',
                color: activeTab === 'products' ? '#fff' : '#3b1d24',
              }}
            >
              Catalog ({PRODUCTS.length})
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="btn btn-outline-secondary btn-sm ms-2"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container py-4 flex-grow-1">
        {/* KPI Summary Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-4">
            <div className="bg-white rounded-3 shadow-sm p-3 border-start border-4" style={{ borderColor: '#4a1c24' }}>
              <div className="small text-muted">Total Orders</div>
              <h4 className="fw-bold mb-0 mt-1" style={{ color: '#3b1d24' }}>
                {orders.length}
              </h4>
            </div>
          </div>
          <div className="col-12 col-sm-4">
            <div className="bg-white rounded-3 shadow-sm p-3 border-start border-4 border-success">
              <div className="small text-muted">Collected Today (Full + Deposits)</div>
              <h4 className="fw-bold text-success mb-0 mt-1">
                ₹{totalRevenueCollected.toLocaleString('en-IN')}
              </h4>
            </div>
          </div>
          <div className="col-12 col-sm-4">
            <div className="bg-white rounded-3 shadow-sm p-3 border-start border-4 border-warning">
              <div className="small text-muted">Pending Deposit Balances</div>
              <h4 className="fw-bold text-dark mb-0 mt-1">
                ₹{pendingDepositBalance.toLocaleString('en-IN')}
              </h4>
            </div>
          </div>
        </div>

        {/* Tab 1: Orders Management */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3 shadow-sm p-3 p-md-4">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
              <h5 className="fw-bold mb-0" style={{ color: '#3b1d24' }}>
                Customer Orders
              </h5>
              <div className="d-flex flex-wrap gap-1">
                {['All', ...ORDER_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className="btn btn-sm rounded-pill px-3"
                    style={{
                      backgroundColor: statusFilter === st ? '#4a1c24' : '#f7f3f0',
                      color: statusFilter === st ? '#fff' : '#3b1d24',
                      fontSize: '0.78rem',
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <p className="text-muted small text-center py-4 mb-0">
                No orders found for this filter.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle small mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order ID & Date</th>
                      <th>Customer & Delivery</th>
                      <th>Items</th>
                      <th>Payment Split</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((ord) => {
                      const currentStatus = ord.status || 'Processing';
                      return (
                        <tr key={ord.orderId}>
                          <td>
                            <div className="fw-bold" style={{ color: '#4a1c24' }}>
                              {ord.orderId}
                            </div>
                            <div className="text-muted">{ord.date}</div>
                          </td>
                          <td>
                            <div className="fw-semibold">{ord.customerName}</div>
                            <div className="text-muted" style={{ maxWidth: '220px' }}>
                              {ord.deliveryAddress}
                            </div>
                            <span className="badge bg-light text-dark border mt-1">
                              {ord.paymentMethod}
                            </span>
                          </td>
                          <td>
                            <ul className="list-unstyled mb-0">
                              {ord.items?.map((item, idx) => (
                                <li key={idx}>
                                  {item.title} ({item.selectedSize}) × {item.quantity || 1}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td>
                            <div className="text-success fw-semibold">
                              Paid: ₹{(ord.payableToday || 0).toLocaleString('en-IN')}
                            </div>
                            {ord.remainingBalance > 0 && (
                              <div className="text-danger">
                                Due: ₹{ord.remainingBalance.toLocaleString('en-IN')}
                              </div>
                            )}
                          </td>
                          <td>
                            <select
                              aria-label={`Status for ${ord.orderId}`}
                              className="form-select form-select-sm"
                              style={{ minWidth: '130px' }}
                              value={currentStatus}
                              onChange={(e) =>
                                handleStatusChange(ord.orderId, e.target.value)
                              }
                            >
                              {ORDER_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Product Catalog Overview */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3 shadow-sm p-3 p-md-4">
            <h5 className="fw-bold mb-3" style={{ color: '#3b1d24' }}>
              Active Storefront Catalog
            </h5>
            <div className="table-responsive">
              <table className="table align-middle small mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Occasion</th>
                    <th>Price</th>
                    <th>Deposit Option</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((prod) => (
                    <tr key={prod.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={prod.images?.studio}
                            alt={prod.title}
                            style={{
                              width: '40px',
                              height: '40px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                            }}
                          />
                          <span className="fw-semibold">{prod.title}</span>
                        </div>
                      </td>
                      <td>{prod.category}</td>
                      <td>{prod.occasion}</td>
                      <td className="fw-bold">
                        ₹{prod.price.toLocaleString('en-IN')}
                      </td>
                      <td>
                        {prod.allowPartPayment ? (
                          <span className="badge bg-success-subtle text-success border">
                            {prod.minDepositPercent}% Deposit Enabled
                          </span>
                        ) : (
                          <span className="text-muted">Full Payment Only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}