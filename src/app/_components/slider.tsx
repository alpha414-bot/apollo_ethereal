"use client";

import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

export default function Slick(config: Settings) {
  return (
    <div className="relative">
      <Slider
        // {...settings}
        {...{
          arrows: false,
          dots: false,
          autoplay: true,
          autoplaySpeed: 2000,
          slidesToScroll: 3,
          slidesToShow: 3,
          swipe: true,
          responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 3,
              },
            },
            {
              breakpoint: 600,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
              },
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
              },
            },
          ],
          customPaging: () => <div></div>,
          dotsClass: "py-2",
          appendDots: (dots: React.ReactNode[]) => (
            <div>
              <ul className="custom-slick-dot">{dots}</ul>
            </div>
          ),
          ...config,
        }}
      />
    </div>
  );
}
