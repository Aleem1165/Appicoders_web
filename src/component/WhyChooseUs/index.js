import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import images from "../../utilities/images";

const cards = [
    {
        title: "Focused Business Approach",
        text: "We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.",
        icon: images.whyChooseUs1,
        iconRed: images.whyChooseUs1Red
    },
    {
        title: "Professional Team",
        text: "Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.",
        icon: images.whyChooseUs2,
        iconRed: images.whyChooseUs2Red
    },
    {
        title: "Flexible Payment Terms",
        text: "Get your apps developed with most affordable price and with our flexiblepayment terms, you pay as your project progresses.",
        icon: images.whyChooseUs3,
        iconRed: images.whyChooseUs3Red

    },
    {
        title: "Focused Business Approach",
        text: "We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.",
        icon: images.whyChooseUs1,
        iconRed: images.whyChooseUs1Red
    },
    {
        title: "Professional Team",
        text: "Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.",
        icon: images.whyChooseUs2,
        iconRed: images.whyChooseUs2Red
    },
    {
        title: "Flexible Payment Terms",
        text: "Get your apps developed with most affordable price and with our flexiblepayment terms, you pay as your project progresses.",
        icon: images.whyChooseUs3,
        iconRed: images.whyChooseUs3Red

    },
];

export default function WhyChooseUs() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [cardSpacing, setCardSpacing] = useState(280);
    const [centerScale, setCenterScale] = useState(1.1);
    const [sideScale, setSideScale] = useState(1);
    const [sideOpacity, setSideOpacity] = useState(0.7);
    const [farOpacity, setFarOpacity] = useState(0.5);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % cards.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;

            if (width >= 1024) {
                setCardSpacing(280);
                setCenterScale(1.1);
                setSideScale(1);
                setSideOpacity(0.7);
                setFarOpacity(0.5);
            } else if (width >= 768) {
                setCardSpacing(200);
                setCenterScale(1);
                setSideScale(0.9);
                setSideOpacity(0.6);
                setFarOpacity(0.4);
            } else {
                setCardSpacing(140);
                setCenterScale(0.9);
                setSideScale(0.75);
                setSideOpacity(0.5);
                setFarOpacity(0.3);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const getPosition = (index) => {
        const len = cards.length;
        let diff = index - activeIndex;
        if (diff < -len / 2) diff += len;
        if (diff > len / 2) diff -= len;

        if (diff === -2) return "farLeft";
        if (diff === -1) return "left";
        if (diff === 0) return "center";
        if (diff === 1) return "right";
        if (diff === 2) return "farRight";
        return "hidden";
    };

    return (
        <section className="w-full bg-[#EAEDEF] py-10 flex flex-col items-center justify-center overflow-hidden">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Why Choose Us?
            </h2>
            <p className="text-gray-600 text-center max-w-2xl mb-10 px-4">
                With our unique approach and cost-effective solutions, your business will
                prosper because quality is the top priority for us.
            </p>

            <div className="relative w-full flex justify-center items-center h-[300px] md:h-[450px] overflow-hidden">
                {cards.map((card, index) => {
                    const position = getPosition(index);

                    let x = 0,
                        scale = sideScale,
                        opacity = sideOpacity,
                        zIndex = 1,
                        boxShadow = "none";

                    switch (position) {
                        case "farLeft":
                            x = -cardSpacing * 2.94;
                            scale = sideScale;
                            opacity = farOpacity;
                            zIndex = 1;
                            break;
                        case "left":
                            x = -cardSpacing * 1.5;
                            scale = sideScale;
                            opacity = sideOpacity;
                            zIndex = 3;
                            break;
                        case "center":
                            x = 0;
                            scale = centerScale;
                            opacity = 1;
                            zIndex = 10;
                            boxShadow =
                                "0 10px 30px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1)";
                            break;
                        case "right":
                            x = cardSpacing * 1.5;
                            scale = sideScale;
                            opacity = sideOpacity;
                            zIndex = 3;
                            break;
                        case "farRight":
                            x = cardSpacing * 2.94;
                            scale = sideScale;
                            opacity = farOpacity;
                            zIndex = 1;
                            break;
                        default:
                            opacity = 0;
                            scale = 0.7;
                            zIndex = 0;
                            break;
                    }
                    const isActive = position === "center";
                    return (
                        <motion.div
                            key={index}
                            className="absolute top-1/2 w-72 md:w-96 h-72 md:h-96 rounded-full flex flex-col items-center justify-center p-6 text-center bg-white select-none "
                            style={{
                                boxShadow,
                                transformOrigin: "center center",
                            }}
                            animate={{ x, scale, opacity, zIndex, y: "-50%" }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            onClick={() => setActiveIndex(index)}
                        >
                            <img
                                src={isActive ? card.iconRed : card.icon}
                                className={`w-14 h-14 mb-4 transition-all duration-500`}
                                alt={card.title}
                                draggable={false}
                            />
                            <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                            <p className="text-sm px-4">{card.text}</p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
