import React, { useState } from "react";
import images from "../../utilities/images";
import GradientButton from "../gradientButton";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";

export default function Portfolio() {
    const [sliderData, setSliderData] = useState([
        { image: images.portfolio1 },
        { image: images.portfolio2 },
        { image: images.portfolio3 },
        { image: images.portfolio1 },
        { image: images.portfolio2 },
        { image: images.portfolio3 },
    ])
    const [startIndex, setStartIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const handleUp = () => {
        setDirection(-1);
        setStartIndex((prev) => (prev > 0 ? prev - 1 : sliderData.length - 3));
    };

    const handleDown = () => {
        setDirection(1);
        setStartIndex((prev) => (prev < sliderData.length - 3 ? prev + 1 : 0));
    };

    const visibleImages = sliderData.slice(startIndex, startIndex + 3);

    return (
        <div
            className="w-full  bg-cover bg-center bg-no-repeat flex flex-row items-center justify-start py-4 md:py-20 px- md:px lg:px"
            style={{
                backgroundImage: `url(${images.portfolioBG})`,
            }}
        >
            <div className="flex flex-row items-center justify-between px-4 md:px-10 xl:px-20 w-full">
                <div className="lg:w-[40%] hidden lg:flex flex-col items-start gap-4">
                    <div className="flex flex-row  items-center gap-3">
                        <div className="bg-white text-red rounded-md text-xs xl:text-md 2xl:text-lg px-2 xl:px-4 py-2 
                        font-semibold md:font-bold shadow-[0_4px_12px_rgba(0,0,0,0.5)] 
                        hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
                        transition-all duration-150 ease-in-out cursor-pointer">
                            iOS Development</div>
                        <div className="bg-white text-red rounded-md text-xs xl:text-md 2xl:text-lg px-2 xl:px-4 py-2 
                        font-semibold md:font-bold shadow-[0_4px_12px_rgba(0,0,0,0.5)] 
                        hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
                        transition-all duration-150 ease-in-out cursor-pointer">
                            Android Development</div>
                        <div className="bg-white text-red rounded-md text-xs xl:text-md 2xl:text-lg px-2 xl:px-4 py-2 
                        font-semibold md:font-bold shadow-[0_4px_12px_rgba(0,0,0,0.5)] 
                        hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
                        transition-all duration-150 ease-in-out cursor-pointer">
                            UI/UX Design</div>
                    </div>
                    <div className="text-white text-2xl xl:text-3xl 2xl:text-5xl font-bold">Caviar - Order Food Delivery</div>
                    <div className="text-white text-lg xl:text-xl 2xl:text-2xl font-semibold">Get Food delivered from curated lists of local restaurants right at your fingertips with Caviar. Enjoy quality dining at home and make any night a special occasion.</div>
                    <div className="flex flex-row items-center gap-3">
                        <div className="bg-white text-black rounded-lg px-4 py-2 
                        font-semibold md:font-bold shadow-[0_4px_12px_rgba(0,0,0,0.5)] 
                        hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
                        transition-all duration-150 ease-in-out cursor-pointer flex flex-row items-center">
                            <img src={images.ios} className="w-8 h-8 xl:mr-3" />
                            <div className="text-center hidden xl:flex flex-col">
                                <div className="text-md font-semibold">Download on the</div>
                                <div className="text-lg">App Store</div>
                            </div>
                        </div>
                        <div className="bg-white text-black rounded-lg px-4 py-2 
                        font-semibold md:font-bold shadow-[0_4px_12px_rgba(0,0,0,0.5)] 
                        hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
                        transition-all duration-150 ease-in-out cursor-pointer flex flex-row items-center">
                            <img src={images.playStore} className="w-8 h-8 xl:mr-3" />
                            <div className="text-center hidden xl:flex flex-col">
                                <div className="text-md font-semibold">GET IT ON</div>
                                <div className="text-lg">Google Play</div>
                            </div>
                        </div>
                    </div>
                    <GradientButton title={"VIEW CASE STUDY"} />
                </div>

                <div className="relative w-[80%] lg:w-[55%] h-[850px] md:h-[1200px] lg:h-[1800px] overflow-hidden flex flex-col items-center justify-center ">
                    <AnimatePresence custom={direction}>
                        <motion.div
                            key={startIndex}
                            custom={direction}
                            initial={{ y: direction === 1 ? 150 : -150, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: direction === 1 ? -150 : 150, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="absolute flex flex-col gap-6"
                        >
                            {visibleImages.map((item, index) => (
                                <motion.img
                                    key={index}
                                    src={item.image}
                                    alt={`Slide ${index}`}
                                    className="w-[100%] h-[250px] md:h-[400px] lg:h-[600px] object-contain md:object-cover rounded-lg shadow-md"
                                    transition={{ duration: 0.3 }}
                                />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
                <div className="flex flex-col items-center justify-center gap-3 cursor-pointer hover:opacity-90">
                    <div className="bg-white p-1 rounded-full active:scale-95 rotate-90" onClick={handleUp}>
                        <ArrowLeftIcon className="text-black w-6 h-6" />
                    </div>
                    <div className="bg-white p-1 rounded-full active:scale-95" onClick={handleDown}>
                        <ArrowLeftIcon className="text-black w-6 h-6 rotate-[-90deg]" />
                    </div>
                </div>
            </div>
        </div >
    );
}
