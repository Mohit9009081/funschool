
import {
  FaBook,
  FaFutbol,
  FaPaintBrush,
  FaUserCog,
  FaSwimmer,
  FaMusic,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Autoplay } from "swiper/modules";


const Facility = () => {
  return (
    <section className="bg-teal-600 text-white relative overflow-hidden font-lato">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-extrabold mb-20">
            Play As You Learn
          </h2>

          <div className="grid sm:grid-cols-2 gap-18">
            <Feature icon={<FaBook />} title="English Summer Camp" />
            <Feature icon={<FaFutbol />} title="Sports Camp" />
            <Feature icon={<FaPaintBrush />} title="Drawing & Painting" />
            <Feature icon={<FaUserCog />} title="Personalizing" />
            <Feature icon={<FaSwimmer />} title="Swimming Camp" />
            <Feature icon={<FaMusic />} title="Sing & Dance" />
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div className="mx-auto w-full max-w-md">
  <Swiper
      modules={[Autoplay]}
      spaceBetween={10}
      slidesPerView={1}
      autoplay={{ delay: 3000 }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide>
        <img className="rounded-2xl w-100" src="./summercamp.png" alt="" />
      </SwiperSlide>
      <SwiperSlide>
        <img className="rounded-2xl w-100" src="./sportcamp.png" alt="" />
      </SwiperSlide>
      <SwiperSlide>
        <img className="rounded-2xl w-100" src="./drawing.png" alt="" />
      </SwiperSlide>
    
    </Swiper>




        </div>
     
      </div>

      {/* Decorative Clouds */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-white/10 rounded-t-full" />
    </section>
  );
};

const Feature = ({ icon, title }) => (
  <div className="flex gap-4">
    <div className="bg-white text-teal-600 p-4 rounded-full text-xl">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-lg">{title}</h4>
      <p className="text-sm text-white/80">
        Nam ullamcorper diam sit amet euismod pellentesque.
      </p>
    </div>
  </div>
);

export default Facility