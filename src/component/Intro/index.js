import React from "react";
import GradientButton from "../gradientButton";

export default function Intro() {

    return (
        <div className="flex flex-col md:flex-row px-4 md:px-10 lg:px-20 md:gap-4 py-4 md:py-20">
            <div className="text-xl md:text-3xl lg:text-5xl w-full md:w-[40%] lg:w-[50%] font-bold text-center md:text-left">
                <span className="text-red">Appicoders </span><span className="text-black">- #</span>
                <span className="text-red">1</span><span className="text-black">. Mobile App & Web Development Company in USA</span>
            </div>
            <div className="w-full md:w-[60%] lg:w-[50%] text-lg text-center mt-4 md:mt-0 md:text-left font-semibold flex flex-col items-center md:items-start">Welcome to Appicoders, your trusted partner for expert
                mobile app and web development. With over 10+ years of experience, we specialize in designing, developing, and marketing cutting-edge
                solutions for all major mobile platforms, including Android, iOS, and Windows.
                <div className="flex flex-row justify-center mt-4">
                    <GradientButton title={'READ MORE'} />
                </div>
            </div>
        </div>
    );
}
