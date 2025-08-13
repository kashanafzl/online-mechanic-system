import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './mainsection.css';

import mainimg from '../../../Asserts/Img/law.svg';

export default function Mainsection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="mainflexdiv">
      <div className="mainimg" data-aos="fade-right">
        <img src={mainimg} alt="Reliable Mechanic Services" />
      </div>

      <div className="maincontentdiv" data-aos="fade-left">
        <h1>Reliable Mechanic <br /> Services Near You</h1>
        <p>Quick, Affordable, and Trusted<br /> Car & Bike Repair Solutions</p>
        <button data-aos="zoom-in" data-aos-delay="300">Find a Mechanic Now</button>
      </div>
    </div>
  );
}
