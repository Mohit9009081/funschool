import { Link } from "react-router-dom";



const Home = () => {
  return (
<>

    <section className="bg-linear-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center  gap-10">
        
        {/* Left Content */}
        <div className="flex-1  text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold    text-gray-800 leading-tight">
            A Fun & Safe Place <br />
            <span className="text-orange-500">For Your Little Stars 🌟</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            KidsLife Play School provides a nurturing environment where
            children learn, play, and grow with confidence and joy.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/contactus"
              className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition"
            >
              Enroll Now 
            </Link>

            <Link
              to="/aboutus"
              className="border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-full font-medium hover:bg-orange-100 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="flex-1 flex justify-center">
          <div className="bg-orange-100 p-2 shadow-md">
            <img
              src="./schoolcoverimage.jpg"
              alt="Kids Playing"
              className="w-100 md:w-200 rounded-3xl "
            />
          </div>
        </div>

      </div>
        <section className=" grid sm:grid-cols-2 lg:grid-cols-4  items-center px-24 py-20 gap-10">

  <div className="flex flex-col items-center  gap-2">
    <img className="w-30 h-30 rounded-full  bg-red-50" src="./activeleaning.jpg" alt="Active Learning" />
    <h2 className="font-Bubblegum-sans font-extrabold text-2xl">Active Learning</h2>
    <p className="text-sm">Curabitur ultrices posuere mattis. Nam ullamcorper, diam sit amet euismod pelleo ntesque, eros risus rhoncus libero, invest tibulum nisl ligula</p>
    
    </div>    
      <div className="flex flex-col items-center  gap-2">
    <img className="w-30 h-30 rounded-full bg-red-50 " src="./musicclass.jpg" alt="Music Class" />
    <h2 className="font-Bubblegum-sans font-extrabold text-2xl">Music Class</h2>
    <p className="text-sm">Curabitur ultrices posuere mattis. Nam ullamcorper, diam sit amet euismod pelleo ntesque, eros risus rhoncus libero, invest tibulum nisl ligula</p>
    
    </div>  
      <div className="flex flex-col items-center  gap-2">
    <img className="w-30 h-30 rounded-full bg-red-50 " src="./yogaclass.jpg" alt="Yoga Class" />
    <h2 className="font-Bubblegum-sans font-extrabold text-2xl">Yoga Class</h2>
    <p className="text-sm">Curabitur ultrices posuere mattis. Nam ullamcorper, diam sit amet euismod pelleo ntesque, eros risus rhoncus libero, invest tibulum nisl ligula</p>
    
    </div>  
      <div className="flex flex-col items-center  gap-2">
    <img className="w-30 h-30 rounded-full bg-red-50 " src="./kung fu.jpg" alt="Kung fu Class" />
    <h2 className="font-Bubblegum-sans font-extrabold text-2xl">Kung fu Class</h2>
    <p className="text-sm">Curabitur ultrices posuere mattis. Nam ullamcorper, diam sit amet euismod pelleo ntesque, eros risus rhoncus libero, invest tibulum nisl ligula</p>
    
    </div>  
     
    </section>
    

    </section>
   
</>
  );
};

export default Home;