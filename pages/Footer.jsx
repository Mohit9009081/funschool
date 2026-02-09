import {
  FaCheck,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="font-lato bg-[#FAFAF8] text-gray-700 relative">
      
      {/* Top Cloud Border */}
      <div className="absolute top-0 left-0 w-full h-8 bg-white rounded-b-full" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

        {/* About */}
        <div>
          <FooterTitle title="About Kids Life" color="bg-red-400" />
          <p className="mt-6 text-sm leading-relaxed">
            Happy <span className="text-orange-500 font-semibold">Kids Life</span>{" "}
            comes with powerful theme options, which empowers you to quickly
            and easily build incredible store.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            {[
              "English Grammar Class",
              "Music class",
              "Swimming & Karate",
              "Lot of HTML Styles",
              "Unique News Page Design",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FaCheck className="text-teal-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Latest Posts */}
        <div>
          <FooterTitle title="Latest Post" color="bg-green-400" />
          <div className="mt-6 space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-4">
                <img
                  src={`https://i.pravatar.cc/60?img=${i + 10}`}
                  alt="post"
                  className="w-14 h-14 rounded-md"
                />
                <div>
                  <p className="font-semibold text-sm">
                    Amazing post with all goodies
                  </p>
                  <span className="text-xs text-gray-500">
                    feb05 ,  2026
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Twitter Feeds (Static Text Version) */}
        <div>
          <FooterTitle title="Twitter Feeds" color="bg-yellow-400" />
          <p className="mt-6 text-sm text-gray-500">
            Twitter feed integration can be added here later using API.
          </p>
        </div>

        {/* Contact */}
        <div>
          <FooterTitle title="Contact" color="bg-blue-500" />

          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="text-teal-500 mt-1" />
             9009 Narmadapuram Madhya pradesh 
            </li>
            <li className="flex gap-3">
              <FaPhoneAlt className="text-teal-500 mt-1" />
              (07574) 252050
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="text-teal-500 mt-1" />
              kidslife@somemail.com
            </li>
          </ul>

          {/* Subscribe */}
          <div className="mt-8">
            <p className="font-bold mb-3">WE'RE SOCIAL</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 border rounded-l-md focus:outline-none"
              />
              <button className="bg-teal-500 text-white px-4 rounded-r-md hover:bg-teal-600">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © 2026 Kids Life. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-sm">Follow us</span>
            <FaFacebookF className="cursor-pointer hover:text-orange-300" />
            <FaTwitter className="cursor-pointer hover:text-orange-300" />
            <FaGooglePlusG className="cursor-pointer hover:text-orange-300" />
            <FaPinterestP className="cursor-pointer hover:text-orange-300" />
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterTitle = ({ title, color }) => (
  <div>
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <div className={`h-1 w-24 ${color} rounded-full mt-2`} />
  </div>
);

export default Footer;