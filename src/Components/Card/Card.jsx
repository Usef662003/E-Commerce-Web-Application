import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { CardContext } from '../../Context/CartContext'

export default function Card() {

    let { updateCard, ClearAll, remove, card, getCart, setCount } = useContext(CardContext)

    useEffect(() => {
        getCart()
    }, [])

    useEffect(() => {
        setCount(card?.numOfCartItems || 0)
    }, [card])

    return (
        <>
            <div className="px-16">
                <div className="flex justify-between items-center text-[18px] font-[700] px-5 text-[#2664eb]">
                    <div>
                        Total Price : <span className='text-green-600'>{card?.data?.totalCartPrice} $</span>
                    </div>
                    <div>
                        Total Number : <span className='text-black'>{card?.numOfCartItems}</span>
                    </div>
                </div>

                {
                    card?.data?.products?.map((item) => {
                        return (
                            <div
                                key={item?.product?.id}
                                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-6 items-center shadow-lg bg-slate-50 my-6 rounded-2xl hover:scale-105 duration-500"
                            >
                                <div className="col-span-1 w-[60%] p-4 mx-auto lg:mx-0">
                                    <img className='w-full rounded-md block' src={item?.product?.imageCover} alt="" />
                                </div>

                                <div className="col-span-1 sm:col-span-1 md:col-span-1 lg:col-span-4 px-3">
                                    <h2 className='text-[#6b7280] text-[16px]'>{item?.product?.title}</h2>
                                    <h2 className='text-[#2664eb] font-[700] my-1 text-[14px]'>{item?.product?.brand?.name}</h2>
                                    <div onClick={() => remove(item?.product?.id)} className="flex justify-start items-center text-[#dc2626] text-[14px] cursor-pointer">
                                        <i className="fa-solid fa-trash-can"></i>
                                        <p className="ps-1">Remove</p>
                                    </div>
                                </div>

                                <div className="col-span-1 flex flex-col items-center justify-center">
                                    <div className="flex justify-center items-center">
                                        <button
                                            onClick={item.count < 1 ? () => remove(item?.product?.id) : () => updateCard(item?.product?.id, item?.count - 1)}
                                            className='bg-slate-50 py-1 px-3 border-[#2664eb] rounded-full text-black border-[2px] hover:text-white hover:bg-[#2664eb] duration-150'
                                        >
                                            -
                                        </button>
                                        <h2 className='p-3'>{item?.count}</h2>
                                        <button
                                            onClick={() => updateCard(item?.product?.id, item?.count + 1)}
                                            className='bg-slate-50 py-1 px-3 border-[#2664eb] rounded-full text-black border-[2px] hover:text-white hover:bg-[#2664eb] duration-150'
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div className="flex justify-center items-center text-[#0aad0a]">
                                        {item?.price * item?.count} $
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

                <button onClick={() => ClearAll(card?._id)} className='bg-[#dc2626] w-full flex justify-center items-center hover:bg-red-700 duration-200'>
                    <i className="fa-solid fa-trash-can"></i>
                    <p className="ps-1">Clear All</p>
                </button>

                <button onClick={() => ClearAll(card?._id)} className='my-4 bg-[#2664eb] w-full flex justify-center items-center hover:bg-[#243e75] duration-200'>
                    <i className="fa-solid fa-credit-card"></i>
                    <p className="ps-1">CheckOut</p>
                </button>
            </div>
        </>
    )
}
