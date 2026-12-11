
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <div className="text-black w-full">

//       {/* Top Offer Banner */}
//       <div className="text-center font-semibold text-base md:text-lg py-2 bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-500">
//         <p>
//           Exclusive Price Drop! Hurry,{' '}
//           <span className="underline underline-offset-2">
//             Offer Ends Soon!
//           </span>
//         </p>
//       </div>

//       {/* Main Navbar */}
//       <nav className="relative h-[70px] flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-transparent text-white transition-all shadow-none">

//         {/* Logo */}
//         <Link to="/">
//           <span className="text-2xl font-bold tracking-wide text-white">
//             SCMSC
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <ul className="hidden md:flex items-center text-lg font-medium space-x-14 md:pl-28">
//           <li>
//             <Link to="/" className="hover:underline">
//               Home
//             </Link>
//           </li>

//           <li>
//             <a href="#" className="hover:underline">
//               Services
//             </a>
//           </li>

//           <li>
//             <a href="#" className="hover:underline">
//               Portfolio
//             </a>
//           </li>

//           <li>
//             <a href="#" className="hover:underline">
//               Pricing
//             </a>
//           </li>
//         </ul>

//         {/* Desktop Get Started Button */}
//         <Link
//           to="/login"
//           className="hidden md:inline border border-white text-white hover:bg-white hover:text-black ml-24 px-12 py-3 text-lg rounded-full active:scale-95 transition-all"
//         >
//           Get started
//         </Link>

//         {/* Mobile Menu Toggle */}
//         <button
//           aria-label="Toggle menu"
//           aria-expanded={menuOpen}
//           type="button"
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="menu-btn inline-block md:hidden active:scale-90 transition"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             width="30"
//             height="30"
//             viewBox="0 0 30 30"
//             fill="white"
//           >
//             <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
//           </svg>
//         </button>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="absolute top-[70px] left-0 w-full bg-black bg-opacity-90 shadow-sm p-6 md:hidden z-50">

//             <ul className="flex flex-col space-y-5 text-lg font-medium">

//               <li>
//                 <Link
//                   to="/"
//                   onClick={() => setMenuOpen(false)}
//                   className="text-white"
//                 >
//                   Home
//                 </Link>
//               </li>

//               <li>
//                 <a
//                   href="#"
//                   onClick={() => setMenuOpen(false)}
//                   className="text-white"
//                 >
//                   Services
//                 </a>
//               </li>

//               <li>
//                 <a
//                   href="#"
//                   onClick={() => setMenuOpen(false)}
//                   className="text-white"
//                 >
//                   Portfolio
//                 </a>
//               </li>

//               <li>
//                 <a
//                   href="#"
//                   onClick={() => setMenuOpen(false)}
//                   className="text-white"
//                 >
//                   Pricing
//                 </a>
//               </li>

//             </ul>

//             {/* Mobile Get Started Button */}
//             <Link
//               to="/login"
//               onClick={() => setMenuOpen(false)}
//               className="inline-flex items-center justify-center border border-white text-white mt-6 text-lg font-medium hover:bg-white hover:text-black active:scale-95 transition-all w-44 h-12 rounded-full"
//             >
//               Get started
//             </Link>

//           </div>
//         )}

//       </nav>
//     </div>
//   );
// };

// export default Navbar;



import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <div className="text-black w-full">

            {/* Top Offer Banner */}
            <div className="text-center font-semibold text-base md:text-lg py-2 bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-500">
                <p>
                    Exclusive Price Drop! Hurry,{' '}
                    <span className="underline underline-offset-2">
                        Offer Ends Soon!
                    </span>
                </p>
            </div>

            {/* Main Navbar */}
            <nav className="relative h-[70px] flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-transparent text-white shadow-none">

                {/* Logo */}
                <Link to="/" onClick={closeMenu}>
                    <span className="text-2xl font-bold tracking-wide text-white">
                        SCMSC
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center text-lg font-medium space-x-14 md:pl-28">

                    <li>
                        <Link to="/" className="hover:underline">
                            Home
                        </Link>
                    </li>

                    <li>
                        <a href="/#services" className="hover:underline">
                            Services
                        </a>
                    </li>

                    <li>
                        <a href="/#portfolio" className="hover:underline">
                            Portfolio
                        </a>
                    </li>

                    <li>
                        <a href="/#pricing" className="hover:underline">
                            Pricing
                        </a>
                    </li>

                </ul>

                {/* Desktop Get Started */}
                <Link
                    to="/login"
                    className="hidden md:inline border border-white text-white hover:bg-white hover:text-black ml-24 px-12 py-3 text-lg rounded-full active:scale-95 transition-all"
                >
                    Get Started
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="inline-block md:hidden active:scale-90 transition"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        viewBox="0 0 30 30"
                        fill="white"
                    >
                        <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
                    </svg>
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-[70px] left-0 w-full bg-black bg-opacity-90 shadow-sm p-6 md:hidden z-50">

                        <ul className="flex flex-col space-y-5 text-lg font-medium">

                            <li>
                                <Link to="/" onClick={closeMenu} className="text-white">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <a href="/#services" onClick={closeMenu} className="text-white">
                                    Services
                                </a>
                            </li>

                            <li>
                                <a href="/#portfolio" onClick={closeMenu} className="text-white">
                                    Portfolio
                                </a>
                            </li>

                            <li>
                                <a href="/#pricing" onClick={closeMenu} className="text-white">
                                    Pricing
                                </a>
                            </li>

                        </ul>

                        {/* Mobile Get Started */}
                        <Link
                            to="/login"
                            onClick={closeMenu}
                            className="inline-flex items-center justify-center border border-white text-white mt-6 text-lg font-medium hover:bg-white hover:text-black active:scale-95 transition-all w-44 h-12 rounded-full"
                        >
                            Get Started
                        </Link>

                    </div>
                )}

            </nav>
        </div>
    );
};

export default Navbar;
