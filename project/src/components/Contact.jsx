import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CiMail } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { GrLocation } from "react-icons/gr";
import { FaCheckCircle } from "react-icons/fa";
import { MdError } from "react-icons/md";


const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    mail: "",
    subject: "",
    message: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, mail, subject, message } = formData;

    if (!name || !mail || !subject || !message) {
      setErrorMsg("Please fill the form");

      // auto hide after 3 sec
      setTimeout(() => {
        setErrorMsg("");
      }, 3000);

      return;
    }

    setErrorMsg("");
    setShowModal(true);

    setFormData({
      name: "",
      mail: "",
      subject: "",
      message: "",
    });
  };

  const Address = () => {
    navigate("/sitemap");
  };
  return (
    <div className="min-h-screen px-6 lg:px-20 py-32 relative  ">

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 cursor-default">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-4xl font-bold mb-6 ">Get in Touch</h1>

          <p className="text-lg mb-10 max-w-md">
            Have a question? We'd love to hear from you.
            Fill out the form and we'll get back to you soon.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-black p-2 rounded">
                <CiMail className="text-white text-xl" />
              </div>
              <div>
                <p className="text-sm font-semibold">EMAIL</p>
                <p className="text-sm">noirlinefashion@gmail.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-black p-2 rounded">
                <FiPhone className="text-white text-xl" />
              </div>
              <div>
                <p className="text-sm font-semibold">PHONE</p>
                <p className="text-sm">+91 9874563210</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-black p-2 rounded hover:bg-white border ">
                <GrLocation onClick={Address} className="text-white    text-xl hover:cursor-pointer hover:text-black" />
              </div>
              <div>
                <p onClick={Address} className="text-sm font-semibold  cursor-pointer hover:underline hover:text-gray-500 ">ADDRESS</p>
                <p className="text-sm ">Inorbit Mall, Madhapur, Hyderabad, Telangana 500081</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-8 max-w-lg">

            <div>
              <label className="block text-lg mb-2">NAME</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border-2 h-12 px-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-lg mb-2">MAIL</label>
              <input
                type="email"
                name="mail"
                value={formData.mail}
                onChange={handleChange}
                className="w-full border-2 h-12 px-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-lg mb-2">SUBJECT</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border-2 h-12 px-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-lg mb-2">MESSAGE</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border-2 h-32 px-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 bg-black text-white rounded-2xl 
                         hover:bg-gray-300 hover:text-black border-2 cursor-pointer transition "
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>

      {/* THANK YOU MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 text-center">
            <FaCheckCircle className="text-green-600 text-6xl mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">THANK YOU!</h2>
            <p className="text-sm text-gray-600 mb-6">
              We received your message.
              Our team will contact you shortly.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="bg-black text-white px-8 py-2 rounded-full hover:bg-gray-800"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* ❗ TOP RIGHT ERROR ALERT */}
      {errorMsg && (
        <div className="fixed top-6 right-6 z-50">
          <div className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-2xl shadow-lg">
            <div className="bg-white rounded-full p-1">
              <MdError className="text-black w-5 h-5" />
            </div>
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
