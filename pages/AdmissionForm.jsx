import { useState } from "react";
import { submitAdmissionForm } from "../services/formservices.js";

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    childName: "",
    dob: "",
    gender: "",
    program: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    email: "",
    address: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // 🔁 BACKEND FIELD MATCH
      const payload = {
        childName: formData.childName,
        dateOfBirth: formData.dob, // IMPORTANT
        gender: formData.gender,
        program: formData.program,
        fatherName: formData.fatherName,
        motherName: formData.motherName,
        mobile: formData.mobile,
        email: formData.email,
        address: formData.address,
        message: formData.message,
      };

      const res = await submitAdmissionForm(payload);

      alert(res.message || "Admission form submitted successfully!");

      // reset form
      setFormData({
        childName: "",
        dob: "",
        gender: "",
        program: "",
        fatherName: "",
        motherName: "",
        mobile: "",
        email: "",
        address: "",
        message: "",
      });

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-lato bg-[#FAFAF8] text-gray-700">

      {/* HERO */}
      <section className="bg-orange-50 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Admission <span className="text-orange-500">Form</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto">
          Please fill in the details carefully. Our team will contact you soon.
        </p>
      </section>

      {/* FORM */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-10 rounded-3xl shadow-lg"
          >
            {/* CHILD DETAILS */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Child Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Child Full Name"
                name="childName"
                value={formData.childName}
                onChange={handleChange}
                required
              />

              <Input
                label="Date of Birth"
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />

              <Select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                options={["Male", "Female", "Other"]}
                required
              />

              <Select
                label="Program Applying For"
                name="program"
                value={formData.program}
                onChange={handleChange}
                options={[
                  "Play Group",
                  "Nursery",
                  "Junior KG",
                  "Senior KG",
                ]}
                required
              />
            </div>

            {/* PARENT DETAILS */}
            <h2 className="text-2xl font-bold text-gray-800 mt-12 mb-6">
              Parent / Guardian Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Father's Name"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                required
              />

              <Input
                label="Mother's Name"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                required
              />

              <Input
                label="Mobile Number"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* ADDRESS */}
            <h2 className="text-2xl font-bold text-gray-800 mt-12 mb-6">
              Address
            </h2>

            <Textarea
              label="Full Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            {/* MESSAGE */}
            <h2 className="text-2xl font-bold text-gray-800 mt-12 mb-6">
              Additional Information
            </h2>

            <Textarea
              label="Message (Optional)"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />

            {/* SUBMIT */}
            <div className="text-center mt-10">
              <button
                type="submit"
                disabled={loading}
                className="bg-orange-500 text-white px-10 py-3 rounded-full font-semibold hover:bg-orange-600 transition disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Admission Form"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="block mb-2 font-semibold">{label}</label>
    <input
      {...props}
      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="block mb-2 font-semibold">{label}</label>
    <select
      {...props}
      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
    >
      <option value="">Select</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div>
    <label className="block mb-2 font-semibold">{label}</label>
    <textarea
      {...props}
      rows="4"
      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
    />
  </div>
);

export default AdmissionForm;