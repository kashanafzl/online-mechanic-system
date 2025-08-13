import React, { useState } from 'react';
import './Forgotpassword.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import signuptolawyer from '../../../Asserts/Img/law.svg';
import { useNavigate } from 'react-router-dom';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error('Please enter your email address.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/v1/auth/reset-password-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
        credentials: 'include',
      });

      const data = await response.json();

      if (!data.success) {
        toast.error(data.message || 'Something went wrong.');
        return;
      }

      toast.success(data.message || 'Reset link sent successfully!');
      setEmail('');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error('Password reset error:', error);
      toast.error('Password reset failed. Please try again.');
    }
  };

  return (
    <div>
      <ToastContainer />
      <Container fluid>
        <Row>
          <Col lg={5} md={12} id="maindiv-forgotpassword">
            <img className="img-fluid" src={signuptolawyer} alt="Forgot Password" />
          </Col>

          <Col lg={7} md={12}>
            <div className="leftsidemain-forgotpassword">
              <div className="createaccounth4andpdiv">
                <h4>Forgot Password</h4>
                <p>Enter your email to receive a password reset link.</p>

                <form onSubmit={handleReset}>
                  <div className="smallandinputmaindiv1">
                    <small>Email Address</small>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <button id="signbtn" type="submit">
                    Send Reset Link
                  </button>
                </form>

                <div className="back-to-login">
                  <span onClick={() => navigate('/login')}>← Back to Login</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
