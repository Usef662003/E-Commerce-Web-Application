import React from 'react'
import img1 from '../../images/slider-image-1.jpeg'
import img2 from '../../images/slider-image-2.jpeg'
import img3 from '../../images/slider-image-3.jpeg'
import img4 from '../../images/grocery-banner.png'
import img5 from '../../images/grocery-banner-2.jpeg'
import Slider from "react-slick";


export default function MainSlider() {

    let settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        autoplaySpeed: 1500,
        speed: 2000
    };

    return (
        <>
            <div className="grid grid-cols-6 -m-1.5">
                <div className="col-span-6 lg:col-span-4">
                    <Slider {...settings}>
                        <div >
                            <img src={img1} className='w-full block  h-[400px]' alt="" />
                        </div>
                        <div>
                            <img src={img2} className='w-full block h-[400px]' alt="" />
                        </div>
                        <div>
                            <img src={img3} className='w-full block h-[400px]' alt="" />
                        </div>
                    </Slider>
                </div>
                <div className="hidden lg:block lg:col-span-2">
                    <img src={img4} className='w-full block  h-[200px]' alt="" />
                    <img src={img5} className='w-full block  h-[200px]' alt="" />

                </div>
            </div>
        </>
    )
}
