// import Image from "next/image";
// // import BgContact from "../assets/PstM.png";

// export default function Contact() {
//   return (
//     <section id="contact" className="relative py-24">
//       {/* Background */}
//       {/* <Image
//         src={BgContact}
//         alt="Contact Background"
//         fill
//         className="object-cover brightness-75"
//       /> */}
//       <div className="absolute inset-0 bg-green-900/60" />

//       {/* Content */}
//       <div className="relative z-10 max-w-2xl mx-auto text-center text-white px-6">
//         <h2 className="text-4xl font-bold">Get In Touch</h2>
//         <p className="mt-4 text-lg">We’d love to connect with you. Send us a message below.</p>

//         <form className="mt-10 space-y-4">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full p-4 rounded-lg border border-gray-300 text-black"
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             className="w-full p-4 rounded-lg border border-gray-300 text-black"
//           />
//           <textarea
//             placeholder="Your Message"
//             rows={4}
//             className="w-full p-4 rounded-lg border border-gray-300 text-black"
//           ></textarea>
//           <button
//             type="submit"
//             className="px-8 py-4 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }

export default function Contact() {
  return (
    <section className="bg-flyerRed text-white text-center py-12 px-6">
      <h3 className="text-2xl font-bold">FOR MORE INFORMATION</h3>
      <p className="text-lg mt-2">CONTACT ZOLEKA MAJOLA</p>
      <p className="text-4xl font-extrabold mt-4 text-yellow-300">0731668862</p>
    </section>
  );
}

