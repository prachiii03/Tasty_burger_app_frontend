import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Spinner, Row, Col } from 'react-bootstrap';
import BurgerImg from '../../assets/hero/burger-removebg-preview.png';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    try {
      await register(name, email, password);
      toast.success('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-screen-wrapper">
      <style>{`
        .register-screen-wrapper {
          min-height: 100vh;
          height: 100vh;
          overflow: hidden;
          background: radial-gradient(circle at 85% 80%, #2b0b10 0%, #170407 50%, #0a0103 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
        }

        .glow-shape-1 {
          position: absolute;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(227, 24, 55, 0.35) 0%, transparent 70%);
          border-radius: 50%;
          bottom: -90px;
          right: -90px;
          filter: blur(55px);
          animation: pulseGlow 6s infinite alternate ease-in-out;
        }
        .glow-shape-2 {
          position: absolute;
          width: 380px;
          height: 380px;
          background: radial-gradient(circle, rgba(247, 148, 29, 0.25) 0%, transparent 70%);
          border-radius: 50%;
          top: -70px;
          left: -70px;
          filter: blur(55px);
          animation: pulseGlow 5s infinite alternate-reverse ease-in-out;
        }

        @keyframes pulseGlow {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.15); opacity: 0.95; }
        }

        .auth-master-box {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 28px;
          width: 100%;
          max-width: 980px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }

        .floating-auth-burger {
          animation: burgerFloat 4.5s ease-in-out infinite alternate;
          filter: drop-shadow(0 25px 35px rgba(0, 0, 0, 0.65));
          max-height: 300px;
          width: auto;
          transition: transform 0.4s ease;
        }
        .floating-auth-burger:hover {
          transform: scale(1.05) rotate(2deg);
        }

        @keyframes burgerFloat {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-16px) rotate(-2deg); }
        }

        .auth-input-modern {
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(255, 255, 255, 0.18) !important;
          color: #fff !important;
          border-radius: 12px;
          padding: 10px 14px;
          font-size: 0.92rem;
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
          padding: 12px;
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
          background: linear-gradient(145deg, rgba(227, 24, 55, 0.2) 0%, rgba(139, 38, 50, 0.35) 100%);
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          padding: 35px;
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
          {/* Left Visual Burger Showcase */}
          <Col md={5} className="d-none d-md-flex side-branding-panel">
            <span className="badge rounded-pill px-3 py-2 text-warning mb-3" style={{ background: 'rgba(247, 148, 29, 0.2)', border: '1px solid rgba(247, 148, 29, 0.4)' }}>
              🎁 Exclusive 20% OFF
            </span>
            <img 
              src={BurgerImg} 
              alt="Tasty Burger" 
              className="img-fluid floating-auth-burger mb-3" 
            />
            <h4 className="fw-bold text-white mb-1">Join the Foodie Club</h4>
            <p className="text-light text-opacity-75 small mb-0" style={{ maxWidth: '280px' }}>
              Create an account & get flat 20% off on your first order with lightning fast delivery!
            </p>
          </Col>

          {/* Right Register Form */}
          <Col md={7} className="p-4 p-md-5 d-flex flex-column justify-content-center">
            <div className="mb-3">
              <span className="badge bg-danger rounded-pill px-3 py-1 mb-2 fw-semibold">
                Get Started
              </span>
              <h2 className="fw-black text-white mb-1">Create an Account</h2>
              <p className="text-light text-opacity-75 small mb-0">
                Fill in your details to begin ordering your favourite food
              </p>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-2">
                <Form.Label className="small fw-bold text-light text-opacity-75 mb-1" style={{ fontSize: '0.78rem' }}>FULL NAME</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 text-light text-opacity-50" style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '12px 0 0 12px' }}>
                    <i className="bi bi-person"></i>
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-input-modern border-start-0"
                    style={{ borderRadius: '0 12px 12px 0' }}
                    disabled={isLoading}
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label className="small fw-bold text-light text-opacity-75 mb-1" style={{ fontSize: '0.78rem' }}>EMAIL ADDRESS</Form.Label>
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

              <Row className="g-2 mb-3">
                <Col sm={6}>
                  <Form.Group>
                    <Form.Label className="small fw-bold text-light text-opacity-75 mb-1" style={{ fontSize: '0.78rem' }}>PASSWORD</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0 text-light text-opacity-50" style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '12px 0 0 12px' }}>
                        <i className="bi bi-lock"></i>
                      </span>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 6 chars"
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
                </Col>

                <Col sm={6}>
                  <Form.Group>
                    <Form.Label className="small fw-bold text-light text-opacity-75 mb-1" style={{ fontSize: '0.78rem' }}>CONFIRM</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0 text-light text-opacity-50" style={{ borderColor: 'rgba(255, 255, 255, 0.18)', borderRadius: '12px 0 0 12px' }}>
                        <i className="bi bi-shield-check"></i>
                      </span>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Repeat password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="auth-input-modern border-start-0"
                        style={{ borderRadius: '0 12px 12px 0' }}
                        disabled={isLoading}
                        required
                      />
                    </div>
                  </Form.Group>
                </Col>
              </Row>

              <Button
                type="submit"
                className="btn-modern-submit w-100 mb-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account ➔'
                )}
              </Button>
            </Form>

            <div className="text-center pt-2">
              <span className="text-light text-opacity-75 small">Already have an account? </span>
              <Link to="/login" className="text-warning fw-bold text-decoration-none small ms-1">
                Sign In
              </Link>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Register;
