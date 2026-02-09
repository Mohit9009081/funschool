import { FaChalkboardTeacher, FaUserShield, FaHeart, FaAward } from "react-icons/fa";

const staffMembers = [
  {
    name: "Jack Daniels",
    role: "Senior Preschool Teacher",
    experience: "8+ Years Experience",
    desc: "Specializes in early childhood development and interactive learning.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Linda Glendell",
    role: "Activity & Creative Head",
    experience: "6+ Years Experience",
    desc: "Expert in art, music, storytelling, and creative engagement.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Kate Dennings",
    role: "Nursery Teacher",
    experience: "5+ Years Experience",
    desc: "Focuses on emotional development and playful learning techniques.",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Kristof Slinghot",
    role: "Junior Kindergarten Teacher",
    experience: "4+ Years Experience",
    desc: "Encourages curiosity, confidence, and early academic skills.",
    img: "https://randomuser.me/api/portraits/men/76.jpg",
  },
];

const OurStaff = () => {
  return (
    <div className="font-lato bg-[#FAFAF8] text-gray-700">

      {/* HERO */}
      <section className="bg-teal-50 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Meet Our <span className="text-teal-600">Caring Team</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg">
          Our teachers and staff are the heart of KidsLife – nurturing young minds
          with love, patience, and professionalism.
        </p>
      </section>


      {/* TEACHING STAFF */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Our Teaching Staff
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffMembers.map((member) => (
              <div
                key={member.name}
                className="bg-[#FAFAF8] rounded-3xl p-6 shadow-md hover:shadow-lg transition"
              >
                {/* Image placeholder */}
                <div className="w-24 h-24 mx-auto rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-3xl mb-4">
         <img className="rounded-full" src={member.img} alt="images" />
                </div>

                <h3 className="text-lg font-bold text-gray-800 text-center">
                  {member.name}
                </h3>
                <p className="text-sm text-teal-600 text-center">
                  {member.role}
                </p>
                <p className="text-xs text-center mt-1">
                  {member.experience}
                </p>

                <p className="text-sm mt-4 text-center leading-relaxed">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* INTRO */}
   
         <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Dedicated Educators, Trusted Caregivers
          </h2>
          <p className="max-w-4xl mx-auto leading-relaxed">
            At KidsLife Play School, we believe that the right teachers make all
            the difference. Our staff members are carefully selected, professionally
            trained, and deeply passionate about early childhood education. They
            create a safe, joyful, and inspiring environment where every child
            feels valued and supported.
          </p>
        </div>
      </section>

      {/* SUPPORT STAFF */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Support & Care Staff
          </h2>
          <p className="max-w-4xl mx-auto leading-relaxed">
            In addition to our teaching team, we have trained support staff,
            caregivers, and helpers who ensure children feel comfortable, safe,
            and cared for throughout the day.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <SupportCard
              icon={<FaUserShield />}
              title="Safety & Security Staff"
              text="Ensures a secure campus and constant supervision."
            />
            <SupportCard
              icon={<FaHeart />}
              title="Caregivers & Helpers"
              text="Assist children with daily routines and emotional care."
            />
            <SupportCard
              icon={<FaAward />}
              title="Administration Team"
              text="Handles admissions, communication, and parent support."
            />
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Training & Professional Development
          </h2>
          <p className="max-w-4xl mx-auto leading-relaxed">
            Our staff members regularly participate in workshops and training
            programs focused on child psychology, safety, first aid, modern
            teaching methods, and classroom management. This ensures we stay
            updated with the latest best practices in early childhood education.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-20 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">
          Learn with Teachers Who Truly Care 💖
        </h2>
        <p className="mb-8">
          Want to know more about our educators or enroll your child?
        </p>
        <a
          href="/contactus"
          className="inline-block bg-white text-teal-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-100 transition"
        >
          Get in Touch
        </a>
      </section>
    </div>
  );
};

const SupportCard = ({ icon, title, text }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md">
    <div className="text-3xl text-orange-500 mb-4">{icon}</div>
    <h3 className="font-bold text-lg text-gray-800 mb-2">{title}</h3>
    <p className="text-sm">{text}</p>
  </div>
);

export default OurStaff;