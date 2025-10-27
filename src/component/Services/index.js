import React from "react";
import images from "../../utilities/images";

export default function Services() {

    return (
        <div
            className="w-full h-[100vh] lg:h-[120vh] xl:h-[150vh] 2xl:h-[160vh] bg-cover bg-center bg-no-repeat flex flex-row items-center justify-start py-4 md:py-20 px-4 md:px-10 lg:px-20"
            style={{
                backgroundImage: `url(${images.servicesBG})`,
            }}
        >
            <div>
                <div className="text-2xl font-bold text-white">Our Services</div>
                <div className="text-lg lg:text-xl font-semibold text-white">Get to know about what we’re good at.</div>
                <div className="flex flex-col md:flex-row gap-6 mt-4">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.mobileApp} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Custom Mobile Applications</div>
                                <div className="text-sm">iOS, Android and Wearable Apps</div>
                            </div>
                        </div>
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.web} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Custom Web Development</div>
                                <div className="text-sm">Robust Webs, Progressive Web Apps</div>
                            </div>
                        </div>
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.arApps} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Augmented Reality</div>
                                <div className="text-sm">Futuristic AR Apps</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.ai} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Custom Mobile Applications</div>
                                <div className="text-sm">iOS, Android and Wearable Apps</div>
                            </div>
                        </div>
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.blockchain} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Custom Mobile Applications</div>
                                <div className="text-sm">iOS, Android and Wearable Apps</div>
                            </div>
                        </div>
                        <div className="flex flex-row items-center justify-start">
                            <div className="bg-white p-3 rounded-full mr-3">
                                <img src={images.mvp} className="w-7 h-7" />
                            </div>
                            <div className="flex flex-col text-white">
                                <div className="font-semibold text-lg">Custom Mobile Applications</div>
                                <div className="text-sm">iOS, Android and Wearable Apps</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
