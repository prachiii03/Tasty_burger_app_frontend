import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Form } from 'react-bootstrap';
import { productsAPI } from '../../api/api';
import Cards from '../../components/Layouts/Cards';

const renderRatingIcons = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating || 4.5);
  for (let i = 0; i < 5; i++) {
    stars.push(
      <i key={i} className={`bi ${i < fullStars ? 'bi-star-fill text-warning' : 'bi-star text-warning'} me-1`}></i>
    );
  }
  return <div>{stars}</div>;
};

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const fetchShopProducts = async () => {
      try {
        setLoading(true);
        const res = await productsAPI.getProducts();
        const data = Array.isArray(res.data) ? res.data : [];
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        console.error('Error fetching shop products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchShopProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    // Filter by search
    if (searchTerm.trim()) {
      result = result.filter(p => 
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory === 'Veg') {
      result = result.filter(p => p.name?.toLowerCase().includes('vegan') || p.name?.toLowerCase().includes('veg'));
    } else if (selectedCategory === 'Non-Veg') {
      result = result.filter(p => !p.name?.toLowerCase().includes('vegan') && !p.name?.toLowerCase().includes('veg'));
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, sortBy, products]);

  return (
    <div style={{ backgroundColor: '#fbfbfb', minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
      <style>{`
        @keyframes floatEffect {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .shop-hero-badge {
          animation: floatEffect 3s ease-in-out infinite;
        }
        .filter-pill {
          cursor: pointer;
          transition: all 0.25s ease;
          border: 1px solid #e0e0e0;
          font-weight: 600;
        }
        .filter-pill.active {
          background-color: #E31837 !important;
          color: white !important;
          border-color: #E31837 !important;
          box-shadow: 0 4px 12px rgba(227, 24, 55, 0.35);
        }
        .filter-pill:hover:not(.active) {
          border-color: #F7941D;
          color: #F7941D;
        }
      `}</style>

      {/* Hero Banner with Modern Gradient */}
      <Container className="mb-5">
        <div 
          className="rounded-4 p-4 p-md-5 text-white position-relative overflow-hidden shadow"
          style={{
            background: 'linear-gradient(135deg, #1f1f1f 0%, #8B2632 60%, #E31837 100%)',
          }}
        >
          <div className="position-relative z-1">
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3 shop-hero-badge">
              🔥 Best Gourmet Burgers in India
            </span>
            <h1 className="display-4 fw-black text-white mb-2">Our Delicious Menu</h1>
            <p className="lead text-light mb-0" style={{ maxWidth: '600px', opacity: 0.9 }}>
              Crafted fresh with 100% premium patties, secret artisan sauces, and brioche buns. Delivered hot in 30 minutes!
            </p>
          </div>
        </div>
      </Container>

      {/* Filters and Search Bar */}
      <Container className="mb-4">
        <div className="bg-white p-3 p-md-4 rounded-4 shadow-sm">
          <Row className="g-3 align-items-center">
            {/* Search Input */}
            <Col md={5}>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <Form.Control
                  type="text"
                  placeholder="Search burgers by name or toppings..."
                  className="bg-light border-start-0 shadow-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </Col>

            {/* Category Pills */}
            <Col md={4}>
              <div className="d-flex gap-2">
                {['All', 'Veg', 'Non-Veg'].map((cat) => (
                  <span
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`badge rounded-pill px-3 py-2 filter-pill ${selectedCategory === cat ? 'active' : 'bg-light text-dark'}`}
                  >
                    {cat === 'Veg' && '🌱 '}
                    {cat === 'Non-Veg' && '🍗 '}
                    {cat}
                  </span>
                ))}
              </div>
            </Col>

            {/* Sort Dropdown */}
            <Col md={3}>
              <Form.Select 
                className="bg-light border-0 shadow-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Sort by: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Alphabetical</option>
              </Form.Select>
            </Col>
          </Row>
        </div>
      </Container>

      {/* Products Grid */}
      <Container>
        {loading ? (
          <div className="text-center py-5 my-5">
            <Spinner animation="border" variant="danger" />
            <p className="mt-3 text-muted fw-semibold">Loading mouth-watering burgers...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm my-4 p-5">
            <div className="display-3 mb-3">🍔</div>
            <h4 className="fw-bold">No burgers found</h4>
            <p className="text-muted">Try adjusting your search or category filter</p>
            <button 
              className="btn btn-danger rounded-pill px-4" 
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSortBy('default'); }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <Row className="g-4">
            {filteredProducts.map((product) => (
              <Cards
                key={product._id}
                id={product._id}
                image={product.images?.[0] || '/default-burger.jpg'}
                rating={product.rating || 4.5}
                title={product.name}
                paragraph={product.description}
                price={product.price}
                renderRatingIcons={renderRatingIcons}
              />
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Shop;
