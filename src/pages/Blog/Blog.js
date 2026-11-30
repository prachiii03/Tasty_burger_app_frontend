import React, { useState } from 'react';
import { Container, Row, Col, Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "The Secret to the Perfect Burger Patty: 80/20 Rule",
    excerpt: "Discover why the 80/20 meat-to-fat ratio makes the juiciest, most flavorful burgers on the grill, straight from our master chefs.",
    author: "Chef Vikram Malhotra",
    date: "Nov 28, 2026",
    category: "Cooking Secrets",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    tags: ["Patty", "Gourmet", "Kitchen Secrets"]
  },
  {
    id: 2,
    title: "Why Artisanal Brioche Buns Make All the Difference",
    excerpt: "Soft, golden, slightly sweet, and lightly toasted with butter. Learn how the right bun elevates a simple burger into a culinary masterpiece.",
    author: "Pooja Sharma",
    date: "Nov 22, 2026",
    category: "Food Trends",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    tags: ["Brioche", "Baking", "Burger Love"]
  },
  {
    id: 3,
    title: "100% Plant-Based: The Rise of Gourmet Vegan Burgers",
    excerpt: "No meat, all flavor! How our plant-based vegan patty is winning hearts across Mumbai, Delhi, and Bengaluru with zero compromises.",
    author: "Rohan Varma",
    date: "Nov 15, 2026",
    category: "Vegan Life",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegan", "Healthy", "Plant Power"]
  },
  {
    id: 4,
    title: "How We Deliver Hot, Crispy Burgers in 30 Minutes",
    excerpt: "Behind the scenes of our specialized thermal insulation packaging and rider dispatch systems engineered for maximum crispiness.",
    author: "Tasty Burger Tech Team",
    date: "Nov 08, 2026",
    category: "Behind the Scenes",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
    tags: ["Fast Delivery", "Packaging", "Quality"]
  }
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(b => b.category === activeCategory);

  return (
    <div style={{ backgroundColor: '#f9f9fb', minHeight: '100vh', paddingTop: '100px', paddingBottom: '70px' }}>
      <style>{`
        .blog-card {
          transition: all 0.35s cubic-bezier(0.165, 0.84, 0.44, 1);
          border: none;
          border-radius: 18px;
          overflow: hidden;
        }
        .blog-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 32px rgba(0,0,0,0.12) !important;
        }
        .blog-img-wrapper {
          overflow: hidden;
          height: 220px;
        }
        .blog-img-wrapper img {
          transition: transform 0.5s ease;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .blog-card:hover .blog-img-wrapper img {
          transform: scale(1.08);
        }
        .category-tab {
          cursor: pointer;
          transition: all 0.25s ease;
          font-weight: 600;
        }
        .category-tab.active {
          background-color: #E31837 !important;
          color: white !important;
          box-shadow: 0 4px 12px rgba(227, 24, 55, 0.3);
        }
      `}</style>

      {/* Header Banner */}
      <Container className="mb-5">
        <div 
          className="rounded-4 p-4 p-md-5 text-white position-relative shadow overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #111 0%, #2c0a0e 50%, #8B2632 100%)' }}
        >
          <div className="position-relative z-1">
            <Badge bg="warning" text="dark" className="px-3 py-2 rounded-pill fw-bold mb-3">
              📰 Foodie Chronicles
            </Badge>
            <h1 className="display-4 fw-black text-white mb-2">Stories, Recipes & Burger Culture</h1>
            <p className="lead text-light mb-0" style={{ maxWidth: '650px', opacity: 0.9 }}>
              Get the latest updates, chef recipes, and culinary secrets from India's favourite burger brand.
            </p>
          </div>
        </div>
      </Container>

      {/* Filter Tabs */}
      <Container className="mb-4">
        <div className="d-flex flex-wrap gap-2">
          {['All', 'Cooking Secrets', 'Food Trends', 'Vegan Life', 'Behind the Scenes'].map((cat) => (
            <span
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`badge rounded-pill px-3 py-2 category-tab ${activeCategory === cat ? 'active' : 'bg-white text-dark shadow-sm'}`}
            >
              {cat}
            </span>
          ))}
        </div>
      </Container>

      {/* Blog Cards Grid */}
      <Container>
        <Row className="g-4">
          {filteredPosts.map((post) => (
            <Col lg={6} key={post.id}>
              <Card className="blog-card shadow-sm h-100">
                <div className="blog-img-wrapper position-relative">
                  <img src={post.image} alt={post.title} />
                  <span 
                    className="position-absolute top-0 start-0 m-3 badge rounded-pill px-3 py-2 fw-bold text-white shadow-sm"
                    style={{ backgroundColor: '#E31837' }}
                  >
                    {post.category}
                  </span>
                </div>
                <Card.Body className="p-4 d-flex flex-column">
                  <div className="d-flex align-items-center text-muted small mb-2 gap-2">
                    <span>✍️ {post.author}</span>
                    <span>•</span>
                    <span>📅 {post.date}</span>
                    <span>•</span>
                    <span>⏱️ {post.readTime}</span>
                  </div>
                  <Card.Title className="fw-bold fs-5 mb-2 text-dark">
                    {post.title}
                  </Card.Title>
                  <Card.Text className="text-muted flex-grow-1" style={{ lineHeight: '1.6' }}>
                    {post.excerpt}
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                    <div className="d-flex gap-1 flex-wrap">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="badge bg-light text-secondary rounded-pill fw-normal">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link to="/menu" className="text-danger fw-bold text-decoration-none small">
                      Read Story ➔
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Blog;
