
// import Image from "next/image";
// import Logo from "../assets/logo.jpeg";

// export default function Navbar() {
//   return (
//     <nav className="flex items-center justify-between px-6 py-4 bg-flyerDark text-white shadow-md">
//       <div className="flex items-center space-x-3">
//         <Image src={Logo} alt="WWAP Logo" width={50} height={50} className="rounded-lg"/>
//         <h1 className="text-lg md:text-xl font-bold tracking-wide">
//           WALK WITH A PURPOSE
//         </h1>
//       </div>
//     </nav>
//   );
// }



import React from "react";
import Logo from "../assets/logo.jpeg";

export default function Navbar() {
  return (
    <header className="bg-flyerDark text-white flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <img src={Logo} alt="WWAP Logo" className="w-12 h-12 rounded-full" />
        <h1 className="font-bold text-lg">WALK WITH A PURPOSE</h1>
      </div>
    </header>
  );
};

// export default Navbar;

