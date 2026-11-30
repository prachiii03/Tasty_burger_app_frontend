import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import BurgerImg from "../../assets/hero/hero-2.png";
import FloatingBurger from "../../assets/hero/burger-removebg-preview.png";

const Section1 = () => (
  <section className="hero_modern_section position-relative overflow-hidden">
    <style>{`
      .hero_modern_section {
        background: radial-gradient(circle at 75% 45%, #2a0b10 0%, #150508 50%, #0a0204 100%);
        min-height: 92vh;
        display: flex;
        align-items: center;
        padding: 110px 0 60px 0;
        position: relative;
      }

      /* Ambient Glow Background */
      .ambient-glow {
        position: absolute;
        width: 550px;
        height: 550px;
        background: radial-gradient(circle, rgba(227, 24, 55, 0.4) 0%, rgba(247, 148, 29, 0.15) 50%, transparent 70%);
        border-radius: 50%;
        top: 45%;
        right: 12%;
        transform: translateY(-50%);
        filter: blur(50px);
        pointer-events: none;
        z-index: 1;
        animation: pulseGlow 6s ease-in-out infinite alternate;
      }

      @keyframes pulseGlow {
        0% { transform: translateY(-50%) scale(0.9); opacity: 0.6; }
        100% { transform: translateY(-50%) scale(1.15); opacity: 0.95; }
      }

      /* Floating Hero Burger Animation */
      .hero-burger-main {
        position: relative;
        z-index: 2;
        animation: floatHeroBurger 4.5s ease-in-out infinite alternate;
        filter: drop-shadow(0 30px 45px rgba(0, 0, 0, 0.75));
        transition: transform 0.4s ease;
      }
      .hero-burger-main:hover {
        transform: scale(1.04) rotate(-1.5deg);
      }

      @keyframes floatHeroBurger {
        0% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-16px) rotate(1deg); }
        100% { transform: translateY(0px) rotate(0deg); }
      }

      /* Mini Floating Accent Burger */
      .mini-floating-accent {
        position: absolute;
        top: 2%;
        right: -4%;
        width: 140px;
        z-index: 3;
        animation: floatMini 5.5s ease-in-out infinite alternate;
        filter: drop-shadow(0 15px 25px rgba(0, 0, 0, 0.6));
      }

      @keyframes floatMini {
        0% { transform: translateY(0px) rotate(0deg); }
        100% { transform: translateY(-22px) rotate(8deg); }
      }

      /* Floating Price Badge */
      .floating-price-tag {
        position: absolute;
        bottom: 8%;
        left: 4%;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(12px);
        border: 2px solid #F7941D;
        border-radius: 20px;
        padding: 12px 24px;
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4);
        z-index: 4;
        animation: floatBadge 3.8s ease-in-out infinite alternate;
      }

      @keyframes floatBadge {
        0% { transform: translateY(0px) rotate(-2deg); }
        100% { transform: translateY(-10px) rotate(2deg); }
      }

      /* Modern CTA Button Glow */
      .btn-order-glow {
        background: linear-gradient(135deg, #E31837 0%, #F7941D 100%);
        color: #fff !important;
        font-weight: 800;
        letter-spacing: 0.5px;
        padding: 15px 36px;
        border-radius: 50px;
        border: none;
        box-shadow: 0 10px 30px rgba(227, 24, 55, 0.45);
        transition: all 0.35s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 10px;
      }
      .btn-order-glow:hover {
        transform: translateY(-3px) scale(1.03);
        box-shadow: 0 16px 40px rgba(227, 24, 55, 0.65);
        color: #fff;
      }

      .btn-explore-glass {
        background: rgba(255, 255, 255, 0.08);
        color: #fff !important;
        font-weight: 700;
        padding: 15px 32px;
        border-radius: 50px;
        border: 1.5px solid rgba(255, 255, 255, 0.25);
        backdrop-filter: blur(8px);
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
      }
      .btn-explore-glass:hover {
        background: rgba(255, 255, 255, 0.18);
        border-color: #F7941D;
        transform: translateY(-3px);
      }

      .trending-chip {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(247, 148, 29, 0.15);
        border: 1px solid rgba(247, 148, 29, 0.4);
        padding: 7px 18px;
        border-radius: 50px;
        color: #FFB340;
        font-weight: 700;
        font-size: 0.85rem;
        letter-spacing: 0.5px;
      }

      .stat-card-glass {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        padding: 14px 20px;
        backdrop-filter: blur(10px);
      }
    `}</style>

    {/* Ambient Glowing Aura */}
    <div className="ambient-glow"></div>

    <Container className="position-relative z-2">
      <Row className="align-items-center">
        {/* Left Column: Premium Modern Headline & CTAs */}
        <Col lg={6} className="text-start mb-5 mb-lg-0">
          <div className="pe-lg-3">
            <div className="mb-3">
              <span className="trending-chip">
                🔥 Voted India's #1 Gourmet Burger Brand
              </span>
            </div>

            <h1 
              className="text-white fw-black mb-3"
              style={{ 
                fontSize: 'clamp(2.8rem, 5.5vw, 4.4rem)', 
                lineHeight: 1.1,
                letterSpacing: '-1px'
              }}
            >
              Crafted With Passion. <br />
              <span style={{ 
                background: 'linear-gradient(135deg, #FFB340 0%, #F7941D 50%, #E31837 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                Served In 30 Mins.
              </span>
            </h1>

            <p className="text-light text-opacity-75 fs-5 mb-4" style={{ lineHeight: 1.7, maxWidth: '520px' }}>
              Sink your teeth into freshly flame-grilled gourmet patties, layered with artisanal cheddar, smoked caramelized onions, and our secret secret relish.
            </p>

            {/* Action Buttons */}
            <div className="d-flex flex-wrap gap-3 mb-4 pt-1">
              <Link to="/shop" className="btn-order-glow">
                <span>Order Now</span>
                <i className="bi bi-arrow-right fs-5"></i>
              </Link>
              <a href="#section3" className="btn-explore-glass">
                Explore Menu
              </a>
            </div>

            {/* Trust Badges / Stats Strip */}
            <div className="d-flex gap-3 pt-2">
              <div className="stat-card-glass text-center">
                <h4 className="fw-black text-warning mb-0">30 Min</h4>
                <small className="text-light text-opacity-75" style={{ fontSize: '0.75rem' }}>Superfast Delivery</small>
              </div>
              <div className="stat-card-glass text-center">
                <h4 className="fw-black text-white mb-0">100%</h4>
                <small className="text-light text-opacity-75" style={{ fontSize: '0.75rem' }}>Fresh Halal & Veg</small>
              </div>
              <div className="stat-card-glass text-center">
                <h4 className="fw-black text-warning mb-0">4.9 ★</h4>
                <small className="text-light text-opacity-75" style={{ fontSize: '0.75rem' }}>50k+ Happy Foodies</small>
              </div>
            </div>
          </div>
        </Col>

        {/* Right Column: Hero Burger with Animated Floating Layers */}
        <Col lg={6}>
          <div className="position-relative text-center">
            {/* Main Center Floating Burger */}
            <img 
              src={BurgerImg} 
              alt="Gourmet Burger" 
              className="img-fluid hero-burger-main"
              style={{ maxHeight: '520px', width: 'auto' }}
            />

            {/* Accent Mini Floating Burger */}
            <img 
              src={FloatingBurger} 
              alt="Mini Burger Accent" 
              className="mini-floating-accent d-none d-md-block"
            />

            {/* Modern Floating Price Badge */}
            <div className="floating-price-tag text-start">
              <small className="text-muted fw-bold d-block text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>
                Special Launch Price
              </small>
              <div className="d-flex align-items-baseline gap-2">
                <span className="fs-3 fw-black text-danger">₹149</span>
                <span className="text-muted text-decoration-line-through small">₹299</span>
                <span className="badge bg-success ms-1" style={{ fontSize: '0.7rem' }}>50% OFF</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Section1;
