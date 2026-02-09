import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { MdEmail} from "react-icons/md";

const Header = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    "Home",
    "About Us",
    "Our Staffs",
    "Gallery",
    "Contact Us",
  ];

  return (
    <header className="w-full shadow-sm">
      
      {/* Top Info Bar */}
      <div className="bg-orange-100 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">
               <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🏆</span>
            <h1 className="text-2xl font-bold text-orange-500">
              Kids<span className="text-green-500">Life</span>
            </h1>
          </Link>
          <div><div className="flex items-center gap-4 text-gray-700">
            <span className="flex font-lato items-center gap-1">
            
              contact@kidslife.com   <MdEmail className="text-orange-500" />
            </span>
            
          </div>

          <div className="flex gap-9 m-2 text-gray-700">
            <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
            <FaTwitter className="hover:text-sky-500 cursor-pointer" />
            <FaYoutube className="hover:text-red-500 cursor-pointer" />
          </div></div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
          
          {/* Logo */}
       

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 font-medium text-gray-700">
            {menuItems.map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase().replace(/\s/g, "")}`}
                  className="hover:text-orange-500 transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            to="/admission"
            className="hidden md:block bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
          >
            Admission Open 
          </Link>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-orange-500"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-orange-50 px-4 pb-4">
            <ul className="flex flex-col gap-4 font-medium text-gray-700">
              {menuItems.map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(/\s/g, "")}`}
                    onClick={() => setOpen(false)}
                    className="block py-2 hover:text-orange-500"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/admission"
              onClick={() => setOpen(false)}
              className="block mt-4 text-center bg-orange-500 text-white py-2 rounded-full"
            >
              Admission Open 
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
