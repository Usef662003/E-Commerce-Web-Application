import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CardContext } from '../../Context/CartContext'
import { useQuery } from '@tanstack/react-query'

export default function Prodect() {

  let { addToCard } = useContext(CardContext)

  const [wishlist, setWishlist] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  async function AddToWishlist(productId) {
    try {
      let { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        { productId },
        { headers: { token: localStorage.getItem("token") } }
      )
      console.log(data);
      // ضيف المنتج في الـ state علشان يتلون القلب
      setWishlist((prev) => [...prev, productId])
    } catch (err) {
      console.log(err);
    }
  }

  async function getWishlist() {
    try {
      let { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        { headers: { token: localStorage.getItem("token") } }
      )
      setWishlist(data?.data?.map(item => item._id)) 
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getWishlist()
  }, [])

  function getProdect() {
    return axios.get('https://ecommerce.routemisr.com/api/v1/products')
  }

  let { data, isLoading } = useQuery({
    queryKey: ["AllProdect"],
    queryFn: getProdect,
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  if (isLoading) {
    return <h1>loading...</h1>
  }

  let filteredProducts = data?.data.data.filter((prodect) =>
    prodect.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className="p-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-2 border rounded-lg outline-blue-500 "
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 px-4">
        {
          filteredProducts.map((prodect) => {
            return (
              <div key={prodect._id} className=" col-span-1 gap-y-4">
                <div className="product p-2 mx-1 rounded-xl  relative">

                  <div onClick={() => AddToWishlist(prodect._id)} className="absolute top-6 end-6 cursor-pointer">
                    <i
                      className={`text-[20px] fa-solid fa-heart 
                        ${wishlist.includes(prodect._id) ? "text-red-500" : "text-slate-500"}`}
                    ></i>
                  </div>

                  <Link to={`prodectDet/${prodect._id}`}>
                    <img src={prodect.imageCover} className='w-full block rounded-lg' alt={prodect.title} />
                    <div className="p-1 m-2">
                      <h4 className='text-[16px] font-[900] text-blue-950'>{prodect.category.name}</h4>
                      <h3 className='text-[14px] font-[600] line-clamp-1'>{prodect.title}</h3>
                    </div>
                    <div className="flex justify-between items-center px-3">
                      <h3 className='text-[16px] font-[600] text-[#0aad0a]'>{prodect.price}$</h3>
                      <h3 className='text-[16px] font-[900]'>
                        <i className="fa-solid fa-star text-[#fdfe08]"></i>
                        {prodect.ratingsAverage}
                      </h3>
                    </div>
                  </Link>
                  <div className="flex justify-center items-center">
                    <button onClick={() => addToCard(prodect._id)} className='btn w-full'>Add to cart</button>
                  </div>
                </div>
              </div>
            )
          })}
      </div>
    </>
  )
}
