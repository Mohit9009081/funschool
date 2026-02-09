const staffData = [
  {
    name: "Jack Daniels",
    role: "Senior Preschool Teacher",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Linda Glendell",
    role: "Activity & Creative Head",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Kate Dennings",
    role: "Children Diet",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Kristof Slinghot",
    role: "Nursery Teacher ",
    img: "https://randomuser.me/api/portraits/men/76.jpg",
  },
];

const Staffs = () => {
  return (
    <section className=" bg-linear-to-b from-orange-50 to-white py-20 font-lato">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-800">
          Our Staffs
        </h2>

        {/* Decorative Dots */}
        <div className="flex justify-center items-center gap-2 mt-4 mb-12">
          <span className="w-2 h-2 bg-orange-400 rounded-full" />
          <span className="w-2 h-2 bg-teal-400 rounded-full" />
          <span className="w-3 h-3 bg-orange-500 rounded-full" />
          <span className="w-2 h-2 bg-teal-400 rounded-full" />
          <span className="w-2 h-2 bg-orange-400 rounded-full" />
        </div>

        {/* Staff Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {staffData.map((staff, index) => (
            <div key={index} className="text-center">

              {/* Hexagon Image */}
              <div className="relative mx-auto w-44 h-48">
                <div className="absolute inset-0 bg-white clip-hexagon shadow-md" />
                <img
                  src={staff.img}
                  alt={staff.name}
                  className="absolute inset-2 w-[90%] h-[90%] object-cover clip-hexagon"
                />
              </div>

              {/* Info */}
              <h3 className="mt-6 text-xl font-bold text-gray-800">
                {staff.name}
              </h3>

              <p className="text-orange-500 font-semibold">
                {staff.role}
              </p>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed px-4">
               Encourages curiosity, confidence, and early academic skills.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staffs;