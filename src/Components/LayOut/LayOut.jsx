import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

export default function LayOut() {
    return (
        <>
            <Navbar/>
            <div className="pt-1.5">
                <Outlet />
            </div>
            <Footer/>
        </>
    )
}
