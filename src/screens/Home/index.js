import React, { useEffect, useState } from "react";
import Header from "../../component/Header";
import Slider from "../../component/Slider";
import Intro from "../../component/Intro";
import Services from "../../component/Services";
import Portfolio from "../../component/Portfolio";
import WhyChooseUs from "../../component/WhyChooseUs";
import ClientTestimonial from "../../component/ClientTestimonials";
import Industries from "../../component/Industries";
import Technologies from "../../component/Technologies";
import Products from "../../component/Products";
import Awards from "../../component/Awards";
import GetInTouch from "../../component/GetInTouch";
import Footer from "../../component/Footer";

export default function Home() {
    return (
        <div>
            <Header />
            <Slider />
            <Intro />
            <div className="relative">
                <div className="relative z-20">
                    <Services />
                </div>
                <div className="absolute left-0 w-full top-[65%] z-10">
                    <Portfolio />
                    <WhyChooseUs />
                    <ClientTestimonial/>
                    <Industries />
                    <Technologies />
                    <Products />
                    <Awards />
                    <GetInTouch />
                    <Footer />
                </div>
            </div>
        </div>
    )
}