import axios from 'axios';
import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CardContext } from '../../Context/CartContext';
import { useQuery } from '@tanstack/react-query';

export default function ProdectDet() {
    let { id } = useParams();
    let { addToCard } = useContext(CardContext);

    function getProdectDet() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
    }

    let { data, isLoading } = useQuery({
        queryKey: ["prodectDet", id], 
        queryFn: getProdectDet
    });

    let prodect = data?.data?.data; 

    let settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        arrows: false,
    };

    if (isLoading) return <p className="text-center">Loading...</p>;
    if (!prodect) return <p className="text-center">No product found.</p>;

    return (
        <div className="grid grid-cols-4 items-center justify-between p-4">
            <div className="md:col-span-1 col-span-4 ">
                <Slider {...settings}>
                    {prodect?.images?.map((img, index) => (
                        <div key={index}>
                            <img src={img} alt={prodect.title} className="mx-auto max-h-[300px] " />
                        </div>
                    ))}
                </Slider>
            </div>

            <div className="md:col-span-3 px-6 col-span-4">
                <h2 className="text-xl font-bold">{prodect.title}</h2>
                <p className="my-2">{prodect.description}</p>
                <div className="flex justify-between items-center">
                    <h3 className="text-[16px] font-[600] text-[#0aad0a]">{prodect.price}$</h3>
                    <h3 className="text-[16px] font-[900]">
                        <i className="fa-solid fa-star text-[#fdfe08]"></i> {prodect.ratingsAverage}
                    </h3>
                </div>
                <div className="flex justify-center items-center">
                    <button onClick={() => addToCard(prodect._id)} className='btn w-full'>Add to cart</button>
                </div>
            </div>
        </div>
    );
}
