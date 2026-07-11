import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LayOut from './Components/LayOut/LayOut'
import Home from './Components/Home/Home'
import Prodects from './Components/Prodects/Prodects'
import NotFound from './Components/NotFound/NotFound'
// import Order from './Components/Orders/Order'
import Brands from './Components/Brands/Brands'
import Login from './Components/Login/Login'
import Logout from './Components/Logout/Logout'
import Register from './Components/Register/Register'
import UserContextProvider from './Context/userContext'
import ProdectedRoute from './Components/ProdectedRoute/ProdectedRoute'
import Prodect from './Components/Prodect/Prodect'
import ProdectDet from './Components/ProdectDet/ProdectDet'
import Loading from './Components/Loading/Loading'
import ContextProvider from './Context/CartContext'
import Card from './Components/Card/Card'
import ResatCode from './Components/ResatCode/ResatCode'
import ResetePassword from './Components/ResetePassword/ResetePassword'
import AllOrder from './Components/AllOrder/AllOrder'
import CheckOut from './Components/CheckOut/CheckOut'
import ForgetPassword from './Components/ForgetPassword/ForgetPassword'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Categories from './Components/Categories/Categories'
import Wishlist from './Components/Wishlist/Wishlist'

export default function App() {

  const router = createBrowserRouter([
    {
      path: '', element: <LayOut />, children: [
        { path: 'register', element: <Register /> },
        { path: "Login", element: <Login /> },
        { path: "ForgetPassword", element: <ForgetPassword /> },
        { path: "ResatCode", element: <ResatCode /> },
        { path: "ResetePassword", element: <ResetePassword /> },
        { index: true, element: <ProdectedRoute><Home /></ProdectedRoute> },
        { path: "Prodects", element: <ProdectedRoute> <Prodects /></ProdectedRoute> },
        { path: "Wishlist", element: <ProdectedRoute><Wishlist /> </ProdectedRoute> },
        { path: "Brands", element: <ProdectedRoute><Brands /> </ProdectedRoute> },
        { path: "Categories", element: <ProdectedRoute><Categories /> </ProdectedRoute> },
        { path: "Card", element: <ProdectedRoute><Card /> </ProdectedRoute> },
        { path: "prodect", element: <ProdectedRoute><Prodect /> </ProdectedRoute> },
        { path: "AllOrder", element: <ProdectedRoute><AllOrder /> </ProdectedRoute> },
        { path: "CheckOut", element: <ProdectedRoute><CheckOut /> </ProdectedRoute> },
        { path: "Loading", element: <ProdectedRoute><Loading /> </ProdectedRoute> },
        { path: "ProdectDet/:id", element: <ProdectedRoute><ProdectDet /> </ProdectedRoute> },
        { path: "Prodects/ProdectDet/:id", element: <ProdectedRoute><ProdectDet /> </ProdectedRoute> },
        { path: "*", element: <NotFound /> },
      ]
    }
  ])

  const query = new QueryClient()



  return (
    <>
      <QueryClientProvider client={query}>
        <ContextProvider>
          <UserContextProvider>
            <RouterProvider router={router} />
            {/* <ReactQueryDevtools />  */}
          </UserContextProvider>
        </ContextProvider>
      </QueryClientProvider>
    </>
  )
}
