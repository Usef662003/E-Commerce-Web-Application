import React from 'react'

export default function Footer() {
    return (
        <>
            <div className="bg-[#ededed] p-12 z-30">
                <div className="">
                    <h1 className='text-black text-[21px] font-[400]'>Get The FreshCart App</h1>
                    <p className='text-[#6b7280] text-[14px] font-[400]'>We will send you a link, open it on your phone to download the app.</p>
                    <div className="grid grid-cols-8 py-2 lg:space-x-4">
                        <div className="col-span-8 lg:col-span-7 py-3 flex justify-center items-center">
                            <input placeholder='Email' type="email" className='border w-full rounded-lg p-1' />
                        </div>
                        <div className="col-span-8 w-full lg:col-span-1 py-3 flex justify-center items-center">
                            <button className='bg-blue-600 peer w-full text-white p-[4.5px]  rounded-lg '>Share App Link</button>
                        </div>
                    </div>
                    <hr />
                    <div className="grid grid-cols-10 py-2">
                        <div className="col-span-5  lg:col-span-1 flex justify-start items-center">
                            <h1 className='text-black text-[14px] font-[500]'> Payment Partners </h1>
                        </div>
                        <div className="col-span-5  lg:col-span-5 p-4 flex justify-start items-center">
                            <img className="px-1 " src="./../../../src/images/New folder/amazonpay-DDt8kHan.svg" alt="" /> 
                            <img className="px-1 " src="./../../../src/images/New folder/american-express-F7V82bnT.svg" alt="" />
                            <img className="px-1 " src="./../../../src/images/New folder/mastercard-CokDZD99.svg" alt="" />
                            <img className="px-1 " src="./../../../src/images/New folder/تنزيل.svg" alt="" />
                            <img className="px-1 " src="./../../../src/images/New folder/تنزيل (1).svg" alt="" />
                        </div>
                        <div className=" col-span-10  lg:col-span-2 flex justify-center items-center">
                            <h1 className='text-black text-[14px] font-[500]'>Get deliveries with FreshCart</h1>
                        </div>
                        <div className=" col-span-5  lg:col-span-1  flex justify-start lg:p-1 p-6 items-center">
                            <img src="../../../src/images/New folder/New folder/appstore-btn-TmL4qmIb.svg" alt="" />
                        </div>
                        <div className=" col-span-5  lg:col-span-1 flex justify-start lg:p-1 p-6 items-center">
                            <img src="../../../src/images/New folder/New folder/googleplay-btn-CwMI-V7g.svg" alt="" />
                        </div>
                    </div>
                    <hr />
                    <div className="">
                        <div className="">
                            <p className='text-[#6b7280] text-[12px] font-[500]'>
                                © 2022 - 2024 FreshCart e-Commerce HTML Template. All rights reserved. <br />
                                Powered by <span className='text-blue-600 peer'>Codescandy</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
