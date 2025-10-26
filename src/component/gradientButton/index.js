import React from "react";

const GradientButton = ({ title, onClick, className = "" }) => {
    return (
        <button
            onClick={onClick}
            className={`px-6 py-3 md:px-8 lg:px-12 rounded-lg text-white font-semibold md:font-bold text-md
             bg-[linear-gradient(135deg,_#8b0000_20%,_#200000_40%,_#b00000_70%,_#8b0000_100%)]
             shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-[#8b0000]
            hover:opacity-90 active:scale-95 active:shadow-[0_2px_6px_rgba(0,0,0,0.6)]
            transition-all duration-150 ease-in-out
                  ${className}`}
        >
            {title}
        </button>
    );
};

export default GradientButton;
