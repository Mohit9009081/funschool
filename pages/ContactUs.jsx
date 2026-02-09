import { FaTools, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="font-lato min-h-screen bg-[#FAFAF8] flex items-center justify-center px-4">

      <div className="bg-white max-w-xl w-full p-10 rounded-3xl shadow-xl text-center">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Coming <span className="text-teal-500">Soon</span>
        </h1>

        {/* TEXT */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          We’re currently working on our Contact page to serve you better.
          Very soon, you’ll be able to reach us easily for admissions,
          inquiries, and school visits.
        </p>

        {/* TEMP CONTACT */}
        <div className="space-y-4 text-gray-700">
          <p className="flex items-center justify-center gap-3">
            <FaPhoneAlt className="text-teal-500" />
            <span className="font-semibold">+91 9XXXXXXXXX</span>
          </p>

          <p className="flex items-center justify-center gap-3">
            <FaEnvelope className="text-teal-500" />
            <span className="font-semibold">info@kidslifeplayschool.com</span>
          </p>
        </div>

        {/* BUTTON */}
        <div className="mt-10">
          <a
            href="/"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
          >
            Back to Home
          </a>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;