// export default function Footer() {
//   return (
//     <footer className="bg-flyerDark text-gray-400 text-center py-6 text-sm">
//       Made with ❤️ by NCODIA
//     </footer>
//   );
// }


import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-flyerRed text-white py-10 text-center">
      <div className="max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold">FOR MORE INFORMATION</h3>
        <p className="text-xl">CONTACT ZOLEKA MAJOLA</p>
        <p className="text-3xl font-extrabold mt-2 text-yellow-300">
          073 166 8862
        </p>
      </div>
    </footer>
  );
};

export default Footer;
