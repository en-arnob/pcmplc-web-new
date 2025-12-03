import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import SlideImg1 from "../assets/slider/1.png";
import SlideImg1m from "../assets/slider/1m.png";
import SlideImg2 from "../assets/slider/2.png";
import SlideImg2m from "../assets/slider/2m.png";
import SlideImg3 from "../assets/slider/3.jpg";
import SlideImg3m from "../assets/slider/3m.jpg";

interface SlideData {
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

const Hero = () => {
  const slides: SlideData[] = [
    {
      desktopImage: SlideImg1,
      mobileImage: SlideImg1m,
      alt: "Cement Manufacturing Plant",
    },
    {
      desktopImage: SlideImg2,
      mobileImage: SlideImg2m,
      alt: "Industrial Construction",
    },
    {
      desktopImage: SlideImg3,
      mobileImage: SlideImg3m,
      alt: "Industrial Construction",
    },
  ];

  return (
    <div className="relative w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        loop={true}
        className="hero-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[375px] md:h-[500px]">
              {/* Desktop Image */}
              <img
                src={slide.desktopImage}
                alt={slide.alt}
                className="hidden md:block w-full h-full object-contain bg-gray-100"
              />
              {/* Mobile Image */}
              <img
                src={slide.mobileImage}
                alt={slide.alt}
                className="block md:hidden w-full h-full object-contain bg-gray-100"
              />
              {/* Optional Overlay */}
              {/* <div className="absolute inset-0 bg-black/20"></div> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        .hero-swiper .swiper-button-next:after,
        .hero-swiper .swiper-button-prev:after {
          font-size: 20px;
        }

        .hero-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
        }
      `}</style>
    </div>
  );
};

export default Hero;
