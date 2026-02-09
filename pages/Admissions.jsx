import { FaChild, FaClipboardList, FaCalendarCheck, FaPhoneAlt } from "react-icons/fa";

const Admissions = () => {
  return (
    <div className="font-lato bg-[#FAFAF8] text-gray-700">

      {/* HERO */}
      <section className="bg-orange-50 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Admissions <span className="text-orange-500">Open</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg">
          Begin your child’s joyful learning journey with KidsLife Play School –
          where learning feels like play.
        </p>
      </section>

      {/* INTRO */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Welcome to KidsLife Admissions
          </h2>
          <p className="max-w-4xl mx-auto leading-relaxed">
            At KidsLife Play School, we believe that every child deserves a safe,
            nurturing, and joyful environment to grow and learn. Our admission
            process is simple, transparent, and parent-friendly. We welcome
            children from diverse backgrounds and focus on their overall
            development – emotionally, socially, and academically.
          </p>
        </div>
      </section>

      {/* AGE CRITERIA */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Age Criteria
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AgeCard title="Play Group" age="1.8 – 2.5 Years" />
            <AgeCard title="Nursery" age="2.5 – 3.5 Years" />
            <AgeCard title="Junior KG" age="3.5 – 4.5 Years" />
            <AgeCard title="Senior KG" age="4.5 – 5.5 Years" />
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Admission Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <ProcessStep
              icon={<FaPhoneAlt />}
              title="Inquiry"
              text="Contact us via phone, website, or visit the campus for initial inquiry."
            />
            <ProcessStep
              icon={<FaClipboardList />}
              title="Form Submission"
              text="Fill out the admission form and submit required documents."
            />
            <ProcessStep
              icon={<FaChild />}
              title="Child Interaction"
              text="A friendly interaction to understand your child better."
            />
            <ProcessStep
              icon={<FaCalendarCheck />}
              title="Confirmation"
              text="Admission confirmation after successful verification."
            />
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Documents Required
          </h2>

          <ul className="max-w-3xl mx-auto space-y-4 text-lg">
            <li>✅ Birth Certificate (Copy)</li>
            <li>✅ Passport Size Photographs (Child & Parents)</li>
            <li>✅ Address Proof</li>
            <li>✅ Medical / Vaccination Record (if available)</li>
            <li>✅ Previous School Record (if applicable)</li>
          </ul>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Why Choose KidsLife?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <WhyCard text="Experienced & Caring Teachers" />
            <WhyCard text="Safe & Child-Friendly Campus" />
            <WhyCard text="Activity-Based Learning" />
            <WhyCard text="Strong Parent-Teacher Communication" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-20 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Enroll Your Child? 🌈
        </h2>
        <p className="mb-8">
          Contact us today to book a school visit or get admission details.
        </p>
        <a
          href="/admissionform"
          className="inline-block bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-100 transition"
        >
          Apply for Admission
        </a>
      </section>

    </div>
  );
};

const AgeCard = ({ title, age }) => (
  <div className="bg-[#FAFAF8] p-6 rounded-2xl shadow-md text-center">
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-teal-600 font-semibold">{age}</p>
  </div>
);

const ProcessStep = ({ icon, title, text }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md text-center">
    <div className="text-3xl text-teal-600 mb-4">{icon}</div>
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-sm">{text}</p>
  </div>
);

const WhyCard = ({ text }) => (
  <div className="bg-[#FAFAF8] p-6 rounded-2xl shadow-md font-semibold">
    {text}
  </div>
);

export default Admissions;