import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, addToCart, removeFromCart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  if (cart.length === 0) {
    return (
      <div className="container mt-5 pt-5">
        <div className="text-center py-5 my-5 bg-light rounded-4 shadow-sm p-4">
          <div className="display-1 text-muted mb-3">🛒</div>
          <h2 className="fw-bold mb-2">Your Cart is Empty</h2>
          <p className="text-muted mb-4">Looks like you haven't added any delicious burgers yet!</p>
          <Link to="/menu" className="btn btn-warning px-4 py-2 fw-bold text-white shadow-sm" style={{ backgroundColor: '#F7941D', border: 'none' }}>
            🍔 Explore Our Menu
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 499 ? 0 : 49;
  const grandTotal = subtotal + deliveryFee;

  const getImageUrl = (imgPath) => {
    if (!imgPath) return "/default-burger.jpg";
    if (imgPath.startsWith('http')) return imgPath;
    const baseUrl = process.env.REACT_APP_API_URL || 'https://tasty-burger-backend.vercel.app';
    if (imgPath.startsWith('/uploads')) return `${baseUrl}${imgPath}`;
    return `${baseUrl}/uploads/${imgPath}`;
  };

  return (
    <div className="container mt-5 pt-5 pb-5">
      <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
        <h2 className="fw-bold mb-0 text-dark">
          🛒 Your Shopping Cart <span className="badge bg-danger fs-6 align-middle ms-2">{cart.length} {cart.length === 1 ? 'Item' : 'Items'}</span>
        </h2>
        <button 
          className="btn btn-outline-danger btn-sm rounded-pill px-3"
          onClick={clearCart}
        >
          🗑️ Clear Cart
        </button>
      </div>

      <div className="row g-4">
        {/* Left Column: Cart Items */}
        <div className="col-lg-8">
          {cart.map((item, index) => {
            const product = item.productDetails || (typeof item.product === 'object' ? item.product : {});
            const productId = item.product?._id || item.product;
            const productName = product.name || item.name || 'Gourmet Burger';
            const productPrice = Number(product.price || item.price || 0);
            const rawImage = product.images?.[0] || product.image || item.image;
            const productImage = getImageUrl(rawImage);
            const quantity = Number(item.quantity || item.qty || 1);
            const itemTotal = productPrice * quantity;

            return (
              <div key={index} className="card border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                <div className="card-body p-3 p-md-4">
                  <div className="row align-items-center">
                    <div className="col-3 col-md-2">
                      <img 
                        src={productImage} 
                        alt={productName} 
                        className="img-fluid rounded-3 shadow-sm"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = '/default-burger.jpg'; }}
                      />
                    </div>
                    <div className="col-9 col-md-4">
                      <h5 className="fw-bold mb-1 text-truncate" title={productName}>{productName}</h5>
                      <span className="text-muted fw-semibold">₹{productPrice} each</span>
                    </div>
                    <div className="col-7 col-md-3 mt-3 mt-md-0">
                      <div className="d-inline-flex align-items-center border rounded-pill px-2 py-1 bg-light shadow-sm">
                        <button 
                          className="btn btn-sm btn-link text-danger text-decoration-none fw-bold px-2 py-0"
                          onClick={() => removeFromCart(productId)}
                          title="Decrease"
                        >
                          −
                        </button>
                        <span className="fw-bold px-3 text-dark">{quantity}</span>
                        <button 
                          className="btn btn-sm btn-link text-success text-decoration-none fw-bold px-2 py-0"
                          onClick={() => addToCart(product, 1)}
                          title="Increase"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="col-5 col-md-3 text-end mt-3 mt-md-0">
                      <div className="fs-5 fw-bold text-danger">₹{itemTotal.toFixed(0)}</div>
                      <small 
                        className="text-muted text-decoration-underline" 
                        style={{ cursor: 'pointer', fontSize: '0.8rem' }}
                        onClick={() => removeFromCart(productId)}
                      >
                        Remove
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Order Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '100px' }}>
            <h4 className="fw-bold mb-4 pb-2 border-bottom">Bill Summary</h4>
            
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Item Subtotal</span>
              <span className="fw-bold">₹{subtotal.toFixed(0)}</span>
            </div>
            
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Delivery Fee</span>
              <span className="fw-bold text-success">
                {deliveryFee === 0 ? <span className="badge bg-success">FREE</span> : `₹${deliveryFee}`}
              </span>
            </div>

            {deliveryFee > 0 && (
              <small className="text-muted fst-italic mb-3 d-block">
                💡 Add items worth ₹{(500 - subtotal).toFixed(0)} more for free delivery!
              </small>
            )}

            <hr />

            <div className="d-flex justify-content-between mb-4">
              <span className="fs-5 fw-bold text-dark">To Pay</span>
              <span className="fs-4 fw-bold text-danger">₹{grandTotal.toFixed(0)}</span>
            </div>

            {user ? (
              <Link 
                to="/checkout" 
                className="btn btn-lg w-100 fw-bold py-3 text-white rounded-pill shadow"
                style={{ backgroundColor: '#E31837', border: 'none' }}
              >
                Proceed to Checkout ➔
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="btn btn-lg w-100 fw-bold py-3 text-white rounded-pill shadow"
                style={{ backgroundColor: '#F7941D', border: 'none' }}
              >
                Login to Order ➔
              </Link>
            )}

            <div className="text-center mt-3 text-muted small">
              🔒 100% Safe & Secure Indian Payments
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;