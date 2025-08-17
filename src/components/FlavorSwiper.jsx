import { flavorlists } from "../constants";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const FlavorSwiper = () => {
  return (
    <div className="w-full overflow-hidden px-6 lg:px-10 py-8">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={45}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: true,
        }}
        speed={1000}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {flavorlists.map((flavor) => (
          <SwiperSlide key={flavor.name}>
            <div className="relative w-full h-[57vh] md:h-[60vh] xl:h-[70vh] rounded-xl overflow-hidden bg-gray-100">
              {/* Background */}
              <img
                src={`/images/${flavor.color}-bg.svg`}
                alt=""
                className="absolute inset-0 h-full w-full object-cover z-10"
              />

              {/* Drink */}
              <img
                src={`/images/${flavor.color}-drink.webp`}
                alt=""
                className="absolute bottom-[15%] xl:bottom-[13%] left-1/2 -translate-x-1/2 w-[60%] z-20"
              />

              {/* Elements */}
              <img
                src={`/images/${flavor.color}-elements.webp`}
                alt=""
                className="absolute top-0 left-0 w-full h-auto z-30"
              />

              {/* Flavor Name */}
              <h1 className="absolute bottom-4 xl:bottom-6 left-1/2 -translate-x-1/2 text-lg xl:text-xl 2xl:text-2xl font-bold text-gray-800 z-40 text-center w-full">
                {flavor.name}
              </h1>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FlavorSwiper;
