// import React, { useState } from "react";
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'

import Footer from '../components/Footer'
import './Home.css'


import SGInfoCards from '../components/SGInfoCards'
import SGLifeSection from '../components/SGLifeSection'
import SGCareerSection from '../components/SGCareerSection'
import SGInitiatives from '../components/SGInitiatives'
import SGPartners from '../components/SGPartners'
export default function Home() {
    // const testimonials = [
    //     {
    //         image: "/Images/user1.jpg",
    //         name: "Rohit Kumar",
    //         role: "Software Engineer",
    //         review:
    //             "This platform transformed my learning experience. Highly recommended!",
    //     },
    //     {
    //         image: "/Images/user2.jpg",
    //         name: "Anjali Verma",
    //         role: "UI/UX Designer",
    //         review:
    //             "Amazing service with great support. The UI is clean and modern.",
    //     },
    //     {
    //         image: "/Images/user3.jpg",
    //         name: "Amit Singh",
    //         role: "Developer",
    //         review:
    //             "Loved the simplicity and ease of use. Premium quality!",
    //     },
    // ];
    // const [index, setIndex] = useState(0);

    // const goToSlide = (i) => {
    //     setIndex(i);
    // };


    return (

        <>
            <Header />
            <HeroSection />
            <SGInfoCards />  
            <SGLifeSection />


            <SGCareerSection />
            <SGPartners/>
            <SGInitiatives />
            
            {/* <WhyPartnerFDHS /> */}
            {/* <HeroStats /> */}
            <Footer />
        </>
    )
}