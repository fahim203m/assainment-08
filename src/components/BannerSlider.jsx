"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function BannerSlider() {
  return (
    <div className="my-10">
      <Swiper>
        <SwiperSlide>
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
            alt="tile"
            className="w-full h-[400px] object-cover rounded-xl"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
            alt="tile"
            className="w-full h-[400px] object-cover rounded-xl"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}