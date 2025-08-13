import React, { useEffect } from 'react';
import './About.css';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import aboutuspic from '../../Asserts/Img/law.svg'; // Replace with a mechanical image if available
import aboutman from '../../Asserts/Img/law.svg';    // Replace with a mechanic-related image

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="mainaboutdiv">
      <Container fluid>
        <Row className="align-items-center g-4">
          <Col lg={6} md={6} xs={12}>
            <div className="about-text-block" data-aos="fade-right">
              <h2 className="section-title">Our Mission</h2>
              <p className="section-description">
                Our mission is to connect people with **reliable car and bike mechanics nearby**, ensuring quick and professional repair services through an easy-to-use online platform.
              </p>

              <h2 className="section-title">Our Vision</h2>
              <p className="section-description">
                We aim to become the go-to digital platform for locating trusted mechanics by **bridging the gap between vehicle owners and local workshops**, saving time and building trust.
              </p>
            </div>
          </Col>

          <Col lg={6} md={6} xs={12}>
            <div className="aboutus-image-wrapper" data-aos="zoom-in">
              <img src={aboutuspic} alt="About Us Visual" />
            </div>
          </Col>
        </Row>
      </Container>

      <div className="aboutusmainsecdiv">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6} md={6} xs={12}>
              <div className="aboutmanpicdiv" data-aos="fade-up">
                <img src={aboutman} alt="Mechanic Illustration" />
              </div>
            </Col>

            <Col lg={6} md={6} xs={12}>
              <div className="about-text-block" data-aos="fade-left">
                <h2 className="section-title">About Us</h2>
                <p className="section-description">
                  <strong>MechFinder</strong> is a modern web platform built to simplify how users find nearby **car and bike mechanics**. Whether you're dealing with a flat tire or an engine issue, our goal is to help you locate a trusted service provider fast. Backed by smart technology and local data, we ensure convenience, accuracy, and a smooth user experience.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* OPTIONAL RULES OR SERVICE GUIDELINES SECTION */}
      <div className="rules-section" data-aos="fade-up">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="rules-content">
                <h2 className="section-title text-center">Service Commitments</h2>
                <ul className="rules-list">
                  <li><strong>Verified Mechanics:</strong> We ensure all listed mechanics are trusted and reviewed.</li>
                  <li><strong>Fast Response:</strong> Find nearby help when you need it — without delays.</li>
                  <li><strong>Transparent Info:</strong> Clear details about services, pricing, and contact information.</li>
                  <li><strong>User Reviews:</strong> Feedback from real customers to help you choose the best.</li>
                  <li><strong>Bike & Car Support:</strong> Whether two wheels or four — we’ve got you covered.</li>
                  <li><strong>24/7 Access:</strong> The platform is available anytime you need assistance.</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>

      </div>
    </div>
  );
}
