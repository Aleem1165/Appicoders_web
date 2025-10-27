import React, { useState } from "react";
import images from "../../utilities/images";

const hoverUnderlineAnimation = "relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"

export default function Products() {
    const [products, setProducts] = useState([
        { image: images.laptop, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
        { image: images.mobile, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
        { image: images.ipad, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
        { image: images.laptop2, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
        { image: images.mobile2, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
        { image: images.ipad2, title: 'Health Supreme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas et mi condimentum' },
    ]);

    return (
        <div
            className="w-full bg-cover bg-center bg-no-repeat py-16 px-4 md:px-10"
            style={{
                backgroundImage: `url(${images.productBG})`,
            }}>
            <h2 className="text-center text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-10">
                Products
            </h2>
            <div className="w-full md:w-[90%] mx-auto mb-10 flex items-center justify-start md:justify-between overflow-x-auto gap-6 scrollbar-hide px-2">
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>ALL</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>Health Supreme</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>CRM 365</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>OSDA</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>Marketplace E-Commerce Platform</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>Sports Training App</span>
                <span className={`flex-shrink-0 font-medium text-base md:text-xl text-white cursor-pointer ${hoverUnderlineAnimation}`}>Fitness</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mx-auto">
                {products.map((item, index) => (
                    <div
                        key={index}
                        className="group relative flex flex-row items-start shadow-md p-6 rounded-lg bg-white transition-all duration-300 hover:shadow-xl overflow-hidden"
                    >
                        {/* Black overlay */}

                        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-end rounded-lg  opacity-0 
                        translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all 
                        duration-500 ease-in-out pb-8">

                            <h3 className="text-lg font-semibold text-gray-900 mb-2 text-white text-center">
                                {item.title}
                            </h3>
                            <p className="text-sm text-white text-center">{item.desc}</p>
                            {/* <div className="text-white transition-opacity duration-500 opacity-0 group-hover:opacity-100">
                                
                            </div> */}
                        </div>

                        {/* Card content */}
                        {/* <div className="relative z-10 flex flex-row items-center justify-center bg-yellow-200"> */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="max-h-[220px] object-contain w-full"
                        />
                        {/* <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div> */}
                        {/* </div> */}

                        {/* Red line at bottom */}
                        {/* <span
                            className="absolute bottom-0 left-0 h-[8px] w-0 bg-red rounded-t-lg transition-all duration-300 group-hover:w-full"
                        ></span> */}
                    </div>
                ))}
            </div>
        </div>
    );
}
