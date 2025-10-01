import { useState } from "react";
import { LuMenu } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Nav() {
  const [menu, setMenu] = useState(false);

  const links = [
    { name: "Home", to: "/" },
    { name: "Waterfall", to: "/waterfall" },
    { name: "Mountain", to: "/mountain" },
    { name: "Park", to: "/park" },
    { name: "Beach", to: "/beach" },
    { name: "Scenic", to: "/scenic" },
  ];

  return (
    <div className="relative">
      {/* Desktop Navbar */}
      <nav className="hidden lg:flex fixed top-0 left-0 w-full h-[80px] bg-white/80 backdrop-blur-md shadow-md items-center px-10 z-50">
        <div className="flex-1 text-3xl font-bold text-blue-600 tracking-wide">
          Natural Place In Cambodia
        </div>
        <ul className="flex space-x-8 text-lg font-medium">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="relative px-2 py-1 transition group"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Navbar */}
      <nav className="flex lg:hidden fixed top-0 left-0 w-full h-[70px] bg-white/80 backdrop-blur-md shadow-md items-center px-5 justify-between z-50">
        <h1 className="text-2xl font-bold text-green-700">ទេសចរណ៍កម្ពុជា</h1>

        <div
          className="text-3xl cursor-pointer text-blue-600"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <MdClose /> : <LuMenu />}
        </div>
      </nav>

      {/* Mobile Slide Menu */}
      <AnimatePresence>
        {menu && (
          <>
            {/* Background Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            ></motion.div>

            {/* Slide Menu */}
            <motion.div
              className="fixed top-0 left-0 w-[70%] sm:w-[50%] h-full bg-white shadow-lg z-50 flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
              <div className="px-5 py-6 border-b text-2xl font-bold text-blue-600">
                Explore Cambodia
              </div>
              <ul className="flex flex-col mt-6 space-y-6 px-6 text-lg font-medium">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="block w-full hover:text-blue-500 transition"
                      onClick={() => setMenu(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto p-6 text-sm text-gray-500">
                © 2025 Cambodia Travel. All rights reserved.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
