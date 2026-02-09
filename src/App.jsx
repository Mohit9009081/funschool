import { Route, Routes } from "react-router-dom"
import Frontpage from "./Components/Frontpage"
import Aboutus from "../pages/Aboutus"
import OurStaff from "../pages/OurStaff"
import Admissions from "../pages/Admissions"
import Header from "../pages/Header"
import Gallery from "../pages/Gallery"
import ContactUs from "../pages/ContactUs"
import AdmissionForm from "../pages/AdmissionForm"



const App = () => {
  return (
    <>
    <Header/>
 <Routes>
  <Route path="/" element={<Frontpage />} />
      <Route path="/home" element={<Frontpage />} />
      <Route path="/admission" element={<Admissions/>}/>
    <Route path="/aboutus" element={<Aboutus />} />
    <Route path="/ourstaffs" element={<OurStaff />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/contactus" element={<ContactUs />} />
    <Route path="/admissionform" element={<AdmissionForm />} />
    </Routes>

    </>
  )
}

export default App