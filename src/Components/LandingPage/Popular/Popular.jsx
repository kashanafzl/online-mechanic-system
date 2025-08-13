import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './Popular.css';

import p1 from '../../../Asserts/Img/car3.jpeg';
import p2 from '../../../Asserts/Img/car2.jpeg';
import arrowicon from '../../../Asserts/Img/arrow.svg';

export default function Popular() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className='mainp'>
      <div className="populardiv">

        <div className='popularh1andpdiv' data-aos="fade-up">
          <h1>Popular Mechanic Case Studies</h1>
          <p>
            These stories highlight real-world vehicle issues and how our certified mechanics resolved 
            them efficiently. From emergency repairs to complex diagnostics, see how we keep vehicles running smoothly.
          </p>
        </div>

        {/* First Case Study */}
        <div className="mainpandtext" data-aos="fade-right">
          <div className='p1imddiv'>
            <img src={p1} alt="Brake Repair Case" />
          </div>

          <div>
            <div className='rightpdiv' data-aos="fade-down" data-aos-delay="100">
              <span>14th March, 2024</span>
              <li>Brake Failure</li>
            </div>

            <div className='rightdivh3andp' data-aos="fade-left" data-aos-delay="200">
              <h3>Brake Repair on Highway Emergency</h3>
              <p>
                A customer experienced sudden brake failure while driving on the highway. Using our platform, they quickly located 
                a certified mechanic 3 km away who arrived within 20 minutes. The mechanic replaced the worn-out brake pads and ensured safe driving again.
              </p>
            </div>
          </div>
        </div>

        <div className='arrowdiv' data-aos="zoom-in" data-aos-delay="300">
          <img src={arrowicon} alt="arrow icon" />
        </div>

        <hr />

        {/* Second Case Study */}
        <div className="mainpandtext" data-aos="fade-left">
          <div className='p1imddiv'>
            <img src={p2} alt="Bike Chain Repair" />
          </div>

          <div>
            <div className='rightpdiv' data-aos="fade-down" data-aos-delay="100">
              <span>28th June, 2024</span>
              <li>Bike Repair</li>
            </div>

            <div className='rightdivh3andp' data-aos="fade-right" data-aos-delay="200">
              <h3>Chain Replacement for City Bike</h3>
              <p>
                A delivery rider reported a snapped chain during peak hours. Within minutes of submitting the issue on our app, 
                a local bike mechanic responded, arrived with the right tools, and replaced the chain on-site, minimizing downtime.
              </p>
            </div>
          </div>
        </div>

        <div className='arrowdiv' data-aos="zoom-in" data-aos-delay="300">
          <img src={arrowicon} alt="arrow icon" />
        </div>

        <hr />
      </div>
    </div>
  );
}
