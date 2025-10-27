import React, { useEffect, useState } from "react";
import images from "../../utilities/images";
import { AnimatePresence, motion } from "framer-motion";

export default function Technologies() {
    const [technologies, setTechnologies] = useState([
        { image: images.technologies, title: 'Cloud Solutions', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nisl libero, sollicitudin vel tempor sed, ullamcorper quis diam. Ut eros elit, luctus eu pulvinar a, lacinia a justo. Sed felis sapien, rutrum ut tempus quis, elementum eu du' },
        { image: images.technologies, title: 'Cloud Solutions', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nisl libero, sollicitudin vel tempor sed, ullamcorper quis diam. Ut eros elit, luctus eu pulvinar a, lacinia a justo. Sed felis sapien, rutrum ut tempus quis, elementum eu du' },
        { image: images.technologies, title: 'Cloud Solutions', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nisl libero, sollicitudin vel tempor sed, ullamcorper quis diam. Ut eros elit, luctus eu pulvinar a, lacinia a justo. Sed felis sapien, rutrum ut tempus quis, elementum eu du' },
        { image: images.technologies, title: 'Cloud Solutions', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nisl libero, sollicitudin vel tempor sed, ullamcorper quis diam. Ut eros elit, luctus eu pulvinar a, lacinia a justo. Sed felis sapien, rutrum ut tempus quis, elementum eu du' },
    ])
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === technologies.length - 1 ? 0 : prevIndex + 1
        );
    };

    useEffect(() => {
        const interval = setInterval(handleNext, 3000);
        return () => clearInterval(interval);
    }, []);

    const { image, title, desc } = technologies[currentIndex];

    return (
        <div
            className="w-full bg-cover bg-center bg-no-repeat py-16 px-4 md:px-10"
            style={{
                backgroundImage: `url(${images.technologiesBG})`,
            }}>
            <h2 className="text-center text-white text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-10">
                Technologies
            </h2>c
            <div className="w-full lg:w-[90%] mx-auto md:h-[300px] lg:h-[350px] flex flex-col md:flex-row items-center relative">
                <div className="w-full md:w-[60%] md:h-[300px] lg:h-[350px] bg-white rounded-lg shadow-lg flex flex-col md:flex-row items-center relative p-4 md:py-6 md:pl-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex + "-text"}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="w-[90%]"
                        >
                            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center md:text-left text-black">
                                {title}
                            </h1>
                            <p className="text-sm sm:text-me md:text-lg lg:text-xl text-black mt-4 text-center md:text-left">
                                {desc}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                    <div className="flex flex-row gap-1 md:absolute md:bottom-6 mt-4 md:pt-0">
                        {technologies.map((_, index) => (
                            <button
                                key={index}
                                className={`h-1 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-red w-8" : "bg-disableRed w-4"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <div className=" flex items-center justify-center w-full md:w-[45%] md:h-[280px] lg:h-[300px] md:absolute md:right-0">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentIndex}
                            src={image}
                            alt={title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="object-contain md:object-cover  w-full md:h-[280px] lg:h-[300px] mt-2 md:mt-0"
                        />
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
