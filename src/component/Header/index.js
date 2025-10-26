import React, { useEffect, useState } from "react";
import { PhoneIcon, Bars3CenterLeftIcon } from '@heroicons/react/24/solid';
import images from "../../utilities/images";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsOpen(false);
            }
        };

        // Run once on mount
        handleResize();

        // Listen for resize events
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const hoverUnderlineAnimation = "relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"

    return (
        <header className="absolute top-0 left-0 w-full bg-transparent px-8 h-32 flex items-center justify-between z-50">
            {/* Logo */}
            <div className="flex items-center cursor-pointer">
                <img
                    src={images.logo}
                    alt="Logo"
                    className="h-14 w-30 object-contain"
                />
            </div>

            {/* Right side (desktop) */}
            <div className="hidden lg:flex flex-col items-end">
                <div className="flex items-center gap-3 xl:gap-8">
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Home</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>About</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Services</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Why Choose Us</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Portfolio</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Products</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Testimonial</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Technologies</span>
                    <span className={`font-medium text-white cursor-pointer ${hoverUnderlineAnimation}`}>Contact</span>
                </div>
                <div className="flex flex-row items-center justify-center p-2 border-2 border-white rounded-full text-white cursor-pointer mt-2">
                    <PhoneIcon className="w-7 h-5" />
                    +1 (800) 826-8018
                </div>
            </div>

            {/* Hamburger for mobile */}
            <div className="lg:hidden flex items-center">
                <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? (
                        <Bars3CenterLeftIcon className="h-12 w-10 text-gray-700 cursor-pointer text-white" />
                    ) : (
                        <Bars3CenterLeftIcon className="h-12 w-10 text-gray-700 cursor-pointer text-white" />
                    )}
                </button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40">
                    <div
                        className="fixed top-0 right-0 h-full w-[70%] sm:w-[50%] md:w-[30%] lg:hidden bg-[#E81626] text-white flex flex-col items-start px-6 py-8 space-y-6 transform transition-transform duration-300 ease-in-out"
                    >
                        <button
                            className="self-end mb-4 text-white text-2xl font-bold"
                            onClick={() => setIsOpen(false)}
                        >
                            ×
                        </button>

                        <span className="font-medium cursor-pointer">Home</span>
                        <span className="font-medium cursor-pointer">About</span>
                        <span className="font-medium cursor-pointer">Services</span>
                        <span className="font-medium cursor-pointer">Why Choose Us</span>
                        <span className="font-medium cursor-pointer">Portfolio</span>
                        <span className="font-medium cursor-pointer">Products</span>
                        <span className="font-medium cursor-pointer">Testimonial</span>
                        <span className="font-medium cursor-pointer">Technologies</span>
                        <span className="font-medium cursor-pointer">Contact</span>
                        <div className="flex flex-row items-center justify-center p-2 border-2 border-white rounded-full text-white cursor-pointer mt-2">
                            <PhoneIcon className="w-7 h-5" />
                            +1 (800) 826-8018
                        </div>
                    </div>
                </div>
            )}

        </header>
    );
}
