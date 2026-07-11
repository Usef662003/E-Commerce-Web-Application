import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useContext } from 'react'
import { CardContext } from '../../Context/CartContext'
import { Link } from 'react-router-dom'


export default function Wishlist() {
    function getWishlist() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist`,
            { headers: { token: localStorage.getItem("token") } }
        )
    }
    let { data } = useQuery({
        queryKey: ['AllWishlist'],
        queryFn: getWishlist,
        gcTime: 300,
        staleTime: 500,
        refetchInterval: 500
    })
    console.log(data?.data?.data);

    let { addToCard } = useContext(CardContext)

    async function RemoveProductFromWishlist(prodectId) {
        try {
            let { data } = await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${prodectId}`,
                { headers: { token: localStorage.getItem("token") } }
            )
            console.log(data);
            getWishlist()
        } catch (err) {
            console.log(err);
        }
    }


    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5  gap-4 px-8">
                {data?.data?.data.map((prodect) => {
                    return <div key={prodect?.id} className='col-span-1 flex flex-col w-fit hover:bg-slate-50 duration-200  items-center justify-between'>
                        <div className="product col-span-1 w-full p-2 rounded-2xl mx-auto lg:mx-0">
                            <Link to={`/prodectDet/${prodect?.id}`}>
                                <img className='w-full rounded-lg block' src={prodect?.imageCover} alt={prodect?.title} />
                                <div className="px-2 my-3">
                                    <h2 className='text-[#6b7280] text-[16px]'>{prodect?.title}</h2>
                                    <h2 className='text-[#2664eb] font-[700] my-2 text-[14px]'>{prodect?.brand?.name}</h2>
                                    <div onClick={() => RemoveProductFromWishlist(prodect?.id)} className="flex justify-start items-center text-[#dc2626] text-[14px] cursor-pointer">
                                        <i className="fa-solid fa-trash-can"></i>
                                        <p className="ps-1">Remove</p>
                                    </div>
                                </div>
                            </Link>
                            <div className=" flex justify-center items-center">
                                <button onClick={() => addToCard(prodect._id)} className='btn w-full'  >Add to card</button>
                            </div>
                        </div>
                    </div>
                })}
            </div>
        </>
    )
}

