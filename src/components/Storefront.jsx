import { useState } from 'react';
import aurImg from '../assets/aur.jpg';
import { PRODUCTS, HUB_LOCATIONS } from '../data/products';

const CATEGORIES = ['All', 'Ethnic & Bridal', 'Home & Kitchen', 'Appliances & Lifestyle'];
const OCCASIONS = ['All', 'Wedding', 'Festival', 'Daily', 'Party'];

export default function Storefront({ user, cart, setCart, orders = [], setOrders, onLogout }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [selectedHub, setSelectedHub] = useState('tvm');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [activeImageView, setActiveImageView] = useState('studio');
  const [selectedSize, setSelectedSize] = useState('');
  const [paymentMode, setPaymentMode] = useState('full');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState(user?.name || user?.username || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / Card');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [showOrdersModal, setShowOrdersModal] = useState(false);

  // Create a unique key for each item + size + payment combination
  const getCartKey = (item) =>
    `${item.id}_${item.selectedSize || 'Standard'}_${item.paymentMode || 'full'}`;

  // Helper: calculates how much is payable today for 1 unit of an item
  const getUnitPayable = (item) => {
    if (item.paymentMode === 'deposit' && item.allowPartPayment) {
      return Math.round((item.price * (item.minDepositPercent || 30)) / 100);
    }
    return item.price;
  };

  const handleAddToCart = (item) => {
    const normalizedItem = {
      ...item,
      selectedSize: item.selectedSize || item.sizes?.[0] || 'Standard',
      paymentMode: item.paymentMode || 'full',
    };
    const newKey = getCartKey(normalizedItem);

    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => getCartKey(i) === newKey);
      if (existingIndex > -1) {
        return prev.map((cartItem, idx) =>
          idx === existingIndex
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        );
      }
      return [...prev, { ...normalizedItem, cartKey: newKey, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          getCartKey(item) === cartKey
            ? { ...item, quantity: (item.quantity || 1) + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCart((prev) => prev.filter((item) => getCartKey(item) !== cartKey));
  };

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  // Full order value vs. Amount payable today (accounting for 30% deposits)
  const fullOrderValue = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const payableToday = cart.reduce(
    (sum, item) => sum + getUnitPayable(item) * (item.quantity || 1),
    0
  );
  const remainingBalance = fullOrderValue - payableToday;
  const currentHub = HUB_LOCATIONS.find((h) => h.id === selectedHub);

  const filteredItems = PRODUCTS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesOccasion =
      selectedOccasion === 'All' || item.occasion === selectedOccasion;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesOccasion && matchesSearch;
  });

  const openQuickView = (item) => {
    setActiveProduct(item);
    setActiveImageView('studio');
    setSelectedSize(item.sizes?.[0] || 'Standard');
    setPaymentMode('full');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !deliveryAddress.trim()) return;

    const newOrder = {
      orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      deliveryAddress: `${deliveryAddress.trim()} (${currentHub?.label})`,
      eta: currentHub?.eta || 'Standard Delivery',
      paymentMethod,
      items: cart,
      fullOrderValue,
      payableToday,
      remainingBalance,
    };

    if (setOrders) {
      setOrders((prev) => [newOrder, ...prev]);
    }
    setConfirmedOrder(newOrder);
    setCart([]);
    setIsCheckingOut(false);
    setShowCart(false);
  };

  const closeCartDrawer = () => {
    setShowCart(false);
    setIsCheckingOut(false);
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#f7f3f0' }}>
      {/* Top Announcement Bar */}
      <div
        className="text-center py-2 px-2 small text-uppercase"
        style={{
          backgroundColor: '#3b1d24',
          color: '#f5ebe6',
          letterSpacing: '0.8px',
          fontSize: '0.7rem',
        }}
      >
        Free Shipping Above ₹5,000 • COD Available • Easy Returns
      </div>

      {/* Main Navigation Header */}
      <header
        className="border-bottom sticky-top shadow-sm"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="container py-2 py-md-3">
          {/* Top Row: Brand + Actions */}
          <div className="d-flex justify-content-between align-items-center gap-2">
            <div>
              <h5
                className="mb-0 fw-bold fs-5 fs-md-4"
                style={{ color: '#4a1c24', letterSpacing: '2px' }}
              >
                AURASTYLE
              </h5>
              <small className="text-muted d-block text-truncate" style={{ maxWidth: '170px' }}>
                Welcome, {user?.name || user?.username}
              </small>
            </div>

            {/* Desktop Nav */}
            <nav className="d-none d-lg-flex gap-3 small fw-medium">
              {CATEGORIES.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCategory(tab)}
                  className="btn btn-link p-0 text-decoration-none"
                  style={{
                    color: selectedCategory === tab ? '#8c3b4a' : '#333333',
                    fontWeight: selectedCategory === tab ? '700' : '400',
                  }}
                >
                  {tab}
                </button>
              ))}
            </nav>

            <div className="d-flex align-items-center gap-2">
              <select
                aria-label="Select delivery hub"
                className="form-select form-select-sm d-none d-sm-block"
                style={{ maxWidth: '175px', borderColor: '#d8b4ad' }}
                value={selectedHub}
                onChange={(e) => setSelectedHub(e.target.value)}
              >
                {HUB_LOCATIONS.map((hub) => (
                  <option key={hub.id} value={hub.id}>
                    📍 {hub.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowOrdersModal(true)}
                className="btn btn-outline-dark btn-sm"
              >
                Orders ({orders.length})
              </button>

              <button
                type="button"
                onClick={() => setShowCart(true)}
                className="btn badge rounded-pill px-3 py-2 border-0"
                style={{ backgroundColor: '#4a1c24', color: '#fff', fontSize: '0.82rem' }}
              >
                Cart ({totalItems})
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="btn btn-outline-secondary btn-sm"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Horizontal Scrollable Category Strip */}
          <nav
            className="d-flex d-lg-none gap-3 pt-2 mt-2 border-top overflow-auto text-nowrap"
            style={{ scrollbarWidth: 'none' }}
          >
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCategory(tab)}
                className="btn btn-link p-0 text-decoration-none small"
                style={{
                  color: selectedCategory === tab ? '#8c3b4a' : '#333333',
                  fontWeight: selectedCategory === tab ? '700' : '400',
                }}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Cart & Checkout Drawer */}
      {showCart && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)', zIndex: 1050 }}
          onClick={closeCartDrawer}
        >
          <div
            className="bg-white h-100 p-3 p-sm-4 d-flex flex-column justify-content-between shadow-lg"
            style={{ width: '100%', maxWidth: '430px', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
                <h5 className="mb-0 fw-bold" style={{ color: '#4a1c24' }}>
                  {isCheckingOut ? 'Checkout Details' : `Your Cart (${totalItems})`}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close cart"
                  onClick={closeCartDrawer}
                />
              </div>

              {cart.length === 0 ? (
                <p className="text-muted small py-4 text-center">
                  Your cart is empty.
                </p>
              ) : isCheckingOut ? (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="d-flex flex-column gap-3">
                  <div>
                    <label className="form-label small fw-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      className="form-control form-control-sm"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter recipient name"
                    />
                  </div>

                  <div>
                    <label className="form-label small fw-semibold mb-1">
                      Delivery Address ({currentHub?.label})
                    </label>
                    <textarea
                      rows="3"
                      required
                      className="form-control form-control-sm"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House/Flat No., Street, Landmark, Pincode"
                    />
                  </div>

                  <div>
                    <label className="form-label small fw-semibold mb-1">Payment Method</label>
                    <select
                      className="form-select form-select-sm"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <option value="UPI / Card">UPI / Debit / Credit Card</option>
                      <option value="Net Banking">Net Banking</option>
                      <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                    </select>
                  </div>

                  <div className="rounded-3 p-3 small" style={{ backgroundColor: '#f7f3f0' }}>
                    <div className="d-flex justify-content-between mb-1">
                      <span>Full Order Value:</span>
                      <strong>₹{fullOrderValue.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="d-flex justify-content-between text-success mb-1">
                      <span>Payable Today:</span>
                      <strong>₹{payableToday.toLocaleString('en-IN')}</strong>
                    </div>
                    {remainingBalance > 0 && (
                      <div className="d-flex justify-content-between text-muted">
                        <span>Balance on Delivery:</span>
                        <span>₹{remainingBalance.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                  </div>
                </form>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {cart.map((item) => {
                    const key = getCartKey(item);
                    const qty = item.quantity || 1;
                    const unitPayable = getUnitPayable(item);
                    const itemSubtotal = unitPayable * qty;

                    return (
                      <div
                        key={key}
                        className="d-flex align-items-start justify-content-between gap-2 border-bottom pb-3"
                      >
                        <div className="d-flex align-items-start gap-2">
                          <img
                            src={item.images?.studio}
                            alt={item.title}
                            style={{
                              width: '54px',
                              height: '54px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                              flexShrink: 0,
                            }}
                          />
                          <div>
                            <div className="small fw-semibold text-dark">
                              {item.title}
                            </div>
                            <div className="small text-muted">
                              Size: <strong>{item.selectedSize || 'Standard'}</strong> •{' '}
                              {item.paymentMode === 'deposit' ? (
                                <span className="text-success fw-semibold">
                                  {item.minDepositPercent || 30}% Deposit
                                </span>
                              ) : (
                                'Full Pay'
                              )}
                            </div>
                            <div className="small text-muted mt-1">
                              ₹{unitPayable.toLocaleString('en-IN')} × {qty} ={' '}
                              <strong className="text-dark">
                                ₹{itemSubtotal.toLocaleString('en-IN')}
                              </strong>
                            </div>

                            {/* Touch-friendly Quantity Controls */}
                            <div className="d-flex align-items-center gap-2 mt-2">
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(key, -1)}
                                className="btn btn-outline-secondary btn-sm py-0 px-2"
                                style={{ minWidth: '28px' }}
                              >
                                -
                              </button>
                              <span className="small fw-semibold px-1">{qty}</span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(key, 1)}
                                className="btn btn-outline-secondary btn-sm py-0 px-2"
                                style={{ minWidth: '28px' }}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(key)}
                          className="btn btn-outline-danger btn-sm py-0 px-2"
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-top pt-3 mt-4">
                {!isCheckingOut ? (
                  <>
                    <div className="d-flex justify-content-between small text-muted mb-1">
                      <span>Full Order Value</span>
                      <span>₹{fullOrderValue.toLocaleString('en-IN')}</span>
                    </div>
                    {remainingBalance > 0 && (
                      <div className="d-flex justify-content-between small text-muted mb-1">
                        <span>Remaining Balance (Later)</span>
                        <span>₹{remainingBalance.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="d-flex justify-content-between fw-bold mb-3">
                      <span>Payable Today</span>
                      <span>₹{payableToday.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsCheckingOut(true)}
                      className="btn w-100 text-white fw-semibold py-2"
                      style={{ backgroundColor: '#4a1c24' }}
                    >
                      Proceed to Checkout
                    </button>
                  </>
                ) : (
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsCheckingOut(false)}
                      className="btn btn-outline-secondary w-50 py-2"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="btn w-50 text-white fw-semibold py-2"
                      style={{ backgroundColor: '#4a1c24' }}
                    >
                      Confirm Order
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section
        className="py-4 py-md-5"
        style={{
          background: 'linear-gradient(135deg, #f6ece8 0%, #ead6d0 70%, #d8b4ad 100%)',
        }}
      >
        <div className="container py-2 py-md-3">
          <div className="row align-items-center g-4">
            <div className="col-lg-6 text-center text-lg-start order-2 order-lg-1">
              <h1
                className="fw-bold mb-3"
                style={{
                  color: '#3b1d24',
                  fontSize: 'clamp(1.7rem, 4vw, 2.4rem)',
                }}
              >
                Elegance in Every Thread
              </h1>
              <p className="text-secondary mb-4">
                Discover handcrafted festive and bridal styles curated for modern
                celebrations. Elegant • Timeless • Bespoke.
              </p>
              <div className="d-grid d-sm-flex justify-content-center justify-content-lg-start gap-2">
                <a
                  href="#featured-collection"
                  className="btn px-4 py-2 text-white fw-semibold"
                  style={{ backgroundColor: '#b85d6e' }}
                >
                  Shop the Collection
                </a>
                <button
                  type="button"
                  onClick={() =>
                    alert(
                      'Consultation request noted for ' + (user?.name || user?.username)
                    )
                  }
                  className="btn btn-outline-dark px-4 py-2 bg-white"
                >
                  Book a Consultation
                </button>
              </div>
            </div>

            <div className="col-lg-6 text-center order-1 order-lg-2">
              <img
                src={aurImg}
                alt="Featured Collection"
                className="img-fluid rounded-3 shadow w-100"
                style={{ maxHeight: '300px', maxWidth: '480px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <div className="bg-white border-top border-bottom py-2">
        <div className="container d-flex flex-column flex-sm-row justify-content-around align-items-center gap-1 small text-muted text-center">
          <span>✓ Handcrafted Designs</span>
          <span>✓ Premium Fabrics</span>
          <span>✓ Pan-India Delivery</span>
        </div>
      </div>

      {/* Featured Collections Grid */}
      <section id="featured-collection" className="container py-4 py-md-5 flex-grow-1">
        {/* Search, Occasion Pills & Hub ETA Info */}
        <div className="bg-white rounded-3 shadow-sm p-3 mb-4 d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3">
          {/* Occasion Filter Buttons */}
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="small fw-semibold text-muted me-1">Occasion:</span>
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setSelectedOccasion(occ)}
                className="btn btn-sm rounded-pill px-3"
                style={{
                  backgroundColor: selectedOccasion === occ ? '#4a1c24' : '#f7f3f0',
                  color: selectedOccasion === occ ? '#ffffff' : '#3b1d24',
                  fontSize: '0.8rem',
                }}
              >
                {occ}
              </button>
            ))}
          </div>

          {/* Search Input + Active Hub ETA */}
          <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2">
            <small className="text-success fw-medium text-nowrap">
              🚚 {currentHub?.eta}
            </small>
            <input
              type="search"
              className="form-control form-control-sm"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ minWidth: '200px' }}
            />
          </div>
        </div>

        <div className="row g-3 g-md-4">
          {filteredItems.length === 0 ? (
            <div className="col-12 text-center py-5">
              <p className="text-muted mb-2">
                No items available matching your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedOccasion('All');
                  setSearchQuery('');
                }}
                className="btn btn-sm text-white"
                style={{ backgroundColor: '#4a1c24' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isNearHub = item.nearHubs?.includes(selectedHub);

              return (
                <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                  <div className="card h-100 border-0 shadow-sm bg-white">
                    <div
                      className="position-relative"
                      style={{ cursor: 'pointer' }}
                      onClick={() => openQuickView(item)}
                    >
                      <img
                        src={item.images?.studio}
                        alt={item.title}
                        className="card-img-top"
                        style={{ height: '240px', objectFit: 'cover' }}
                      />
                      {item.badge && (
                        <span
                          className="badge position-absolute top-0 start-0 m-2"
                          style={{
                            backgroundColor:
                              item.badge === 'Bestseller' ? '#4a1c24' : '#b85d6e',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                      <span
                        className="badge position-absolute bottom-0 end-0 m-2"
                        style={{
                          backgroundColor: isNearHub ? '#198754' : '#6c757d',
                          fontSize: '0.7rem',
                        }}
                      >
                        {isNearHub ? `✓ ${currentHub?.eta}` : 'Standard Delivery'}
                      </span>
                    </div>

                    <div className="card-body d-flex flex-column justify-content-between p-3">
                      <div>
                        <div className="small text-muted mb-1">{item.occasion}</div>
                        <h6
                          className="fw-semibold mb-1 text-dark"
                          style={{ cursor: 'pointer' }}
                          onClick={() => openQuickView(item)}
                        >
                          {item.title}
                        </h6>
                        <div className="small text-warning mb-2">
                          {item.rating}{' '}
                          <span className="text-muted">{item.reviews}</span>
                        </div>
                        <p className="fw-bold mb-3 text-dark">
                          ₹{item.price.toLocaleString('en-IN')}
                        </p>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openQuickView(item)}
                          className="btn btn-outline-secondary btn-sm py-2"
                        >
                          Quick View
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddToCart({
                              ...item,
                              selectedSize: item.sizes?.[0] || 'Standard',
                              paymentMode: 'full',
                            })
                          }
                          className="btn flex-grow-1 text-white btn-sm py-2 fw-semibold"
                          style={{ backgroundColor: '#c96a7b' }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Product Quick-View Modal */}
      {activeProduct && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1060 }}
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-white rounded-4 shadow-lg p-3 p-md-4 w-100"
            style={{ maxWidth: '860px', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-start border-bottom pb-2 mb-3">
              <div>
                <span className="badge bg-light text-dark border me-2">
                  {activeProduct.category}
                </span>
                <span className="badge bg-light text-dark border">
                  {activeProduct.occasion}
                </span>
                <h4 className="fw-bold mt-2 mb-0" style={{ color: '#3b1d24' }}>
                  {activeProduct.title}
                </h4>
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close modal"
                onClick={() => setActiveProduct(null)}
              />
            </div>

            <div className="row g-4">
              {/* Left Column: Multi-View Image Switcher */}
              <div className="col-md-5">
                <img
                  src={activeProduct.images?.[activeImageView]}
                  alt={activeProduct.title}
                  className="img-fluid rounded-3 w-100 mb-2 border"
                  style={{ height: '300px', objectFit: 'cover' }}
                />
                <div className="d-flex gap-2">
                  {[
                    { key: 'studio', label: 'Studio' },
                    { key: 'realView', label: 'Real View' },
                    { key: 'fabricZoom', label: 'Detail Zoom' },
                  ].map((view) => (
                    <button
                      key={view.key}
                      type="button"
                      onClick={() => setActiveImageView(view.key)}
                      className="btn btn-sm flex-fill"
                      style={{
                        backgroundColor:
                          activeImageView === view.key ? '#4a1c24' : '#f7f3f0',
                        color: activeImageView === view.key ? '#fff' : '#3b1d24',
                      }}
                    >
                      {view.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Sizes, Fabric Specs & Deposit Option */}
              <div className="col-md-7 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <h4 className="fw-bold mb-0" style={{ color: '#4a1c24' }}>
                      ₹{activeProduct.price.toLocaleString('en-IN')}
                    </h4>
                    <span className="small text-warning">
                      {activeProduct.rating}{' '}
                      <span className="text-muted">{activeProduct.reviews}</span>
                    </span>
                  </div>

                  {/* Size Selector */}
                  <div className="mb-3">
                    <label className="small fw-semibold d-block mb-1">
                      Select Size / Variant:
                    </label>
                    <div className="d-flex flex-wrap gap-2">
                      {activeProduct.sizes?.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className="btn btn-sm px-3"
                          style={{
                            border: '1px solid #4a1c24',
                            backgroundColor:
                              selectedSize === sz ? '#4a1c24' : '#ffffff',
                            color: selectedSize === sz ? '#ffffff' : '#4a1c24',
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                    <small className="text-muted d-block mt-1">
                      {activeProduct.fitNote}
                    </small>
                  </div>

                  {/* Fabric & Build Specs */}
                  {activeProduct.fabricSpecs && (
                    <div
                      className="rounded-3 p-2 p-sm-3 mb-3 small"
                      style={{ backgroundColor: '#f7f3f0' }}
                    >
                      <div className="fw-semibold mb-1" style={{ color: '#3b1d24' }}>
                        Material & Quality Details
                      </div>
                      <div>
                        <strong>Material:</strong> {activeProduct.fabricSpecs.material}
                      </div>
                      <div>
                        <strong>Build / Lining:</strong> {activeProduct.fabricSpecs.opacity}
                      </div>
                      <div>
                        <strong>Color Accuracy:</strong>{' '}
                        {activeProduct.fabricSpecs.colorAccuracy}
                      </div>
                      <div>
                        <strong>Care:</strong> {activeProduct.fabricSpecs.care}
                      </div>
                    </div>
                  )}

                  {/* Part-Payment / Deposit Option */}
                  {activeProduct.allowPartPayment && (
                    <div className="mb-3">
                      <label className="small fw-semibold d-block mb-1">
                        Payment Option:
                      </label>
                      <div className="d-flex flex-column flex-sm-row gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMode('full')}
                          className="btn btn-sm flex-fill text-start"
                          style={{
                            border: '1px solid #8c3b4a',
                            backgroundColor:
                              paymentMode === 'full' ? '#f6ece8' : '#fff',
                          }}
                        >
                          <strong>Pay Full:</strong> ₹
                          {activeProduct.price.toLocaleString('en-IN')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMode('deposit')}
                          className="btn btn-sm flex-fill text-start"
                          style={{
                            border: '1px solid #8c3b4a',
                            backgroundColor:
                              paymentMode === 'deposit' ? '#f6ece8' : '#fff',
                          }}
                        >
                          <strong>
                            Pay {activeProduct.minDepositPercent}% Deposit:
                          </strong>{' '}
                          ₹
                          {Math.round(
                            (activeProduct.price * activeProduct.minDepositPercent) /
                              100
                          ).toLocaleString('en-IN')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Add to Cart Action */}
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart({
                      ...activeProduct,
                      selectedSize,
                      paymentMode,
                    });
                    setActiveProduct(null);
                    setShowCart(true);
                  }}
                  className="btn w-100 text-white fw-semibold py-2"
                  style={{ backgroundColor: '#4a1c24' }}
                >
                  Add to Cart ({selectedSize})
                </button>
              </div>
            </div>

            {/* Paired / Recommended Products */}
            {activeProduct.pairedIds?.length > 0 && (
              <div className="border-top pt-3 mt-4">
                <h6 className="fw-bold mb-2" style={{ color: '#3b1d24' }}>
                  Complete the Look / Frequently Paired
                </h6>
                <div className="row g-2">
                  {PRODUCTS.filter((p) =>
                    activeProduct.pairedIds.includes(p.id)
                  ).map((paired) => (
                    <div key={paired.id} className="col-6 col-sm-4">
                      <div
                        className="border rounded-3 p-2 d-flex align-items-center gap-2"
                        style={{ cursor: 'pointer' }}
                        onClick={() => openQuickView(paired)}
                      >
                        <img
                          src={paired.images?.studio}
                          alt={paired.title}
                          style={{
                            width: '44px',
                            height: '44px',
                            objectFit: 'cover',
                            borderRadius: '6px',
                          }}
                        />
                        <div className="overflow-hidden">
                          <div className="small fw-semibold text-truncate">
                            {paired.title}
                          </div>
                          <div className="small text-muted">
                            ₹{paired.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Confirmation Modal */}
      {confirmedOrder && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1070 }}
          onClick={() => setConfirmedOrder(null)}
        >
          <div
            className="bg-white rounded-4 shadow-lg p-4 w-100 text-center"
            style={{ maxWidth: '460px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="display-6 text-success mb-2">✓</div>
            <h4 className="fw-bold mb-1" style={{ color: '#3b1d24' }}>
              Order Confirmed!
            </h4>
            <p className="small text-muted mb-3">
              Order ID: <strong>{confirmedOrder.orderId}</strong> • {confirmedOrder.date}
            </p>
            <div
              className="rounded-3 p-3 text-start small mb-3"
              style={{ backgroundColor: '#f7f3f0' }}
            >
              <div className="mb-1">
                <strong>Deliver to:</strong> {confirmedOrder.customerName}
              </div>
              <div className="mb-1">
                <strong>Address:</strong> {confirmedOrder.deliveryAddress}
              </div>
              <div className="mb-1">
                <strong>Estimated Delivery:</strong> {confirmedOrder.eta}
              </div>
              <div className="mb-1">
                <strong>Payment Mode:</strong> {confirmedOrder.paymentMethod}
              </div>
              <hr className="my-2" />
              <div className="d-flex justify-content-between">
                <span>Paid Today:</span>
                <strong className="text-success">
                  ₹{confirmedOrder.payableToday.toLocaleString('en-IN')}
                </strong>
              </div>
              {confirmedOrder.remainingBalance > 0 && (
                <div className="d-flex justify-content-between text-muted">
                  <span>Balance on Delivery:</span>
                  <span>₹{confirmedOrder.remainingBalance.toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setConfirmedOrder(null)}
              className="btn w-100 text-white fw-semibold"
              style={{ backgroundColor: '#4a1c24' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Past Orders Modal */}
      {showOrdersModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', zIndex: 1070 }}
          onClick={() => setShowOrdersModal(false)}
        >
          <div
            className="bg-white rounded-4 shadow-lg p-3 p-md-4 w-100"
            style={{ maxWidth: '640px', maxHeight: '85vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h5 className="fw-bold mb-0" style={{ color: '#3b1d24' }}>
                My Orders ({orders.length})
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close orders"
                onClick={() => setShowOrdersModal(false)}
              />
            </div>

            {orders.length === 0 ? (
              <p className="text-muted small text-center py-4">
                You haven&apos;t placed any orders yet.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {orders.map((ord) => (
                  <div key={ord.orderId} className="border rounded-3 p-3 small">
                    <div className="d-flex justify-content-between align-items-center mb-2">
  <div>
    <strong style={{ color: '#4a1c24' }}>{ord.orderId}</strong>
    <span className="badge bg-dark ms-2">{ord.status || 'Processing'}</span>
  </div>
  <span className="badge bg-success-subtle text-success border">
    {ord.date} • {ord.eta}
  </span>
</div>
                    <div className="text-muted mb-2">{ord.deliveryAddress}</div>
                    <ul className="ps-3 mb-2">
                      {ord.items.map((it, idx) => (
                        <li key={idx}>
                          {it.title} ({it.selectedSize}) × {it.quantity || 1}
                        </li>
                      ))}
                    </ul>
                    <div className="d-flex justify-content-between border-top pt-2">
                      <span>Paid: ₹{ord.payableToday.toLocaleString('en-IN')}</span>
                      {ord.remainingBalance > 0 && (
                        <span className="text-muted">
                          Balance: ₹{ord.remainingBalance.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        className="py-4 mt-auto text-light small text-center text-md-start"
        style={{ backgroundColor: '#241418' }}
      >
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <div>
            <strong style={{ letterSpacing: '1.5px' }}>AURASTYLE</strong>
            <span className="text-white-50 d-block d-sm-inline ms-sm-2">
              Timeless styles crafted with care
            </span>
          </div>
          <div className="text-white-50">
            © 2026 AuraStyle • Privacy Policy • Terms of Service
          </div>
        </div>
      </footer>
    </div>
  );
}