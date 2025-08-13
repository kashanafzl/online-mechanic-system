import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './Video.css';

import videoimg from '../../../Asserts/Img/car3.jpeg';
import playicon from '../../../Asserts/Img/playicon.svg';
import video from '../../../Asserts/Img/lvideo.mp4';

export default function Video() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <div className="maindivofvideo">
        <h1 data-aos="fade-up">Our Goals & Achievements <br /> in Auto Repair Services</h1>
        <p data-aos="fade-up" data-aos-delay="100">
          Whether you're a car owner needing urgent repairs, a biker facing mechanical issues, or someone
          looking for trusted vehicle care, our platform is dedicated to connecting you with the most reliable
          and skilled mechanics near you — anytime, anywhere.
        </p>

        <div className="videoimgdiv" data-aos="zoom-in" data-aos-delay="200">
          <img className="videoimg" src={videoimg} alt="Video Thumbnail" />
          <img
            className="playicon"
            src={playicon}
            alt="Play Icon"
            onClick={openModal}
            style={{ cursor: 'pointer' }}
          />
        </div>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close-button" onClick={closeModal}>&times;</span>
            <video
              src={video}
              controls
              autoPlay
              style={{ width: '100%', height: '500px', borderRadius: '10px' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
