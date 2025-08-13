import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './Our.css';

import o1 from '../../../Asserts/Img/o1.svg';
import o2 from '../../../Asserts/Img/o2.svg';
import o3 from '../../../Asserts/Img/o3.svg';
import o4 from '../../../Asserts/Img/o4.svg';
import o5 from '../../../Asserts/Img/o5.svg';
import o6 from '../../../Asserts/Img/06.svg';

const serviceAreas = [
  { img: o1, title: 'Car Repair', desc: 'Comprehensive repair services for all types of cars, from engine to brakes.' },
  { img: o2, title: 'Bike Service', desc: 'Fast and efficient maintenance and repairs for motorcycles and scooters.' },
  { img: o3, title: 'Engine Diagnostics', desc: 'Advanced diagnostic tools to detect and fix engine issues quickly.' },
  { img: o4, title: 'Roadside Assistance', desc: '24/7 emergency help including towing, jump-starts, and fuel delivery.' },
  { img: o5, title: 'Oil & Filter Change', desc: 'Routine oil change services to keep your vehicle running smoothly.' },
  { img: o6, title: 'Battery Replacement', desc: 'Quick battery checks and replacements at your location.' }
];

export default function OurPractice() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="mainourpracticediv">
      <h1 data-aos="fade-up">Our Service Areas</h1>
      <div className="mainflexoldiv">
        {serviceAreas.map((area, index) => (
          <div
            className="o1maindiv"
            key={index}
            data-aos="zoom-in-up"
            data-aos-delay={index * 100}
          >
            <img src={area.img} alt={area.title} />
            <h2>{area.title}</h2>
            <p>{area.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
