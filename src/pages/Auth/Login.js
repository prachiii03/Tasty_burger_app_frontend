import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Spinner, Row, Col } from 'react-bootstrap';
import BurgerImg from '../../assets/hero/hero-2.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    
    try {
      const userData = await login(email, password);
      toast.success('Welcome back to Tasty Burger!');
      
      if (userData?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-screen-wrapper">
      <style>{`
        .login-screen-wrapper {
          min-height: 100vh;
          height: 100vh;
          overflow: hidden;
          background: radial-gradient(circle at 10% 20%, #2b0b10 0%, #170407 50%, #0a0103 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
        }

        /* Ambient glowing circles */
        .glow-shape-1 {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(227, 24, 55, 0.35) 0%, transparent 70%);
          border-radius: 50%;
          top: -80px;
          right: -80px;
          filter: blur(50px);
          animation: pulseGlow 6s infinite alternate ease-in-out;
        }
        .glow-shape-2 {
          position: absolute;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(247, 148, 29, 0.25) 0%, transparent 70%);
          border-radius: 50%;
          bottom: -60px;
          left: -60px;
          filter: blur(50px);
          animation: pulseGlow 5s infinite alternate-reverse ease-in-out;
        }

        @keyframes pulseGlow {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.15); opacity: 0.95; }
        }

        /* Modern split auth box */
        .auth-master-box {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 28px;
          width: 100%;
          max-width: 960px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }

        /* Floating Burger with 3D Effect */
        .floating-auth-burger {
          animation: burgerFloat 4.5s ease-in-out infinite alternate;
          filter: drop-shadow(0 25px 35px rgba(0, 0, 0, 0.65));
          max-height: 330px;
          width: auto;
          transition: transform 0.4s ease;
        }
        .floating-auth-burger:hover {
          transform: scale(1.05) rotate(-2deg);
        }

        @keyframes burgerFloat {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-16px) rotate(2deg); }
        }

        .auth-input-modern {
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(255, 255, 255, 0.18) !important;
          color: #fff !important;
          border-radius: 12px;
          padding: 12px 16px;
          font-size: 0.95rem;
          transition: all 0.25s ease;
        }
        .auth-input-modern:focus {
          border-color: #F7941D !important;
          background: rgba(255, 255, 255, 0.14) !important;
          box-shadow: 0 0 0 4px rgba(247, 148, 29, 0.25) !important;
        }
        .auth-input-modern::placeholder {
          color: rgba(255, 255, 255, 0.45) !important;
        }

        .btn-modern-submit {
          background: linear-gradient(135deg, #E31837 0%, #F7941D 100%);
          border: none;
          color: white;
          font-weight: 800;
          letter-spacing: 0.5px;
          padding: 13px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(227, 24, 55, 0.45);
          transition: all 0.3s ease;
        }
        .btn-modern-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(227, 24, 55, 0.65);
          background: linear-gradient(135deg, #F7941D 0%, #E31837 100%);
        }

        .side-branding-panel {
          background: linear-gradient(145deg, rgba(227, 24, 55, 0.18) 0%, rgba(139, 38, 50, 0.3) 100%);
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          padding: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
      `}</style>

      <div className="glow-shape-1"></div>
      <div className="glow-shape-2"></div>

      <div className="auth-master-box">
        <Row className="g-0 align-items-stretch">
          {/* Left Visual Burger Showcase (Desktop only) */}
          <Col md={5} className="d-none d-md-flex side-branding-panel">
            <span className="badge rounded-pill px-3 py-2 text-warning mb-3" style={{ background: 'rgba(247, 148, 29, 0.2)', border: '1px solid rgba(247, 148, 29, 0.4)' }}>
              🔥 Pure Flame Grilled
            </span>
            <img 
              src={BurgerImg} 
              alt="Tasty Burger" 
              className="img-fluid floating-auth-burger mb-3" 
            />
            <h4 className="fw-bold text-white mb-1">Craving a Real Burger?</h4>
            <p className="text-light text-opacity-75 small mb-0" style={{ maxWidth: '280px' }}>
              Handcrafted artisan patties, melted cheddar, delivered steaming hot to your doorstep!
            </p>
          </Col>

          {/* Right Login Form */}
          <Col md={7} className="p-4 p-md-5 d-flex flex-column justify-content-center">
            <div className="mb-4">
              <span className="badge bg-danger rounded-pill px-3 py-1 mb-2 fw-semibold">
                Welcome Back
              </span>
              <h2 className="fw-black text-white mb-1">Sign In to Order</h2>
              <p className="text-light text-opacity-75 small mb-0">
                Enter your registered email and password to continue
              </p>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-light text-opacity-75">EMAIL ADDRESS</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 text-light text-opacity-50" style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '12px 0 0 12px' }}>
                    <i className="bi bi-envelope"></i>
                  </span>
                  <Form.Control
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-input-modern border-start-0"
                    style={{ borderRadius: '0 12px 12px 0' }}
                    disabled={isLoading}
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-light text-opacity-75">PASSWORD</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 text-light text-opacity-50" style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '12px 0 0 12px' }}>
                    <i className="bi bi-lock"></i>
                  </span>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="auth-input-modern border-start-0 border-end-0"
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    className="input-group-text bg-transparent border-start-0 text-light text-opacity-50"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '0 12px 12px 0', cursor: 'pointer' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
              </Form.Group>

              <Button
                type="submit"
                className="btn-modern-submit w-100 mb-3"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Signing In...
                  </>
                ) : (
                  'Sign In ➔'
                )}
              </Button>
            </Form>

            <div className="text-center pt-2">
              <span className="text-light text-opacity-75 small">Don't have an account? </span>
              <Link to="/register" className="text-warning fw-bold text-decoration-none small ms-1">
                Create Account
              </Link>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Login;
