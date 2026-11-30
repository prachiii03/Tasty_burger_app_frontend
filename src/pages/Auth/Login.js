import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Spinner } from 'react-bootstrap';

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
      toast.error('Please fill in both email and password');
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
    <div 
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fff5f5 0%, #fff8f0 100%)',
        paddingTop: '90px',
        paddingBottom: '50px'
      }}
    >
      <style>{`
        .login-card {
          border: none;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease;
        }
        .login-input {
          border-radius: 12px;
          padding: 12px 16px;
          border: 1.5px solid #e2e8f0;
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }
        .login-input:focus {
          border-color: #E31837;
          box-shadow: 0 0 0 4px rgba(227, 24, 55, 0.12);
        }
        .btn-brand {
          background: linear-gradient(135deg, #E31837 0%, #C3070F 100%);
          border: none;
          border-radius: 12px;
          padding: 12px;
          font-weight: 700;
          letter-spacing: 0.5px;
          box-shadow: 0 8px 20px rgba(227, 24, 55, 0.3);
          transition: all 0.3s ease;
        }
        .btn-brand:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(227, 24, 55, 0.4);
          background: linear-gradient(135deg, #C3070F 0%, #8B2632 100%);
        }
      `}</style>

      <div className="container" style={{ maxWidth: '460px' }}>
        <div className="card login-card p-4 p-md-5">
          {/* Logo & Header */}
          <div className="text-center mb-4">
            <div 
              className="d-inline-flex align-items-center justify-content-center text-white fw-bold mb-3 shadow"
              style={{
                width: '64px',
                height: '64px',
                background: 'linear-gradient(135deg, #F7941D 0%, #E31837 100%)',
                borderRadius: '18px',
                fontSize: '26px'
              }}
            >
              🍔
            </div>
            <h3 className="fw-black text-dark mb-1">Welcome Back</h3>
            <p className="text-muted small">Sign in to order your favorite gourmet burgers</p>
          </div>

          {/* Form */}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-secondary">EMAIL ADDRESS</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '12px 0 0 12px' }}>
                  <i className="bi bi-envelope text-muted"></i>
                </span>
                <Form.Control
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="login-input border-start-0"
                  style={{ borderRadius: '0 12px 12px 0' }}
                  disabled={isLoading}
                  required
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <Form.Label className="small fw-bold text-secondary mb-0">PASSWORD</Form.Label>
              </div>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '12px 0 0 12px' }}>
                  <i className="bi bi-lock text-muted"></i>
                </span>
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input border-start-0 border-end-0"
                  disabled={isLoading}
                  required
                />
                <button
                  type="button"
                  className="input-group-text bg-light border-start-0"
                  style={{ borderRadius: '0 12px 12px 0', cursor: 'pointer' }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
                </button>
              </div>
            </Form.Group>

            <Button
              type="submit"
              className="btn-brand w-100 text-white mb-3"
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

          {/* Footer info */}
          <div className="text-center mt-3 pt-3 border-top">
            <span className="text-muted small">Don't have an account? </span>
            <Link to="/register" className="text-danger fw-bold text-decoration-none small">
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
