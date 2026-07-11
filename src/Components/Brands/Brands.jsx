import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export default function Brands() {

    const [showDetails, setShowDetails] = useState(false);
    const [brandId, setBrandId] = useState(null);

    function getAllBrands() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/brands`);
    }

    function getBrandDetails() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`);
    }

    let { data, isLoading } = useQuery({
        queryKey: ['AllBrands'],
        queryFn: getAllBrands
    });

    let detailsQuery = useQuery({
        queryKey: ['BrandDetails', brandId],
        queryFn: getBrandDetails,
        enabled: !!brandId // ما يشتغلش إلا لما يكون فيه ID
    });

    function openDetails(id) {
        setBrandId(id);
        setShowDetails(true);
    }

    function closeDetails() {
        setBrandId(null);
        setShowDetails(false);
    }


    return (
        <>
            <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  xl:grid-cols-5 px-5">
                {data?.data?.data?.map((brand) => (
                    <div
                        key={brand._id}
                        onClick={() => openDetails(brand._id)}
                        className="col-span-1 p-2 shadow-lg rounded-xl m-3 hover:scale-110 duration-300 cursor-pointer"
                    >
                        <div className="item my-3">
                            <img src={brand.image} alt={brand.name} className="w-full h-auto" />
                            <h2 className='text-blue-900 text-[18px] font-[500] mt-2'>{brand.name}</h2>
                        </div>
                    </div>
                ))}
            </div>

            {showDetails && (
                <div className="w-full h-full fixed  inset-0 bg-slate-900/50 flex justify-center items-center">
                    <div className="bg-[#ededed] py-6 relative rounded-xl w-[85%] sm:w-[70%]  md:w-[55%] lg:w-[40%]">
                        <div onClick={closeDetails} className=" absolute top-5 end-5 cursor-pointer">
                            <i className="fa-solid fa-circle-xmark text-[20px] text-blue-900  hover:text-red-700 duration-300"></i>
                        </div>
                        {detailsQuery.isLoading ? (
                            <></>
                        ) : (
                            <div className="w-full  flex items-center justify-around">
                                    <h2 className='text-blue-900 text-[25px] ps-3  w-[30%] font-[500] mt-2'>
                                    {detailsQuery?.data?.data?.data?.name}
                                </h2>
                                    <div className="w-[60%] p-5">
                                    <img
                                        src={detailsQuery?.data?.data?.data?.image}
                                        className='w-[250px] rounded-lg'
                                        alt=""
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
