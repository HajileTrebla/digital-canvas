import { useState } from "react";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-emerald-950 shadow-md py-2 text-gray-100">
            <div className="grid grid-cols-2 md:grid-cols-5 mx-auto px-6 container">
                <a className="items-center col-span-1 font-bold text-m hover:text-gray-300 transition" href="/">
                    <span>RIVERSIDE LOGISTICS</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex justify-center items-center gap-6 col-span-3">
                    <a className="hover:text-gray-300 transition" href="#services">Services</a>
                    <a className="hover:text-gray-300 transition" href="#about">About</a>
                    <a className="hover:text-gray-300 transition" href="#contact">Contact</a>
                </nav>
                <a className="hidden md:flex justify-end col-span-1 hover:text-gray-300 transition" href="/login">
                    Login
                </a>

                {/* Mobile Navigation */}
                <div className="md:hidden flex justify-end col-span-1">
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)} 
                        className="focus:outline-none"
                        aria-expanded={isMenuOpen}
                        aria-label="Toggle navigation menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {isMenuOpen && (
                    <nav className="md:hidden flex flex-col gap-3 mt-2 px-4 pt-3 pb-4 border-emerald-900 border-t">
                    <a
                        className="hover:text-gray-300 transition"
                        href="#services"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Services
                    </a>
                    <a
                        className="hover:text-gray-300 transition"
                        href="#about"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        About
                    </a>
                    <a
                        className="hover:text-gray-300 transition"
                        href="#contact"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Contact
                    </a>
                    <a
                        className="pt-2 border-emerald-900 border-t font-medium hover:text-gray-300 transition"
                        href="/login"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Login
                    </a>
                </nav>
                )}
            </div>
        </header>
    );
}