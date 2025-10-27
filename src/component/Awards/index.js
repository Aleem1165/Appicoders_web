import React, { useState } from "react";
import images from "../../utilities/images";

export default function Awards() {
    const [awards , setAwards] = useState([
        { image: images.award1, title: 'Top Mobile App Developers 2020', desc: 'Top Developers mentioned us in their top app development companies in the USA list.' },
        { image: images.award2, title: 'Top Mobile App Developers 2020', desc: 'Top Developers mentioned us in their top app development companies in the USA list.' },
        { image: images.award3, title: 'Top Mobile App Developers 2020', desc: 'Top Developers mentioned us in their top app development companies in the USA list.' },
        { image: images.award4, title: 'Top Mobile App Developers 2020', desc: 'Top Developers mentioned us in their top app development companies in the USA list.' },
    ]);

    return (
        <div className="w-full py-8 px-4 md:px-10">
            <h2 className="text-center text-black text-2xl md:text-3xl lg:text-4xl font-bold">
                Awards and Recognitions
            </h2>

            <div className="w-full overflow-x-auto scrollbar-hide px-4">
                <div className="flex items-center gap-6 md:gap-8 w-max mx-auto py-2">
                    {awards.map((item, index) => (
                        <div
                            key={index}
                            className="group relative w-[220px] h-[220px] rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-[200px] h-[200px] object-contain transition-transform duration-500 group-hover:scale-110"
                            />

                            <div
                                className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center opacity-0 
                                            group-hover:opacity-100 transition-all duration-500 ease-in-out px-3">
                                <img src={images.award5} className="w-14 h-14" />
                                <h3 className="text-white text-sm font-semibold mb-1">{item.title}</h3>
                                <p className="text-white text-xs">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
