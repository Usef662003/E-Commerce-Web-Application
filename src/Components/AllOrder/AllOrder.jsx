import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { jwtDecode } from "jwt-decode";
import Loading from '../Loading/Loading';

export default function AllOrder() {
  let Token = localStorage.getItem("token")

  const decoded = jwtDecode(Token)

  function GetAllOrder() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${decoded.id}`)
  }

  let { data, isLoading } = useQuery({
    queryKey: ['AllOrders'],
    queryFn: GetAllOrder
  })

  console.log("orders", data?.data)

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="container mx-auto ">
      {
        data?.data.map((order, index) => (
          <React.Fragment key={order.id || index}>
            <div className="flex justify-between items-center text-[18px] font-[700] px-5 text-[#2664eb]">
              <div className='text-[25px]'>
                <h3>
                  Total Price : <span className='text-green-600'>{order.totalOrderPrice} $</span>
                </h3>
              </div>
              <div className='text-[25px]'>
                <h3>Order Number : <span className='text-black'> {index + 1}</span></h3>
              </div>
            </div>

            <div className="flex items-center justify-around flex-wrap py-4">
              {
                order.cartItems.map((orderdet, idx) => (
                  <div
                    key={orderdet._id || idx}
                    className="w-full xl:w-1/5 md:w-1/4 hover:scale-110 duration-500 m-3 bg-white border border-gray-200 rounded-lg shadow-sm"
                  >
                    <img className="rounded-t-lg" src={orderdet?.product?.imageCover} alt="" />
                    <div className="p-3">
                      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {orderdet?.product?.brand?.name}
                      </h5>
                      <div className="flex justify-between items-center px-3">
                        <h3 className='text-[16px] font-[600] text-[#0aad0a]'>{orderdet.price}$</h3>
                        <h3 className='text-[16px] text-[#fdfe08] font-[900]'>
                          4.8 <i className="fa-solid fa-star text-[#fdfe08]"></i>
                        </h3>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </React.Fragment>
        ))
      }
    </div>
  )
}
