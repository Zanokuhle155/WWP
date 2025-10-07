// export default function Info() {
//   return (
//     <section className="bg-white py-12 px-6 text-center max-w-4xl mx-auto">
//       <p className="text-gray-800 text-lg leading-relaxed">
//         Are you young, between the age of 18 and 25 years, passionate about children and Youth Ministry? 
//         <span className="font-bold text-flyerDark"> WALK WITH A PURPOSE (WWAP) </span> 
//         is looking for you to give a year of your life as a volunteer.
//       </p>
//       <p className="mt-6 text-gray-700 font-semibold">In the process you’ll learn:</p>
//       <ul className="mt-4 text-gray-600 space-y-2">
//         <li>* Running an After-School program</li>
//         <li>* Camps</li>
//         <li>* Discipleship</li>
//         <li>* Outreach</li>
//         <li>* Servanthood Leadership</li>
//       </ul>
//     </section>
//   );
// }

import React from "react";

export default function Info() {
  return (
    <section className="py-10 px-6 text-gray-800 bg-white">
      <p className="max-w-3xl mx-auto text-center leading-relaxed">
        Are you young, between the age of 18 and 25 years, passionate about
        children and Youth Ministry? WALK WITH A PURPOSE (WWAP) is looking for
        you to give a year of your life as a volunteer. In the process you’ll
        learn:
      </p>
      <ul className="mt-4 max-w-2xl mx-auto text-left list-disc list-inside text-gray-700">
        <li>Running an After-School program</li>
        <li>Camps</li>
        <li>Discipleship</li>
        <li>Outreach</li>
        <li>Servanthood Leadership</li>
      </ul>
    </section>
  );
};

// export default InfoBlock;
