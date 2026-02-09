import { FaCheckCircle, FaHeart, FaGraduationCap, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
   <>
   
  <div className="font-lato bg-[#FAFAF8] text-gray-700">

      {/* HERO */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            About <span className="text-orange-500">KidsLife</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg">
            A place where learning begins with love, care, creativity, and joy.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Who We Are
            </h2>
            <p className="mb-4 leading-relaxed">
              KidsLife Play School is a nurturing early childhood learning center
              dedicated to providing a safe, joyful, and stimulating environment
              for young learners. We believe that every child is unique and
              deserves personalized attention to grow emotionally, socially,
              and intellectually.
            </p>
            <p className="leading-relaxed">
              Our experienced teachers, engaging curriculum, and child-friendly
              facilities ensure that learning feels like play while laying a
              strong foundation for lifelong success.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md">
            <ul className="space-y-4">
              {[
                "Qualified & caring teachers",
                "Play-based learning system",
                "Safe & hygienic environment",
                "Focus on overall child development",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <FaCheckCircle className="text-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="leading-relaxed">
              Our mission is to create a positive and engaging learning
              environment where children feel loved, confident, and motivated
              to explore the world around them. We aim to develop curiosity,
              creativity, and strong moral values from an early age.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Vision
            </h2>
            <p className="leading-relaxed">
              Our vision is to be a trusted early learning institution that
              empowers children to become confident, responsible, and joyful
              individuals prepared for future academic and life challenges.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Why Choose KidsLife?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Feature
              icon={<FaHeart />}
              title="Child-Centered Care"
              text="We treat every child with love, patience, and respect."
            />
            <Feature
              icon={<FaGraduationCap />}
              title="Early Learning Experts"
              text="Our teachers are trained in early childhood education."
            />
            <Feature
              icon={<FaShieldAlt />}
              title="Safe Environment"
              text="Secure campus with strict safety & hygiene standards."
            />
            <Feature
              icon={<FaCheckCircle />}
              title="Proven Curriculum"
              text="Balanced curriculum focusing on academics & creativity."
            />
          </div>
        </div>
      </section>

      {/* LEARNING APPROACH */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Our Learning Approach
          </h2>
          <p className="max-w-4xl mx-auto text-center leading-relaxed">
            At KidsLife, learning is designed around play, exploration, and
            interaction. We encourage children to ask questions, express
            creativity, and develop social skills through group activities,
            music, art, storytelling, and outdoor play.
          </p>
        </div>
      </section>

      {/* SAFETY */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Safety & Well-Being
          </h2>
          <p className="max-w-4xl mx-auto leading-relaxed">
            Your child’s safety is our top priority. Our facilities are designed
            to be child-friendly, clean, and secure. Regular health checks,
            trained staff, and monitored classrooms ensure a safe and comfortable
            learning environment.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">
          Give Your Child the Best Start in Life 🌱
        </h2>
        <Link
          to="/contactus"
          className="inline-block bg-white text-teal-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-100 transition"
        >
          Contact Us Today
        </Link>
      </section>
    </div>
   </>
  );
};

const Feature = ({ icon, title, text }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md">
    <div className="text-3xl text-orange-500 mb-4">{icon}</div>
    <h3 className="font-bold text-lg text-gray-800 mb-2">{title}</h3>
    <p className="text-sm">{text}</p>
  </div>
);

export default AboutUs;