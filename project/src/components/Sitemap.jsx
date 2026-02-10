import React, { useState } from "react";
import { GrLocation } from "react-icons/gr";
import { FaSearchLocation } from "react-icons/fa";
import { MdPhoneInTalk } from "react-icons/md";
import { LuMail } from "react-icons/lu";
import { TbMailShare } from "react-icons/tb";


const Sitemap = () => {
  const [isMailHover, setIsMailHover] = useState(false);
  return (
    <div className="min-h-screen px-4 lg:px-20 py-32 relative  ">
      <div className="flex gap-2 bg-black border max-w-50  rounded">
        <div className="bg-black p-2 rounded">
          <GrLocation className="text-white text-xl" />
        </div>
        <div>
          <h1 className="text-2xl  text-white font-bold cursor-default">LOCATION</h1>
        </div>
      </div>
      <div className="  px-1  py-4  h-100 cursor-default">
        <iframe
        className=" rounded border w-full h-full "
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18342.67815361271!2d78.38634343771135!3d17.439602324093244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb972fe66d4711%3A0x7f2d27691ca15313!2sInorbit%20Mall!5e0!3m2!1sen!2sin!4v1769593813677!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
        ></iframe>
        <div  className="flex gap-2 relative top-4">
          <FaSearchLocation className="text-black text-xl relative " />
          <p className="text-black text-sl ">S No. 64, Inorbit Mall, Inorbit Mall Rd, APIIC Software Layout, Mindspace, Madhapur, Hyderabad, Telangana 500081</p>
        </div>
        <div className="flex gap-2 relative top-4">
          <MdPhoneInTalk className="text-black text-xl" />
          <p className="text-black">+91 9874563210</p>
        </div>
        <div className="flex gap-2 relative top-4  w-55 " onMouseEnter={() => setIsMailHover(true)} onMouseLeave={() => setIsMailHover(false)}>
          {isMailHover ? <TbMailShare className="text-black text-2xl relative top-0.5" /> : <LuMail className="text-black text-xl relative top-0.5" />}
          <a href="mailto:noirlinefashion@gmail.com" className="text-black hover:underline">noirlinefashion@gmail.com</a>
        </div>
        
      </div>
    </div>
  );
};

export default Sitemap;
