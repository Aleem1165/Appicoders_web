import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import images from "../../utilities/images";

const testimonials = [
    {
        name: "Scarlett Lawrence",
        image: images.testimonialUser,
        message:
            "Thank you Team Appingine you guys have a great understanding of what's current, and get things done very quickly compared to others. Reliable communication and qualitative suggestions on useful functionality during the planning stage made for a final product that surpassed initial expectations. Their Project management is amazing, Tight deadlines were reliably met without issue. Our Strong recommendations if you’re looking for quality work",
    },
    {
        name: "John Smith",
        image: images.testimonialUser,
        message:
            "Thank you Team Appingine you guys have a great understanding of what's current, and get things done very quickly compared to others. Reliable communication and qualitative suggestions on useful functionality during the planning stage made for a final product that surpassed initial expectations. Their Project management is amazing, Tight deadlines were reliably met without issue. Our Strong recommendations if you’re looking for quality work",
    },
    {
        name: "Alicia Brown",
        image: images.testimonialUser,
        message:
            "Thank you Team Appingine you guys have a great understanding of what's current, and get things done very quickly compared to others. Reliable communication and qualitative suggestions on useful functionality during the planning stage made for a final product that surpassed initial expectations. Their Project management is amazing, Tight deadlines were reliably met without issue. Our Strong recommendations if you’re looking for quality work",
    },
];

export default function ClientTestimonial() {
    const [current, setCurrent] = useState(0);
    const slideInterval = useRef();

    useEffect(() => {
        startSlider();
        return () => stopSlider();
    }, []);

    const startSlider = () => {
        stopSlider();
        slideInterval.current = setInterval(() => {
            setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
        }, 3000);
    };

    const stopSlider = () => {
        if (slideInterval.current) clearInterval(slideInterval.current);
    };

    const goToSlide = (index) => {
        setCurrent(index);
        startSlider();
    };

    const [direction, setDirection] = useState(0);

    const paginate = (newIndex) => {
        setDirection(newIndex > current ? 1 : -1);
        goToSlide(newIndex);
    };

    return (
        <div
            className="w-full bg-cover bg-center bg-no-repeat flex items-center justify-center py-10"
            style={{
                backgroundImage: `url(${images.testimonialBG})`,
            }}
        >
            <div className="relative w-[90%] md:w-[80%] py-10">
                <img src={images.whiteTestimonial} className="absolute top-0 left-10 w-[80px] h-[80px] z-10 " />
                <div className=" relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 py-14 px-4 md:px-8 rounded-lg bg-[#9E000799]">
                    <div className="md:w-[40%] ">
                        <p className="uppercase text-center md:text-left text-md lg:text-lg font-semibold tracking-widest text-gray-200 mb-2">
                            CLIENT TESTIMONIALS
                        </p>
                        <h2 className="text-lg md:text-2xl lg:text-4xl text-center md:text-left md:text-5xl text-white font-bold leading-tight">
                            What our clients are Saying.
                        </h2>
                    </div>

                    <div className="md:w-[60%] rounded-lg bg-white p-6 md:p-8 overflow-hidden h-[clamp(350px, 50vh, 480px)]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current + "-text"}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                className="inset-0 bg-white text-gray-800 flex flex-col w-full"
                            >
                                <div className="flex flex-col sm:flex-row items-center mb-4">
                                    <div className="relative">
                                        <img
                                            src={testimonials[current].image}
                                            alt={testimonials[current].name}
                                            className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full sm:mr-2 object-cover"
                                        />
                                        <img src={images.testimonialDot} className="absolute bottom-0 left-2 w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mt-2 sm:mt-0">{testimonials[current].name}</h3>
                                        <div className="w-[60%] h-1 bg-red"></div>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-xs md:text-sm lg:text-md xl:text-lg font-semibold">
                                    {testimonials[current].message}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="flex justify-end mt-6 gap-2 relative z-20">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => paginate(index)}
                                    className={`h-1 rounded-full transition-colors duration-300 ${index === current ? "bg-red w-8" : "bg-disableRed w-4"
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
