import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';

export default function Categories() {

    const [on, setOn] = useState(false);
    const [idCategories, setIdCategories] = useState(null);

    function clickToT(productId) {
        setOn(true);
        setIdCategories(productId);
    }

    function clickToF() {
        setOn(false);
        setIdCategories(null);
    }

    function getAllCategories() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/categories`);
    }

    let { data } = useQuery({
        queryKey: ['AllCategories'],
        queryFn: getAllCategories
    });

    function getSubAllCategories() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${idCategories}`);
    }

    let res = useQuery({
        queryKey: ['SubCategory', idCategories],
        queryFn: getSubAllCategories,
        enabled: !!idCategories 
    });

    return (
        <>
            <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  xl:grid-cols-5 px-5">
                {data?.data?.data?.map((product) => (
                    <div
                        onClick={() => clickToT(product._id)}
                        key={product._id}
                        className="col-span-1 p-3 m-1 shadow-lg rounded-xl hover:scale-110 duration-300 cursor-pointer"
                    >
                        <div className="item">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full rounded-lg block h-[250px]"
                            />
                            <h2 className='text-blue-900 text-[18px] font-[500] mt-2'>{product.name}</h2>
                        </div>
                    </div>
                ))}
            </div>

            {on && (
                <div className=" w-full h-full fixed  inset-0 bg-slate-900/50 flex justify-center items-center">
                    <div className="bg-[#ededed] py-8 relative rounded-xl  w-[85%] sm:w-[70%]  md:w-[55%] lg:w-[40%]">
                        <div onClick={clickToF} className="absolute top-5 end-5 cursor-pointer">
                            <i className="fa-solid fa-circle-xmark text-[20px] text-blue-900 hover:text-red-700 duration-300"></i>
                        </div>
                        <div className="w-full  flex items-center justify-around">
                            <h2 className='text-blue-900 text-[30px] font-[500] w-[30%] mt-2  ps-3 '>
                                {res?.data?.data?.data?.name}
                            </h2>
                            <div className="w-[60%] p-5">
                                <img src={res?.data?.data?.data?.image} className='  rounded-lg'alt=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
