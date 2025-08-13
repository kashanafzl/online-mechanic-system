import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./Testimonails.css";
import { Pagination } from "swiper/modules";

import client1 from "../../../Asserts/Img/m1.jpeg";
import client2 from "../../../Asserts/Img/m2.jpeg";
import client3 from "../../../Asserts/Img/m3.jpeg";

export default function Testimonials() {
  const testimonials = [
    {
      img: client1,
      name: "Athziri",
      feedback: "I found a reliable mechanic within minutes. The platform is easy to use and truly a lifesaver!",
    },
    {
      img: client2,
      name: "Felex",
      feedback: "Quick service and professional mechanics. Highly recommended for anyone facing car troubles.",
    },
    {
      img: client3,
      name: "John",
      feedback: "This service helped me get my bike fixed on the roadside in no time. Really impressed!",
    },
  ];

  return (
    <>
      <div className="poplesaydiv">
        <h1>What Our Clients Say</h1>
      </div>

      <Swiper
        pagination={{ dynamicBullets: true }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {testimonials.map((client, index) => (
          <SwiperSlide key={index}>
            <div className="clientreviewdiv">
              <div>
                <img src={client.img} alt={client.name} />
              </div>
              <div>
                <h3>{client.feedback}</h3>
                <p>{client.name}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
