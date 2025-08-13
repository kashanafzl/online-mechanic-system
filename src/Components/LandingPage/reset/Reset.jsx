import React, { useState } from 'react';
import './Reset.css';
import { useParams, useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import signuptolawyer from '../../../Asserts/Img/law.svg';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Reset() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/api/v1/auth/reset-password/${token}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password, confirmPassword }),
      });

      const data = await response.json();

      if (!data.success) {
        toast.error(data.message || 'Reset failed');
        return;
      }

      toast.success('Password reset successful!');
      setPassword('');
      setConfirmPassword('');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };

  return (
    <div>
      <ToastContainer />
      <Container fluid>
        <Row>
          <Col lg={5} md={12} id="maindiv-forgotpassword">
            <img className="img-fluid" src={signuptolawyer} alt="Reset Password" />
          </Col>

          <Col lg={7} md={12}>
            <div className="leftsidemain-forgotpassword">
              <div className="createaccounth4andpdiv">
                <h4>Reset Password</h4>
                <p>Enter your new password to reset your account.</p>

                <form onSubmit={handleReset}>
                  <div className="smallandinputmaindiv1">
                    <small>New Password</small>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <div className="smallandinputmaindiv1">
                    <small>Confirm Password</small>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>

                  <button id="signbtn" type="submit">Reset Password</button>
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
