import React, { useEffect, useState } from "react";
import images from "../../utilities/images";
import { ChevronLeftIcon, ChevronRightIcon, ArrowLeftIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";
import GradientButton from "../gradientButton";

export default function Slider() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [sliderData, setSliderData] = useState([
        { image: images.sliderImage, title: 'Leading the Way in App Development Innovation', desc: 'We build Android & iOS Mobile Apps that cater all your business needs and take it on the next level.' },
        { image: images.sliderImage, title: 'Leading the Way in App Development Innovation', desc: 'We build Android & iOS Mobile Apps that cater all your business needs and take it on the next level.' },
        { image: images.sliderImage, title: 'Leading the Way in App Development Innovation', desc: 'We build Android & iOS Mobile Apps that cater all your business needs and take it on the next level.' },
    ])

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
        );
    };

    // Handle Previous Slide
    const handlePrev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? sliderData.length - 1 : prevIndex - 1
        );
    };

    useEffect(() => {
        const interval = setInterval(handleNext, 5000);
        return () => clearInterval(interval);
    }, []);

    const { image, title, desc } = sliderData[currentIndex];

    return (
        <div
            className="w-full min-h-screen lg:h-[765px] bg-cover bg-center bg-no-repeat flex items-center justify-center pt-6"
            style={{
                backgroundImage: `url(${images.sliderBG})`,
            }}
        >
            <div className="relative w-full h-screen flex flex-col md:flex-row items-center justify-center bg-transparent text-white overflow-hidden">
                <div className=" flex items-center justify-center p-6">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentIndex}
                            src={image}
                            alt={title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="w-auto h-auto max-h-[80vh] h-[40vh] sm:h-[50vh] md:h-[70vh] lg:h-[80vh] object-contain rounded-lg"
                        />
                    </AnimatePresence>
                </div>

                <div className="w-full md:w-[60%] lg:w-[50%] flex flex-col items-start justify-center text-left space-y-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex + "-text"}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="w-full"
                        >
                            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center md:text-left px-8 md:px-0">
                                {title}
                            </h1>
                            <p className="text-sm sm:text-me md:text-lg lg:text-xl text-gray-300 mt-6 text-center md:text-left px-8 md:px-0">
                                {desc}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                    <div className="flex flex-row-reverse items-center justify-between md:justify-start w-full md:w-auto px-4 md:px-0 mt-3">
                        <GradientButton title={'GET A FREE QUOTE'} className="md:mt-0" />
                        <div className="flex flex-row md:hidden items-center justify-center gap-3">
                            <div className="bg-white p-1 rounded-full active:scale-95" onClick={handlePrev}>
                                <ArrowLeftIcon className="text-black w-5 h-5" />
                            </div>
                            <div className="bg-white p-1 rounded-full active:scale-95" onClick={handleNext}>
                                <ArrowLeftIcon className="text-black w-5 h-5 rotate-180" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="bg-yellow-500 absolute bottom-10 right-[20%]">asd</div> */}
            <div className="md:flex flex-row hidden items-center justify-center gap-3 absolute bottom-16 lg:bottom-0 right-[10%] xl:right-[22%] cursor-pointer hover:opacity-90">
                <div className="bg-white p-1 rounded-full active:scale-95" onClick={handlePrev}>
                    <ArrowLeftIcon className="text-black w-6 h-6" />
                </div>
                <div className="bg-white p-1 rounded-full active:scale-95" onClick={handleNext}>
                    <ArrowLeftIcon className="text-black w-6 h-6 rotate-180" />
                </div>
            </div>
        </div>
    );
}
