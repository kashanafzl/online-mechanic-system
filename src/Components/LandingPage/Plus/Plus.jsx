import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Plus.css';

export default function Plus() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div>
      <div className="mainflexplus">
        <div className="plusdiv" data-aos="fade-up" data-aos-delay="0">
          <h1>1500+</h1>
          <p>Satisfied Vehicle Owners</p>
        </div>

        <div className="plusdiv" data-aos="fade-up" data-aos-delay="100">
          <h1>120+</h1>
          <p>Certified Mechanics</p>
        </div>

        <div className="plusdiv" data-aos="fade-up" data-aos-delay="200">
          <h1>900+</h1>
          <p>Successful Repairs</p>
        </div>

        <div className="plusdiv" data-aos="fade-up" data-aos-delay="300">
          <h1>300+</h1>
          <p>Emergency Rescues</p>
        </div>
      </div>
    </div>
  );
}
