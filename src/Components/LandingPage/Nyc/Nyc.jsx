import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './Nyc.css';
import nycimg from '../../../Asserts/Img/car1.jpeg'; // Mechanic-themed image

export default function Nyc() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="mainnycdiv">
      <div className="nycimg" data-aos="fade-right">
        <img src={nycimg} alt="Reliable Mechanic Services" />
      </div>

      <div className="nyccontent" data-aos="fade-left" data-aos-delay="300">
        <h1>Need Immediate <br /> Car or Bike Repair?</h1>
        <p>
          Welcome to AutoAssist — your trusted partner for on-the-go mechanic services. 
          Whether it's a flat tire, engine trouble, or routine maintenance, our expert mechanics 
          are ready to help you anytime, anywhere. Quick, reliable, and hassle-free service is just a click away.
        </p>
      </div>
    </div>
  );
}
