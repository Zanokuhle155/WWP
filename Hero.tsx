
// export default function Hero() {
//   return (
//     <section className="relative bg-flyerDark text-white text-center py-16 px-6">
//       <h2 className="text-4xl md:text-5xl font-bold">
//         WALK WITH <span className="text-flyerGreen">A PURPOSE</span>
//       </h2>
//       <ul className="mt-6 text-xl space-y-3">
//         <li className="flex items-center justify-center gap-2">
//           <span className="text-flyerGreen">✔</span> Outreach
//         </li>
//         <li className="flex items-center justify-center gap-2">
//           <span className="text-flyerGreen">✔</span> Servanthood Leadership
//         </li>
//         <li className="flex items-center justify-center gap-2">
//           <span className="text-flyerGreen">✔</span> Youth Ministry
//         </li>
//       </ul>
//     </section>
//   );
// }



import React from "react";
import hero1 from "../assets/hero-pic.jpeg";

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center h-[400px] md:h-[500px]"
      style={{ backgroundImage: `url(${hero1})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          WALK WITH <span className="text-flyerGreen">A PURPOSE</span>
        </h2>
        <ul className="text-lg md:text-xl text-white space-y-2">
          <li>✔ Outreach</li>
          <li>✔ Servanthood Leadership</li>
          <li>✔ Youth Ministry</li>
        </ul>
      </div>
    </section>
  );
};

// export default Hero;
