// "use client";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import Image from "next/image";

// import Camp1 from "../assets/camp1.jpeg";
// import Camp2 from "../assets/camp2.jpeg";
// import Disciple1 from "../assets/nursing.jpg";
// import Disciple2 from "../assets/Discipleship.jpeg";
// import School1 from "../assets/ASP.jpeg";
// import School2 from "../assets/after-school.jpeg";

// export default function Programs() {
//   const programs = [
//     { title: "CAMPING", images: [Camp1, Camp2] },
//     { title: "DISCIPLESHIP", images: [Disciple1, Disciple2] },
//     { title: "AFTER-SCHOOL PROGRAM", images: [School1, School2] },
//   ];

//   return (
//     <section className="py-12 bg-white">
//       <div className="max-w-6xl mx-auto px-6 grid gap-8 md:grid-cols-3">
//         {programs.map((program, idx) => (
//           <div key={idx} className="bg-gray-100 rounded-lg shadow-md overflow-hidden">
//             <Swiper spaceBetween={10} slidesPerView={1} loop>
//               {program.images.map((img, i) => (
//                 <SwiperSlide key={i}>
//                   <Image src={img} alt={program.title} className="w-full h-60 object-cover"/>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//             <div className="bg-flyerDark text-white text-center py-3">
//               <h3 className="font-bold">{program.title}</h3>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import React from "react";
import Slider from "./Slider";

import camp1 from "../assets/camp1.jpeg";
import camp2 from "../assets/camp2.jpeg";
import discipleship1 from "../assets/after-school-proggrame.jpg";
import discipleship2 from "../assets/Discipleship.jpeg";
import school1 from "../assets/ASP.jpeg";
import school2 from "../assets/after-school.jpeg";

export default function Programs() {
  return (
    <section className="py-12 px-6 bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Slider images={[camp1, camp2]} title="CAMPING" />
        <Slider images={[discipleship1, discipleship2]} title="DISCIPLESHIP" />
        <Slider images={[school1, school2]} title="AFTER-SCHOOL PROGRAM" />
      </div>
    </section>
  );
};

// export default Programs;




