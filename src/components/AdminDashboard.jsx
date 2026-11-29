import { useState } from 'react';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';

const ORDER_STATUSES = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

const EMPTY_FORM = {
  title: '',
  category: 'Ethnic & Bridal',
  occasion: 'Wedding',
  price: '',
  sizes: 'S, M, L, XL',
  imageUrl: '',
  allowPartPayment: false,
  minDepositPercent: 30,
};

export default function AdminDashboard({
  user,
  orders = [],
  setOrders,
  products: externalProducts,
  setProducts: externalSetProducts,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('orders');
  const [statusFilter, setStatusFilter] = useState('All');

  // Use parent state if passed, otherwise local state seeded from ../data/products
  const [localProducts, setLocalProducts] = useState(INITIAL_PRODUCTS);
  const products = externalProducts ?? localProducts;
  const setProducts = externalSetProducts ?? setLocalProducts;

  // Product Add / Edit form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.orderId === orderId ? { ...ord, status: newStatus } : ord
      )
    );
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditForm = (prod) => {
    setEditingId(prod.id ?? prod._id);
    setFormData({
      title: prod.title || '',
      category: prod.category || 'Ethnic & Bridal',
      occasion: prod.occasion || 'Wedding',
      price: prod.price ?? '',
      sizes: Array.isArray(prod.sizes) ? prod.sizes.join(', ') : prod.sizes || 'Standard',
      imageUrl: prod.images?.studio || '',
      allowPartPayment: Boolean(prod.allowPartPayment),
      minDepositPercent: prod.minDepositPercent || 30,
    });
    setShowForm(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || Number(formData.price) <= 0) return;

    const formattedProduct = {
      id: editingId ?? `prod-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category,
      occasion: formData.occasion,
      price: Number(formData.price),
      sizes: formData.sizes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: {
        studio: formData.imageUrl.trim(),
        realView: formData.imageUrl.trim(),
        fabricZoom: formData.imageUrl.trim(),
      },
      allowPartPayment: formData.allowPartPayment,
      minDepositPercent: Number(formData.minDepositPercent) || 30,
      nearHubs: ['tvm'],
    };

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((p) => ((p.id ?? p._id) === editingId ? { ...p, ...formattedProduct } : p))
      );
    } else {
      setProducts((prev) => [formattedProduct, ...prev]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => (p.id ?? p._id) !== productId));
  };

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
              Catalog ({products.length})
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
            <div
              className="bg-white rounded-3 shadow-sm p-3 border-start border-4"
              style={{ borderColor: '#4a1c24' }}
            >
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

        {/* Tab 2: Product Catalog Management (Add / Edit / Delete) */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3 shadow-sm p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0" style={{ color: '#3b1d24' }}>
                Product Catalog Management
              </h5>
              <button
                type="button"
                onClick={openAddForm}
                className="btn btn-sm text-white fw-semibold px-3"
                style={{ backgroundColor: '#4a1c24' }}
              >
                + Add Product
              </button>
            </div>

            {showForm && (
              <form
                onSubmit={handleSaveProduct}
                className="border rounded-3 p-3 mb-4"
                style={{ backgroundColor: '#f7f3f0' }}
              >
                <h6 className="fw-bold mb-3" style={{ color: '#3b1d24' }}>
                  {editingId !== null ? 'Edit Product' : 'Add New Product'}
                </h6>

                <div className="row g-3 small">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Product Title</label>
                    <input
                      type="text"
                      required
                      className="form-control form-control-sm"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="e.g., Bridal Kanjeevaram Silk Saree"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Category</label>
                    <select
                      className="form-select form-select-sm"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                    >
                      <option value="Ethnic & Bridal">Ethnic & Bridal</option>
                      <option value="Home & Kitchen">Home & Kitchen</option>
                      <option value="Appliances & Lifestyle">Appliances & Lifestyle</option>
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Occasion</label>
                    <select
                      className="form-select form-select-sm"
                      value={formData.occasion}
                      onChange={(e) =>
                        setFormData({ ...formData, occasion: e.target.value })
                      }
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Festival">Festival</option>
                      <option value="Daily">Daily</option>
                      <option value="Party">Party</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Price (₹)</label>
                    <input
                      type="number"
                      min="1"
                      required
                      className="form-control form-control-sm"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Sizes (comma-separated)</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={formData.sizes}
                      onChange={(e) =>
                        setFormData({ ...formData, sizes: e.target.value })
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Image URL</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={formData.imageUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, imageUrl: e.target.value })
                      }
                      placeholder="https://..."
                    />
                  </div>

                  <div className="col-12 d-flex align-items-center gap-3">
                    <div className="form-check">
                      <input
                        id="allowDepositCheck"
                        type="checkbox"
                        className="form-check-input"
                        checked={formData.allowPartPayment}
                        onChange={(e) =>
                          setFormData({ ...formData, allowPartPayment: e.target.checked })
                        }
                      />
                      <label htmlFor="allowDepositCheck" className="form-check-label">
                        Enable Advance Deposit
                      </label>
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2 mt-3">
                  <button
                    type="submit"
                    className="btn btn-sm text-white fw-semibold px-3"
                    style={{ backgroundColor: '#4a1c24' }}
                  >
                    {editingId !== null ? 'Update Product' : 'Save Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="table-responsive">
              <table className="table align-middle small mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Occasion</th>
                    <th>Price</th>
                    <th>Deposit Option</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => {
                    const prodKey = prod.id ?? prod._id;
                    return (
                      <tr key={prodKey}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {prod.images?.studio && (
                              <img
                                src={prod.images.studio}
                                alt={prod.title}
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  objectFit: 'cover',
                                  borderRadius: '6px',
                                }}
                              />
                            )}
                            <span className="fw-semibold">{prod.title}</span>
                          </div>
                        </td>
                        <td>{prod.category}</td>
                        <td>{prod.occasion}</td>
                        <td className="fw-bold">
                          ₹{Number(prod.price || 0).toLocaleString('en-IN')}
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
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              type="button"
                              onClick={() => openEditForm(prod)}
                              className="btn btn-outline-primary btn-sm py-0 px-2"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(prodKey)}
                              className="btn btn-outline-danger btn-sm py-0 px-2"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}