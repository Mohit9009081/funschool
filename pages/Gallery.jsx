import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const images = [
  "/schoolcoverimage.jpg",
  "/summercamp.png",
  "/sportcamp.png",
  "/drawing.png",
  "/musicclass.jpg",
  "/kung fu.jpg",
];

const Gallery = () => {
  return (
    <div className="font-lato bg-[#FAFAF8] text-gray-700">

      {/* HERO */}
      <section className="bg-teal-50 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Our <span className="text-teal-500">Gallery</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg">
          Capturing joyful moments of learning, play, and growth at KidsLife
          Play School.
        </p>
      </section>

      {/* SLIDER */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="overflow-hidden rounded-2xl shadow-lg group">
                  <img
                    src={img}
                    alt="Kids activity"
                    className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* INFO */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Learning Through Fun 🎨
          </h2>
          <p className="leading-relaxed">
            Our gallery reflects the happiness, creativity, and confidence of
            our children. From classroom activities to outdoor play, celebrations,
            and special events — every moment at KidsLife is designed to inspire
            curiosity and joy.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Gallery;