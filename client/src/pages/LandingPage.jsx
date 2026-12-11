// import React from 'react';
// import Navbar from "../components/Navbar";

// const LandingPage = () => {
//   return (
//     <div className="relative min-h-screen overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0 bg-[url('/bakcground----.jpg')] bg-cover bg-center -z-20" />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/30 -z-10" />

//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Content */}
//       <div className="relative z-10 flex items-center justify-start min-h-screen px-6 md:px-20">
//         <div className="text-white max-w-3xl leading-none">
//           <h1 className="text-5xl md:text-6xl font-bold drop-shadow-md">
//             Smart Complaint<br />
//             <span className="inline-block ml-4md:ml-6">
//               Management of Cities
//             </span>
//           </h1>

//           {/* Description */}
//           <p className="text-lg md:text-xl mt-6 drop-shadow-sm">
//             Empowering citizens and city officials with a seamless platform to report, track, and resolve civic issues — from potholes to public lighting — all in real-time.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LandingPage;



import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const LandingPage = () => {
    return (
        <div className="min-h-screen">

            {/* Hero Section */}
            <section className="relative min-h-screen overflow-hidden">
                <div className="absolute inset-0 bg-[url('/bakcground----.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/50" />

                <div className="relative z-10">
                    <Navbar />

                    <div className="min-h-[85vh] flex items-center px-6 md:px-20">
                        <div className="text-white max-w-3xl">
                            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                                Smart Complaint
                                <br />
                                Management of Cities
                            </h1>

                            <p className="text-lg md:text-xl mt-6 leading-relaxed">
                                Empowering citizens and city officials with
                                a seamless platform to report, track and
                                resolve civic issues in real time.
                            </p>

                            <Link
                                to="/signup"
                                className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
                            >
                                Register Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-20 px-6 md:px-20 bg-gray-100 scroll-mt-5">
                <h2 className="text-4xl font-bold text-center mb-4">
                    Our Services
                </h2>
                <p className="text-gray-600 text-center mb-12">
                    Making city complaint management easier and faster.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'Report Complaints',
                            description: 'Citizens can report civic problems such as potholes, garbage and damaged streetlights.'
                        },
                        {
                            title: 'Track Complaints',
                            description: 'Users can follow the progress of their submitted complaints.'
                        },
                        {
                            title: 'Complaint Management',
                            description: 'City officials can review complaints and manage their resolution.'
                        }
                    ].map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                            <h3 className="text-xl font-bold mb-4">
                                {item.title}
                            </h3>
                            <p className="text-gray-600">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-6 md:px-20 bg-white">
                <h2 className="text-4xl font-bold text-center mb-12">
                    How It Works
                </h2>

                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-6">
                        <div className="text-4xl font-bold text-blue-600 mb-4">01</div>
                        <h3 className="text-xl font-bold mb-3">Register</h3>
                        <p className="text-gray-600">
                            Create an account on the SCMSC platform.
                        </p>
                    </div>

                    <div className="p-6">
                        <div className="text-4xl font-bold text-blue-600 mb-4">02</div>
                        <h3 className="text-xl font-bold mb-3">Report an Issue</h3>
                        <p className="text-gray-600">
                            Submit details about a civic problem.
                        </p>
                    </div>

                    <div className="p-6">
                        <div className="text-4xl font-bold text-blue-600 mb-4">03</div>
                        <h3 className="text-xl font-bold mb-3">Track Resolution</h3>
                        <p className="text-gray-600">
                            Follow the progress of your complaint.
                        </p>
                    </div>
                </div>
            </section>

            {/* Portfolio Section */}
            <section id="portfolio" className="py-20 px-6 md:px-20 bg-blue-50 scroll-mt-5">
                <h2 className="text-4xl font-bold text-center mb-6">
                    Our Platform
                </h2>

                <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
                    SCMSC brings citizens and city authorities together
                    through a centralized complaint management platform.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white rounded-xl shadow-md p-8">
                        <h3 className="text-2xl font-bold mb-3">
                            For Citizens
                        </h3>
                        <p className="text-gray-600">
                            Register, submit complaints and track their status.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-8">
                        <h3 className="text-2xl font-bold mb-3">
                            For City Officials
                        </h3>
                        <p className="text-gray-600">
                            Review submitted complaints and manage their progress.
                        </p>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 px-6 md:px-20 bg-white scroll-mt-5">
                <h2 className="text-4xl font-bold text-center mb-6">
                    Pricing
                </h2>

                <p className="text-gray-600 text-center max-w-xl mx-auto">
                    Pricing information is not configured yet.
                    Please contact the SCMSC team for further details.
                </p>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 px-6 bg-gray-900 text-white text-center">
                <h2 className="text-4xl font-bold mb-5">
                    Get Started with SCMSC
                </h2>

                <p className="text-gray-300 mb-8">
                    Join the platform and help make cities better.
                </p>

                <Link
                    to="/signup"
                    className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold"
                >
                    Create Account
                </Link>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white text-center py-6">
                <p>© 2026 SCMSC. All rights reserved.</p>
            </footer>

        </div>
    );
};

export default LandingPage;

