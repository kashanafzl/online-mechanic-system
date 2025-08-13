import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './Whychoose.css';
import c1 from '../../../Asserts/Img/car3.jpeg';
import c2 from '../../../Asserts/Img/car2.jpeg';
import c3 from '../../../Asserts/Img/car4.jpeg';

export default function Whychoose() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="why-container">
      <div className="whycontent" data-aos="fade-up">
        <h1>Why Choose Us</h1>
      </div>

      <div className="mainparentdivwhy">
        <div className="whycontentdiv" data-aos="zoom-in-up">
          <img src={c1} alt="Certified Mechanics" />
          <h3>Certified Mechanics</h3>
          <p>
            Our team consists of highly trained and certified professionals who can handle all types of vehicle issues — from basic maintenance to advanced repairs.
          </p>
        </div>

        <div className="whycontentdiv" data-aos="zoom-in-up" data-aos-delay="100">
          <img src={c2} alt="Fast Response" />
          <h3>Fast Response</h3>
          <p>
            We value your time. Our mechanics are available around the clock to respond quickly, ensuring you’re never stranded on the road for long.
          </p>
        </div>

        <div className="whycontentdiv" data-aos="zoom-in-up" data-aos-delay="200">
          <img src={c3} alt="Transparent Pricing" />
          <h3>Transparent Pricing</h3>
          <p>
            No hidden charges or surprise bills. We provide clear, upfront pricing so you always know what to expect before the work begins.
          </p>
        </div>
      </div>
    </div>
  );
}
