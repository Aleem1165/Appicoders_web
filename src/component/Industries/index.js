import React, { useState } from "react";
import images from "../../utilities/images";

export default function Industries() {
    const [industries, setIndustries] = useState([
        { image: images.medical, title: 'Medical & Pharma Services', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
        { image: images.training, title: 'Training & Fitness', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
        { image: images.fintech, title: 'Fintech', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
        { image: images.health, title: 'Health & Fitness', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
        { image: images.medical, title: 'Medical & Pharma Services', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
        { image: images.cleaning, title: 'Cleaning Services', desc: 'We research, plan, and execute - and these qualities make Appicoders`stand out from the crowd. We put the needs of our clients ahead of us.' },
    ])

    return (
        <div className="w-full bg-gray-50 py-16 px-4 md:px-10">
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-10">
                Industries
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
                {industries.map((item, index) => (
                    <div key={index} className="group relative flex flex-row items-start shadow-md p-6 rounded-lg bg-white transition-all duration-300 hover:shadow-xl">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-16 h-16 object-contain mr-6"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                        <span
                            className="absolute bottom-0 left-0 h-[8px] w-0 bg-red rounded-b-lg transition-all duration-300 group-hover:w-full"
                        ></span>
                    </div>
                ))}
            </div>
        </div>
    )
}
