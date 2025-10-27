import React from "react";
import GradientButton from "../gradientButton";
import images from "../../utilities/images";
import { PhoneIcon } from "@heroicons/react/24/solid";

export default function GetInTouch() {
    return (
        <div className="w-full flex flex-col md:flex-row ">
            <div className="w-full md:w-[60%] flex flex-col bg-red py-8 px-4 md:pl-10 md:pr-14 gap-3">
                <div className="text-xl text-white font-semibold">LET’S TALK</div>
                <div className="text-2xl font-bold text-white">Got an idea? Let’s get in touch!</div>
                <div className="text-white font-xl font-semibold">Have queries? Not sure of your App Strategy? Discuss with us and we'll guide you the way forward.</div>
                <input placeholder="Your Name" className="p-2 rounded-md focus:outline-none" />
                <input placeholder="Email Address" className="p-2 rounded-md focus:outline-none" />
                <input placeholder="Phone" type="number" className="p-2 rounded-md focus:outline-none" />
                <textarea placeholder="Message" className="resize-none p-2 rounded-md focus:outline-none" rows="8"></textarea>
                <GradientButton title={"LET’S GET IN TOUCH"}  />
            </div>
            <div className="bg-grey w-full md:w-[40%] flex flex-col items-center gap-2">
                <img src={images.getInTouch} className="object-cover h-[430px] w-full" />
                <div className="text-center font-lg font-semibold text-white px-4">Please submit your inquiry and our App Development Strategist will contact you shortly</div>
                <PhoneIcon className="w-10 h-10 text-white" />
                <div>
                    <div className="text-white text-xl font-bold">+1-(800) 826 8018</div>
                    <div className="text-white text-sm text-center">info@appicoders.com</div>
                </div>
            </div>
        </div>
    );
}
