import React from 'react'
import { NavLink } from "react-router-dom";

function Footer() {
    return (
        <footer className="p-6 md:p-10 bg-gray-100">
            
            {/* Top Section: Logo + Nav */}
            <div className="p-6 md:p-10 border-b-[3px] border-gray-800 flex flex-col md:flex-row items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold">BUSINESSLY</h1>
                </div>
                <ul className="flex flex-col md:flex-row font-medium md:space-x-8 text-center md:text-left">
                    {[
                        { to: "/", label: "Home" },
                        { to: "/stockmarket", label: "StockMarket" },
                        { to: "/technology", label: "Technology" },
                        { to: "/politics", label: "Politics" },
                        { to: "/Automobile", label: "Automobile" },
                        { to: "/health", label: "Health" },
                    ].map((link) => (
                        <li key={link.to}>
                            <NavLink
                                to={link.to}
                                className={({ isActive }) =>
                                    isActive
                                        ? "block py-2 px-3 font-semibold text-blue-800 hover:text-black"
                                        : "block py-2 px-3 text-blue-800 hover:text-black"
                                }
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Middle Section: Grid Info */}
            <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
                <div>
                    <h2 className="font-bold text-xl md:text-2xl mb-5">About</h2>
                    <p className="text-md text-gray-600">
                        Turpis erat tincidunt et viverra id nunc molestie et faucibus diam,
                        proin lectus aliquam mattis ac nunc elementum accumsan libero.
                    </p>
                </div>

                <div>
                    <h2 className="font-bold text-xl md:text-2xl mb-5">Company</h2>
                    <ul className="space-y-2 text-md text-gray-600">
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Our Staff</li>
                        <li>Advertise</li>
                    </ul>
                </div>

                <div>
                    <h2 className="font-bold text-xl md:text-2xl mb-5">Legal</h2>
                    <ul className="space-y-2 text-md text-gray-600">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Extra Crunch Terms</li>
                        <li>Code of Conduct</li>
                    </ul>
                </div>

                <div>
                    <h2 className="font-bold text-xl md:text-2xl mb-5">Follow Us</h2>
                    <ul className="space-y-2 text-md text-gray-600">
                        <li><a href="#">Facebook</a></li>
                        <li><a href="#">Youtube</a></li>
                        <li><a href="#">Twitter</a></li>
                        <li><a href="#">Instagram</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-10 text-sm text-gray-500 text-center md:text-left">
                <p>Copyright © 2025 Business Blog</p>
                <p>Powered by Business Blog</p>
            </div>
        </footer>
    )
}

export default Footer
