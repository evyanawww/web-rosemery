"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  {
    title: "Hardware Programming",
    desc: "Programs the robot’s hardware components, especially servo control. The division also ensures the robot’s movements are synchronized with the rhythm of the music.",
    img: "/Roles/PH.png",
    members: [
      { nama: "Paundrakha Bajra Denta", jurusan: "P. Teknik Mekatronika'23", foto: "/Anggota/paundrakha.webp" },
      { nama: "Lucky Andra Putra", jurusan: "Teknik Elektro'24", foto: "/Anggota/luki.webp" },
      { nama: "Eviana Widiyaningsih", jurusan: "P. Teknik Elektronika'25 ", foto: "/Anggota/evi.webp" },
    ],
  },
  {
    title: "Manager",
    desc: "Division for coordinating the entire team including managing planning, supervision, budget plan, and evaluation. Also ensures smooth communication and designs competition strategies.",
    img: "/Roles/Manager.png",
    members: [
    { nama: "Mbak Angel", jurusan: "P. Teknik Elektro'23", foto: "/Anggota/angel.webp" },
    { nama: "Nadiofega Arianto", jurusan: "Teknik Elektro'24", foto: "/Anggota/vegaarianto.webp" },
    ],
  },
  {
    title: "Electronics",
    desc: "Focuses on the robot’s electrical system and wiring. This division ensures proper assembly and wiring connections for stable power distribution and reliable performance.",
    img: "/Roles/Elektronik.png",
    members: [    
    { nama: "Abhinaya Hafiz Saputra", jurusan: "P. Teknik Elektronika'25", foto: "/Anggota/abhin.webp" },
  ],
  },
  {
    title: "Motion Programming",
    desc: "Creates and adjusts hand and foot motions for the robot’s choreography, ensuring smooth transitions and expressive dance performances.",
    img: "/Roles/PM.png",
    members: [
    { nama: "Zahidun Ahmad", jurusan: "Teknik Elektronika'23", foto: "/Anggota/zahidun.webp" },
    { nama: "Muhammad Rafi", jurusan: "Teknik Elektronika'24", foto: "/Anggota/rafi.webp" },
    { nama: "Laelani Kalila", jurusan: "Teknik Elektronika'24", foto: "/Anggota/lae.webp" },
    { nama: "Deco Ardiandra", jurusan: "Teknik Elektro'25", foto: "/Anggota/deco.webp" },
    ],
  },
  {
    title: "Mechanic",
    desc: "Designs and builds the robot’s physical structure, including the frame and drive system. Also in charge of constructing and maintaining the competition arena.",
    img: "/Roles/Mekanik.png",
    members: [
    { nama: "Hendro Wahyu Hendrawan hah?", jurusan: "P. Teknik Elektro'24", foto: "/Anggota/wahyu.webp" },
    ],
  },
  {
    title: "Artistic",
    desc: "Handles the robot’s visual design, costumes, and ornaments to reflect cultural values and create an appealing artistic appearance.",
    img: "/Roles/Artis.png",
    members: [
    { nama: "Ita Purnamasari", jurusan: "Tata Busana'24", foto: "/Anggota/ita.webp" },
    ],
  },
];

const tombol =
  "absolute bottom-3 w-11 h-11 rounded-full bg-pink-600 text-white text-2xl font-bold flex items-center justify-center shadow-lg shadow-pink-500/50 ring-4 ring-pink-200 hover:bg-pink-700 hover:scale-110 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-900";

function RoleCard({ role }) {
  const [index, setIndex] = useState(0); // 0 = penjelasan, 1 dst = anggota
  const total = role.members.length + 1;
  const m = role.members[index - 1];

  return (
    <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-shadow">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 p-6 pb-16 flex flex-col items-center text-center"
        >
          {index === 0 ? (
            <>
              <img src={role.img} alt="" className="w-20 h-20 object-contain mb-4" />
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-700">
                {role.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {role.desc}
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                {role.title}
              </h3>
              <img
                src={m.foto}
                alt={m.nama}
                className="w-40 aspect-[3/4] rounded-2xl object-cover object-top mb-3 ring-1 ring-pink-200"
              />
              <p className="font-semibold text-gray-800">{m.nama}</p>
              <p className="text-sm text-gray-500">{m.jurusan}</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {total > 1 && (
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % total)}
          aria-label={`Selanjutnya, ${role.title}`}
          className={`${tombol} right-3`}
        >
          ›
        </button>
      )}
    </div>
  );
}

export default function RoleSection() {
  return (
    <section id="role" className="relative py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Roles
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              className="min-w-0"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <RoleCard role={role} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}